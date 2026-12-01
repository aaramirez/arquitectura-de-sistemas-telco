"""Bus de eventos mínimo de Fibra Ejemplo: un solo archivo, sin dependencias, para aprender cómo se avisan los sistemas.

Hace en pequeño lo que hacen Kafka, Redpanda o RabbitMQ en producción:

- **Temas** (``pedido.creado``, ``servicio.activado``, ``pago.recibido``): cada tema es un registro que solo crece.
  Publicar agrega un mensaje al final con su **posición** (1, 2, 3...). Nadie borra lo publicado.
- **Grupos de consumidores**: cada sistema que escucha un tema lo hace con un nombre de grupo (``facturacion``,
  ``orquestador``, ``crm``). El bus guarda, por tema y grupo, la última posición **confirmada**. Dos grupos leen
  los mismos mensajes sin estorbarse; el emisor no sabe quién escucha.
- **Los mensajes esperan**: si un consumidor está apagado, su posición no avanza. Cuando vuelve, recibe lo que se
  publicó mientras tanto, en orden.
- **Al menos una vez**: un mensaje se confirma *después* de procesarlo. Si el consumidor se cae a la mitad, lo
  vuelve a recibir; por eso cada mensaje lleva un ``id`` único, para que el consumidor reconozca un repetido.
- **Fallidos**: si procesar un mensaje falla varias veces seguidas, ``consumir`` lo copia al tema
  ``<tema>.fallidos`` con el error y sigue con el siguiente (en otros buses, la «cola de mensajes muertos»).
- **Persistencia en SQLite** (un archivo, ``bus.db`` por omisión): varios procesos, en varias terminales, publican y
  consumen el mismo bus a la vez.

Un grupo tiene un solo consumidor activo a la vez (como una partición de Kafka): si se abre un segundo proceso con
el mismo grupo, espera a que el primero se detenga o deje de dar señales durante unos segundos.

Uso desde Python::

    from bus import Bus
    bus = Bus("bus.db")
    bus.publicar("pedido.creado", {"pedido": "PC-48213", "plan": "Hogar 500 + Voz"}, clave="PC-48213")
    bus.consumir("pedido.creado", "facturacion", lambda m: print(m.datos))

Uso desde la terminal (``python bus.py -h`` para ver todo)::

    python bus.py publicar pedido.creado "{\\"pedido\\": \\"PC-48213\\"}"
    python bus.py escuchar pedido.creado --grupo facturacion
    python bus.py estado

No es un bus de producción: no reparte un tema entre varias máquinas, no replica los datos y no tiene seguridad.
Sirve para ver, con dos o tres terminales abiertas, las ideas que los buses reales comparten.
"""
from __future__ import annotations

import argparse
import json
import os
import socket
import sqlite3
import sys
import time
import uuid
from dataclasses import dataclass, field
from datetime import datetime, timezone
from pathlib import Path
from typing import Callable, Iterable, Optional, Union

__all__ = ["Bus", "Mensaje"]

ARRIENDO = 5.0  # segundos que un consumidor «tiene» su grupo sin dar señales antes de que otro pueda tomarlo

ESQUEMA = """
CREATE TABLE IF NOT EXISTS mensajes (
    tema        TEXT    NOT NULL,
    posicion    INTEGER NOT NULL,
    id          TEXT    NOT NULL UNIQUE,
    clave       TEXT,
    correlacion TEXT,
    cabeceras   TEXT    NOT NULL DEFAULT '{}',
    datos       TEXT    NOT NULL,
    fecha       TEXT    NOT NULL,
    PRIMARY KEY (tema, posicion)
);
CREATE TABLE IF NOT EXISTS grupos (
    tema      TEXT    NOT NULL,
    grupo     TEXT    NOT NULL,
    posicion  INTEGER NOT NULL DEFAULT 0,
    duenio    TEXT,
    vence     REAL    NOT NULL DEFAULT 0,
    intentos  INTEGER NOT NULL DEFAULT 0,
    PRIMARY KEY (tema, grupo)
);
"""


