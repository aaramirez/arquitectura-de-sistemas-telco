"""Carmen Díaz, casa 214 de Las Acacias. No es un sistema: es la persona que empieza el alta y paga la factura.

python cliente.py            escucha la factura y la paga (como Carmen desde la app)
python cliente.py empezar    Carmen escribe por WhatsApp: quiere fibra en la casa 214
"""
import sys
from datetime import datetime

from comun import abrir_bus, escuchar, hora, mas, publicar


def pagar(bus, m):
    # Carmen ve la factura el día 1 y la paga dos días después, desde la app
    publicar(bus, "cliente", "pago.realizado", {"factura": m.datos["factura"], "monto": m.datos["monto"]},
             mas(hora(m), days=2, hours=10, minutes=30), "persona", "Carmen paga la factura desde la app")


if __name__ == "__main__":
    if len(sys.argv) > 1 and sys.argv[1] == "empezar":
        publicar(abrir_bus(), "cliente", "cliente.mensaje",
                 {"cliente": "Carmen Díaz", "casa": 214, "barrio": "Las Acacias", "quiere": "fibra"},
                 datetime(2026, 3, 3, 20, 0), "persona", "Carmen escribe por WhatsApp")
    else:
        escuchar("cliente", ["factura.emitida"], pagar)
