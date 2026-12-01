"""Lanza el alta de Carmen (pedido PC-48213, orden OS-77120) por los tres servicios y muestra la traza.

Uso:
    python alta.py                 el orquestador propaga la traza a la activación
    python alta.py --sin-propagar  el orquestador «olvida» la cabecera traceparent

Cada línea es un tramo (span). Se imprime cuando el tramo termina, así que los hijos aparecen
antes que sus padres: lee la salida de abajo hacia arriba para ir de la raíz a las hojas.
"""
import json
import sys
import urllib.request

from servicios import PUERTOS, levantar


def main():
    propagar = "--sin-propagar" not in sys.argv
    servidores = levantar(propagar=propagar)
    print("Tres servicios en 127.0.0.1:", ", ".join(f"{n} {p}" for n, p in PUERTOS.items()))
    print("El orquestador", "propaga" if propagar else "NO propaga", "la traza a la activación.\n")

    pedido = urllib.request.Request(
        f"http://127.0.0.1:{PUERTOS['pedido']}/pedidos",
        data=json.dumps({"pedido": "PC-48213"}).encode(),
        headers={"Content-Type": "application/json"}, method="POST")
    with urllib.request.urlopen(pedido, timeout=15) as r:
        respuesta = json.loads(r.read())

    print("\nRespuesta del pedido:", respuesta["pedido"], "→", respuesta["orden"]["orden"],
          respuesta["orden"]["estado"])
    for srv in servidores:
        srv.shutdown()


if __name__ == "__main__":
    main()
