"""El orquestador de la saga de alta: cuatro pasos con sus compensaciones, sobre el bus del capítulo 9.

Uso:
    python saga.py correr [--plazo 8]   # el orquestador: se queda escuchando (Ctrl+C para apagarlo)
    python saga.py alta [OS-77120]      # pide una alta (por omisión, la de Carmen Díaz)

Qué hace el orquestador con cada orden:
- manda el comando del paso 1 al tema del sistema (`inventario.comandos`) y espera su respuesta en
  `saga.respuestas`; si es «ok», pasa al paso siguiente;
- si un paso responde «error», deshace en orden inverso los pasos que ya estaban hechos (las compensaciones) y deja
  la orden en la bandeja de excepciones como «fallida y compensada»;
- si un sistema no contesta dentro del plazo, marca la orden «atascada» y la deja en la bandeja. El comando sigue
  esperando en el bus: si el sistema vuelve, lo procesa y la saga sigue sola. Desde la bandeja una persona puede
  además reintentar el paso o pedir que se compense (`bandeja.py`).

Cada comando lleva una clave de idempotencia (`OS-77120:3:hacer`): si llega dos veces, el sistema lo hace una vez.
El estado de la saga y los mensajes que tiene que publicar se guardan juntos, en la misma transacción, en
`sagas.db` (la bandeja de salida o *outbox*); después se publican en el bus. Así no se pierde un aviso si el
proceso se cae entre guardar y publicar.
"""
import argparse
import json
import time

from comun import (NOMBRES, PASOS, RUTA_SAGAS, T_ACTIVADO, T_ALTA, T_BANDEJA, T_EXCEPCION, T_RESPUESTAS,
                   abrir_bus, conectar, hora, tema_comandos)

ESQUEMA = """
CREATE TABLE IF NOT EXISTS sagas (
    orden     TEXT PRIMARY KEY,
    estado    TEXT NOT NULL,           -- en curso, compensando, atascada, completada, fallida y compensada,
                                       -- compensación atascada
    paso      INTEGER NOT NULL,        -- índice del paso que se espera (0 a 3)
    sentido   TEXT NOT NULL,           -- adelante (haciendo) o atras (compensando)
    esperando TEXT,                    -- clave del comando cuya respuesta se espera
    enviado   REAL NOT NULL,           -- cuándo se mandó ese comando
    hechos    TEXT NOT NULL DEFAULT '[]',
    motivo    TEXT,
    fallo     INTEGER,                 -- índice del paso que falló o quedó sin respuesta
    historial TEXT NOT NULL DEFAULT '[]',
    creada    TEXT NOT NULL
);
CREATE TABLE IF NOT EXISTS salida (     -- outbox: lo que hay que publicar, guardado junto con el estado
    n        INTEGER PRIMARY KEY AUTOINCREMENT,
    tema     TEXT NOT NULL,
    clave    TEXT,
    datos    TEXT NOT NULL,
    enviado  INTEGER NOT NULL DEFAULT 0
);
"""


