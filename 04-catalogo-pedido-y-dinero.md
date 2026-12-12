---
titulo: "Lo que se vende y lo que se cobra: catálogo, pedido, facturación y finanzas"
curso: "Arquitectura de los sistemas de un telco: qué hace cada uno y cómo se hablan"
posicion: "Capítulo 04 de 20"
url: https://aaramirez.github.io/arquitectura-de-sistemas-telco/04-catalogo-pedido-y-dinero.html
autor: "Alexander A. Ramírez M."
licencia: "CC BY-SA 4.0 (https://creativecommons.org/licenses/by-sa/4.0/deed.es)"
---

# Lo que se vende y lo que se cobra: catálogo, pedido, facturación y finanzas

*Entre el plan que Carmen elige y el asiento que registra el contador hay seis sistemas, cada uno con una frontera clara. Este capítulo presenta la ficha del catálogo, el pedido, la mediación, la facturación, los pagos y el ERP, y muestra qué se rompe cuando se mezclan.*

> Versión en Markdown de la página, para leerla con un asistente de IA. Los laboratorios y diagramas interactivos están en https://aaramirez.github.io/arquitectura-de-sistemas-telco/04-catalogo-pedido-y-dinero.html.

Es fin de mes en Fibra Ejemplo y el área de finanzas no cierra. La facturación dice que en noviembre se facturaron ingresos por un monto; el ERP, donde se lleva la contabilidad, registra otro. La diferencia no es grande, pero **Fernando** quiere saber de dónde sale antes de firmar el cierre. **Silvana Ocampo** sigue el rastro y encuentra tres causas, una en cada frontera: un plan promocional que alguien creó directamente en la facturación y que el catálogo no conocía; un lote de pagos de un banco que llegó al ERP pero no a pagos y cobranza; y unos cargos por llamadas que la mediación tarificó dos veces.

Ninguno de los tres sistemas estaba «mal». Cada uno hizo algo que le correspondía a otro. Este capítulo presenta la familia del dinero: el **catálogo**, que dice qué se vende; el **pedido**, que guarda qué pidió cada cliente; la **mediación**, que cuenta el uso; la **facturación**, que calcula qué se debe; **pagos y cobranza**, que recibe el dinero y persigue la mora; y el **ERP**, que registra qué pasó con el dinero en la empresa. En el mapa son siete cajas de la capa de negocio, junto al CRM del capítulo 3.

