"""La facturación: abre la cuenta desde el día de activación, emite la primera factura con prorrateo al cierre del
ciclo (el día 1) y registra el pago."""
import calendar
from datetime import datetime

from comun import escuchar, hora, mas, publicar

ABONO = 100.0  # abono mensual de ejemplo, en unidades: lo que importa es la proporción


def recibir(bus, m):
    if m.tema == "pedido.completado":
        desde = datetime.fromisoformat(m.datos["activo_desde"])
        dias_mes = calendar.monthrange(desde.year, desde.month)[1]
        dias = dias_mes - desde.day + 1
        monto = round(ABONO * dias / dias_mes, 2)
        print(f"     facturación: cuenta abierta desde el {desde:%d/%m} · prorrateo de {dias} de {dias_mes} días")
        cierre = datetime(desde.year + (desde.month == 12), desde.month % 12 + 1, 1, 8, 0)
        publicar(bus, "facturacion", "factura.emitida",
                 {"factura": "F-48214-01", "monto": monto, "dias": dias, "dias_mes": dias_mes, "abono": ABONO},
                 cierre, "calendario", "el cierre del ciclo, el día 1")
    elif m.tema == "pago.realizado":
        publicar(bus, "facturacion", "pago.recibido", {"factura": m.datos["factura"], "saldo": 0},
                 mas(hora(m), seconds=5))


if __name__ == "__main__":
    escuchar("facturacion", ["pedido.completado", "pago.realizado"], recibir)
