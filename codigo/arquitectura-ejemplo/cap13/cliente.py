"""Carmen Díaz, casa 214 de Las Acacias. No es un sistema: es la persona que empieza el alta y recibe la factura.

python cliente.py            escucha la factura y el cobro (Carmen los recibe por correo)
python cliente.py empezar    Carmen pulsa «Contratar» en la web: Hogar 500 + Voz para la casa 214
"""
import sys
from datetime import date, datetime

from comun import abrir_bus, escuchar, publicar


def recibir(bus, m):
    if m.tema == "factura.emitida":
        print(f"     Carmen: le llega la factura {m.datos['factura']} por US${m.datos['total']:.2f}, "
              f"que vence el {date.fromisoformat(m.datos['vence']):%d/%m} y se paga con el débito automático", flush=True)
    elif m.tema == "pago.recibido":
        print(f"     Carmen: le llega el aviso del débito de US${m.datos['monto']:.2f} a la tarjeta terminada en 7302", flush=True)


if __name__ == "__main__":
    if len(sys.argv) > 1 and sys.argv[1] == "empezar":
        # La web ya consultó la factibilidad y el catálogo mientras Carmen elegía; esto es el clic en «Contratar».
        publicar(abrir_bus(), "cliente", "web.contratar",
                 {"cliente": "Carmen Díaz", "correo": "carmen.diaz@correo.example", "casa": 214,
                  "barrio": "Las Acacias", "plan": "Hogar 500 + Voz", "promocion": "web de diciembre, 25 % por 3 meses",
                  "puerto": "0/5/3", "pago": "débito automático"},
                 datetime(2025, 12, 3, 20, 4), "persona", "Carmen elige el plan y pulsa «Contratar» en la web")
    else:
        escuchar("cliente", ["factura.emitida", "pago.recibido"], recibir)
