"""La facturación: abre la cuenta desde el día de activación, emite la primera factura al cierre del ciclo (el día 8),
con el prorrateo de los días que faltaban para el cierre y el mes siguiente por adelantado, y registra el cobro."""
from datetime import datetime, timedelta

from comun import escuchar, publicar

PRECIO = 52.00       # Hogar 500 + Voz, con el impuesto del 15 % incluido
PROMO = 0.25         # promoción web de diciembre: 25 % durante tres meses
INSTALACION = 40.00  # se cobra y se bonifica: por la web es gratis
CORTE = 8            # Carmen está en el ciclo del 8 (los cortes son los días 1, 8, 15 y 22)


def corte_siguiente(d: datetime) -> datetime:
    """El primer corte después del día de activación: el 8 de este mes o el 8 del mes siguiente."""
    if d.day < CORTE:
        return datetime(d.year, d.month, CORTE)
    return datetime(d.year + (d.month == 12), d.month % 12 + 1, CORTE)


def corte_anterior(c: datetime) -> datetime:
    return datetime(c.year - (c.month == 1), (c.month - 2) % 12 + 1, CORTE)


def recibir(bus, m):
    if m.tema == "pedido.completado":
        desde = datetime.fromisoformat(m.datos["activo_desde"])
        cierre = corte_siguiente(desde)
        dias_ciclo = (cierre - corte_anterior(cierre)).days
        dias = (cierre.date() - desde.date()).days
        prorrateo = round(PRECIO * dias / dias_ciclo, 2)
        promocion = round(-PROMO * (prorrateo + PRECIO), 2)
        total = round(prorrateo + PRECIO + promocion + INSTALACION - INSTALACION, 2)
        impuesto = round(total - total / 1.15, 2)
        vence = cierre + timedelta(days=15)
        print(f"     facturación: cuenta CF-48214 abierta desde el {desde:%d/%m} · ciclo del {CORTE}")
        print(f"     facturación: {dias} de {dias_ciclo} días {prorrateo:.2f} · mes adelantado {PRECIO:.2f} · "
              f"promoción {promocion:.2f} · instalación {INSTALACION:.2f} y bonificación {-INSTALACION:.2f}")
        print(f"     facturación: FAC-0104821 por {total:.2f} (impuesto incluido {impuesto:.2f}), vence el {vence:%d/%m}")
        publicar(bus, "facturacion", "factura.emitida",
                 {"factura": "FAC-0104821", "cuenta": "CF-48214", "total": total, "impuesto": impuesto,
                  "dias": dias, "dias_ciclo": dias_ciclo, "vence": vence.date().isoformat(), "pago": "débito automático"},
                 cierre.replace(hour=2), "calendario", f"el cierre del ciclo del {CORTE}")
    elif m.tema == "pago.recibido":
        print(f"     facturación: {m.datos['factura']} pagada · saldo de CF-48214 en cero")


if __name__ == "__main__":
    escuchar("facturacion", ["pedido.completado", "pago.recibido"], recibir)
