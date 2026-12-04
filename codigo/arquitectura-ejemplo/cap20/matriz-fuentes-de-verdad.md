# Matriz de fuentes de verdad de Fibra Ejemplo

Un dato, un dueño (★). Los demás sistemas lo consultan (◇) o guardan una referencia, nunca su propia versión. El identificador es el que cruza los sistemas; el ejemplo es el de Carmen Díaz (casa 214 de Las Acacias).

Regla de la plantilla: la columna «Dueño» lleva **un solo sistema**. `revisar.py` lo comprueba.

| Dato | Dueño ★ | Identificador (Carmen) | Lo consultan ◇ | Cómo se enteran | Copias |
|---|---|---|---|---|---|
| Cliente y contacto | CRM | número de cliente 48214 | Facturación, Contacto Uno, Sistema de tickets | API | Lago (cada noche) |
| Dirección normalizada | GIS de planta | casa 214 → `NAP-ACA-14` | Factibilidad, CRM, FSM | API | Lago |
| Oferta y precio | Catálogo de productos | Hogar 500 + Voz | CRM, Pedido comercial, Facturación, Factibilidad | API | — |
| Pedido y productos contratados | Pedido comercial | `PC-48213` | CRM, Facturación, Gestor de órdenes | Evento `pedido.creado` | Lago |
| Orden de servicio | Gestor de órdenes | `OS-77120` | Orquestador, FSM, Pagos y cobranza | API y evento | Lago |
| Servicio instalado y sus recursos | Inventario de red | `0/5/3/5` de `OLT-NORTE-1`, puerto 6 de `NAP-ACA-14` | Factibilidad, Orquestador, Gestión de servicio, Gestor de OLT | API | Lago |
| Dirección IP | IPAM | `100.64.12.142` | RADIUS, Orquestador | API | — |
| Configuración del equipo de casa | ACS | serie `EJMP0002D214` | Sistema de tickets, Pasarela de APIs | API | — |
| Configuración de la OLT y potencias leídas | Gestor de OLT | `0/5/3/5`, −21,4 dBm | Sistema de tickets, NMS, Inventario de red | API | — |
| Cuenta de acceso, perfil y sesiones | RADIUS | `OLT-NORTE-1 xpon 0/5/3:5`, `PLAN-500` | Sistema de tickets, Mediación | RADIUS y lote | Lago (cada hora) |
| Cuenta de facturación, facturas y saldo | Facturación | la cuenta de Carmen | CRM, Pagos y cobranza, Pasarela de APIs | API y evento | Lago (al cerrar el ciclo) |
| Pagos y mora | Pagos y cobranza | el pago de la primera factura | Facturación, ERP, Gestor de órdenes | Evento `pago.recibido` y lote | Lago |
| Visita y evidencias | FSM | la cita del viernes 5, de 9 a 12, de `OS-77120` | Gestor de órdenes, Sistema de tickets, ERP | Evento | — |
| Ticket y causa del cierre | Sistema de tickets | el ticket de la luz roja | CRM, Facturación | Evento | Lago |
| Contabilidad y stock de bodega | ERP | la ONT `EJMP0002D214` en el stock | Facturación, FSM | Lote | Lago |

<!-- TODO: agrega lo que traen el proyecto (Los Pinos, el tercer barrio, la televisión y la voz):
     ¿quién es dueño del canal de TV contratado?, ¿y del número de teléfono? -->
