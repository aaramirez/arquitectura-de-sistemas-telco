---
titulo: "Por dónde entra el cliente: canales, contact center y CRM"
curso: "Arquitectura de los sistemas de un telco: qué hace cada uno y cómo se hablan"
posicion: "Capítulo 03 de 20"
url: https://aaramirez.github.io/arquitectura-de-sistemas-telco/03-canales-y-crm.html
autor: "Alexander A. Ramírez M."
licencia: "CC BY-SA 4.0 (https://creativecommons.org/licenses/by-sa/4.0/deed.es)"
---

# Por dónde entra el cliente: canales, contact center y CRM

*Carmen escribe por WhatsApp, llama, abre la app y pasa por la tienda, y espera que todos sepan lo mismo de ella. Este capítulo presenta la ficha de cada canal y del CRM, y muestra por qué los canales deben mostrar y capturar, pero nunca decidir.*

> Versión en Markdown de la página, para leerla con un asistente de IA. Los laboratorios y diagramas interactivos están en https://aaramirez.github.io/arquitectura-de-sistemas-telco/03-canales-y-crm.html.

Un jueves por la tarde, Carmen Díaz abre la app de Fibra Ejemplo para ver cuánto debe: la app dice US$ 52,00. Le parece raro, porque esa mañana pagó una parte en el banco, así que escribe por WhatsApp. El asistente le contesta US$ 29,00. Llama al 0800 y **Lucía**, en Contacto Uno, le dice que debe US$ 32,00. Esa noche entra al portal web y ve US$ 44,00. Cuatro canales, cuatro respuestas, y ninguna es la correcta.

**Fernando** recibe la queja el lunes, con la captura de las cuatro pantallas. **Silvana Ocampo** no necesita mirar el código para adivinar el problema: cada canal calcula la deuda por su cuenta. Este capítulo abre la primera familia del mapa, la de los **canales** (*channels*), los sistemas por donde entra el cliente, junto con el **CRM**, que junta lo que pasa en todos ellos. Cada sistema tiene su ficha con la misma forma, y al final verás por qué la respuesta de Carmen tiene que salir de un solo lugar.

