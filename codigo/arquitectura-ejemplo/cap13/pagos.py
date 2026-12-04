"""Pagos y cobranza: el día del vencimiento cobra el débito automático con la tarjeta de Carmen, avisa que el pago
entró y, la noche siguiente, pasa la conciliación al ERP (el ERP no se simula: aquí solo se anuncia)."""
from datetime import date, datetime, timedelta

from comun import escuchar, publicar


def recibir(bus, m):
    d = m.datos
    vence = date.fromisoformat(d["vence"])
    debito = datetime(vence.year, vence.month, vence.day, 6, 0)  # el lote de débitos automáticos del día
    print(f"     pagos: {d['factura']} entra al lote de débitos del {vence:%d/%m} (tarjeta terminada en 7302)")
    publicar(bus, "pagos", "pago.recibido",
             {"factura": d["factura"], "cuenta": d["cuenta"], "monto": d["total"], "medio": "débito automático"},
             debito, "calendario", "el vencimiento, 15 días después del cierre")
    print(f"     pagos: la conciliación del {vence + timedelta(days=1):%d/%m} pasa el cobro al ERP (lote nocturno)", flush=True)


if __name__ == "__main__":
    escuchar("pagos", ["factura.emitida"], recibir)
