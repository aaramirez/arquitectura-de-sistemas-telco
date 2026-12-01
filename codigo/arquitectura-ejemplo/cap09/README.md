# Capítulo 9: publicar `pedido.creado` y tres consumidores

Práctica del capítulo 9, «Cómo se hablan los sistemas: APIs, eventos y buses». Usa el bus mínimo de `../bus/bus.py`; no hay nada que instalar aparte de Python 3.8 o más nuevo (en macOS y Linux, escribe `python3` donde dice `python`).

| Archivo | Qué hace |
|---|---|
| `publicar_pedido.py [carmen\|casa219\|elena]` | El pedido comercial publica `pedido.creado` (por omisión, el alta de Carmen Díaz, `PC-48213`) |
| `consumidor.py facturacion\|ordenes\|crm` | Un sistema que escucha el tema con su propio grupo y dice qué haría |
| `demo.py` | Todo de corrido: tres consumidores en procesos separados, un CRM que se cae y vuelve |
| `comun.py` | Dónde está el bus (`bus.db` en esta carpeta) |

## A mano, con cuatro terminales

Abre cuatro terminales en esta carpeta. En tres de ellas, un consumidor en cada una:

```
python consumidor.py facturacion
python consumidor.py ordenes
python consumidor.py crm
```

En la cuarta, publica y mira:

```
python publicar_pedido.py
python ../bus/bus.py estado
```

Ahora apaga el CRM con Ctrl+C, publica dos pedidos más (`python publicar_pedido.py casa219` y `python publicar_pedido.py elena`), mira `python ../bus/bus.py estado` (el grupo `crm` tiene 2 pendientes) y vuelve a encender el CRM: recibe los dos, en orden.

## De corrido

```
python demo.py
```

Para empezar de cero, borra `bus.db`, `bus.db-wal` y `bus.db-shm`.

## Qué observar

- `publicar_pedido.py` termina enseguida: no espera a nadie ni sabe quién escucha.
- Cada consumidor recibe **el mismo** mensaje y hace algo distinto con él.
- Con el CRM apagado, el bus guarda su posición; al volver, el CRM recibe lo que se publicó mientras tanto, con cuánto esperó.
- Como en el mapa completo de Fibra Ejemplo, quien escucha el pedido por el lado de la operación es el gestor de órdenes, que crea la orden de servicio y se la pasa al orquestador.
