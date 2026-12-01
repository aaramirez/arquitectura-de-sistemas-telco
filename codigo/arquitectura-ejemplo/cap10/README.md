# Capítulo 10: la saga de alta con compensaciones y la bandeja de excepciones

Práctica del capítulo 10, «Un pedido que cruza seis sistemas: orquestación, sagas y órdenes atascadas». Usa el bus mínimo de `../bus/bus.py`; no hay nada que instalar aparte de Python 3.8 o más nuevo (en macOS y Linux, escribe `python3` donde dice `python`).

La saga es el alta de Carmen Díaz, la orden de servicio `OS-77120`, en cuatro pasos. Cada paso tiene su compensación:

| Paso | Sistema | Hacer | Compensación (deshacer) |
|---|---|---|---|
| 1 | Inventario | reservar el puerto 6 de `NAP-ACA-14` (`0/5/3`, ONT 5) | liberar la reserva |
| 2 | Gestor de OLT | autorizar `EJMP0002D214` en `0/5/3/5` con `acceso-500-250` | desautorizar la ONT |
| 3 | RADIUS | crear la cuenta `OLT-NORTE-1 xpon 0/5/3:5` con `PLAN-500` | borrar la cuenta |
| 4 | ACS | aplicar el perfil `hogar-500-voz` | volver a la configuración de fábrica |

| Archivo | Qué hace |
|---|---|
| `saga.py correr [--plazo 8]` | El orquestador: manda cada paso, espera la respuesta, compensa al revés si un paso falla y deja la orden en la bandeja si un sistema no contesta a tiempo |
| `saga.py alta [OS-77120]` | Pide una alta (publica `orden.alta`) |
| `participantes.py [--sin S] [--solo S] [--falla S] [--falla-deshacer S]` | Los cuatro sistemas simulados, en un proceso. `--sin acs` deja el ACS apagado; `--falla radius` hace que RADIUS rechace el alta |
| `bandeja.py [historia\|recursos\|avisos\|reintentar\|compensar]` | La bandeja de excepciones: qué orden está atascada o fallida, en qué paso y sistema, por qué, y qué hacer |
| `demo.py [1\|2\|3]` | Los tres escenarios de corrido |
| `comun.py` | Los pasos, los temas del bus y dónde se guarda todo |

Se guardan tres archivos en esta carpeta: `bus.db` (el bus), `sagas.db` (el estado de cada saga y su bandeja de salida) y `participantes.db` (lo que cada sistema tiene hecho y las claves de idempotencia que ya vio). Para empezar de cero, bórralos (`demo.py` lo hace solo).

## A mano, con tres terminales

```
python saga.py correr
python participantes.py --sin acs
python saga.py alta
```

La primera línea va en la terminal 1, la segunda en la 2 y la tercera en la 3. Espera unos 10 segundos y mira la bandeja en la terminal 3:

```
python bandeja.py
python bandeja.py recursos
python ../bus/bus.py estado
```

Después, en la terminal 3, enciende el ACS y mira cómo la orden termina sola:

```
python participantes.py --solo acs
```

Prueba también, desde cero, `python participantes.py --falla radius` (las compensaciones) y, con el ACS apagado, `python bandeja.py reintentar OS-77120` y `python bandeja.py compensar OS-77120`.

## De corrido

```
python demo.py
```

## Qué observar

- **Orquestación:** solo `saga.py` sabe el orden de los pasos. Los sistemas no se conocen entre sí: reciben un comando y contestan.
- **Compensación:** cuando RADIUS rechaza, se deshace al revés (primero la OLT, después el puerto). Lo que nunca se hizo (el ACS) no se compensa.
- **Fallout:** con el ACS apagado, la orden queda «atascada» en el paso 4 con su causa, y la saga publica `orden.excepcion`. El comando no se pierde: espera en `acs.comandos` hasta que el ACS vuelve.
- **Idempotencia:** cada comando lleva su clave (`OS-77120:4:hacer`). Si llega dos veces (por un reintento desde la bandeja), el ACS contesta lo mismo y no lo hace de nuevo; la saga ignora la respuesta repetida. Pedir la misma alta dos veces crea una sola saga.
- **Outbox:** el orquestador guarda el estado de la saga y los mensajes que tiene que publicar en la misma transacción de `sagas.db`, y después los publica con un id fijo. Si se cae entre guardar y publicar, al volver publica lo pendiente y el bus no lo duplica.