*Diagrama: **Un hotel, una reserva.** Arriba, cuatro maneras de llegar al mismo hotel: la recepción, el teléfono, la página web y la app. Las cuatro flechas bajan a una sola caja, «la reserva», guardada en el sistema del hotel. Abajo, lo mismo en Fibra Ejemplo: la tienda, el centro de contacto, la web y la app bajan, por la pasarela de APIs, al CRM (la historia de Carmen) y a la facturación (su saldo). A la derecha, la regla: los mostradores cambian; la reserva es una sola.* ([ver el diagrama](https://aaramirez.github.io/arquitectura-de-sistemas-telco/03-canales-y-crm.html#03-diagrama-1))

## La analogía del hotel

> **Imagínalo así.** Reservas una habitación de hotel por la app. Al día siguiente llamas para pedir una cuna, y la telefonista ve tu reserva. Cuando llegas, la recepcionista ya sabe que pediste la cuna y te cobra lo mismo que viste en la app. La recepción, el teléfono, la web y la app son cuatro mostradores distintos, atendidos por personas o programas distintos, pero detrás hay **una sola reserva**. Imagina que cada mostrador tuviera su propia libreta: la telefonista no vería lo que pediste en la app y la recepcionista te cobraría otra tarifa.

Un operador tiene los mismos cuatro mostradores, y el mismo riesgo. Los canales son las caras del operador: cada uno tiene su diseño, su tecnología y su equipo. Detrás de ellos tiene que haber una sola reserva: un solo cliente en el CRM, un solo saldo en la facturación, un solo plan en el pedido. Las fichas de este capítulo dicen qué hace cada mostrador y, sobre todo, qué no debe hacer.

## Ficha de los canales digitales: web, app y autogestión

Fibra Ejemplo tiene dos canales digitales. La **web** es la página pública, con los planes y la consulta de cobertura, y el **portal de autogestión** (*self-service portal*), donde el cliente entra con su usuario a ver su cuenta, pagar y pedir cambios. La **app** de clientes hace lo mismo en el celular y agrega lo que solo un celular sabe hacer: avisar con una notificación que hay una falla en la zona.

**Web y portal de autogestión**

- **Qué hace:** muestra planes, cobertura y precios; deja ver y pagar la factura; recibe pedidos y reclamos.
- **Qué no hace:** no calcula la deuda ni el precio (los pide a la facturación y al catálogo); no guarda clientes (el dueño es el CRM).
- **★ Dueña de:** el contenido publicado de la página.
- **Con quién habla:** la pasarela de APIs y el sistema de identidad.
- **Quién la usa:** clientes y prospectos.
- **Ejemplos del mercado:** Drupal, WordPress, Liferay.
- **A fondo en:** el curso [Aplicaciones web](https://aaramirez.github.io/aplicaciones-web/temario.html).

**App de clientes**

- **Qué hace:** muestra el saldo y la factura; cambia la clave del Wi-Fi a través del ACS; avisa de fallas en la zona.
- **Qué no hace:** no tiene reglas de negocio propias (repetirlas en la app es el error clásico); no habla directo con la red.
- **★ Dueña de:** las preferencias de avisos del celular.
- **Con quién habla:** la pasarela de APIs y el sistema de identidad.
- **Quién la usa:** clientes.
- **Ejemplos del mercado:** Flutter y React Native para construirla; Firebase Cloud Messaging para los avisos.
- **A fondo en:** el curso [Aplicaciones móviles](https://aaramirez.github.io/aplicaciones-moviles/temario.html).

Fíjate en la columna «con quién habla»: los dos hablan **solo** con la pasarela de APIs y con identidad. Ni la web ni la app conocen la dirección de la facturación, del CRM o del ACS. Todo lo piden a la **pasarela de APIs** (*API gateway*), la puerta única de la capa de integración, que autentica al cliente, limita cuántos pedidos puede hacer por minuto y los reparte entre los sistemas de atrás.

### El BFF: una puerta a la medida de cada pantalla

La pantalla de inicio de la app de Carmen muestra cuatro cosas: su nombre, su saldo, su plan y el estado de su Wi-Fi. Son datos de cuatro dueños distintos: el CRM, la facturación, el pedido y el ACS. Si la app tuviera que hacer cuatro pedidos, uno a cada sistema, sería lenta en una conexión móvil, gastaría batería y, peor, tendría que saber qué sistema es dueño de qué.

La solución es un **BFF** (*Backend for Frontend*, servidor a la medida de una interfaz): una pieza de la pasarela que conoce cada pantalla. La app hace **un solo pedido**, «pantalla de inicio de Carmen», y el BFF hace los cuatro por detrás, en paralelo, junta las respuestas y le devuelve a la app exactamente lo que va a dibujar. La web tiene su propio BFF, con su propia pantalla, y el centro de contacto, el suyo. Lo importante es lo que el BFF **no** hace: no calcula el saldo, no decide si Carmen puede subir de plan, no guarda nada. Solo pide, junta y entrega. Por eso, en el catálogo de funciones del curso, «armar la pantalla de inicio de la app» es del BFF, pero «mostrar el saldo» es de la facturación.

*Diagrama: **Los canales digitales y su BFF, en el nivel de contenedores.** Arriba, Carmen con su celular y su computadora. Debajo, la app y la web en el color de los canales. Cada una hace un solo pedido a su BFF, dentro de la pasarela de APIs (violeta): «pantalla de inicio» y «Mi cuenta». La pasarela consulta primero a identidad («¿quién es?») y después reparte en paralelo: al CRM, «nombre y teléfono»; a la facturación, «saldo»; al pedido, «plan contratado»; al catálogo, «planes para su casa»; y al ACS, «estado del Wi-Fi». Todas las flechas son continuas: pedir y esperar. Ninguna flecha va de la app o la web directo a un sistema del negocio o de la operación.* ([ver el diagrama](https://aaramirez.github.io/arquitectura-de-sistemas-telco/03-canales-y-crm.html#03-diagrama-2))

## Ficha del contact center

El **centro de contacto** (*contact center*) es el canal de las conversaciones: llamadas, chats y mensajes. En Fibra Ejemplo lo opera **Contacto Uno**, una empresa tercerizada que atiende a varios clientes corporativos desde sus propios sitios; la cola de Fibra Ejemplo responde en el 0800-555-0100. Por dentro tiene varias piezas que el curso [Cómo funciona un call center](https://aaramirez.github.io/call-center/temario.html) explica una por una; aquí basta con saber qué hace cada una:

- La **central telefónica** (*PBX*, *Private Branch Exchange*), que recibe las llamadas por **troncales SIP** (*SIP trunks*, líneas telefónicas que viajan por Internet con el protocolo SIP).
- El **IVR** (*Interactive Voice Response*, respuesta de voz interactiva), el menú de «marque 1 para…», que identifica al cliente y lo pone en la cola correcta.
- El **ACD** (*Automatic Call Distributor*, distribuidor automático de llamadas), que reparte las llamadas y los chats en **colas** (*queues*) entre los agentes libres.
- La **CTI** (*Computer Telephony Integration*, integración de la telefonía con la computadora), que cuando entra la llamada abre sola en la pantalla del agente la ficha del cliente que llama. El [capítulo 6 de ese curso](https://aaramirez.github.io/call-center/06-cti-y-ficha-del-cliente.html) muestra cómo.
- La **bandeja de WhatsApp**, que recibe los mensajes por la API de WhatsApp Business y los pone en las mismas colas que las llamadas.

**Centro de contacto**

- **Qué hace:** recibe llamadas y mensajes y los reparte en colas; le muestra al agente la pantalla del cliente; graba y mide cada atención.
- **Qué no hace:** no guarda la historia del cliente (la registra en el CRM); no diagnostica la red (consulta por las APIs).
- **★ Dueño de:** las grabaciones y los registros de llamadas; las colas, los tiempos de espera y las **tipificaciones** (*call dispositions*, la clasificación del motivo de cada contacto).
- **Con quién habla:** el CRM, la pasarela de APIs, el sistema de tickets e identidad.
- **Quién lo usa:** los agentes de Contacto Uno, como Lucía, y sus supervisores, como Mónica.
- **Ejemplos del mercado:** Asterisk, Genesys Cloud, Amazon Connect.
- **A fondo en:** el curso [Cómo funciona un call center](https://aaramirez.github.io/call-center/temario.html).

*Diagrama: **El centro de contacto por dentro y sus fronteras.** De izquierda a derecha: Carmen llama al 0800 o escribe por WhatsApp. La llamada entra por la troncal SIP a la central y pasa al IVR, que pide el número de cliente; el mensaje entra a la bandeja de WhatsApp. Las dos llegan al ACD, que las pone en la cola de Fibra Ejemplo y elige a Lucía. En ese momento la CTI le pide al CRM la ficha de Carmen (flecha continua «cliente 48214») y la abre en la pantalla de Lucía, que se arma con la pasarela de APIs (saldo, plan, estado de la ONT y del Wi-Fi). Al colgar, el centro de contacto guarda la grabación y la tipificación (★) y registra la interacción en el CRM. Todo lo que queda a la izquierda de la línea punteada es de Contacto Uno; lo de la derecha, de Fibra Ejemplo.* ([ver el diagrama](https://aaramirez.github.io/arquitectura-de-sistemas-telco/03-canales-y-crm.html#03-diagrama-3))

## Ficha de las tiendas y la fuerza de ventas

La tienda del centro y los vendedores que recorren Las Acacias puerta a puerta son el tercer canal. Andrés, el vendedor de tienda, usa una pantalla distinta de la que usa Carmen en la app, pero hace exactamente lo mismo que la web: consulta cobertura, ofrece planes, crea el pedido. Por eso la regla es la misma: **el mismo pedido desde otro mostrador**.

**Tiendas y fuerza de ventas**

- **Qué hace:** registra prospectos y ventas; consulta cobertura y ofertas; lleva las metas de cada vendedor.
- **Qué no hace:** no tiene precios propios (usa el catálogo); no guarda el pedido (lo crea en el pedido comercial).
- **★ Dueña de:** las metas y comisiones de cada vendedor.
- **Con quién habla:** el CRM, la pasarela de APIs e identidad.
- **Quién la usa:** vendedores de tienda, como Andrés, y vendedores puerta a puerta.
- **Ejemplos del mercado:** Salesforce Sales Cloud, Microsoft Dynamics 365 Sales, el punto de venta de Odoo.
- **A fondo en:** el curso [CRM](https://aaramirez.github.io/sistemas-crm/temario.html).

Lo único que es de verdad de las tiendas son las metas y las comisiones: cuánto vendió Andrés este mes y cuánto le toca. Todo lo demás lo piden o lo crean en otro sistema. Un vendedor que «tiene su propia lista de precios en una planilla» es una tienda con un segundo catálogo, y es la forma más rápida de vender un plan a un precio que la facturación no reconoce.

*Diagrama: **La ficha de las tiendas.** A la izquierda, la caja de las tiendas en el color de los canales, con su frase: el mismo pedido desde otro mostrador. Alrededor, los sistemas con los que habla: el CRM, la pasarela de APIs e identidad, y detrás de la pasarela, el catálogo, la factibilidad y el pedido. A la derecha, las siete partes de la ficha: qué hace (registra prospectos y ventas, consulta cobertura y ofertas, lleva las metas), qué no hace (no tiene precios propios, no guarda el pedido), ★ dueña de (metas y comisiones), con quién habla, quién la usa (vendedores de tienda y puerta a puerta), ejemplos del mercado y a fondo en.* ([ver el diagrama](https://aaramirez.github.io/arquitectura-de-sistemas-telco/03-canales-y-crm.html#03-diagrama-4))

## Ficha del CRM

Detrás de los cuatro mostradores está el **CRM** (*Customer Relationship Management*, gestión de la relación con el cliente), el sistema que **conoce a cada cliente**. Es la «reserva» de la analogía del hotel: quién es Carmen, cómo contactarla, qué casos abrió, qué conversaciones tuvo con el operador por cualquier canal. Y es, con el catálogo y el pedido, el sistema que más se confunde con lo que no es.

**CRM**

- **Qué hace:** registra prospectos y clientes; guarda los **casos** (*cases*, cada pedido o reclamo que hay que resolver) y las **interacciones** (*interactions*, cada contacto por cualquier canal); arma la **vista 360** del cliente, la pantalla que junta todo lo que se sabe de él.
- **Qué no hace:** no fija precios ni calcula saldos; no configura la red ni guarda puertos.
- **★ Dueño de:** el cliente y sus datos de contacto; los prospectos y la demanda sin cobertura; los casos y las interacciones.
- **Con quién habla:** el centro de contacto, las tiendas, la pasarela de APIs, el catálogo, el pedido, la facturación, la factibilidad, los tickets y el bus de eventos.
- **Quién lo usa:** ventas, atención, cobranza y marketing.
- **Ejemplos del mercado:** Salesforce, Microsoft Dynamics 365, Odoo CRM, SuiteCRM.
- **A fondo en:** el curso [CRM: el sistema que conoce a cada cliente](https://aaramirez.github.io/sistemas-crm/temario.html).

La vista 360 merece una advertencia. Que el CRM **muestre** el saldo de Carmen no lo hace dueño del saldo: lo pide a la facturación en el momento, como hace el BFF. Muchos CRM del mercado permiten guardar campos propios, y la tentación de copiar ahí el plan, el saldo o la serie de la ONT «para tenerlos a mano» es enorme. Cada campo copiado es una segunda versión que alguien va a corregir en el lugar equivocado. El capítulo 2 ya dio la regla: el CRM guarda la referencia (el número de cuenta, el identificador de servicio), no su propia versión.

Una pieza del CRM sí es suya y suele olvidarse: la **demanda sin cobertura**. Cuando alguien de Los Robles, un barrio sin red, pregunta por fibra, la factibilidad dice que no, pero el CRM guarda el prospecto con su dirección. Esa lista es la que, sumada, convence a Fernando de construir una zona nueva; el capítulo 12 sigue ese camino.

*Diagrama: **La ficha del CRM.** A la izquierda, la caja del CRM en el color del negocio con su frase: conoce a cada cliente. Alrededor, los sistemas con los que habla: centro de contacto y tiendas (canales); catálogo, pedido y facturación (negocio); APIs y bus de eventos (integración); factibilidad y tickets (operación). La línea al bus es discontinua: el CRM se entera por eventos de lo que pasa en los pedidos. A la derecha, las siete partes de la ficha: qué hace, qué no hace, ★ dueño de (cliente y datos de contacto, prospectos y casos), con quién habla, quién lo usa, ejemplos del mercado y a fondo en.* ([ver el diagrama](https://aaramirez.github.io/arquitectura-de-sistemas-telco/03-canales-y-crm.html#03-diagrama-5))

Ahora enciende cada canal en el mapa y mira a quién le pide cada uno lo que muestra.

> **Laboratorio interactivo: El mapa de Fibra Ejemplo, versión 2**
>
> Elige un canal (web, app, centro de contacto o tiendas) y mira en el mapa a qué sistemas consulta para armar la pantalla del cliente, con el dato escrito sobre cada flecha. Las cajas que todavía no se presentaron se ven como fantasmas: son los dueños de los datos que verás en los capítulos siguientes.
>
> Se usa en la página: https://aaramirez.github.io/arquitectura-de-sistemas-telco/03-canales-y-crm.html#03-lab-1

## La omnicanalidad como problema de arquitectura

Carmen no piensa en canales. Escribe por WhatsApp a la mañana, llama a la tarde y abre la app a la noche, y espera que el operador recuerde todo. A eso se le llama **omnicanalidad** (*omnichannel*): que el cliente pueda empezar una conversación en un canal y seguirla en otro sin repetir nada. Es distinta de la **multicanalidad** (*multichannel*), que es tener muchos canales, cada uno con su propia memoria.

La omnicanalidad suele venderse como un problema de experiencia del cliente, pero es, antes que nada, un **problema de arquitectura**: ¿dónde se guarda cada interacción, y quién puede leerla? Si la conversación de WhatsApp queda en la bandeja de Contacto Uno, la llamada en la grabadora y el pedido de la app en la base de la app, nadie tiene la historia completa. Lucía le va a volver a preguntar a Carmen lo mismo que ya contó por WhatsApp.

La respuesta de Fibra Ejemplo es la del capítulo 2, aplicada a las interacciones: **el CRM es el dueño de las interacciones y de los casos**. Cada canal registra cada contacto en el CRM, con su canal, su hora, su motivo y un enlace a lo que es suyo (la grabación sigue siendo del centro de contacto; el CRM guarda la referencia). Así, cuando Carmen llama, la CTI abre su ficha y Lucía ve la conversación de WhatsApp de la mañana. El [capítulo 10 de Cómo funciona un call center](https://aaramirez.github.io/call-center/10-omnicanalidad.html) explica cómo lo resuelve la plataforma del centro de contacto; aquí importa la frontera: la plataforma reparte las conversaciones, el CRM las recuerda.

*Diagrama: **Un día de Carmen, una sola historia.** Una línea de tiempo de izquierda a derecha, con cuatro momentos: 9:10, escribe por WhatsApp («¿cuánto debo?»); 15:30, llama al 0800 y la atiende Lucía; 21:00, abre la app y ve su saldo; al día siguiente, pasa por la tienda. Debajo de cada momento, una flecha baja a la misma franja: la historia de Carmen en el CRM, donde aparece una interacción por cada contacto, con su canal, su hora y su motivo. La grabación de la llamada y el chat de WhatsApp quedan en el centro de contacto (★), y el CRM guarda solo su referencia (◇). Arriba, en gris, el mismo día sin CRM compartido: cuatro libretas separadas que no se ven entre sí.* ([ver el diagrama](https://aaramirez.github.io/arquitectura-de-sistemas-telco/03-canales-y-crm.html#03-diagrama-6))

## Lo que un canal no debe hacer

Volvamos a las cuatro respuestas de Carmen. ¿Qué pasó en cada canal?

- La **app** mostraba el monto de la última factura, US$ 52,00, porque alguien programó «saldo = última factura». No restaba pagos ni créditos.
- El asistente de **WhatsApp** tenía su propia tabla de precios, con el precio viejo del plan (US$ 49,00), y le restaba el pago de la mañana: US$ 29,00.
- El guion de **Lucía** decía «saldo = facturas menos pagos», con los datos de una copia en el CRM que se refrescaba cada hora: veía el pago, pero no la nota de crédito de US$ 8,00 que la facturación le había dado a Carmen por una falla. US$ 32,00.
- El portal **web** usaba una copia de la facturación que se cargaba cada noche: veía la nota de crédito, pero no el pago de la mañana. US$ 44,00.

La respuesta correcta, la que tenía la facturación, era US$ 24,00: la factura de US$ 52,00, menos la nota de crédito de US$ 8,00, menos el pago de US$ 20,00. Cada canal había hecho algo razonable por su cuenta, y por eso cada uno estaba mal.

Es el error más común de la capa de canales: **repetir una regla de negocio en cada canal**. La regla de cómo se calcula la deuda, si un cliente puede subir de plan, qué planes se venden en una dirección o cuánto cuesta la reconexión vive en un solo sistema dueño (la facturación, el catálogo, el pedido). Si se copia en la app, en la web, en el bot y en el guion del centro de contacto, hay cuatro versiones que cambian en momentos distintos. El día que cambia el precio, uno de los cuatro se olvida.

La regla de arquitectura es corta: **los canales muestran y capturan; las reglas y los datos viven detrás, en un solo lugar para todos**. Un canal puede decidir cómo se ve algo (el color, el orden, el texto del botón); no puede decidir cuánto vale. Y si un canal necesita rapidez, usa la caché de la pasarela por unos segundos, nunca una copia propia que se carga cada noche.

*Diagrama: **«¿Cuánto debo?»: cuatro reglas o una.** Dos paneles. A la izquierda, «antes»: cuatro canales (app, WhatsApp, centro de contacto y web), cada uno con su propia regla y su propia fuente (la última factura, una tabla de precios vieja, una copia horaria en el CRM, una copia nocturna), y cuatro respuestas distintas en rojo: 52, 29, 32 y 44 dólares. A la derecha, «después»: los cuatro canales piden por la pasarela de APIs a la facturación (★), que aplica la única regla (factura de 52, menos crédito de 8, menos pago de 20) y devuelve 24 dólares a los cuatro, en verde. Una nota en la pasarela: caché de 60 segundos.* ([ver el diagrama](https://aaramirez.github.io/arquitectura-de-sistemas-telco/03-canales-y-crm.html#03-diagrama-7))

> **Laboratorio interactivo: «¿Cuánto debo?» por cuatro canales**
>
> Haz la pregunta de Carmen por la web, la app, WhatsApp y el centro de contacto, y mira el camino de cada respuesta. Con «Cada canal calcula por su cuenta», cada uno usa su propia regla y su propia copia; con «Todos preguntan a la facturación», pasan por la pasarela de APIs. Después pulsa «Carmen paga los US$ 24,00» y mira qué canales se enteran.
>
> Se usa en la página: https://aaramirez.github.io/arquitectura-de-sistemas-telco/03-canales-y-crm.html#03-lab-2

## Con quién habla cada uno: la pantalla del agente

La pantalla de Lucía es el mejor ejemplo de todo el capítulo junto. Cuando entra la llamada de Carmen, en unos dos segundos tiene que mostrar quién es, qué contrató, cuánto debe, si su ONT está en línea y con qué potencia, y si su Wi-Fi funciona. Son datos de seis dueños: el CRM, el pedido, la facturación, el gestor de OLT y el ACS, más el catálogo si Carmen quiere cambiar de plan.

El camino es el del BFF, con una pieza más al principio:

1. La central recibe la llamada y el IVR identifica a Carmen por su número de cliente.
2. La CTI le pide al CRM la ficha de Carmen y la abre en la pantalla de Lucía.
3. La pantalla le pide al BFF del centro de contacto, en la pasarela de APIs, el resto: «cliente 48214, pantalla del agente».
4. El BFF pide en paralelo el plan al pedido, el saldo a la facturación, el estado y la potencia de la ONT al gestor de OLT y el estado del Wi-Fi al ACS.
5. Junta las respuestas y las devuelve a la pantalla de Lucía.

Si Carmen pide subir de plan, la pantalla vuelve a pasar por la pasarela para preguntarle al catálogo qué planes puede contratar en su casa, y el pedido de cambio lo crea el pedido comercial, no la pantalla. La pantalla del agente no tiene una sola regla de negocio: es una ventana con seis vidrios, cada uno a un dueño distinto.

*Diagrama: **Cómo se arma la pantalla de Lucía.** Participantes arriba: el centro de contacto (central, IVR y CTI), el CRM, la pasarela de APIs, el pedido, la facturación, el gestor de OLT y el ACS. El tiempo corre hacia abajo. ① Entra la llamada de Carmen. ② El IVR la identifica: cliente 48214. ③ La CTI pide la ficha al CRM y ④ la recibe. ⑤ La pantalla pide al BFF «pantalla del agente, 48214». ⑥ a ⑨: el BFF pide en paralelo el plan, el saldo, el estado y la potencia de la ONT y el estado del Wi-Fi. ⑩ El BFF devuelve todo junto. A la derecha, las fases: identificar, ficha y pantalla, con la cantidad de mensajes de cada una.* ([ver el diagrama](https://aaramirez.github.io/arquitectura-de-sistemas-telco/03-canales-y-crm.html#03-diagrama-8))

## ¿Qué sistema lo hace?

Las funciones de la capa de canales y del CRM, del catálogo común del curso:

| Función | ★ Dueño | ◇ Consultan |
|---|---|---|
| Registrar un prospecto | CRM | Centro de contacto, tiendas, web |
| Ver la historia de llamadas y casos de un cliente | CRM | Centro de contacto |
| Ver los datos de contacto del cliente | CRM | Centro de contacto, facturación, FSM |
| Registrar una queja formal | CRM | Centro de contacto, tickets |
| Saber por qué canal llegó un cliente | CRM | Lago de datos |
| Atender por WhatsApp | Centro de contacto | CRM |
| Poner a un cliente en la cola correcta del IVR | Centro de contacto | CRM, tickets |
| Grabar una llamada | Centro de contacto | — |
| Calcular cuántos agentes hacen falta por hora | Centro de contacto | Lago de datos |
| Iniciar sesión en la app o en el portal | Identidad | App, web |
| Armar la pantalla de inicio de la app | APIs (BFF) | Facturación, CRM, ACS |
| Mostrar el saldo en la app y en la web | Facturación | APIs, app, web |
| Cambiar la clave del Wi-Fi desde la app | ACS | App, APIs |
| Registrar una venta en la tienda | Pedido | Tiendas, CRM, catálogo |
| Ver las metas de venta de cada vendedor | Tiendas | CRM |
| Publicar la página de planes y precios | Web | Catálogo |
| Recibir avisos en el celular | App | CRM, gestión de servicio |

Mira la columna del dueño: de diecisiete funciones que el cliente o el agente hacen «en un canal», solo seis son de verdad de un canal (atender, encolar, grabar, dimensionar, las metas y publicar la página), y una séptima, recibir avisos, lo es solo en parte: la app es dueña de las preferencias del celular, pero el aviso de una falla lo decide la gestión de servicio. El resto es del CRM, de la facturación, del ACS, del pedido o de identidad, aunque se vea en la pantalla de un canal.

### Práctica (en el navegador): Mira cómo describe al cliente una API estándar del TM Forum

El TM Forum publica las **Open APIs**, contratos de API estándar para los sistemas de un operador. La del CRM es la **TMF629 Customer Management**. Vas a leer su contrato, escrito en **OpenAPI** (el formato estándar para describir una API), directamente en el navegador, sin instalar nada.

1. Abre el [repositorio de la TMF629 en GitHub](https://github.com/tmforum-apis/TMF629_CustomerManagement) y haz clic en el archivo `TMF629-Customer_Management-v5.0.1.oas.yaml`.
2. Pulsa el botón *Raw* para ver el texto completo y busca (Ctrl+F, o Cmd+F en Mac) `/customer:`. Mira qué operaciones ofrece: listar, crear, leer, modificar y borrar clientes.
3. Busca `contactMedium` y después `account:` y `paymentMethod`. Fíjate en qué tipo usa cada uno: `ContactMedium`, `AccountRef` y `PaymentMethodRef`.
4. Busca `listener/customerCreateEvent`: es el aviso que manda el CRM cuando se crea un cliente.
5. Si quieres verlo dibujado, abre [editor.swagger.io](https://editor.swagger.io), borra el ejemplo y pega el texto completo del archivo.

**Qué observar:** el cliente de la TMF629 guarda **dentro** sus medios de contacto (teléfonos, correos, direcciones de contacto), porque el CRM es su dueño; en cambio, la cuenta y el medio de pago aparecen como **referencias** (`AccountRef`, `PaymentMethodRef`: un identificador y un enlace), porque sus dueños son la facturación y pagos. Es la regla del capítulo 2 escrita en un estándar internacional. Los eventos (`customerCreateEvent`, `customerStateChangeEvent`) son la forma en que los demás sistemas se enteran de un cliente nuevo sin preguntar; el capítulo 9 los usa en el bus. El archivo es largo: no hace falta leerlo entero, basta con encontrar esas palabras.

> **Un caso real.** Un operador FTTH de la región lanzó su app de autogestión en pocos meses y, para que fuera rápida, la conectó a una copia de la base de facturación que se cargaba cada noche. Durante el primer ciclo de cobranza, la app siguió mostrando deuda a los clientes que habían pagado esa mañana, y el centro de contacto recibió cientos de llamadas de clientes que querían saber si su pago había llegado. La corrección no fue mejorar la copia, sino eliminarla: la app pasó a pedir el saldo a la facturación por la pasarela de APIs, con una caché de pocos segundos. Las llamadas por «ya pagué y sigue apareciendo la deuda» casi desaparecieron.

Lo que te llevas de este capítulo es la frontera de toda la capa de canales: **los canales muestran y capturan; las reglas y los datos viven detrás, en un solo lugar para todos**. La web, la app, el centro de contacto y las tiendas son mostradores; el CRM recuerda a cada cliente y cada conversación; y lo demás (el precio, el saldo, el plan, el Wi-Fi) se pide a su dueño por la pasarela de APIs. El siguiente capítulo presenta a esos dueños del lado del dinero: el catálogo, el pedido, la facturación, los pagos y el ERP.

### Pruébate

- **¿Por qué la web y la app de Fibra Ejemplo hablan solo con la pasarela de APIs y con identidad?**
  Respuesta: Para no tener que conocer la dirección ni las reglas de cada sistema de atrás, y para que ningún canal pueda saltarse la autenticación ni las reglas del dueño de cada dato.
- **¿Qué hace un BFF y qué no hace?**
  Respuesta: Junta en un solo pedido lo que necesita una pantalla: pide a varios sistemas en paralelo y devuelve la respuesta armada. No calcula saldos ni decide reglas de negocio, ni guarda datos.
- **¿De qué datos es dueño el centro de contacto y de cuáles no?**
  Respuesta: Es dueño de las grabaciones, los registros de llamadas, las colas, los tiempos de espera y las tipificaciones. No es dueño de la historia del cliente (la guarda el CRM) ni de ningún dato de la red.
- **El CRM muestra el saldo de Carmen en la vista 360. ¿Es dueño del saldo?**
  Respuesta: No. Lo pide a la facturación en el momento; si lo copiara en un campo propio, tendría una segunda versión que tarde o temprano no coincidiría.
- **¿Por qué la omnicanalidad es un problema de arquitectura y no solo de experiencia?**
  Respuesta: Porque exige decidir dónde se guarda cada interacción y quién puede leerla: si cada canal guarda su propia historia, nadie tiene la completa. En Fibra Ejemplo, el dueño de las interacciones es el CRM.
- **En el caso de las cuatro respuestas de Carmen, ¿cuál era el error de arquitectura?**
  Respuesta: Que cada canal calculaba la deuda con su propia regla y su propia copia de los datos. La regla debe vivir solo en la facturación, y los canales deben pedirle el saldo.

### Para investigar

*Estas preguntas no se responden en el capítulo: búscalas por tu cuenta.*

1. ¿Qué son OAuth 2.0 y OpenID Connect, y por qué la app no debería guardar la contraseña del cliente?
   Pista: busca «OAuth 2.0 authorization code PKCE app móvil».
2. ¿Cómo limita una pasarela de APIs la cantidad de pedidos por minuto (*rate limiting*) y por qué lo hace?
   Pista: busca «token bucket rate limiting».
3. ¿Qué es SIP y en qué se diferencia una troncal SIP de una línea telefónica tradicional?
   Pista: busca «SIP trunking explicado».
4. ¿Qué es GraphQL y por qué algunos equipos lo usan en lugar de un BFF por pantalla?
   Pista: busca «GraphQL vs Backend for Frontend».
5. ¿Qué condiciones pone Meta para que una empresa use la API de WhatsApp Business?
   Pista: busca «WhatsApp Business Platform plantillas de mensaje ventana de 24 horas».

### Para saber más

- [Atención al cliente, capítulo 35 de Cómo funciona un telco](https://aaramirez.github.io/telco/35-atencion-al-cliente.html) · lectura
- [Omnicanalidad, capítulo 10 de Cómo funciona un call center](https://aaramirez.github.io/call-center/10-omnicanalidad.html) · lectura
- [El patrón Backend for Frontend (Sam Newman, inglés)](https://samnewman.io/patterns/architectural/bff/) · lectura
- [TMF629 Customer Management, la Open API del TM Forum (inglés)](https://github.com/tmforum-apis/TMF629_CustomerManagement) · referencia
