"""Los cuatro sistemas que participan en la saga de alta: inventario, gestor de OLT, RADIUS y ACS.

Cada uno escucha su tema de comandos (`radius.comandos`...), hace o deshace lo que le piden y contesta en
`saga.respuestas`. Son simulados: guardan lo que tienen hecho en `participantes.db`.

Uso:
    python participantes.py                    # los cuatro, en un solo proceso
    python participantes.py --sin acs          # todos menos el ACS (el ACS está «apagado»)
    python participantes.py --solo acs         # solo el ACS (para encenderlo después en otra terminal)
    python participantes.py --falla radius     # RADIUS rechaza el alta: la saga tiene que compensar
    python participantes.py --falla-deshacer gestor_olt --falla radius   # además falla una compensación

Cada comando trae una clave de idempotencia (`OS-77120:3:hacer`). Si la misma clave llega dos veces, el sistema
contesta lo mismo que la primera vez y no lo hace de nuevo.
"""
import argparse
import time

from comun import (NOMBRES, RUTA_PARTICIPANTES, SISTEMAS, T_RESPUESTAS, abrir_bus, conectar, hora,
                   tema_comandos)

ESQUEMA = """
CREATE TABLE IF NOT EXISTS claves (      -- las claves de idempotencia ya vistas y lo que se contestó
    clave     TEXT PRIMARY KEY,
    sistema   TEXT NOT NULL,
    resultado TEXT NOT NULL,
    detalle   TEXT NOT NULL
);
CREATE TABLE IF NOT EXISTS recursos (    -- lo que cada sistema tiene hecho para cada orden
    sistema TEXT NOT NULL,
    orden   TEXT NOT NULL,
    que     TEXT NOT NULL,
    desde   TEXT NOT NULL,
    PRIMARY KEY (sistema, orden)
);
"""

ERRORES = {
    "inventario": "el puerto 6 de NAP-ACA-14 ya está ocupado",
    "gestor_olt": "la OLT-NORTE-1 no responde por la red de gestión",
    "radius": "la línea OLT-NORTE-1 xpon 0/5/3:5 ya tiene una cuenta con otro plan",
    "acs": "la ONT EJMP0002D214 no se conecta al ACS",
}


def main() -> None:
    p = argparse.ArgumentParser(description="Los sistemas que participan en la saga de alta (capítulo 10).")
    p.add_argument("--sin", nargs="*", default=[], choices=SISTEMAS, help="sistemas apagados")
    p.add_argument("--solo", nargs="*", choices=SISTEMAS, help="enciende solo estos")
    p.add_argument("--falla", nargs="*", default=[], choices=SISTEMAS, help="sistemas que rechazan el paso")
    p.add_argument("--falla-deshacer", nargs="*", default=[], choices=SISTEMAS,
                   help="sistemas que no logran deshacer")
    p.add_argument("--demora", type=float, default=0.4, help="segundos que tarda cada sistema en trabajar")
    args = p.parse_args()

    activos = [s for s in (args.solo or SISTEMAS) if s not in args.sin]
    bus = abrir_bus()
    db = conectar(RUTA_PARTICIPANTES)
    db.executescript(ESQUEMA)
    print(f"{hora()} encendidos: {', '.join(NOMBRES[s] for s in activos)}"
          + (f" · apagados: {', '.join(NOMBRES[s] for s in SISTEMAS if s not in activos)}"
             if len(activos) < len(SISTEMAS) else "")
          + (f" · rechazan: {', '.join(NOMBRES[s] for s in args.falla)}" if args.falla else ""), flush=True)

    def atender(sistema: str, c: dict) -> None:
        quien = f"{hora()} [{NOMBRES[sistema]}]"
        previa = db.execute("SELECT * FROM claves WHERE clave = ?", (c["clave"],)).fetchone()
        if previa:
            print(f"{quien} {c['clave']} ya lo había recibido: contesto lo mismo y no lo repito", flush=True)
            resultado, detalle = previa["resultado"], previa["detalle"] + " (repetido)"
        else:
            time.sleep(args.demora)
            hecho = db.execute("SELECT * FROM recursos WHERE sistema = ? AND orden = ?",
                               (sistema, c["orden"])).fetchone()
            if c["accion"] == "hacer" and sistema in args.falla:
                resultado, detalle = "error", ERRORES[sistema]
            elif c["accion"] == "deshacer" and sistema in args.falla_deshacer:
                resultado, detalle = "error", "no pude deshacer: " + ERRORES[sistema]
            elif c["accion"] == "hacer":
                db.execute("INSERT OR REPLACE INTO recursos VALUES (?, ?, ?, ?)",
                           (sistema, c["orden"], c["que"], hora()))
                resultado, detalle = "ok", f"hecho: {c['que']}"
            elif hecho:
                db.execute("DELETE FROM recursos WHERE sistema = ? AND orden = ?", (sistema, c["orden"]))
                resultado, detalle = "ok", f"deshecho: {c['que']}"
            else:
                resultado, detalle = "ok", "no había nada que deshacer"
            db.execute("INSERT INTO claves VALUES (?, ?, ?, ?)", (c["clave"], sistema, resultado, detalle))
            print(f"{quien} {c['orden']} paso {c['paso']} {c['accion']}: {resultado.upper()} - {detalle}",
                  flush=True)
        bus.publicar(T_RESPUESTAS, {"orden": c["orden"], "paso": c["paso"], "accion": c["accion"],
                                    "clave": c["clave"], "sistema": sistema, "resultado": resultado,
                                    "detalle": detalle},
                     clave=c["orden"], correlacion=c["orden"])

    try:
        while True:
            hubo = False
            for sistema in activos:
                for m in bus.leer(tema_comandos(sistema), sistema):
                    hubo = True
                    atender(sistema, m.datos)
                    bus.confirmar(m, sistema)
            if not hubo:
                time.sleep(0.3)
    except KeyboardInterrupt:
        pass
    finally:
        for sistema in activos:
            bus.soltar(sistema, tema_comandos(sistema))
        print(f"{hora()} apagados: {', '.join(NOMBRES[s] for s in activos)}", flush=True)


if __name__ == "__main__":
    main()