@dataclass
class Mensaje:
    """Un mensaje del bus, tal como lo recibe un consumidor."""

    tema: str
    posicion: int
    id: str
    datos: object
    clave: Optional[str] = None
    correlacion: Optional[str] = None
    cabeceras: dict = field(default_factory=dict)
    fecha: str = ""

    def __str__(self) -> str:
        datos = json.dumps(self.datos, ensure_ascii=False)
        return f"[{self.tema} #{self.posicion}] {datos}"


def _ahora_iso() -> str:
    return datetime.now(timezone.utc).astimezone().isoformat(timespec="seconds")


def _ruta_por_omision() -> Path:
    return Path(os.environ.get("BUS_DB", "bus.db"))


class Bus:
    """El bus de eventos. Varias instancias (en uno o varios procesos) pueden abrir el mismo archivo."""

    def __init__(self, ruta: Union[str, Path, None] = None):
        self.ruta = Path(ruta) if ruta else _ruta_por_omision()
        self.ruta.parent.mkdir(parents=True, exist_ok=True)
        self.yo = f"{socket.gethostname()}:{os.getpid()}:{uuid.uuid4().hex[:6]}"
        self._con = sqlite3.connect(str(self.ruta), timeout=30, isolation_level=None)
        self._con.row_factory = sqlite3.Row
        self._con.execute("PRAGMA journal_mode=WAL")
        self._con.execute("PRAGMA synchronous=NORMAL")
        self._con.executescript(ESQUEMA)

    # ------------------------------------------------------------------ publicar
    def publicar(self, tema: str, datos: object, *, clave: Optional[str] = None,
                 correlacion: Optional[str] = None, cabeceras: Optional[dict] = None,
                 id: Optional[str] = None) -> Mensaje:
        """Agrega un mensaje al final del tema y devuelve el mensaje con su posición.

        ``clave`` dice de qué entidad habla (el pedido, la orden); ``correlacion`` es la etiqueta que viaja con
        todo un proceso de punta a punta (por ejemplo, la orden de servicio). Si se pasa ``id`` y ya existe un
        mensaje con ese id, no se publica otra vez: se devuelve el que ya estaba (publicar es idempotente).
        """
        _validar_tema(tema)
        id = id or uuid.uuid4().hex
        cab = json.dumps(cabeceras or {}, ensure_ascii=False)
        cuerpo = json.dumps(datos, ensure_ascii=False)
        fecha = _ahora_iso()
        con = self._con
        con.execute("BEGIN IMMEDIATE")
        try:
            fila = con.execute("SELECT * FROM mensajes WHERE id = ?", (id,)).fetchone()
            if fila:
                con.execute("COMMIT")
                return _a_mensaje(fila)
            pos = con.execute("SELECT COALESCE(MAX(posicion), 0) + 1 FROM mensajes WHERE tema = ?",
                              (tema,)).fetchone()[0]
            con.execute("INSERT INTO mensajes (tema, posicion, id, clave, correlacion, cabeceras, datos, fecha)"
                        " VALUES (?, ?, ?, ?, ?, ?, ?, ?)",
                        (tema, pos, id, clave, correlacion, cab, cuerpo, fecha))
            con.execute("COMMIT")
        except BaseException:
            con.execute("ROLLBACK")
            raise
        return Mensaje(tema, pos, id, datos, clave, correlacion, cabeceras or {}, fecha)

    # ------------------------------------------------------------------ leer y confirmar
    def leer(self, tema: str, grupo: str, maximo: int = 10, desde: str = "inicio") -> list:
        """Devuelve los siguientes mensajes del tema para el grupo, sin confirmarlos.

        La primera vez que un grupo lee un tema, empieza desde el primer mensaje (``desde="inicio"``) o solo con
        lo que se publique de ahí en adelante (``desde="final"``). Si otro proceso tiene el grupo, devuelve una
        lista vacía.
        """
        con = self._con
        con.execute("BEGIN IMMEDIATE")
        try:
            g = self._tomar_grupo(tema, grupo, desde)
            if g is None:
                con.execute("COMMIT")
                return []
            filas = con.execute("SELECT * FROM mensajes WHERE tema = ? AND posicion > ? ORDER BY posicion LIMIT ?",
                                (tema, g["posicion"], maximo)).fetchall()
            con.execute("COMMIT")
        except BaseException:
            con.execute("ROLLBACK")
            raise
        return [_a_mensaje(f) for f in filas]

    def confirmar(self, mensaje: Mensaje, grupo: str) -> None:
        """Marca el mensaje (y los anteriores del tema) como procesados por el grupo."""
        self._con.execute("UPDATE grupos SET posicion = MAX(posicion, ?), intentos = 0, vence = ?"
                          " WHERE tema = ? AND grupo = ?",
                          (mensaje.posicion, time.time() + ARRIENDO, mensaje.tema, grupo))

    def soltar(self, grupo: str, temas: Union[str, Iterable[str], None] = None) -> None:
        """Libera el grupo para que otro proceso pueda tomarlo enseguida (lo llama ``consumir`` al terminar)."""
        temas = [temas] if isinstance(temas, str) else list(temas or [])
        for t in temas or [r["tema"] for r in self._con.execute("SELECT tema FROM grupos WHERE grupo = ?", (grupo,))]:
            self._con.execute("UPDATE grupos SET duenio = NULL, vence = 0 WHERE tema = ? AND grupo = ? AND duenio = ?",
                              (t, grupo, self.yo))

    def _tomar_grupo(self, tema: str, grupo: str, desde: str):
        con = self._con
        ahora = time.time()
        g = con.execute("SELECT * FROM grupos WHERE tema = ? AND grupo = ?", (tema, grupo)).fetchone()
        if g is None:
            inicio = 0
            if desde == "final":
                inicio = con.execute("SELECT COALESCE(MAX(posicion), 0) FROM mensajes WHERE tema = ?",
                                     (tema,)).fetchone()[0]
            con.execute("INSERT INTO grupos (tema, grupo, posicion, duenio, vence) VALUES (?, ?, ?, ?, ?)",
                        (tema, grupo, inicio, self.yo, ahora + ARRIENDO))
            return {"posicion": inicio}
        if g["duenio"] not in (None, self.yo) and g["vence"] > ahora:
            return None  # otro consumidor del mismo grupo está activo
        con.execute("UPDATE grupos SET duenio = ?, vence = ? WHERE tema = ? AND grupo = ?",
                    (self.yo, ahora + ARRIENDO, tema, grupo))
        return g

    # ------------------------------------------------------------------ consumir
    def consumir(self, temas: Union[str, Iterable[str]], grupo: str, funcion: Callable[[Mensaje], object], *,
                 desde: str = "inicio", una_vez: bool = False, espera: float = 0.5, intentos: int = 3,
                 al_esperar: Optional[Callable[[], object]] = None,
                 parar: Optional[Callable[[], bool]] = None) -> int:
        """Lee uno o varios temas con el grupo y llama ``funcion(mensaje)`` por cada mensaje, en orden.

        Si ``funcion`` termina bien, confirma el mensaje. Si lanza una excepción, no lo confirma y lo reintenta
        en la próxima vuelta; después de ``intentos`` fallas seguidas, lo copia a ``<tema>.fallidos`` y sigue.
        Con ``una_vez=True`` procesa lo pendiente y vuelve; si no, se queda escuchando hasta Ctrl+C o hasta que
        ``parar()`` devuelva True. ``al_esperar()`` se llama en cada vuelta sin mensajes (sirve para revisar
        plazos). Devuelve cuántos mensajes procesó.
        """
        temas = [temas] if isinstance(temas, str) else list(temas)
        for t in temas:
            _validar_tema(t)
        procesados = 0
        try:
            while True:
                hubo = False
                for tema in temas:
                    for m in self.leer(tema, grupo, maximo=20, desde=desde):
                        hubo = True
                        try:
                            funcion(m)
                        except Exception as error:  # noqa: BLE001 - el bus no sabe qué puede fallar adentro
                            if self._fallo(m, grupo, error, intentos):
                                procesados += 1
                                continue
                            break  # se reintenta en la próxima vuelta, sin saltar el orden
                        self.confirmar(m, grupo)
                        procesados += 1
                if parar and parar():
                    break
                if not hubo:
                    if al_esperar:
                        al_esperar()
                    if una_vez:
                        break
                    time.sleep(espera)
        except KeyboardInterrupt:
            pass
        finally:
            self.soltar(grupo, temas)
        return procesados

    def _fallo(self, m: Mensaje, grupo: str, error: Exception, intentos: int) -> bool:
        """Cuenta una falla. Devuelve True si el mensaje se dio por fallido (copiado y confirmado)."""
        con = self._con
        con.execute("UPDATE grupos SET intentos = intentos + 1 WHERE tema = ? AND grupo = ?", (m.tema, grupo))
        n = con.execute("SELECT intentos FROM grupos WHERE tema = ? AND grupo = ?", (m.tema, grupo)).fetchone()[0]
        print(f"  ! {grupo} no pudo procesar {m.tema} #{m.posicion} (intento {n} de {intentos}): {error}",
              file=sys.stderr)
        if n < intentos:
            time.sleep(min(0.2 * n, 1.0))
            return False
        if not m.tema.endswith(".fallidos"):
            self.publicar(m.tema + ".fallidos",
                          {"original": m.datos, "tema": m.tema, "posicion": m.posicion, "grupo": grupo,
                           "error": str(error)},
                          clave=m.clave, correlacion=m.correlacion, id=f"{m.id}:{grupo}:fallido")
        self.confirmar(m, grupo)
        return True

    # ------------------------------------------------------------------ consultas
    def temas(self) -> list:
        """[(tema, cuántos mensajes)]"""
        return [(r[0], r[1]) for r in self._con.execute(
            "SELECT tema, COUNT(*) FROM mensajes GROUP BY tema ORDER BY tema")]

    def grupos(self) -> list:
        """[{tema, grupo, posicion, ultimo, pendientes, activo}] para ver quién va atrasado."""
        filas = self._con.execute(
            "SELECT g.tema, g.grupo, g.posicion, g.duenio, g.vence,"
            " (SELECT COALESCE(MAX(posicion), 0) FROM mensajes m WHERE m.tema = g.tema) AS ultimo"
            " FROM grupos g ORDER BY g.tema, g.grupo").fetchall()
        ahora = time.time()
        return [{"tema": f["tema"], "grupo": f["grupo"], "posicion": f["posicion"], "ultimo": f["ultimo"],
                 "pendientes": f["ultimo"] - f["posicion"], "activo": bool(f["duenio"]) and f["vence"] > ahora}
                for f in filas]

    def pendientes(self, tema: str, grupo: str) -> int:
        """Cuántos mensajes del tema todavía no confirmó el grupo."""
        for g in self.grupos():
            if g["tema"] == tema and g["grupo"] == grupo:
                return g["pendientes"]
        return self._con.execute("SELECT COUNT(*) FROM mensajes WHERE tema = ?", (tema,)).fetchone()[0]

    def historial(self, tema: str, desde: int = 0, maximo: int = 50) -> list:
        """Los mensajes del tema a partir de una posición, sin consumirlos (para mirar el registro)."""
        filas = self._con.execute("SELECT * FROM mensajes WHERE tema = ? AND posicion > ? ORDER BY posicion LIMIT ?",
                                  (tema, desde, maximo)).fetchall()
        return [_a_mensaje(f) for f in filas]

    def rebobinar(self, tema: str, grupo: str, posicion: int = 0) -> None:
        """Vuelve la posición del grupo atrás (o adelante) para releer el tema desde ahí."""
        self._con.execute("INSERT INTO grupos (tema, grupo, posicion) VALUES (?, ?, ?)"
                          " ON CONFLICT(tema, grupo) DO UPDATE SET posicion = excluded.posicion, intentos = 0",
                          (tema, grupo, posicion))

    def cerrar(self) -> None:
        self._con.close()

    def __enter__(self):
        return self

    def __exit__(self, *exc):
        self.cerrar()


