"""El pedido comercial: crea PC-48213, avisa que se creó y, cuando el servicio queda activo, lo da por completado."""
from comun import ORDEN, PEDIDO, escuchar, hora, mas, publicar


def recibir(bus, m):
    if m.tema == "pedido.solicitado":
        publicar(bus, "pedido", "pedido.creado", {"pedido": PEDIDO, "plan": m.datos["plan"], "casa": 214},
                 mas(hora(m), seconds=20))  # aceptado a las 20:05
    elif m.tema == "servicio.activado":
        publicar(bus, "pedido", "pedido.completado",
                 {"pedido": PEDIDO, "orden": ORDEN, "plan": "Hogar 500 + Voz", "activo_desde": m.datos["hora"]},
                 mas(hora(m), seconds=2))


if __name__ == "__main__":
    escuchar("pedido", ["pedido.solicitado", "servicio.activado"], recibir)
