# Capítulo 13: el alta de punta a punta con mensajes

Práctica del capítulo [De prospecto a cobro](https://aaramirez.github.io/arquitectura-de-sistemas-telco/13-de-prospecto-a-cobro.html). Usa el bus mínimo de `../bus/bus.py`; no hay nada que instalar aparte de Python 3.8 o más nuevo (en macOS y Linux, escribe `python3` donde dice `python`).

Un proceso por sistema. Cada uno escucha unos temas del bus con su nombre de grupo y publica otros:

| Archivo | Sistema | Escucha | Publica |
|---|---|---|---|
| `cliente.py` | Carmen (no es un sistema) | `factura.emitida`, `pago.recibido` | `web.contratar` (con `empezar`: el clic en «Contratar») |
| `crm.py` | CRM | `web.contratar`, `pedido.completado`, `pago.recibido` | `pedido.solicitado` |
| `pedido.py` | Pedido comercial | `pedido.solicitado`, `servicio.activado` | `pedido.creado`, `pedido.completado` |
| `orquestador.py` | Gestor de órdenes y orquestador | `pedido.creado`, `visita.terminada`, `activacion.terminada` | `visita.solicitada`, `activacion.solicitada`, `servicio.activado` |
| `fsm.py` | FSM | `visita.solicitada` | `visita.terminada` |
| `activacion.py` | Activación (OLT, RADIUS y ACS) | `activacion.solicitada` | `activacion.terminada` |
| `facturacion.py` | Facturación (ciclo del 8) | `pedido.completado`, `pago.recibido` | `factura.emitida` |
| `pagos.py` | Pagos y cobranza | `factura.emitida` | `pago.recibido` (el débito automático del vencimiento) |
| `secuencia.py` | — | lee el registro del bus | `alta.mmd`, el diagrama de secuencia en Mermaid |
| `demo.py` | — | arranca todo, espera el pago y llama a `secuencia.py` | |

Cada mensaje lleva la hora simulada del calendario de Fibra Ejemplo (`hora`) y qué hizo esperar al pedido desde el mensaje anterior (`espera`: un sistema, una persona o el calendario). Así un alta que en la vida dura casi tres semanas, del clic en «Contratar» el miércoles 3 de diciembre al débito del martes 23, corre en unos diez segundos.

## De corrido

```
python demo.py
python demo.py --sin fsm
```

La primera corre el alta completa y muestra el diagrama y cuánto tiempo pasó el pedido esperando a personas (la cita: un día y medio), al calendario (el cierre del ciclo del 8 y el vencimiento del 23: casi dieciocho días) y a los sistemas (unos minutos). La segunda deja el FSM apagado: el pedido se queda en `visita.solicitada`, guardado en el bus.

Copia el contenido de `alta.mmd` en [mermaid.live](https://mermaid.live) para ver el diagrama dibujado.

## A mano, con varias terminales

Abre una terminal por sistema en esta carpeta y corre en cada una `python crm.py`, `python pedido.py`, `python orquestador.py`, `python fsm.py`, `python activacion.py`, `python facturacion.py`, `python pagos.py` y `python cliente.py`. En otra terminal:

```
python cliente.py empezar
python ../bus/bus.py estado
python secuencia.py
```

Prueba a cerrar el FSM con Ctrl+C antes de empezar, mira con `bus.py estado` que `visita.solicitada` queda pendiente y vuelve a abrirlo: lee lo que lo esperaba y el alta sigue.

Para empezar de cero, borra `bus.db`, `bus.db-wal` y `bus.db-shm` (`demo.py` lo hace solo).