def _a_mensaje(f) -> Mensaje:
    return Mensaje(f["tema"], f["posicion"], f["id"], json.loads(f["datos"]), f["clave"], f["correlacion"],
                   json.loads(f["cabeceras"] or "{}"), f["fecha"])


def _validar_tema(tema: str) -> None:
    if not tema or any(c.isspace() for c in tema):
        raise ValueError(f"nombre de tema inválido: {tema!r} (usa algo como pedido.creado)")


# ---------------------------------------------------------------------- terminal
def _imprimir(m: Mensaje) -> None:
    extra = []
    if m.clave:
        extra.append(f"clave={m.clave}")
    if m.correlacion:
        extra.append(f"correlacion={m.correlacion}")
    print(f"{m.fecha[11:19]}  {m}" + (f"  ({', '.join(extra)})" if extra else ""), flush=True)


def _principal(argv=None) -> int:
    for flujo in (sys.stdout, sys.stderr):
        try:
            flujo.reconfigure(errors="replace")
        except (AttributeError, ValueError):
            pass
    p = argparse.ArgumentParser(prog="bus.py", description="Bus de eventos mínimo de Fibra Ejemplo (SQLite).")
    p.add_argument("--db", help="archivo del bus (por omisión, bus.db en la carpeta actual o la variable BUS_DB)")
    sub = p.add_subparsers(dest="orden", required=True)

    a = sub.add_parser("publicar", help="publica un mensaje en un tema")
    a.add_argument("tema")
    a.add_argument("datos", help="JSON del mensaje, o texto suelto")
    a.add_argument("--clave")
    a.add_argument("--correlacion")

    a = sub.add_parser("escuchar", help="consume un tema con un grupo e imprime cada mensaje")
    a.add_argument("tema", nargs="+")
    a.add_argument("--grupo", required=True)
    a.add_argument("--desde", choices=["inicio", "final"], default="inicio")
    a.add_argument("--una-vez", action="store_true", help="procesa lo pendiente y termina")

    a = sub.add_parser("ver", help="muestra los mensajes de un tema sin consumirlos")
    a.add_argument("tema")
    a.add_argument("--desde", type=int, default=0)
    a.add_argument("--maximo", type=int, default=50)

    sub.add_parser("estado", help="temas, grupos, posiciones y mensajes pendientes")

    a = sub.add_parser("rebobinar", help="cambia la posición de un grupo para releer")
    a.add_argument("tema")
    a.add_argument("--grupo", required=True)
    a.add_argument("--a", type=int, default=0, dest="posicion")

    args = p.parse_args(argv)
    bus = Bus(args.db)

    if args.orden == "publicar":
        try:
            datos = json.loads(args.datos)
        except json.JSONDecodeError:
            datos = args.datos
        m = bus.publicar(args.tema, datos, clave=args.clave, correlacion=args.correlacion)
        print(f"publicado: {m}")
    elif args.orden == "escuchar":
        print(f"escuchando {', '.join(args.tema)} como grupo «{args.grupo}» (Ctrl+C para salir)", flush=True)
        n = bus.consumir(args.tema, args.grupo, _imprimir, desde=args.desde, una_vez=args.una_vez)
        print(f"{n} mensajes procesados")
    elif args.orden == "ver":
        for m in bus.historial(args.tema, args.desde, args.maximo):
            _imprimir(m)
    elif args.orden == "estado":
        temas = bus.temas()
        if not temas:
            print(f"el bus {bus.ruta} está vacío")
        for tema, n in temas:
            print(f"{tema}: {n} mensajes")
        grupos = bus.grupos()
        if grupos:
            print()
            print(f"{'tema':<26}{'grupo':<16}{'posición':>9}{'último':>8}{'pendientes':>12}  activo")
            for g in grupos:
                print(f"{g['tema']:<26}{g['grupo']:<16}{g['posicion']:>9}{g['ultimo']:>8}{g['pendientes']:>12}  "
                      f"{'sí' if g['activo'] else 'no'}")
    elif args.orden == "rebobinar":
        bus.rebobinar(args.tema, args.grupo, args.posicion)
        print(f"el grupo «{args.grupo}» leerá {args.tema} desde la posición {args.posicion + 1}")
    bus.cerrar()
    return 0


if __name__ == "__main__":
    sys.exit(_principal())