*Diagrama: **Del restaurante al operador.** Arriba, cinco momentos de una cena en fila, de izquierda a derecha: el menú, la comanda, la cuenta, la caja y la contabilidad del restaurante. Abajo, debajo de cada uno, el sistema de Fibra Ejemplo que cumple el mismo papel, con el color del negocio: catálogo («qué se vende»), pedido («qué se pidió»), facturación («qué se debe»), pagos y cobranza («qué se cobró») y ERP («qué pasó con el dinero»). Entre la comanda y la cuenta, una caja más pequeña: la mediación, que en el restaurante sería contar las copas que se sirvieron. Flechas de izquierda a derecha unen los cinco sistemas con el dato que cruza: oferta, pedido, cargos, factura, pago y asiento.* ([ver el diagrama](https://aaramirez.github.io/arquitectura-de-sistemas-telco/04-catalogo-pedido-y-dinero.html#04-diagrama-1))

## La analogía del restaurante

> **Imagínalo así.** En un restaurante, el **menú** dice qué se puede pedir y a qué precio; lo escribe el dueño y no lo cambia el mozo. La **comanda** dice qué pidió la mesa 7: dos platos del día y una botella de agua. La **cuenta** suma lo que se sirvió, con los descuentos y la propina. La **caja** recibe el pago, en efectivo o con tarjeta, y al cerrar el día cuadra lo cobrado con lo que dice el banco. Y la **contabilidad** registra los ingresos del mes, las compras de verduras, los sueldos y los impuestos. Si el mozo inventa un precio que no está en el menú, la cuenta no cuadra; si la caja cobra una mesa que no comió, alguien reclama; si el contador anota ventas que la caja no recibió, el balance miente.

Fibra Ejemplo tiene los mismos cinco momentos, y cada uno tiene su sistema dueño. El menú es el catálogo; la comanda, el pedido comercial; la cuenta, la facturación; la caja, pagos y cobranza; la contabilidad, el ERP. Y hay un sexto, que en un restaurante casi no se ve: la **mediación**, que cuenta lo que se consumió cuando el precio depende del uso, como los minutos de la línea de voz. La regla del capítulo cabe en una línea: **el catálogo dice qué se vende, el pedido qué se pidió, la facturación qué se debe y el ERP qué pasó con el dinero**.

## Ficha del catálogo de productos

El **catálogo de productos** (*product catalog*) es el dueño de «qué se vende». Ahí viven los planes de Fibra Ejemplo, «Hogar 200», «Hogar 500» y «Hogar 1000», los adicionales («+ Voz», la televisión) y los paquetes que los combinan. Cada cosa que se puede vender se llama una **oferta de producto** (*product offering*): «Hogar 500 + Voz» es una oferta, con su precio, sus condiciones y las zonas donde se puede vender.

Detrás de cada oferta hay dos descripciones que conviene distinguir. La comercial, que es la que ve el cliente: nombre, precio mensual, permanencia, promoción. Y la técnica, que es la que necesita la operación: qué **servicios** lleva la oferta y con qué parámetros. «Hogar 500» lleva un acceso de 500/250 Mbps, que en la red se traduce en la política `PLAN-500` del BNG y el perfil `acceso-500-250` de la OLT. El capítulo 2 ya mostró por qué esa traducción vive aquí: si cada sistema la guardara por su cuenta, el perfil de velocidad tendría tres dueños.

**Catálogo de productos**

- **Qué hace:** define ofertas, precios y paquetes; dice qué se puede vender en cada zona; describe qué servicios técnicos lleva cada plan.
- **Qué no hace:** no sabe quién compró qué (eso es del pedido); no cobra (la facturación aplica sus precios).
- **★ Dueño de:** las ofertas y los precios; las reglas de **elegibilidad** (*eligibility*, quién puede comprar qué y dónde) y los paquetes.
- **Con quién habla:** el CRM, el pedido, la facturación, la pasarela de APIs y la factibilidad.
- **Quién lo usa:** producto y marketing, que lo administran; ventas, que lo consulta.
- **Ejemplos del mercado:** los módulos de catálogo de las suites BSS (Amdocs, Ericsson, Netcracker) y el módulo de productos de Odoo.
- **A fondo en:** el curso [BSS](https://aaramirez.github.io/bss/temario.html), capítulo 4, «El catálogo».

La regla de oro del catálogo es que **un plan nuevo se crea solo aquí**. La promoción del caso del principio, creada directamente en la facturación, cobraba bien, pero la web no la mostraba, la app no la reconocía como plan válido para un cambio y el orquestador no sabía qué perfil técnico aplicarle. En el catálogo de funciones del curso, «definir un plan nuevo y su precio» tiene un dueño, el catálogo, y tres sistemas que solo lo consultan: el pedido, la facturación y el CRM.

*Diagrama: **Qué hay dentro de una oferta del catálogo.** En el centro, la oferta «Hogar 500 + Voz» (★ catálogo). A la izquierda, su cara comercial: precio mensual de ejemplo de US$ 52,00 (Hogar 500 a US$ 45,00 más Voz a US$ 7,00), sin permanencia, vendible en zonas con cobertura de fibra. A la derecha, su cara técnica: dos especificaciones de servicio, el acceso a Internet de 500/250 Mbps (que la red traduce en `PLAN-500` en el BNG y `acceso-500-250` en la OLT) y la línea de voz (perfil `hogar-500-voz` en el ACS). Abajo, quién lee cada cara: el CRM, la web y el pedido leen la comercial (◇); la facturación lee el precio (◇); el orquestador lee la técnica (◇).* ([ver el diagrama](https://aaramirez.github.io/arquitectura-de-sistemas-telco/04-catalogo-pedido-y-dinero.html#04-diagrama-2))

## Ficha del pedido comercial

El **pedido comercial** (*product order*) es la comanda: guarda lo que pidió cada cliente, en qué estado está y cuándo pasa a la operación. El de Carmen es el `PC-48213`: «Hogar 500 + Voz» para la casa 214. Cuando el pedido se completa, deja algo más que un registro histórico: el **producto contratado** (*product inventory*), la lista de lo que cada cliente tiene hoy. Es ahí donde la facturación, el CRM y RADIUS miran qué plan tiene Carmen.

El pedido es un sistema de frontera, el primero que encuentras en el mapa. Nace en el negocio y termina en la operación. Su trabajo no es configurar la red, sino **decidir que algo hay que hacer** y avisarle al gestor de órdenes, que lo convierte en la orden de servicio `OS-77120`. Mientras la operación trabaja, el pedido espera y va cambiando de estado: confirmado, en curso, completado. Si la operación falla, el pedido no queda «a medias» en silencio: pasa a un estado de error que alguien atiende.

**Pedido comercial**

- **Qué hace:** registra altas, cambios de plan, traslados y bajas; lleva el estado de cada pedido; guarda los productos contratados.
- **Qué no hace:** no configura nada en la red (le pasa la orden al gestor de órdenes); no emite facturas.
- **★ Dueño de:** los pedidos comerciales; los productos contratados por cada cliente.
- **Con quién habla:** el CRM, el catálogo, el gestor de órdenes, la facturación, la pasarela de APIs y el bus de eventos.
- **Quién lo usa:** ventas, atención y el back office comercial.
- **Ejemplos del mercado:** los módulos de pedidos de las suites BSS y el módulo de ventas de Odoo.
- **A fondo en:** el curso [BSS](https://aaramirez.github.io/bss/temario.html), capítulo 5, «El pedido».

*Diagrama: **La vida del pedido `PC-48213`.** Una fila de estados de izquierda a derecha, en el color del negocio: borrador, confirmado, en curso y completado. Debajo de cada flecha, lo que provoca el cambio: el contrato firmado (de borrador a confirmado); el evento `pedido.creado` que escucha el gestor de órdenes y la orden `OS-77120` (de confirmado a en curso); el evento `servicio.activado` que vuelve de la operación (de en curso a completado). Del estado «en curso» salen dos caminos más, hacia abajo: fallido (si la orden no se pudo cumplir, con una persona que lo atiende) y cancelado (si el cliente se arrepiente antes de la visita). Al llegar a completado, dos flechas discontinuas salen hacia la facturación («abrir la facturación desde el día de activación») y hacia el CRM («historia actualizada»), y el plan queda como producto contratado (★).* ([ver el diagrama](https://aaramirez.github.io/arquitectura-de-sistemas-telco/04-catalogo-pedido-y-dinero.html#04-diagrama-3))

## Ficha de la mediación y la tarificación

Casi todo lo que vende Fibra Ejemplo tiene precio fijo: «Hogar 500» cuesta lo mismo navegues mucho o poco. Pero hay excepciones: las llamadas de la línea de voz a celulares o al exterior, que se cobran por minuto, y, en otros operadores, los datos móviles o los servicios por consumo. Para todo eso hace falta contar el uso y ponerle precio. Eso hace la **mediación** (*mediation*) junto con la **tarificación** (*rating*).

La mediación recoge los registros de uso que generan los equipos de la red: los **CDR** (*Call Detail Records*, registros de detalle de llamada) de la plataforma de voz, y los registros de **contabilidad** (*accounting*) que RADIUS guarda de cada sesión de Internet, con su inicio, su fin y cuántos datos pasaron. Los limpia (quita duplicados, descarta los incompletos, une los que llegaron partidos), los relaciona con el cliente correcto y la tarificación les pone precio con las tarifas del catálogo. Lo que sale es un registro tarificado, listo para que la facturación lo sume en la próxima factura.

**Mediación y tarificación**

- **Qué hace:** recoge registros de uso de la red; quita duplicados y errores; le pone precio a cada uso.
- **Qué no hace:** no emite la factura; no decide el precio (lo toma del catálogo).
- **★ Dueña de:** los registros de uso (CDR) tarificados.
- **Con quién habla:** RADIUS, la facturación y el lago de datos.
- **Quién la usa:** facturación y **aseguramiento de ingresos** (*revenue assurance*), el área que vigila que todo lo que se usa se cobre.
- **Ejemplos del mercado:** CGRateS y los módulos de mediación de las suites BSS.
- **A fondo en:** el curso [BSS](https://aaramirez.github.io/bss/temario.html), capítulo 6, «Mediación y tarificación».

El tercer error del caso del principio estaba aquí: un archivo de CDR de un día llegó dos veces y la mediación lo procesó dos veces. La limpieza de duplicados existe justamente para eso, y es la razón de que la mediación sea un sistema y no una planilla: cada registro tiene un identificador único, y la mediación recuerda cuáles ya procesó.

*Diagrama: **El camino del uso hasta la factura.** De izquierda a derecha. A la izquierda, dos fuentes en el color de la operación: la plataforma de voz, que entrega archivos de CDR (flecha de puntos, lote), y RADIUS, que entrega los registros de contabilidad de cada sesión (flecha de puntos). En el centro, la mediación en cuatro pasos encadenados: recoger, limpiar (con un registro duplicado tachado en rojo), relacionar con el cliente y tarificar con las tarifas que pide al catálogo (flecha continua). A la derecha, la facturación recibe los registros tarificados (flecha de puntos, una vez por día) y el lago de datos recibe una copia para el análisis. Debajo, una llamada de ejemplo de la línea `(02) 555-0148` de Carmen: 12 minutos a un celular, tarificados a US$ 0,05 el minuto, US$ 0,60 en su factura.* ([ver el diagrama](https://aaramirez.github.io/arquitectura-de-sistemas-telco/04-catalogo-pedido-y-dinero.html#04-diagrama-4))

## Ficha de la facturación

La **facturación** (*billing*) es la cuenta del restaurante: calcula lo que debe cada cliente y emite la factura. Es el dueño de la **cuenta de facturación** (`CF-48214` en el caso de Carmen), del **saldo** y de cada factura, cargo y crédito. Cuatro ideas explican casi todo lo que hace.

**El ciclo.** En el modelo de **postpago** (*postpaid*), el cliente usa el servicio y paga después. La facturación agrupa a los clientes en **ciclos de facturación** (*billing cycles*): una fecha de corte mensual en la que suma los cargos fijos del mes que empieza, el uso tarificado del mes que terminó, los créditos y los descuentos, y emite la factura con su fecha de vencimiento. Repartir a los clientes en varios ciclos evita que todas las facturas salgan el mismo día.

**El prorrateo.** Si el servicio empieza, cambia o termina a mitad de ciclo, la facturación cobra solo los días que corresponden. A eso se le llama **prorrateo** (*proration*). Carmen se activó el 5 de diciembre y su ciclo cierra el 8: su primera factura cobra solo los 3 días que faltaban para el cierre, más el mes siguiente por adelantado, y esa fecha la toma del pedido, no la inventa. Elena subió de «Hogar 200» a «Hogar 500» con la orden `OS-80455`: su factura siguiente acredita los días de 200 que no usó y cobra los días de 500.

**Prepago y postpago.** En el modelo de **prepago** (*prepaid*), el cliente paga antes y consume un saldo. Es común en telefonía móvil y en algunos operadores de fibra que venden «días de Internet». La facturación lleva el saldo y lo descuenta; cuando el saldo se acaba, en lugar de una factura vencida hay un servicio que se suspende hasta la próxima **recarga** (*top-up*). En los servicios por consumo en tiempo real, como los datos móviles, el saldo se controla segundo a segundo con un **sistema de cobro en línea** (*Online Charging System*, OCS); en la fibra con planes de precio fijo, alcanza con mirar el saldo una vez por día.

**El crédito.** Antes de vender a un cliente nuevo en postpago se evalúa su **crédito** (*credit check*): si tiene deudas anteriores, qué garantía pedir o si conviene ofrecerle prepago. La evaluación la hace el CRM, que consulta un buró externo y le pide a la facturación la historia de pagos de esa persona: la facturación no decide, pero es la dueña de esa historia. Y durante la vida del cliente la facturación lleva su saldo a favor y en contra: las notas de crédito, como la de US$ 8,00 que recibió Carmen por una falla en el capítulo 3, se registran aquí y en ningún otro lugar.

**Facturación**

- **Qué hace:** abre y cierra la facturación de cada servicio; calcula cargos y prorrateos; emite facturas y lleva el saldo.
- **Qué no hace:** no cobra ni concilia (eso es de pagos); no lleva la contabilidad (le pasa los totales al ERP).
- **★ Dueña de:** la cuenta de facturación y el saldo; las facturas, los cargos y los créditos.
- **Con quién habla:** el pedido, el catálogo, la mediación, pagos y cobranza, el ERP, el CRM, la pasarela de APIs y el bus de eventos.
- **Quién la usa:** finanzas, atención y cobranza.
- **Ejemplos del mercado:** la facturación de Odoo, Kill Bill, Zuora.
- **A fondo en:** el curso [BSS](https://aaramirez.github.io/bss/temario.html), capítulos 7, «La facturación», y 8, «Prepago y postpago».

*Diagrama: **Un ciclo de postpago con prorrateo, y el prepago al lado.** Arriba, una línea de tiempo de un ciclo de 30 días de Elena. El día 1 empieza el ciclo con «Hogar 200» a US$ 30,00; el día 15 entra la orden `OS-80455` y el plan pasa a «Hogar 500» a US$ 45,00. Dos barras debajo de la línea: los días 1 a 14 en el color de 200 y los días 15 a 30 en el color de 500. A la derecha, la cuenta de la factura siguiente: crédito por los 16 días de 200 que no usó (−US$ 16,00) y cargo por 16 días de 500 (+US$ 24,00): una diferencia de US$ 8,00. Abajo, el prepago: una barra de saldo que baja día a día desde una recarga, llega a cero y se suspende el servicio hasta la siguiente recarga; a la derecha, la diferencia en una frase: en postpago se usa y después se paga; en prepago se paga y después se usa.* ([ver el diagrama](https://aaramirez.github.io/arquitectura-de-sistemas-telco/04-catalogo-pedido-y-dinero.html#04-diagrama-5))

### Práctica (en la terminal): Calcula el prorrateo de Elena y mira de dónde sale cada número

Vas a calcular, con un programa corto en **Python**, el ajuste que aparece en la factura de Elena cuando sube de «Hogar 200» a «Hogar 500» a mitad de ciclo, y a marcar qué sistema es dueño de cada dato que usa el cálculo. Copia el programa en un archivo `prorrateo.py`; los precios son de ejemplo.

```
# prorrateo.py: el ajuste del cambio de plan de Elena (precios de ejemplo)
from decimal import Decimal, ROUND_HALF_UP

DATOS = {
    "precio_hogar_200": (Decimal("30.00"), "catálogo"),
    "precio_hogar_500": (Decimal("45.00"), "catálogo"),
    "dias_del_ciclo":   (30,               "facturación"),
    "dia_del_cambio":   (15,               "pedido (fecha de la orden OS-80455)"),
}

def valor(clave):
    return DATOS[clave][0]

dias = valor("dias_del_ciclo")
restantes = dias - valor("dia_del_cambio") + 1          # del día 15 al 30, incluidos
dos = lambda x: x.quantize(Decimal("0.01"), ROUND_HALF_UP)

credito = dos(valor("precio_hogar_200") * restantes / dias)
cargo = dos(valor("precio_hogar_500") * restantes / dias)

for clave, (v, duenio) in DATOS.items():
    print(f"{clave:18} = {v!s:>6}   dueño: {duenio}")
print(f"\nDías con el plan nuevo: {restantes} de {dias}")
print(f"Crédito por Hogar 200 no usado: -{credito}")
print(f"Cargo por Hogar 500:            +{cargo}")
print(f"Ajuste en la próxima factura:   +{cargo - credito}")
```

```
# Windows
python prorrateo.py

# macOS y Linux
python3 prorrateo.py
```

1. Corre el programa y lee el ajuste: un crédito por los días de 200 que Elena no usó y un cargo por los días de 500.
2. Cambia `dia_del_cambio` a 2 y a 29 y vuelve a correrlo. Mira cómo cambia el ajuste.
3. Ahora imagina que la fecha del cambio no viniera del pedido, sino del día en que la persona de facturación cargó el cambio a mano, tres días después. Cambia `dia_del_cambio` a 18 y compara.

**Qué observar:** el cálculo usa datos de tres dueños distintos: los precios del catálogo, el largo del ciclo de la facturación y la fecha del cambio, que viene del pedido. La facturación no inventa ninguno; solo aplica la regla. Con el cambio el día 15, el ajuste es de US$ 8,00. Si la fecha se carga a mano tres días tarde, Elena navega tres días a 500 pagando 200: una pequeña fuga de ingreso que, multiplicada por miles de cambios de plan al mes, se vuelve grande. Por eso, en el mapa, la fecha la avisa el pedido con un evento y la facturación no la escribe. El programa usa `Decimal` y no números con coma flotante, porque el dinero no se calcula con aproximaciones.

## Ficha de pagos y cobranza

**Pagos y cobranza** es la caja del restaurante, con una tarea más: perseguir a quien no paga. Recibe el dinero por todos los caminos (la **pasarela de pagos** (*payment gateway*) de la web y la app, los bancos, los agentes de cobro y el pago por teléfono a Lucía), lo **concilia** con lo que dice el banco y lleva la **mora** (*delinquency*), el estado de los clientes con facturas vencidas.

**La conciliación.** Cada pago que entra por la pasarela o por un banco tiene que cuadrar con el movimiento que aparece en la cuenta bancaria de Fibra Ejemplo. Conciliar (*reconcile*) es cruzar, todos los días, lo que pagos registró con lo que el banco dice que llegó, y tratar cada diferencia: un pago que el banco tiene y pagos no (el segundo error del caso del principio), un pago registrado que el banco rechazó, un pago duplicado. Es la misma idea de la reconciliación del capítulo 2, aplicada al dinero.

**La mora y la orden de suspensión.** Cuando una factura vence sin pago, cobranza no corta la red: sigue una secuencia de **gestiones de cobranza** (*dunning*), que en Fibra Ejemplo son un aviso por mensaje, una campaña de llamadas preventivas desde Contacto Uno y, vencido el plazo, la **orden de suspensión**. Esa orden es una frontera más: pagos y cobranza pide la suspensión al gestor de órdenes, el orquestador cambia el perfil de la cuenta en RADIUS y el BNG deja a Marcos Ibáñez, de la casa 37, con 1 Mbps y el portal de pago, con la orden `OS-80470`, el día 3 a las 00:05. Cuando Marcos paga, pagos avisa con el evento `pago.recibido` y sale la orden de reconexión `OS-80471`. El capítulo 15 sigue el corte y la reconexión paso a paso.

**Pagos y cobranza**

- **Qué hace:** recibe pagos de la web, la app, los bancos y los agentes; concilia lo cobrado con el banco; lleva la mora y pide suspender o reconectar.
- **Qué no hace:** no calcula la deuda (la toma de la facturación); no corta la red (pide la orden de suspensión).
- **★ Dueño de:** los pagos y las conciliaciones; el estado de mora y las gestiones de cobranza.
- **Con quién habla:** la facturación, el ERP, el gestor de órdenes, el centro de contacto, la pasarela de APIs y el bus de eventos.
- **Quién lo usa:** cobranza, tesorería y atención.
- **Ejemplos del mercado:** Stripe, Mercado Pago, Adyen, como pasarelas.
- **A fondo en:** el curso [BSS](https://aaramirez.github.io/bss/temario.html), capítulos 9, «Pagos y conciliación», y 10, «Cobranza».

*Diagrama: **Del pago a la conciliación, y de la mora a la suspensión.** Dos franjas. Arriba, el pago: Carmen paga en la app; la app pide por la pasarela de APIs y pagos cobra en la pasarela de pagos (flechas continuas); pagos avisa `pago.recibido` (flecha discontinua) y la facturación deja el saldo en cero; por la noche, el banco entrega su extracto (flecha de puntos) y pagos concilia; la conciliación del día pasa al ERP como asiento (flecha de puntos). Abajo, la mora de Marcos sobre una línea de tiempo: la factura vence; aviso por mensaje; campaña de llamadas desde Contacto Uno; el día 3, a las 00:05, la orden de suspensión que pagos pide al gestor de órdenes (`OS-80470`) y que termina en RADIUS y el BNG con 1 Mbps y el portal de pago. Una flecha de regreso, al pagar: `pago.recibido` y la reconexión `OS-80471`.* ([ver el diagrama](https://aaramirez.github.io/arquitectura-de-sistemas-telco/04-catalogo-pedido-y-dinero.html#04-diagrama-6))

## Ficha del ERP y las finanzas

El **ERP** (*Enterprise Resource Planning*, planificación de recursos de la empresa) es la contabilidad del restaurante y algo más: lleva la empresa entera. Registra los **asientos contables** (*journal entries*) en el **libro mayor** (*general ledger*), compra ONT, cables y servicios a los proveedores, lleva el stock de equipos en la bodega, paga a los contratistas de las cuadrillas y calcula los impuestos.

La frontera con la facturación es la que más se confunde, porque las dos hablan de facturas y de dinero. La diferencia está en de quién es cada factura y en el nivel de detalle:

- La **facturación** emite las facturas **a los clientes**, una por una: la de Carmen, la de Elena, las cien mil del mes. Sabe qué plan tiene cada uno y cuánto debe.
- El **ERP** registra los **totales**: los ingresos del mes por tipo de servicio, las **cuentas por cobrar** (*accounts receivable*) en conjunto, el dinero que entró al banco. Y lleva las facturas **de los proveedores**: la compra de un lote de ONT, el pago al contratista que instaló en Las Acacias.

El ERP no necesita saber que Carmen tiene «Hogar 500 + Voz»; necesita saber cuánto se facturó en total por Internet y por voz, y cuánto se cobró. Por eso la facturación y pagos le pasan resúmenes (un lote diario o mensual) y no cada factura. Y el ERP no sabe qué ONT está en qué casa: sabe cuántas compró y cuántas quedan en la bodega. Cuando Jorge instala la ONT `EJMP0002D214` en la casa 214, sale de la bodega del ERP y entra en el inventario de red, que la sigue desde ahí.

**ERP y finanzas**

- **Qué hace:** registra asientos contables; compra ONT, cables y servicios; lleva el stock de equipos en la bodega.
- **Qué no hace:** no emite las facturas de los clientes; no sabe qué ONT está en qué casa (eso es del inventario de red).
- **★ Dueño de:** la contabilidad (los asientos); las compras y los proveedores; el stock de equipos en la bodega.
- **Con quién habla:** la facturación, pagos y cobranza, el FSM, el GIS y el inventario.
- **Quién lo usa:** finanzas, compras y logística.
- **Ejemplos del mercado:** SAP S/4HANA, Odoo, Oracle NetSuite, ERPNext.
- **A fondo en:** el curso [ERP: el sistema que lleva la empresa](https://aaramirez.github.io/sistemas-erp/temario.html).

*Diagrama: **La frontera entre la facturación y el ERP.** Dos columnas. A la izquierda, la facturación (★ facturas a clientes): cien mil facturas individuales apiladas, una con el nombre de Carmen y «Hogar 500 + Voz». A la derecha, el ERP (★ asientos, compras y bodega): un libro mayor con pocas líneas (ingresos del mes por Internet, por voz y por televisión; cuentas por cobrar; banco) y, debajo, una factura de un proveedor por un lote de ONT y una de un contratista por instalaciones. En el medio, dos flechas de puntos de izquierda a derecha: «totales del mes» desde la facturación y «conciliación del día» desde pagos. Abajo, la otra frontera del ERP: una ONT sale de la bodega (★ ERP) y entra en el inventario de red cuando el técnico la instala (★ inventario).* ([ver el diagrama](https://aaramirez.github.io/arquitectura-de-sistemas-telco/04-catalogo-pedido-y-dinero.html#04-diagrama-7))

## El detalle está en el curso de BSS

Cada ficha de este capítulo es la puerta de un capítulo del curso [BSS: los sistemas del negocio del operador](https://aaramirez.github.io/bss/temario.html): el capítulo 4, «El catálogo»; el 5, «El pedido»; el 6, «Mediación y tarificación»; el 7, «La facturación»; el 8, «Prepago y postpago»; el 9, «Pagos y conciliación»; y el 10, «Cobranza». Allí están los modelos de datos, los ciclos completos, las reglas de prorrateo, los procesos de mora y las Open APIs del TM Forum de cada sistema: la TMF620 del catálogo, la TMF622 del pedido, la TMF678 de la factura y la TMF676 de los pagos. Lo que importa aquí es la frontera de cada uno y cómo se pasan el trabajo. El [capítulo 34 de «Cómo funciona un telco»](https://aaramirez.github.io/telco/34-bss.html) cuenta el mismo recorrido para quien empieza desde cero.

Juntas, las seis fichas forman una cadena que se puede seguir con un solo cliente. Pruébala con la versión 3 del mapa.

*Diagrama: **El dinero de Carmen, de punta a punta.** Participantes arriba: Carmen, la web, el catálogo, el pedido, la facturación, pagos y cobranza y el ERP. El tiempo corre hacia abajo. ① La web, por la pasarela de APIs, pide al catálogo las ofertas para la casa 214 y ② recibe «Hogar 500 + Voz, US$ 52,00». ③ Cuando Carmen pulsa «Contratar», la web crea el pedido `PC-48213`. ④ Al activarse el servicio, el pedido avisa a la facturación con un evento: «facturar desde el día de activación». ⑤ La facturación emite la primera factura con prorrateo (lote del ciclo). ⑥ El día del vencimiento, la facturación pasa a pagos el débito automático y pagos cobra la tarjeta de Carmen. ⑦ Pagos avisa `pago.recibido` y la facturación deja el saldo en cero. ⑧ Por la noche, pagos pasa la conciliación al ERP y ⑨ al cierre del mes la facturación pasa los totales: el ERP registra el ingreso. A la derecha, las fases: vender, facturar, cobrar y contabilizar.* ([ver el diagrama](https://aaramirez.github.io/arquitectura-de-sistemas-telco/04-catalogo-pedido-y-dinero.html#04-diagrama-8))

> **Laboratorio interactivo: El mapa de Fibra Ejemplo, versión 3**
>
> Elige qué vender en la casa 214 (Hogar 500, Hogar 500 + Voz u Hogar 500 + TV) y avanza paso a paso: mira en el mapa qué sistema guarda la oferta, el pedido, el cargo, el uso, la factura, el pago y el asiento contable, y qué dato cruza cada flecha.
>
> Precios de ejemplo. Los sistemas fuera de la capa de negocio se ven como fantasmas: se presentan en los capítulos siguientes.
>
> Se usa en la página: https://aaramirez.github.io/arquitectura-de-sistemas-telco/04-catalogo-pedido-y-dinero.html#04-lab-1

Para terminar de fijar las fronteras, clasifica las tareas del dinero según su dueño. La mayoría de las confusiones aparecen entre la facturación, pagos y el ERP.

> **Laboratorio interactivo: ¿Facturación o ERP?**
>
> Toca una tarea del dinero y después el sistema que crees que es su dueño: la facturación, pagos y cobranza, el ERP o la mediación. Al pulsar «Revisar», el laboratorio te dice cuáles acertaste, por qué, y marca en el mapa el dueño y los que solo consultan.
>
> Tareas sin clasificar (toca una y después su dueño):
>
> Se usa en la página: https://aaramirez.github.io/arquitectura-de-sistemas-telco/04-catalogo-pedido-y-dinero.html#04-lab-2

## ¿Qué sistema lo hace?

Las funciones de la familia del dinero, del catálogo común del curso:

| Función | ★ Dueño | ◇ Consultan |
|---|---|---|
| Definir un plan nuevo y su precio | Catálogo | Pedido, facturación, CRM |
| Saber qué planes se pueden vender en una dirección | Catálogo | Factibilidad, CRM, web |
| Armar un paquete con televisión y voz | Catálogo | Pedido |
| Registrar el pedido de un cliente | Pedido | CRM, gestor de órdenes |
| Saber en qué estado está un pedido | Pedido | CRM, centro de contacto, app |
| Saber qué plan tiene contratado un cliente | Pedido | Facturación, CRM, RADIUS |
| Contar los minutos de llamadas de la línea de voz | Mediación | Facturación |
| Ponerle precio al consumo | Mediación | Catálogo, facturación |
| Emitir la factura | Facturación | ERP, CRM |
| Calcular el prorrateo de un cambio de plan | Facturación | Pedido |
| Recargar saldo en prepago | Facturación | Pagos, app |
| Aplicar un descuento o crédito a una factura | Facturación | CRM, tickets |
| Evaluar el crédito de un cliente nuevo | CRM | Facturación, pedido |
| Recibir un pago por la pasarela | Pagos y cobranza | Facturación, web, app |
| Conciliar los pagos con el banco | Pagos y cobranza | ERP |
| Generar la orden de suspensión por mora | Pagos y cobranza | Gestor de órdenes, facturación |
| Llamar a los clientes con facturas vencidas | Pagos y cobranza | Centro de contacto, CRM |
| Registrar el ingreso en la contabilidad | ERP | Facturación |
| Comprar un lote de ONT | ERP | Inventario |
| Pagar a un contratista | ERP | FSM |
| Calcular y declarar los impuestos | ERP | Facturación |
| Saber cuántas ONT hay en bodega | ERP | FSM, inventario |

Fíjate en dos filas que suelen sorprender. «Conciliar los pagos con el banco» es de pagos y cobranza, no del ERP: el ERP recibe la conciliación ya hecha. Y «llamar a los clientes con facturas vencidas» es de cobranza, aunque las llamadas las haga Contacto Uno: el centro de contacto pone la voz, la lista y las reglas son de cobranza.

> **En la práctica.** Cuando un número de dinero no cuadra, pregunta primero en qué frontera se perdió. Si el precio está mal, mira el catálogo; si el plan del cliente está mal, el pedido; si la factura está mal pero el plan está bien, la facturación; si el cliente pagó y sigue con deuda, pagos y cobranza; si el cierre del mes no coincide con la facturación, el lote que pasa los totales al ERP. Corregir en el sistema equivocado (por ejemplo, ajustar el saldo en el CRM o un ingreso a mano en el ERP) hace desaparecer el síntoma y deja la causa viva para el mes siguiente.

> **Un caso real.** Un operador FTTH de la región lanzaba sus promociones creándolas directamente en la facturación, porque era lo más rápido. Con los años, la facturación llegó a tener más de cien «planes» que el catálogo no conocía, muchos con el mismo nombre comercial y precios distintos. Cada cambio de plan exigía que una persona eligiera a mano cuál aplicar, y los reclamos por cobros incorrectos eran la primera causa de llamadas al centro de contacto en la semana de facturación. La corrección llevó meses: cada promoción pasó a ser una oferta del catálogo con su fecha de fin, y la facturación dejó de aceptar planes que no vinieran de un pedido.

Lo que te llevas de este capítulo es la cadena del dinero y sus fronteras: **el catálogo dice qué se vende, el pedido qué se pidió, la facturación qué se debe y el ERP qué pasó con el dinero; mezclarlos es perder la cuenta.** La mediación cuenta el uso entre el pedido y la factura, y pagos y cobranza cuida la caja y, cuando hace falta, pide a la operación que suspenda. Con esto, la capa de negocio del mapa está completa. El siguiente capítulo baja a la operación: el inventario y la factibilidad, que dicen si la casa de Carmen se puede conectar.

### Pruébate

- **¿Qué diferencia hay entre el catálogo y el pedido?**
  Respuesta: El catálogo es dueño de qué se vende (ofertas, precios, paquetes y reglas); el pedido es dueño de qué pidió cada cliente y de los productos que tiene contratados.
- **¿Por qué la traducción técnica de un plan («Hogar 500» lleva `PLAN-500` y `acceso-500-250`) vive en el catálogo?**
  Respuesta: Porque así hay una sola traducción para todos: el orquestador la lee de ahí y nadie guarda su propia versión del perfil de velocidad.
- **¿Qué hace la mediación con un archivo de CDR que llega dos veces?**
  Respuesta: Lo reconoce por el identificador de cada registro y no lo procesa de nuevo: quitar duplicados es parte de su trabajo, para no cobrar dos veces el mismo uso.
- **¿Qué diferencia hay entre prepago y postpago?**
  Respuesta: En postpago el cliente usa y después paga una factura del ciclo; en prepago paga antes y consume un saldo, y cuando el saldo se acaba el servicio se suspende hasta la recarga.
- **¿Quién corta el servicio de un cliente en mora?**
  Respuesta: Nadie en el negocio: pagos y cobranza pide la orden de suspensión al gestor de órdenes, y el orquestador cambia el perfil en RADIUS, que se lo aplica al BNG.
- **¿Por qué el ERP recibe totales y no cada factura de cliente?**
  Respuesta: Porque su trabajo es la contabilidad de la empresa (ingresos por tipo, cuentas por cobrar, banco), no el detalle de cada cliente, que es de la facturación.

### Para investigar

*Estas preguntas no se responden en el capítulo: búscalas por tu cuenta.*

1. ¿Qué es la norma internacional de contabilidad NIIF 15 y por qué cambia el momento en que un operador registra el ingreso de un paquete?
   Pista: busca «NIIF 15 ingresos telecomunicaciones».
2. ¿Qué es la facturación electrónica y qué papel tiene la autoridad tributaria de tu país en cada factura?
   Pista: busca «factura electrónica» junto con el nombre de la autoridad tributaria de tu país.
3. ¿Qué es el estándar PCI DSS y por qué los operadores prefieren que los datos de la tarjeta los guarde la pasarela de pagos?
   Pista: busca «PCI DSS tokenización».
4. ¿Qué es Diameter y cómo lo usa un sistema de cobro en línea (OCS) para controlar el saldo de un celular?
   Pista: busca «Diameter Gy credit control».
5. ¿Qué es el redondeo «del banquero» (*half-even*) y por qué algunos sistemas de facturación lo prefieren al redondeo de toda la vida?
   Pista: busca «round half to even».

### Para saber más

- [BSS: del producto a la factura, capítulo 34 de Cómo funciona un telco](https://aaramirez.github.io/telco/34-bss.html) · lectura
- [Corte y reconexión, capítulo 44 de Cómo funciona un telco](https://aaramirez.github.io/telco/44-corte-y-reconexion.html) · lectura
- [TMF620 Product Catalog, la Open API del TM Forum (inglés)](https://github.com/tmforum-apis/TMF620_ProductCatalog) · referencia
- [TMF678 Customer Bill, la Open API del TM Forum (inglés)](https://github.com/tmforum-apis/TMF678_CustomerBill) · referencia
