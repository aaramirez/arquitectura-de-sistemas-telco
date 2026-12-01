"""El pedido comercial avisa que se creó un pedido: publica `pedido.creado` en el bus.

Uso:
    python publicar_pedido.py            # el pedido de Carmen Díaz (PC-48213)
    python publicar_pedido.py casa219    # el pedido de la casa 219 que vendió Andrés en la tienda
    python publicar_pedido.py elena      # el cambio de plan de Elena (200 -> 500)

El emisor no sabe quién escucha: solo escribe en el tema. Corre `python consumidor.py ...` en otras terminales.
"""
import sys

from comun import abrir_bus

PEDIDOS = {
    "carmen": {
        "pedido": "PC-48213", "cliente": "Carmen Díaz", "direccion": "Las Acacias, casa 214",
        "productos": ["Hogar 500", "+ Voz"], "canal": "WhatsApp (Contacto Uno)", "tipo_pedido": "alta",
    },
    "casa219": {
        "pedido": "PC-48216", "cliente": "Casa 219", "direccion": "Las Acacias, casa 219",
        "productos": ["Hogar 200"], "canal": "Tienda (Andrés)", "tipo_pedido": "alta",
    },
    "elena": {
        "pedido": "PC-51455", "cliente": "Elena Paredes", "direccion": "Calle Los Sauces, casa 14",
        "productos": ["Hogar 500"], "canal": "App", "tipo_pedido": "cambio de plan (Hogar 200 -> Hogar 500)",
    },
}


def main() -> None:
    quien = sys.argv[1] if len(sys.argv) > 1 else "carmen"
    if quien not in PEDIDOS:
        sys.exit(f"elige uno de: {', '.join(PEDIDOS)}")
    datos = {"evento": "pedido.creado", "version": 1, **PEDIDOS[quien]}
    bus = abrir_bus()
    m = bus.publicar("pedido.creado", datos, clave=datos["pedido"], correlacion=datos["pedido"])
    print(f"Pedido publicó {datos['pedido']} en pedido.creado (posición {m.posicion}, id {m.id[:8]}).")
    print("El pedido no sabe quién lo va a leer: ya terminó su trabajo.")


if __name__ == "__main__":
    main()
