---
titulo: "De prospecto a cobro: el alta de punta a punta"
curso: "Arquitectura de los sistemas de un telco: qué hace cada uno y cómo se hablan"
posicion: "Capítulo 13 de 20"
url: https://aaramirez.github.io/arquitectura-de-sistemas-telco/13-de-prospecto-a-cobro.html
autor: "Alexander A. Ramírez M."
licencia: "CC BY-SA 4.0 (https://creativecommons.org/licenses/by-sa/4.0/deed.es)"
---

# De prospecto a cobro: el alta de punta a punta

*Carmen Díaz contrata por la web un miércoles a la noche, navega el viernes y su primera factura se cobra sola dos semanas después. Entre esos momentos hay treinta y tres mensajes entre veinticuatro sistemas, personas y equipos. Este capítulo los sigue uno por uno, con el estado del pedido en cada paso, y muestra dónde se queda a medias un alta.*

> Versión en Markdown de la página, para leerla con un asistente de IA. Los laboratorios y diagramas interactivos están en https://aaramirez.github.io/arquitectura-de-sistemas-telco/13-de-prospecto-a-cobro.html.

A mediados de noviembre, Carmen Díaz dejó su correo en la web de Fibra Ejemplo: «Avísame cuando pueda contratar». El miércoles 3 de diciembre a la noche vuelve a la web desde su casa, la 214 de Las Acacias. Escribe su dirección, elige «Hogar 500 + Voz» (US$52 al mes, US$39 los tres primeros con la promoción web de diciembre), escribe el código que le llega al celular y a las 20:04 pulsa «Contratar». El viernes a las 10:40 llega Jorge, el técnico; a las 10:58 cierra la instalación y a las 11:05 Carmen navega. El lunes 8 le llega su primera factura, y el martes 23 se cobra sola, con el débito automático de su tarjeta.

Para Fibra Ejemplo fueron treinta y tres mensajes entre veinticuatro sistemas, personas y equipos, y un pedido que pasó por catorce estados. Ese recorrido tiene dos nombres en la industria. El más largo es ***lead-to-cash*** (del prospecto al cobro): todo, del primer contacto al dinero en la cuenta. Adentro tiene otro, ***order-to-activate*** (del pedido a la activación): la parte técnica, del pedido firmado al servicio funcionando. Los dos son procesos de punta a punta del mapa de procesos del TM Forum.

Fernando, el gerente de tecnología, le pidió a Silvana Ocampo una sola página que explique el alta a finanzas, a atención y a red. Este capítulo es esa página, desplegada.

## El recorrido en una página: prospecto, factibilidad, oferta, contrato, pedido, instalación, activación, factura y pago

> **Imagínalo así.** Piensa en comprar un mueble a medida. La tienda anota tus datos, mide si cabe en tu casa, te muestra modelos y precios, firmas, el taller lo fabrica, un transportista te lo lleva y lo arma, y a fin de mes te llega la cuota de la tarjeta. Cada etapa la hace alguien distinto, y la tienda tiene que saber en qué etapa está tu pedido cuando llamas.

El alta de Carmen tiene nueve etapas, y cada una tiene un sistema que la lleva:

1. **Prospecto**: la **web** recibe el correo de Carmen y el **CRM** (*Customer Relationship Management*, gestión de la relación con el cliente) la registra.
2. **Factibilidad**: la **factibilidad** pregunta al **GIS** (*Geographic Information System*, el mapa de la planta) qué caja atiende la casa y al **inventario** si hay un puerto libre.
3. **Oferta**: el **catálogo** dice qué se vende en esa dirección y con qué promoción.
4. **Contrato y pedido**: el CRM valida a Carmen con el sistema de **identidad** y llega el **pedido comercial** `PC-48213`.
5. **Orden**: el **gestor de órdenes** crea la orden de servicio `OS-77120` y el **orquestador** reserva los recursos.
6. **Instalación**: el **FSM** (*Field Service Management*, gestión del servicio en campo) agenda la visita y Jorge instala.
7. **Activación**: el gestor de OLT, RADIUS y el ACS configuran la red, y el BNG abre la sesión.
8. **Factura**: la **facturación** abre la cuenta y emite la primera factura con prorrateo.
9. **Pago**: **pagos y cobranza** cobra el débito automático y lo concilia con el ERP.

