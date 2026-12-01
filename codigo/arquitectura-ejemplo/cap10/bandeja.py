"""La bandeja de excepciones (fallout): las órdenes que necesitan a una persona, y lo que esa persona puede hacer.

Uso:
    python bandeja.py                       # órdenes atascadas o fallidas: paso, sistema, causa y qué hacer
    python bandeja.py --todas               # todas las sagas, también las completas
    python bandeja.py historia OS-77120     # todo lo que pasó con una orden
    python bandeja.py recursos              # qué quedó hecho en cada sistema (inventario, OLT, RADIUS, ACS)
    python bandeja.py avisos                # los eventos orden.excepcion que publicó la saga en el bus
    python bandeja.py reintentar OS-77120   # vuelve a mandar el paso pendiente (con la misma clave)
    python bandeja.py compensar OS-77120    # deshace todo lo hecho, incluido el paso sin respuesta
"""
import argparse
import json

from comun import (NOMBRES, PASOS, RUTA_PARTICIPANTES, RUTA_SAGAS, T_BANDEJA, T_EXCEPCION, abrir_bus,
                   conectar)

QUE_HACER = {
    "atascada": "esperar a que vuelva el sistema, reintentar el paso o compensar y avisar a la clienta",
    "fallida y compensada": "revisar la causa en el sistema que falló y llamar a la clienta para reagendar",
    "compensación atascada": "deshacer a mano en el sistema que no pudo y revisar los demás",
    "compensando": "esperar: la saga está deshaciendo los pasos hechos",
}


def sagas(todas: bool) -> list:
    if not RUTA_SAGAS.exists():
        return []
    db = conectar(RUTA_SAGAS)
    filas = db.execute("SELECT * FROM sagas ORDER BY creada").fetchall()
    return [f for f in filas if todas or f["estado"] in QUE_HACER]


def listar(todas: bool) -> None:
    filas = sagas(todas)
    if not filas:
        print("La bandeja está vacía." if not todas else "No hay sagas todavía.")
        return
    print(f"{'orden':<10}{'estado':<24}{'paso':<6}{'sistema':<15}causa")
    for f in filas:
        sistema = NOMBRES[PASOS[f["paso"]]["sistema"]]
        causa = f["motivo"] or ""
        if f["estado"] == "atascada":
            causa = f"sin respuesta de {sistema}"
        print(f"{f['orden']:<10}{f['estado']:<24}{f['paso'] + 1:<6}{sistema:<15}{causa}")
        if f["estado"] in QUE_HACER:
            print(f"{'':<10}qué hacer: {QUE_HACER[f['estado']]}")


def historia(orden: str) -> None:
    for f in sagas(True):
        if f["orden"] == orden:
            print(f"{orden}: {f['estado']}")
            for linea in json.loads(f["historial"]):
                print("  " + linea)
            return
    print(f"No hay saga para {orden}.")


def recursos() -> None:
    if not RUTA_PARTICIPANTES.exists():
        print("Los sistemas todavía no hicieron nada.")
        return
    db = conectar(RUTA_PARTICIPANTES)
    filas = db.execute("SELECT * FROM recursos ORDER BY orden, sistema").fetchall()
    if not filas:
        print("No quedó nada hecho en ningún sistema.")
    for f in filas:
        print(f"{f['orden']}  {NOMBRES[f['sistema']]:<14} {f['que']} (desde {f['desde']})")


def main() -> None:
    p = argparse.ArgumentParser(description="Bandeja de excepciones de la saga de alta (capítulo 10).")
    p.add_argument("--todas", action="store_true")
    sub = p.add_subparsers(dest="orden")
    for nombre in ("historia", "reintentar", "compensar"):
        sub.add_parser(nombre).add_argument("os")
    sub.add_parser("recursos")
    sub.add_parser("avisos")
    args = p.parse_args()

    if args.orden is None:
        listar(args.todas)
    elif args.orden == "historia":
        historia(args.os)
    elif args.orden == "recursos":
        recursos()
    elif args.orden == "avisos":
        for m in abrir_bus().historial(T_EXCEPCION):
            print(f"#{m.posicion} {m.fecha[11:19]} {m.datos['orden']}: {m.datos['tipo']} en el paso "
                  f"{m.datos['paso']} ({NOMBRES[m.datos['sistema']]}): {m.datos['causa']}")
    else:
        abrir_bus().publicar(T_BANDEJA, {"orden": args.os, "accion": args.orden}, clave=args.os,
                             correlacion=args.os)
        print(f"Pedido a la saga: {args.orden} {args.os}. Mira la terminal del orquestador.")


if __name__ == "__main__":
    main()