class Orquestador:
    def __init__(self, plazo: float):
        self.plazo = plazo
        self.bus = abrir_bus()
        self.db = conectar(RUTA_SAGAS)
        self.db.executescript(ESQUEMA)

    # ------------------------------------------------------------ utilidades
    def decir(self, orden: str, texto: str) -> None:
        print(f"{hora()} [orquestador] {orden}: {texto}", flush=True)

    def leer_saga(self, orden: str):
        f = self.db.execute("SELECT * FROM sagas WHERE orden = ?", (orden,)).fetchone()
        if not f:
            return None
        s = dict(f)
        s["hechos"] = json.loads(s["hechos"])
        s["historial"] = json.loads(s["historial"])
        return s

    def guardar(self, s: dict, salidas: list) -> None:
        """Guarda la saga y sus mensajes de salida en una sola transacción (el patrón outbox)."""
        db = self.db
        db.execute("BEGIN IMMEDIATE")
        try:
            db.execute("INSERT OR REPLACE INTO sagas (orden, estado, paso, sentido, esperando, enviado, hechos,"
                       " motivo, fallo, historial, creada) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)",
                       (s["orden"], s["estado"], s["paso"], s["sentido"], s["esperando"], s["enviado"],
                        json.dumps(s["hechos"]), s["motivo"], s.get("fallo"),
                        json.dumps(s["historial"], ensure_ascii=False),
                        s["creada"]))
            for tema, datos in salidas:
                db.execute("INSERT INTO salida (tema, clave, datos) VALUES (?, ?, ?)",
                           (tema, s["orden"], json.dumps(datos, ensure_ascii=False)))
            db.execute("COMMIT")
        except BaseException:
            db.execute("ROLLBACK")
            raise
        self.despachar()

    def despachar(self) -> None:
        """Publica en el bus lo que quedó en la bandeja de salida. Si se corta a la mitad, lo retoma después:
        cada fila se publica con su propio id, y el bus no publica dos veces el mismo id."""
        for f in self.db.execute("SELECT * FROM salida WHERE enviado = 0 ORDER BY n").fetchall():
            self.bus.publicar(f["tema"], json.loads(f["datos"]), clave=f["clave"], correlacion=f["clave"],
                              id=f"saga-salida-{f['n']}")
            self.db.execute("UPDATE salida SET enviado = 1 WHERE n = ?", (f["n"],))

    def comando(self, s: dict, accion: str, nota: str = "") -> tuple:
        """Prepara el comando del paso actual (hacer o deshacer) y deja la saga esperándolo."""
        i = s["paso"]
        paso = PASOS[i]
        clave = f"{s['orden']}:{i + 1}:{accion}"
        s["esperando"] = clave
        s["enviado"] = time.time()
        texto = paso[accion]
        s["historial"].append(f"{hora()} paso {i + 1} {NOMBRES[paso['sistema']]}: {accion} ({texto}){nota}")
        self.decir(s["orden"], f"paso {i + 1} de {len(PASOS)} -> {NOMBRES[paso['sistema']]}: {texto}{nota}")
        return (tema_comandos(paso["sistema"]),
                {"orden": s["orden"], "paso": i + 1, "accion": accion, "clave": clave, "que": texto})

    def excepcion(self, s: dict, tipo: str, causa: str) -> tuple:
        paso = PASOS[s["paso"]]
        return (T_EXCEPCION, {"orden": s["orden"], "tipo": tipo, "paso": s["paso"] + 1,
                              "sistema": paso["sistema"], "causa": causa, "estado": s["estado"]})

    # ------------------------------------------------------------ mensajes que llegan
    def manejar(self, m) -> None:
        d = m.datos
        if m.tema == T_ALTA:
            self.nueva(d["orden"])
        elif m.tema == T_RESPUESTAS:
            self.respuesta(d)
        elif m.tema == T_BANDEJA:
            self.desde_bandeja(d)

    def nueva(self, orden: str) -> None:
        if self.leer_saga(orden):
            self.decir(orden, "ya existe una saga para esta orden: no se crea otra (pedido repetido)")
            return
        s = {"orden": orden, "estado": "en curso", "paso": 0, "sentido": "adelante", "esperando": None,
             "enviado": time.time(), "hechos": [], "motivo": None, "fallo": None, "historial": [], "creada": hora()}
        s["historial"].append(f"{hora()} empieza el alta")
        self.decir(orden, "empieza la saga de alta")
        self.guardar(s, [self.comando(s, "hacer")])

    def respuesta(self, d: dict) -> None:
        s = self.leer_saga(d["orden"])
        if not s or d["clave"] != s["esperando"]:
            self.decir(d["orden"], f"respuesta repetida o vieja ({d['clave']}): se ignora")
            return
        sistema = NOMBRES[PASOS[s["paso"]]["sistema"]]
        salidas = []
        if s["estado"] in ("atascada",):
            s["historial"].append(f"{hora()} {sistema} volvió y contestó: la orden sale de la bandeja")
            self.decir(s["orden"], f"{sistema} volvió y contestó; la orden sale de la bandeja")
            s["estado"] = "en curso" if s["sentido"] == "adelante" else "compensando"
        ok = d["resultado"] == "ok"
        s["historial"].append(f"{hora()} {sistema} responde {d['resultado']}: {d.get('detalle', '')}")

        if s["sentido"] == "adelante" and ok:
            s["hechos"].append(s["paso"])
            if s["paso"] == len(PASOS) - 1:
                s["estado"], s["esperando"] = "completada", None
                s["historial"].append(f"{hora()} alta completa: se avisa servicio.activado")
                self.decir(s["orden"], "los cuatro pasos están hechos: publica servicio.activado")
                salidas.append((T_ACTIVADO, {"orden": s["orden"], "evento": "servicio.activado"}))
            else:
                s["paso"] += 1
                salidas.append(self.comando(s, "hacer"))
        elif s["sentido"] == "adelante":
            s["estado"], s["sentido"], s["motivo"] = "compensando", "atras", f"{sistema}: {d.get('detalle', '')}"
            s["fallo"] = s["paso"]
            self.decir(s["orden"], f"{sistema} falló ({d.get('detalle', '')}). Se deshace lo hecho, al revés")
            salidas += self.siguiente_compensacion(s)
        elif ok:
            if s["paso"] in s["hechos"]:
                s["hechos"].remove(s["paso"])
            salidas += self.siguiente_compensacion(s)
        else:
            s["estado"], s["esperando"] = "compensación atascada", None
            causa = f"no se pudo deshacer en {sistema}: {d.get('detalle', '')}"
            s["historial"].append(f"{hora()} {causa}")
            self.decir(s["orden"], causa + " -> bandeja de excepciones")
            salidas.append(self.excepcion(s, "compensación atascada", causa))
        self.guardar(s, salidas)

    def siguiente_compensacion(self, s: dict) -> list:
        if s["hechos"]:
            s["paso"] = s["hechos"][-1]
            return [self.comando(s, "deshacer")]
        s["estado"], s["esperando"] = "fallida y compensada", None
        if s.get("fallo") is not None:
            s["paso"] = s["fallo"]   # la bandeja muestra el paso que falló, no el último deshecho
        s["historial"].append(f"{hora()} todo deshecho: la orden pasa a la bandeja para avisar a la clienta")
        self.decir(s["orden"], "todo lo hecho quedó deshecho; la orden va a la bandeja de excepciones")
        return [self.excepcion(s, "fallida y compensada", s["motivo"] or "")]

    def desde_bandeja(self, d: dict) -> None:
        s = self.leer_saga(d["orden"])
        if not s or not s["esperando"]:
            self.decir(d["orden"], f"la bandeja pidió «{d['accion']}», pero la orden no está esperando nada")
            return
        salidas = []
        if d["accion"] == "reintentar":
            s["estado"] = "en curso" if s["sentido"] == "adelante" else "compensando"
            accion = "hacer" if s["sentido"] == "adelante" else "deshacer"
            salidas.append(self.comando(s, accion, " (reintento pedido desde la bandeja; misma clave)"))
        elif d["accion"] == "compensar" and s["sentido"] == "adelante":
            # El paso que se esperaba quizás sí se hizo: se deshace también (deshacer es idempotente).
            if s["paso"] not in s["hechos"]:
                s["hechos"].append(s["paso"])
            s["estado"], s["sentido"], s["fallo"] = "compensando", "atras", s["paso"]
            s["motivo"] = f"compensación pedida desde la bandeja en el paso {s['paso'] + 1}"
            self.decir(s["orden"], "la bandeja pidió compensar: se deshace todo, incluido el paso sin respuesta")
            salidas += self.siguiente_compensacion(s)
        self.guardar(s, salidas)

    # ------------------------------------------------------------ plazos
    def revisar_plazos(self) -> None:
        self.despachar()
        limite = time.time() - self.plazo
        for f in self.db.execute("SELECT orden FROM sagas WHERE estado IN ('en curso', 'compensando')"
                                 " AND enviado < ?", (limite,)).fetchall():
            s = self.leer_saga(f["orden"])
            sistema = NOMBRES[PASOS[s["paso"]]["sistema"]]
            causa = f"{sistema} no contesta hace más de {self.plazo:.0f} s"
            s["estado"] = "atascada"
            s["historial"].append(f"{hora()} {causa}: orden atascada")
            self.decir(s["orden"], f"{causa}. Orden atascada -> bandeja de excepciones "
                                   "(el comando sigue esperando en el bus)")
            self.guardar(s, [self.excepcion(s, "atascada", causa)])

    def correr(self) -> None:
        print(f"{hora()} [orquestador] escuchando {T_ALTA}, {T_RESPUESTAS} y {T_BANDEJA}; "
              f"plazo por paso: {self.plazo:.0f} s (Ctrl+C para apagar)", flush=True)
        self.despachar()
        self.bus.consumir([T_ALTA, T_RESPUESTAS, T_BANDEJA], "orquestador", self.manejar,
                          al_esperar=self.revisar_plazos, espera=0.3)
        print(f"{hora()} [orquestador] apagado", flush=True)


def main() -> None:
    p = argparse.ArgumentParser(description="Orquestador de la saga de alta (capítulo 10).")
    sub = p.add_subparsers(dest="orden", required=True)
    a = sub.add_parser("correr", help="enciende el orquestador")
    a.add_argument("--plazo", type=float, default=8, help="segundos que espera cada respuesta (8)")
    a = sub.add_parser("alta", help="pide una alta")
    a.add_argument("os", nargs="?", default="OS-77120")
    args = p.parse_args()
    if args.orden == "correr":
        Orquestador(args.plazo).correr()
    else:
        m = abrir_bus().publicar(T_ALTA, {"orden": args.os, "pedido": "PC-48213" if args.os == "OS-77120" else None},
                                 clave=args.os, correlacion=args.os)
        print(f"alta pedida: {args.os} (orden.alta #{m.posicion})")


if __name__ == "__main__":
    main()