*Diagrama: **El alta de Carmen en una página.** Nueve columnas de izquierda a derecha, una por etapa: prospecto, factibilidad, oferta, contrato y pedido, orden, instalación, activación, factura y pago. Debajo de cada etapa, los sistemas que actúan en ella con el color de su capa, y el estado en que queda el pedido. Arriba, la línea de tiempo del calendario: mediados de noviembre (el correo en la web), miércoles 3 a las 20:04 (el contrato), viernes 5 a las 10:58 (la instalación), viernes 5 a las 11:05 (el servicio activo), lunes 8 (la factura) y martes 23 (el débito). Las tres esperas largas, la cita, el cierre del ciclo y el vencimiento, están marcadas en gris: ningún sistema puede acortarlas.* ([ver el diagrama](https://aaramirez.github.io/arquitectura-de-sistemas-telco/13-de-prospecto-a-cobro.html#13-diagrama-1))

Recórrelo en el mapa. Mira, además del dato de cada flecha, el estado del pedido: es lo que ve Lucía, en Contacto Uno, si Carmen llama a preguntar. Y llama: el jueves 4, para confirmar la visita, y Lucía le lee en su pantalla «instalación agendada, viernes de 9 a 12».

> **Laboratorio interactivo: El mapa de Fibra Ejemplo, flujo «alta»**
>
> Sigue el pedido de Carmen sistema por sistema con «Siguiente» o «Reproducir». En cada paso mira el dato que cruza la flecha, si es una pregunta (API), un aviso (evento) o un lote, y el estado del pedido en ese momento. Cambia una flecha entre API y evento con el botón de tipo y piensa qué cambiaría.
>
> Se usa en la página: https://aaramirez.github.io/arquitectura-de-sistemas-telco/13-de-prospecto-a-cobro.html#13-lab-1

## Del prospecto al pedido: la web, el CRM, la factibilidad, el catálogo y la validación

Los primeros once pasos ocurren en dos momentos: un formulario en noviembre y unos minutos la noche del 3 de diciembre. Casi todos son **preguntas que esperan respuesta**: flechas continuas, API.

En noviembre, Carmen deja su correo en la web (paso 1). La web no le habla directo a ningún sistema: todo lo que piden los canales pasa por la **pasarela de APIs**, la puerta única del capítulo [Por dónde entra el cliente](https://aaramirez.github.io/arquitectura-de-sistemas-telco/03-canales-y-crm.html) (paso 2), que lo lleva al CRM. Carmen queda registrada como **prospecto** (*lead*) (paso 3).

El 3 de diciembre, Carmen escribe su dirección (paso 4) y la pasarela pregunta a la factibilidad si hay cobertura en la dirección normalizada de la casa 214 (paso 5). La factibilidad no es dueña de nada: le pregunta al GIS qué caja atiende esa casa, la `NAP-ACA-14` (paso 6), y al inventario si esa caja tiene un puerto libre. El inventario confirma el puerto 6, que llega al puerto PON `0/5/3`, y lo **reserva** por unas horas (paso 7). Así, si Andrés vende en la tienda, en ese mismo minuto, la casa 219 de la misma manzana, no le prometen el mismo puerto.

Con la factibilidad en verde, la pasarela pide al catálogo las ofertas para esa dirección (paso 8): Hogar 200, 500 y 1000, con o sin voz, y la promoción web de diciembre. Carmen elige Hogar 500 + Voz y llena sus datos: documento, correo y celular (paso 9). El CRM busca si ya la conoce: el diseño es que encuentre el prospecto de noviembre por el correo y lo convierta en la clienta 48214, con la cuenta de facturación `CF-48214`, en lugar de abrir una ficha nueva. Ese reconocimiento depende de que el correo coincida letra por letra; el curso de BSS cuenta en [El CRM](https://aaramirez.github.io/bss/03-crm.html) qué pasó con Carmen cuando no coincidió. Después viene la **validación de identidad**: el CRM pide al sistema de identidad que mande un código al celular de Carmen, ella lo escribe y queda creado su usuario de la web y la app (paso 10).

El CRM también hace una **evaluación de crédito** (*credit check*): consulta un buró externo, que no está en el mapa, y le pide a la facturación la historia de pagos de Carmen, vacía para una clienta nueva. Por eso no es un paso aparte. Carmen sale en riesgo bajo.

A las 20:04 Carmen acepta el contrato y pulsa «Contratar», y la pasarela crea el pedido comercial `PC-48213` (paso 11), que queda aceptado a las 20:05. Desde aquí el dueño del alta es el pedido, no el CRM: el CRM sigue mostrando a Carmen y su historia, pero quien sabe en qué estado está lo que compró es el pedido.

*Diagrama: **El alta de Carmen, primera parte: del prospecto a los recursos (pasos 1 a 15).** Participantes: la clienta, la web, la pasarela de APIs, el CRM, identidad, la factibilidad, el GIS, el inventario, el catálogo, el pedido, el gestor de órdenes, el orquestador y el IPAM. A la derecha, cuatro fases: prospecto (1 a 3, en noviembre), factibilidad (4 a 7, con la reserva del puerto 6 de `NAP-ACA-14`), oferta, validación y pedido (8 a 11, con `PC-48213` a las 20:04) y orden y recursos (12 a 15: `pedido.creado`, la orden `OS-77120`, el puerto `0/5/3` y la IP `100.64.12.142`). La única flecha discontinua es la 12: el pedido avisa por el bus, no llama a nadie.* ([ver el diagrama](https://aaramirez.github.io/arquitectura-de-sistemas-telco/13-de-prospecto-a-cobro.html#13-diagrama-2))

## Del pedido a la orden de servicio: descomponer el plan en servicios y recursos y reservar el puerto

El paso 12 es el primer **evento** del alta: el pedido publica `pedido.creado` y el gestor de órdenes, que está suscrito, lo recibe. El pedido no sabe quién lo escucha, y no le importa. El capítulo [APIs, eventos y buses](https://aaramirez.github.io/arquitectura-de-sistemas-telco/09-apis-eventos-y-buses.html) explica por qué esa frontera es un evento.

El gestor de órdenes hace la traducción más importante del alta: del **producto** que compró Carmen a los **servicios** que hay que entregar y a los **recursos** que esos servicios usan. Es la línea entre negocio y operación que el curso de OSS explica en [Producto, servicio y recurso](https://aaramirez.github.io/oss/02-producto-servicio-recurso.html).

*Diagrama: **Hogar 500 + Voz, descompuesto.** Tres niveles de arriba abajo. Arriba, el producto, del catálogo: «Hogar 500 + Voz», con su precio. En el medio, los dos servicios de la orden `OS-77120`: el acceso `acceso-500-250` (Internet de 500/250 Mbps) y el perfil de la casa `hogar-500-voz` (Wi-Fi y telefonía). Abajo, los recursos que el orquestador reserva o asigna, cada uno con su sistema dueño: el puerto 6 de `NAP-ACA-14` y la posición ONT 5 del puerto `0/5/3` (inventario), la IP `100.64.12.142` (IPAM), la cuenta `OLT-NORTE-1 xpon 0/5/3:5` con `PLAN-500` (RADIUS), la ONT `EJMP0002D214` (gestor de OLT y ACS) y la línea `(02) 555-0148`. A la derecha de cada recurso, su compensación: lo que hay que hacer para deshacerlo si el alta falla.* ([ver el diagrama](https://aaramirez.github.io/arquitectura-de-sistemas-telco/13-de-prospecto-a-cobro.html#13-diagrama-3))

El gestor de órdenes crea la orden de servicio `OS-77120` con sus dos servicios y le pasa la parte técnica al orquestador (paso 13). El orquestador confirma con el inventario la reserva del puerto `0/5/3` y la posición de la ONT 5 (paso 14), y le pide al **IPAM** (*IP Address Management*, gestión de direcciones IP) que anote la dirección de la línea, `100.64.12.142`, del pool de Las Acacias (paso 15).

Fíjate en la columna de la derecha de la figura: cada recurso tiene su **compensación**. Si el alta falla más adelante, el orquestador tiene que deshacer lo que ya hizo, en orden inverso: liberar la IP, liberar el puerto. Esa lista de pasos con su deshacer es una **saga**, la idea del capítulo [Orquestación y sagas](https://aaramirez.github.io/arquitectura-de-sistemas-telco/10-orquestacion-y-sagas.html).

## *Order-to-activate*: la cita y el técnico en el FSM, la ONT autorizada, el ACS que la configura y la sesión en RADIUS y el BNG

Con los recursos apartados, el gestor de órdenes le pide al FSM la visita (paso 16). El FSM es dueño de la agenda: encuentra la primera ventana libre, el viernes 5 de 9:00 a 12:00, y se la asigna a Jorge, que la recibe en la app (paso 17). Aquí el alta se detiene un día y medio, y ningún sistema puede acortar esa espera: depende de una persona y de un calendario.

El viernes, Jorge llega a las 10:40, instala la ONT y a las 10:58 cierra la visita en la app con lo que el resto necesita saber: la serie `EJMP0002D214`, la potencia de −21,4 dBm (dentro del rango de una ONT clase B+, de −8 a −27 dBm) y las fotos (paso 18). El FSM avisa con un evento que la visita terminó (paso 19).

Entonces arranca la activación, en el orden que fija la orden: **primero la OLT; después, a la vez, RADIUS y el ACS; al final, la verificación**.

1. El orquestador le pide al gestor de OLT que autorice la ONT `EJMP0002D214` en la posición `0/5/3/5` con el perfil `acceso-500-250` (paso 20), y el gestor configura la `OLT-NORTE-1` (paso 21). Sin la OLT no hay luz útil, así que lo demás espera.
2. A la vez, el orquestador crea en **RADIUS** (*Remote Authentication Dial-In User Service*, el servidor que autentica y autoriza cada línea) la cuenta `OLT-NORTE-1 xpon 0/5/3:5` con `PLAN-500` (paso 22) y le pide al **ACS** (*Auto Configuration Server*, servidor de autoconfiguración) el perfil `hogar-500-voz` (paso 23), que el ACS aplica a la ONT de Carmen: el Wi-Fi y la línea `(02) 555-0148` (paso 24).
3. La ONT se conecta. El **BNG** (*Broadband Network Gateway*, la puerta de banda ancha) le pregunta a RADIUS si esa línea puede entrar y con qué plan, y RADIUS responde `PLAN-500` con la IP `100.64.12.142` (paso 25). La sesión está abierta.

*Diagrama: **El alta de Carmen, segunda parte: de la cita a la sesión (pasos 16 a 25).** Participantes: el gestor de órdenes, el FSM, el técnico, el orquestador, el gestor de OLT, la OLT-NORTE-1, RADIUS, el ACS, la ONT y el BNG. A la derecha, las fases: cita y visita (16 a 19, con la serie `EJMP0002D214` y −21,4 dBm que carga Jorge y el evento de visita terminada), primero la OLT (20 y 21), después RADIUS y el ACS (22 a 24) y la sesión (25: el BNG pregunta a RADIUS y recibe `PLAN-500` y la IP). Entre el paso 17 y el 18 pasa un día y medio: la espera de la cita.* ([ver el diagrama](https://aaramirez.github.io/arquitectura-de-sistemas-telco/13-de-prospecto-a-cobro.html#13-diagrama-4))

El capítulo [Una instalación sin tocar nada](https://aaramirez.github.io/telco/40-una-instalacion-sin-tocar-nada.html) de «Cómo funciona un telco» cuenta esta misma parte desde la red: la OLT que reconoce la ONT, la ONT que encuentra al ACS, la sesión que se abre. Aquí importa la arquitectura que lo hace posible.

Ahora prueba qué pasa cuando un sistema no está.

> **Laboratorio interactivo: Diagrama de secuencia en vivo**
>
> Elige qué sistema se cae durante el alta (el FSM, el ACS o la facturación) y mira el diagrama de secuencia de los 33 pasos: qué pasos ocurren, cuál se corta, cuáles quedan en cola esperando que el sistema vuelva y cuáles no llegan a ocurrir. La lectura dice en qué estado queda el pedido y qué compensaciones hacen falta para deshacer lo que ya se hizo.
>
> Se usa en la página: https://aaramirez.github.io/arquitectura-de-sistemas-telco/13-de-prospecto-a-cobro.html#13-lab-2

## Cerrar el alta: confirmar en el inventario, avisar al pedido y abrir la facturación con la fecha correcta

La sesión abierta no cierra el alta: falta que todos los que tienen que saberlo **lo sepan**, y esa parte es toda de eventos.

El orquestador verifica que la sesión está arriba y da la orden por cumplida (paso 26); en el inventario, los recursos pasan de reservados a asignados. El gestor de órdenes publica `servicio.activado` (paso 27) y el pedido lo escucha. Son las 11:05. El pedido hace dos cosas, también con eventos: abre la facturación con **la fecha de activación** (paso 28) y le avisa al CRM que el pedido `PC-48213` está completado (paso 29), para que la historia de Carmen lo muestre.

*Diagrama: **Los catorce estados del pedido de Carmen.** Una línea con los estados en el orden en que los recorre, del flujo de Fibra Ejemplo: prospecto, factible, oferta aceptada, pedido registrado, pedido en curso, instalación agendada, instalando, activando, verificando, activo, pedido completado, facturación abierta, facturado y cobrado. Cada estado tiene el color del sistema que lo cambia (el CRM, la factibilidad, el pedido, el FSM, el orquestador, la facturación y pagos) y, debajo, el número del paso que lo dispara. Una llave marca los estados de *order-to-activate*, de pedido registrado a activo, dentro del arco más largo de *lead-to-cash*.* ([ver el diagrama](https://aaramirez.github.io/arquitectura-de-sistemas-telco/13-de-prospecto-a-cobro.html#13-diagrama-5))

Fíjate en el orden de los dos últimos eventos y en el dato que lleva el 28: no «el pedido se completó», sino «Hogar 500 + Voz desde el día de activación». La facturación necesita la fecha en que el servicio empezó a funcionar, no la del contrato ni la del pedido. Si factura desde el contrato, cobra a Carmen dos días de un servicio que no tenía; si factura desde el día en que le llega el evento y el evento llegó tarde, regala días.

*Diagrama: **El alta de Carmen, tercera parte: del cierre al cobro (pasos 26 a 33).** Participantes: el orquestador, el gestor de órdenes, el pedido, la facturación, el CRM, la clienta, pagos y cobranza y el ERP. A la derecha, dos fases. Cerrar (26 a 29): cuatro eventos en cadena, la orden verificada, `servicio.activado`, la facturación abierta desde el día de activación y el pedido completado en el CRM. Cobrar (30 a 33): el lote del ciclo que emite la primera factura, `FAC-0104821`, el lote de débitos automáticos del vencimiento, el evento `pago.recibido` a la facturación y el lote nocturno de conciliación al ERP.* ([ver el diagrama](https://aaramirez.github.io/arquitectura-de-sistemas-telco/13-de-prospecto-a-cobro.html#13-diagrama-6))

## Del alta al cobro: primer ciclo, prorrateo, factura, pago y conciliación

La facturación de Fibra Ejemplo trabaja por **ciclos** (*billing cycles*), con cortes los días 1, 8, 15 y 22; la factura vence quince días después. Carmen está en el ciclo del 8, y su servicio quedó activo el viernes 5. Su primera factura, la `FAC-0104821` del lunes 8 de diciembre, cobra dos cosas: los 3 días del 5 al 7, de un ciclo de 30, que es el **prorrateo** (*proration*: US$5,20 de los US$52 del mes), y el período del 8 de diciembre al 7 de enero, por adelantado (US$52,00). Con la promoción web del 25 % (−US$14,30) y la instalación, que se cobra y se bonifica (US$40,00 y −US$40,00), el total es US$42,90, con el impuesto incluido. La factura sale en un lote (paso 30), junto con las de todo el ciclo: no hay un evento por factura, porque nadie necesita reaccionar a cada una en el segundo.

Carmen eligió el **débito automático** con su tarjeta. El martes 23, día del vencimiento, la facturación pasa a pagos el lote de los débitos del día (paso 31). Pagos cobra con la pasarela de pagos y publica `pago.recibido` (paso 32), y la facturación deja el saldo en cero. La noche siguiente, pagos pasa al **ERP** (*Enterprise Resource Planning*, planificación de recursos de la empresa) la **conciliación** (paso 33): compara lo cobrado con lo que el banco dice que entró y lo registra como asiento contable. Ahí termina *lead-to-cash*, el 24: el dinero está en la cuenta y en los libros.

*Diagrama: **¿Desde cuándo se cobra?** Una línea de tiempo del 1 de diciembre al 10 de enero. Marcas: miércoles 3 (contrato), viernes 5 (activación), lunes 8 (cierre del ciclo y primera factura) y martes 23 (vencimiento y débito). Una barra cubre del 5 al 7: los 3 días que se prorratean; otra, del 8 de diciembre al 7 de enero: el mes que se cobra por adelantado. Debajo, tres alternativas en gris con su efecto: facturar desde el contrato (2 días cobrados de más), facturar desde la llegada de un evento que se atrasó 2 días (2 días regalados) y un evento que llega después del cierre del 8 (la factura del 8 sale sin Carmen y todo se cobra el 8 de enero, con una explicación).* ([ver el diagrama](https://aaramirez.github.io/arquitectura-de-sistemas-telco/13-de-prospecto-a-cobro.html#13-diagrama-7))

> **Laboratorio interactivo: ¿Desde cuándo se cobra?**
>
> Mueve el día de activación de Carmen en diciembre y cuántos días se atrasa el evento de activación en llegar a la facturación. Mira en qué cierre sale la primera factura (el 8 de diciembre o el 8 de enero), cuántos días prorratea, cuántos se regalan y qué pasa cuando el evento llega después del cierre del 8.
>
> Se usa en la página: https://aaramirez.github.io/arquitectura-de-sistemas-telco/13-de-prospecto-a-cobro.html#13-lab-3

## La instalación sin tocar nada del capítulo 40 de «Cómo funciona un telco», vista desde la arquitectura

El capítulo 40 de «Cómo funciona un telco» cuenta una instalación en la que el técnico conecta la fibra, la luz se pone verde y la casa queda configurada sola, sin que nadie escriba un comando. Eso se llama **aprovisionamiento sin tocar** (*zero-touch provisioning*), y desde la arquitectura descansa en tres decisiones:

- **Todo se prepara antes de la visita.** La orden ya sabe en qué puerto va la ONT, qué IP tendrá, qué plan y qué perfil de la casa (pasos 13 a 15). Cuando Jorge llega, el orquestador solo espera la serie.
- **La serie es el único dato que trae el técnico.** El paso 18 enlaza el mundo físico con el lógico: «esta ONT, en esta casa». Con ella, el gestor de OLT la autoriza y el ACS la reconoce cuando llama por primera vez. Si Jorge escribe mal la serie, todo lo demás falla; por eso la app del FSM la lee con la cámara y el gestor de OLT la compara con la que ve en el puerto.
- **Cada sistema hace su parte y avisa.** Nadie espera en el teléfono a que otro termine: el FSM avisa que la visita terminó, el orquestador, que la orden se cumplió, y el gestor de órdenes, que el servicio está activo. El curso [Gestores de OLT](https://aaramirez.github.io/gestores-de-olt/13-acs-radius-y-bng.html) muestra el alta entre el gestor, el ACS, RADIUS y el BNG desde adentro.

### Práctica (en la terminal): Simula el alta completa con mensajes en el bus local

Ocho programas, uno por sistema (CRM, pedido, orquestador, FSM, activación, facturación, pagos y Carmen), se hablan por el bus de eventos mínimo del curso. Cada uno escucha unos temas y publica otros, y al final un noveno programa lee el registro del bus y dibuja el diagrama de secuencia en Mermaid. Solo necesitas Python 3.8 o más nuevo; no hay nada que instalar.

1. Descarga el [código del curso](https://aaramirez.github.io/arquitectura-de-sistemas-telco/arquitectura-ejemplo.zip), descomprímelo y abre una terminal en la carpeta `cap13`.
2. Corre el alta completa y después la misma con el FSM apagado:

```
# Windows
python demo.py
python demo.py --sin fsm

# macOS y Linux
python3 demo.py
python3 demo.py --sin fsm
```

3. Copia el contenido del archivo `alta.mmd` que dejó la primera corrida en [mermaid.live](https://mermaid.live) y mira el diagrama.
4. Lee el `README.md` de la carpeta y repite el alta a mano, con una terminal por sistema: cierra el FSM antes de empezar, mira con `python ../bus/bus.py estado` que `visita.solicitada` queda pendiente y vuelve a abrirlo.

**Qué observar:** cada sistema solo conoce los temas que escucha y los que publica; el orden del alta sale de esas dependencias (no hay activación sin `visita.terminada`, ni factura sin `pedido.completado`). El resumen del final muestra que el pedido pasa casi todo el tiempo esperando: un día y medio a una persona (la cita) y casi dieciocho días al calendario (el cierre del ciclo y el vencimiento), contra unos minutos de sistemas trabajando. Con el FSM apagado, el alta no se pierde: queda guardada en el bus como un mensaje que nadie leyó, y sigue cuando el FSM vuelve.

## Dónde se rompe: la orden que nunca vuelve al CRM, el servicio activo que no se factura y el cobro antes de instalar

**La orden que nunca vuelve al CRM.** Carmen navega desde el viernes, pero el CRM sigue diciendo «instalación agendada». Se perdió el paso 29 (o el 27, y con él todo el cierre). Días después Carmen llama por otra cosa y Lucía le ofrece reagendar la visita. Lo evita que el CRM no guarde una copia del estado del pedido sino que lo consulte, o que se suscriba a `pedido.completado` con un bus que guarda los mensajes hasta que llegue.

**El servicio activo que no se factura.** La red funciona y nadie cobra: el evento de activación nunca llegó a la facturación (paso 28). Es la **fuga de ingresos** (*revenue leakage*) más común, y nadie se queja. Lo evita una reconciliación periódica entre los servicios activos del inventario y las cuentas abiertas de la facturación, la idea del capítulo [De quién es cada dato](https://aaramirez.github.io/arquitectura-de-sistemas-telco/02-fuente-de-verdad.html).

**El cobro antes de instalar.** El contrario: la facturación abre la cuenta con la fecha del pedido (paso 11) en lugar de la de activación, o la visita se cae y nadie cancela la cuenta. Carmen recibe una factura por un servicio que nunca tuvo, y llama enojada. Lo evita que la facturación solo se abra con el evento del servicio activo, con su fecha, y que la compensación de una orden cancelada incluya avisar a la facturación.

*Diagrama: **Tres cortes en el alta, antes y después.** Primera fila: la orden que nunca vuelve al CRM; el evento del pedido completado no llega y el CRM sigue mostrando la instalación agendada; la regla es que el CRM escuche el evento con un bus que lo guarda, o que consulte el estado al pedido. Segunda fila: el servicio activo que no se factura; el evento del pedido a la facturación se pierde y la red funciona sin cobro; la regla es una reconciliación entre los servicios activos y las cuentas abiertas. Tercera fila: el cobro antes de instalar; la facturación abre la cuenta con la fecha del pedido; la regla es abrirla solo con el evento de servicio activo, con su fecha.* ([ver el diagrama](https://aaramirez.github.io/arquitectura-de-sistemas-telco/13-de-prospecto-a-cobro.html#13-diagrama-8))

> **Un caso real.** Un operador FTTH de la región revisó por primera vez cuántas altas del trimestre estaban activas en la red y no tenían cuenta en la facturación. Encontró un porcentaje pequeño, pero sostenido mes a mes: servicios que navegaban sin pagar desde el primer día. La causa estaba en el cierre del alta: la activación avisaba al sistema de pedidos con una llamada directa que, si fallaba, no se reintentaba. Pasó ese aviso a un evento guardado en una cola, agregó una conciliación semanal entre la red y la facturación, y empezó a medir el tiempo entre la activación y la apertura de la cuenta. La fuga desapareció.

> **En la práctica.** Si trabajas en atención, el estado del pedido que ves en la pantalla es lo que le dices al cliente: si no coincide con lo que pasa en su casa, ahí hay un evento que no llegó. Si trabajas en finanzas, la fecha que abre la facturación no es la del contrato sino la de activación, y un servicio activo sin cuenta es dinero que no entra. Si trabajas en campo, la serie que cargas en la app enlaza todo: un dígito mal escrito frena el alta. Y si trabajas en sistemas, cada estado del pedido debería tener un dueño y un tiempo máximo: el pedido que lleva tres días en «activando» es una orden que alguien tiene que mirar.

## ¿Qué sistema lo hace?

Las funciones de este capítulo, del catálogo común del curso. La estrella (★) es el dueño y el rombo (◇), quien consulta.

| Función | ★ Dueño | ◇ Consultan |
|---|---|---|
| Evaluar el crédito de un cliente nuevo | CRM | Facturación, pedido |
| Firmar el contrato del cliente | CRM | Pedido |
| Avisar que el servicio quedó activo | Órdenes | Pedido, CRM, facturación |
| Abrir la facturación desde el día de activación | Facturación | Pedido |

### Pruébate

- **¿Qué diferencia hay entre *lead-to-cash* y *order-to-activate*?**
  Respuesta: *Lead-to-cash* va del primer contacto al dinero en la cuenta; *order-to-activate* es la parte técnica que va adentro, del pedido firmado al servicio funcionando.
- **¿Por qué la factibilidad reserva el puerto en el paso 7, antes de que Carmen pulse «Contratar»?**
  Respuesta: Para que otra venta en la misma caja, en ese mismo momento, no prometa el mismo puerto. Si la venta se cae, la reserva se libera (es su compensación).
- **¿Por qué el paso 12, del pedido al gestor de órdenes, es un evento y no una llamada?**
  Respuesta: Porque el pedido no necesita saber quién lo escucha ni esperar una respuesta: avisa que se creó y los suscriptores (hoy el gestor de órdenes, mañana otro) reaccionan.
- **¿En qué orden se activa la red y por qué?**
  Respuesta: Primero la OLT, porque sin ella la ONT no tiene servicio; después, a la vez, RADIUS y el ACS, que no dependen uno del otro; al final, la verificación con la sesión abierta.
- **Carmen se activó el 5 de diciembre y su ciclo cierra el día 8. ¿Qué cobra su primera factura?**
  Respuesta: Los 3 días del 5 al 7, de un ciclo de 30 (US$5,20), y el período del 8 de diciembre al 7 de enero por adelantado (US$52,00), antes de la promoción.
- **¿Qué pasa si el evento de activación no llega a la facturación?**
  Respuesta: El servicio funciona y nadie lo cobra: una fuga de ingresos. La encuentra una reconciliación entre los servicios activos y las cuentas abiertas.

### Para investigar

*Estas preguntas no se responden en el capítulo: búscalas por tu cuenta.*

1. ¿Qué es el eTOM del TM Forum y cómo divide *lead-to-cash* en procesos más chicos?
   Pista: busca «eTOM lead to cash end-to-end process».
2. ¿Qué es un buró de crédito y qué datos consulta un operador antes de vender un plan postpago?
   Pista: busca «buró de crédito telecomunicaciones» en el sitio del regulador de tu país.
3. ¿Qué es la entrega «exactamente una vez» (*exactly-once*) en un bus de eventos y por qué es tan difícil de lograr?
   Pista: busca «exactly-once semantics Kafka».
4. ¿Qué es la fuga de ingresos (*revenue assurance*) como disciplina y qué controles típicos usan los operadores?
   Pista: busca «revenue assurance telecom controls».

### Para saber más

- [Una instalación sin tocar nada, capítulo 40 de Cómo funciona un telco](https://aaramirez.github.io/telco/40-una-instalacion-sin-tocar-nada.html) · lectura
- [La orden de servicio: del pedido comercial a las tareas técnicas, del curso de OSS](https://aaramirez.github.io/oss/06-orden-de-servicio.html) · lectura
- [Activación: hablarle a la OLT, al ACS y al RADIUS, del curso de OSS](https://aaramirez.github.io/oss/08-activacion.html) · lectura
- [Con el ACS y el BNG: el alta completa entre sistemas, del curso de Gestores de OLT](https://aaramirez.github.io/gestores-de-olt/13-acs-radius-y-bng.html) · lectura
- [Diagramas de secuencia en Mermaid (inglés)](https://mermaid.js.org/syntax/sequenceDiagram.html) · referencia

Lo que te llevas de este capítulo cabe en una frase: **el alta termina cuando el cliente navega y la facturación lo sabe; cualquier punto intermedio es una orden que alguien tiene que vigilar.**
