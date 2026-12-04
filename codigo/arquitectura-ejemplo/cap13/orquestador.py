"""El gestor de órdenes y el orquestador: crea la orden OS-77120, pide la visita, ordena la activación cuando la
visita termina y avisa que el servicio quedó activo."""
from comun import ORDEN, escuchar, hora, mas, publicar


def recibir(bus, m):
    if m.tema == "pedido.creado":
        print(f"     orquestador: orden {ORDEN} (acceso-500-250 y hogar-500-voz) · IP 100.64.12.142 anotada")
        publicar(bus, "orquestador", "visita.solicitada",
                 {"orden": ORDEN, "trabajo": "instalar", "casa": 214, "ventana": "viernes 9:00 a 12:00"},
                 mas(hora(m), seconds=20))
    elif m.tema == "visita.terminada":
        publicar(bus, "orquestador", "activacion.solicitada",
                 {"orden": ORDEN, "serie": m.datos["serie"], "posicion": "0/5/3/5", "plan": "PLAN-500"},
                 mas(hora(m), seconds=10))
    elif m.tema == "activacion.terminada":
        publicar(bus, "orquestador", "servicio.activado", {"orden": ORDEN, "verificada": True},
                 mas(hora(m), seconds=15))


if __name__ == "__main__":
    escuchar("orquestador", ["pedido.creado", "visita.terminada", "activacion.terminada"], recibir)
