# Capítulo 02: de quién es cada dato (cruces en SQLite)

Tres tablas que imitan el CRM, la facturación y el gestor de OLT de Fibra Ejemplo, con identificadores cruzados, y las consultas que encuentran sus diferencias. Solo hace falta Python 3.8 o más nuevo: `sqlite3` viene con Python.

| Archivo | Qué hace |
|---|---|
| `crear_base.py` | Crea `fibra_ejemplo.db` con las tablas `crm`, `facturacion` y `gestor_olt` (y algunas diferencias sembradas) |
| `cruces.py` | Cruza las tablas por `id_servicio` y lista servicios activos sin factura, facturas sin servicio y ONT sin identificador |

## Cómo se corre

```
python crear_base.py
python cruces.py
```

En macOS y Linux, escribe `python3`. Para empezar de cero, borra `fibra_ejemplo.db`.

## Qué mirar

- La consulta 1 encuentra la ONT `EJMP0002D221` (casa 221) encendida y sin factura: una fuga de ingreso.
- La consulta 2 encuentra a Nora Vidal (casa 203), que se dio de baja en la red y se le sigue cobrando, y también a Ana Torres (casa 52), que sí tiene servicio: aparece porque el gestor guardó su ONT con la dirección y no con el `id_servicio`. Es un falso positivo.
- La consulta 4 intenta unir por la dirección y no lo logra: «Acacias mz 4 cs 52» y «Casa 52, manzana 4, Las Acacias» son la misma casa para una persona, pero no para una consulta.
- Prueba a corregir la fila de Ana en `crear_base.py` (pon `"SRV-48052-01"` en su `id_servicio`), vuelve a crear la base y corre los cruces otra vez.

Los nombres, casas, series y puertos son los de los ejemplos de Fibra Ejemplo; los precios son de ejemplo.
