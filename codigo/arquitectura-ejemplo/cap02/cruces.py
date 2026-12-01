"""Cruza la facturación con el gestor de OLT por el identificador de servicio y muestra las diferencias.

1. Servicios activos sin factura: la ONT está encendida y nadie cobra (fuga de ingreso).
2. Facturas sin servicio: se cobra un servicio que la red ya no tiene.
3. ONT sin identificador de servicio: el gestor guardó una dirección (o nada) y el cruce no puede unirlas.
4. El intento de unir por dirección: la misma casa escrita de dos formas no coincide.

Uso: python crear_base.py  y después  python cruces.py
"""
import sqlite3
from pathlib import Path

BASE = Path(__file__).with_name("fibra_ejemplo.db")


def titulo(texto):
    print()
    print(texto)
    print("-" * len(texto))


def tabla(filas, vacio="(ninguna)"):
    if not filas:
        print("  " + vacio)
    for f in filas:
        print("  " + " | ".join("—" if v is None else str(v) for v in f))


def main():
    if not BASE.exists():
        raise SystemExit("Primero corre: python crear_base.py")
    con = sqlite3.connect(BASE)

    titulo("1. Servicios activos en la red sin factura (fuga de ingreso)")
    tabla(con.execute(
        """
        SELECT g.serie, g.puerto, g.id_servicio
        FROM gestor_olt AS g
        LEFT JOIN facturacion AS f ON f.id_servicio = g.id_servicio
        WHERE g.estado = 'activa' AND g.id_servicio IS NOT NULL AND f.cuenta IS NULL
        """
    ).fetchall())

    titulo("2. Facturas activas sin servicio en la red (se cobra lo que no se entrega)")
    tabla(con.execute(
        """
        SELECT f.cuenta, c.nombre, f.id_servicio, f.plan, printf('%.2f', f.cargo_mensual)
        FROM facturacion AS f
        JOIN crm AS c ON c.numero_cliente = f.numero_cliente
        LEFT JOIN gestor_olt AS g ON g.id_servicio = f.id_servicio AND g.estado = 'activa'
        WHERE f.estado IN ('activa', 'suspendida') AND g.serie IS NULL
        """
    ).fetchall())

    titulo("3. ONT activas sin identificador de servicio (el cruce no las puede unir)")
    tabla(con.execute(
        """
        SELECT serie, puerto, direccion_texto
        FROM gestor_olt
        WHERE estado = 'activa' AND id_servicio IS NULL
        """
    ).fetchall())

    titulo("4. Intento de unirlas con el CRM por la dirección escrita")
    filas = con.execute(
        """
        SELECT g.serie, g.direccion_texto, c.nombre
        FROM gestor_olt AS g
        LEFT JOIN crm AS c ON c.direccion = g.direccion_texto
        WHERE g.id_servicio IS NULL AND g.direccion_texto IS NOT NULL
        """
    ).fetchall()
    tabla(filas)
    for serie, texto, nombre in filas:
        if nombre is None:
            print(f"  -> «{texto}» no coincide con ninguna dirección del CRM, aunque la casa existe.")

    total = con.execute(
        """
        SELECT COUNT(*) FROM gestor_olt AS g
        JOIN facturacion AS f ON f.id_servicio = g.id_servicio
        """
    ).fetchone()[0]
    print()
    print(f"Servicios que cruzan bien por id_servicio: {total}")
    con.close()


if __name__ == "__main__":
    main()
