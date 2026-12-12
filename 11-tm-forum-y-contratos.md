---
titulo: "El idioma común: TM Forum, eTOM, SID, ODA, las Open APIs y los demás estándares del sector"
curso: "Arquitectura de los sistemas de un telco: qué hace cada uno y cómo se hablan"
posicion: "Capítulo 11 de 20"
url: https://aaramirez.github.io/arquitectura-de-sistemas-telco/11-tm-forum-y-contratos.html
autor: "Alexander A. Ramírez M."
licencia: "CC BY-SA 4.0 (https://creativecommons.org/licenses/by-sa/4.0/deed.es)"
---

# El idioma común: TM Forum, eTOM, SID, ODA, las Open APIs y los demás estándares del sector

*Cada proveedor llama distinto al cliente, al pedido y al servicio, y cada integración termina con un traductor hecho a mano. Este capítulo presenta el idioma común que la industria construyó para eso: un mapa de procesos, un diccionario de datos, una arquitectura por componentes y unas APIs con número, puestos sobre el mapa de Fibra Ejemplo, y las reglas para cambiar un contrato sin romper a nadie.*

> Versión en Markdown de la página, para leerla con un asistente de IA. Los laboratorios y diagramas interactivos están en https://aaramirez.github.io/arquitectura-de-sistemas-telco/11-tm-forum-y-contratos.html.

**Fibra Ejemplo** quiere cambiar su sistema de facturación. Tres proveedores presentan sus ofertas, y **Fernando**, el gerente de tecnología, le pide a **Silvana Ocampo** que las compare. A la media hora, Silvana está frustrada. Uno llama «abonado» a lo que el CRM llama «cliente»; otro distingue «suscriptor» de «titular»; el tercero tiene una «cuenta» que es a veces el cliente y a veces la cuenta de facturación. Las tres prometen «integración completa con el CRM y el gestor de órdenes», pero ninguna dice cómo.

Silvana vuelve a la reunión con una propuesta: «Pidamos que cada uno nos responda en el mismo idioma. Que nos digan qué procesos del eTOM cubren, qué entidades del SID manejan, qué componente de ODA son y qué Open APIs del TM Forum implementan, con su versión. Así comparamos manzanas con manzanas, y la integración la escribimos una vez».

El capítulo 9 dijo que cada frontera del mapa necesita un contrato. Este capítulo presenta los contratos que ya escribió la industria.

## Por qué un idioma común

El **TM Forum** (*TeleManagement Forum*) es una asociación sin fines de lucro de operadores de telecomunicaciones y de sus proveedores de sistemas, fundada en 1988. Su trabajo principal es escribir, entre todos, los modelos de referencia de cómo funciona un operador por dentro: qué procesos tiene, qué datos maneja, en qué componentes se divide y cómo se hablan esos componentes. Sus documentos más conocidos tienen nombres propios que vale la pena reconocer: **eTOM**, **SID**, **ODA** y las **Open APIs**.

Un idioma común resuelve tres problemas concretos:

- **Comparar proveedores.** Si todos describen su producto con el mismo mapa, se ve qué cubre cada uno y qué queda afuera.
- **Integrar sin traductor.** Si dos sistemas hablan la misma API, se conectan con menos código a medida. Sin modelo común, cada par de sistemas necesita su traductor; con cuatro sistemas son seis traductores, con diez son cuarenta y cinco, la misma cuenta del capítulo 9.
- **No reinventar el modelo.** El TM Forum ya pensó cómo se relacionan un cliente, una cuenta, un producto, un servicio y un recurso, con la experiencia de cientos de operadores. Empezar desde ahí ahorra años de errores.

*Diagrama: **Antes y después de un idioma común.** A la izquierda, cuatro sistemas llaman distinto a la misma persona (cliente, abonado, suscriptor, titular) y entre cada par hace falta un traductor: con cuatro ya son seis. A la derecha, los cuatro hablan con el vocabulario del SID y las Open APIs (TMF629 para el cliente, TMF622 para el pedido, TMF641 para la orden de servicio, TMF678 para la factura), y cada uno traduce una sola vez, a su modelo interno.* ([ver el diagrama](https://aaramirez.github.io/arquitectura-de-sistemas-telco/11-tm-forum-y-contratos.html#11-diagrama-1))

## eTOM: los procesos en niveles

El **eTOM** (*enhanced Telecom Operations Map*, mapa mejorado de operaciones de telecomunicaciones), hoy llamado también *Business Process Framework*, es el mapa de **procesos** de un operador: todo lo que hace la empresa, de la estrategia a la reparación, ordenado en niveles que se abren como carpetas. En el nivel más alto hay tres grandes áreas: **estrategia, infraestructura y producto** (planear y diseñar), **operaciones** (atender a los clientes de hoy) y **gestión de la empresa** (finanzas, personas, riesgo).

Las operaciones se cruzan de dos maneras, y ese cruce es lo más útil del eTOM:

- **En columnas, por el tipo de trabajo:** **cumplimiento** (*fulfillment*: vender y activar), **aseguramiento** (*assurance*: vigilar y reparar) y **facturación** (*billing*: cobrar). Se las conoce juntas por sus iniciales en inglés, **FAB**.
- **En filas, por de qué se ocupa:** el cliente, el servicio, el recurso y los socios o proveedores.

Cada casilla es un grupo de procesos, y cada sistema del mapa de Fibra Ejemplo cae en una o en varias.

*Diagrama: **El eTOM con los sistemas de Fibra Ejemplo encima.** A la izquierda, estrategia, infraestructura y producto, con el catálogo, el GIS para diseñar la red y BI. En el centro, las operaciones con sus tres columnas (cumplimiento, aseguramiento y facturación) y sus cuatro filas (cliente, servicio, recurso y socios). En cumplimiento: CRM y pedido; órdenes y orquestador; inventario, IPAM, ACS, gestor de OLT y RADIUS; FSM con los contratistas. En aseguramiento: tickets y el centro de contacto; gestión de servicio; NMS; Contacto Uno. En facturación: facturación y pagos; mediación; el uso que cuenta RADIUS; los pagos a terceros en el ERP. Abajo, la gestión de la empresa, con el ERP, identidad y la CMDB. Cada chip lleva el color de su capa en el mapa del curso.* ([ver el diagrama](https://aaramirez.github.io/arquitectura-de-sistemas-telco/11-tm-forum-y-contratos.html#11-diagrama-2))

Lo que muestra la figura es que **las capas del mapa del curso y las columnas del eTOM son dos cortes distintos del mismo operador**. El mapa ordena por *qué tipo de sistema* es; el eTOM, por *qué proceso* sirve. El alta de Carmen recorre toda la columna de cumplimiento de arriba abajo; su falla, la de aseguramiento; su factura, la de facturación. Los flujos de punta a punta de la Parte 4 del curso son, en el idioma del eTOM, recorridos verticales por esas columnas.

## SID: el diccionario de datos

El **SID** (*Shared Information/Data Model*, modelo compartido de información y datos), también llamado *Information Framework*, es el diccionario de **datos**: define las entidades del operador, sus atributos y cómo se relacionan, organizadas en dominios. Sus entidades principales son exactamente las que el capítulo 2 usó para preguntar de quién es cada dato:

- La **parte** (*Party*): una persona o una organización, con independencia de qué papel juega. Carmen Díaz es una parte.
- El **cliente** (*Customer*): el papel que juega una parte cuando contrata; tiene cuentas de facturación.
- El **producto** (*Product*): lo que se vende, que sale de una **oferta** del catálogo (*ProductOffering*). Hogar 500 + Voz.
- El **servicio** (*Service*): lo que la red promete. El SID distingue el que ve el cliente (*CustomerFacingService*, CFS) del que necesita la red por dentro (*ResourceFacingService*, RFS).
- El **recurso** (*Resource*): lo que se gasta para cumplirlo: un puerto, una ONT, una dirección IP.
- El **lugar** (*Place*): la dirección donde se instala.

*Diagrama: **Las entidades del SID con los datos de Carmen.** Arriba, la parte: Carmen Díaz, una persona, que juega el papel de cliente. De izquierda a derecha: el cliente 48214 con su cuenta de facturación, que contrata; el producto Hogar 500 + Voz, que sale de una oferta del catálogo y se realiza con; los servicios `acceso-500-250` y `hogar-500-voz`, que usan; los recursos: el puerto `0/5/3`, la ONT `EJMP0002D214` y la IP `100.64.12.142`. Abajo, el lugar, Las Acacias casa 214, al que apuntan el producto y los recursos.* ([ver el diagrama](https://aaramirez.github.io/arquitectura-de-sistemas-telco/11-tm-forum-y-contratos.html#11-diagrama-3))

La separación entre parte y cliente parece un detalle y evita un error clásico. Si Carmen además es la dueña de la Farmacia Las Acacias, cliente pyme de Fibra Ejemplo, es **una sola parte con dos papeles**, y su teléfono o su correo se cambian en un solo lugar. Sin esa separación, el CRM termina con dos Carmen Díaz que nadie sabe si son la misma persona. Nadie implementa el SID completo, que tiene miles de entidades; se usa como referencia para no olvidar relaciones y para nombrar las cosas igual que los demás.

## ODA: el operador armado por componentes

**ODA** (*Open Digital Architecture*, arquitectura digital abierta) es la propuesta más reciente del TM Forum y reemplaza a un mapa anterior de aplicaciones llamado TAM. Describe al operador como un conjunto de **componentes**: piezas de software con una frontera clara, que declaran qué Open APIs ofrecen, cuáles usan y qué eventos publican. Si un componente se cambia por el de otro proveedor que declara las mismas APIs, el resto no debería notarlo.

Los componentes se agrupan en bloques funcionales: la **interacción** con el cliente (los canales), la **gestión de partes** (quién es quién), el **comercio** (catálogo, pedido, facturación, pagos), la **producción** (todo lo que entrega y repara el servicio), la **inteligencia** (datos y análisis) y una franja de **desacople e integración** por donde se hablan todos. Debajo, una plataforma común, el **Canvas** de ODA, ofrece lo que comparten todos los componentes: identidad, observabilidad, despliegue.

*Diagrama: **Los sistemas de Fibra Ejemplo en los bloques de ODA.** Arriba, la interacción con los cuatro canales. Debajo, la franja de desacople e integración con la pasarela de APIs y el bus de eventos (TMF688). En el medio, cuatro bloques: gestión de partes con el CRM; comercio con el catálogo, el pedido, la mediación, la facturación y los pagos; producción con trece sistemas, de órdenes a RADIUS; inteligencia con el lago y BI. Abajo, la plataforma común con identidad y observabilidad; fuera de ODA quedan el ERP y la CMDB.* ([ver el diagrama](https://aaramirez.github.io/arquitectura-de-sistemas-telco/11-tm-forum-y-contratos.html#11-diagrama-4))

La figura y el mapa del curso cuentan lo mismo con otras palabras, y eso es lo valioso: Silvana puede llevar el mapa de Fibra Ejemplo a una reunión con un proveedor internacional y decir «este es nuestro componente de *Product Order Management*, implementa TMF622 v4 y publica sus eventos en TMF688», y el proveedor entiende sin una sola pregunta. Pruébalo sobre el mapa: cada sistema tiene anotado su componente de ODA y cada flecha del alta, la Open API que la implementa.

> **Laboratorio interactivo: El mapa de Fibra Ejemplo en idioma TM Forum**
>
> Avanza el alta de Carmen paso a paso: sobre cada flecha aparece la Open API que la implementa (TMF645, TMF622, TMF641…), y abajo, su nombre y si es una API o un evento. Toca o enfoca un sistema para ver qué componente de ODA es. Cambia al dato que cruza para comparar, y prueba también el cambio de plan, el corte y la falla.
>
> Avanza el flujo paso a paso y mira la Open API de cada flecha. Toca o enfoca un sistema para ver qué componente de ODA es.
>
> Se usa en la página: https://aaramirez.github.io/arquitectura-de-sistemas-telco/11-tm-forum-y-contratos.html#11-lab-1

## Las Open APIs más usadas

Las **Open APIs** del TM Forum son más de cincuenta especificaciones de APIs REST, publicadas como archivos OpenAPI, cada una identificada con un número `TMF` y una versión. Son la parte del TM Forum que más se usa en la práctica, porque se programa contra ellas. Estas son las que aparecen en el mapa de Fibra Ejemplo:

| API | Para qué | Dónde en Fibra Ejemplo |
|---|---|---|
| **TMF620** Product Catalog | consultar ofertas, precios y reglas | CRM, app y web le preguntan al catálogo |
| **TMF622** Product Ordering | crear y seguir un pedido de productos | el CRM crea `PC-48213` |
| **TMF641** Service Ordering | crear y seguir una orden de servicio | el gestor de órdenes crea `OS-77120` |
| **TMF638** Service Inventory | consultar los servicios instalados | gestión de servicio, tickets |
| **TMF639** Resource Inventory | consultar y reservar recursos | factibilidad y orquestador con el inventario |
| **TMF621** Trouble Ticket | abrir y seguir un ticket | CRM y centro de contacto con tickets |
| **TMF645** Service Qualification | preguntar si un servicio es posible en un lugar | el CRM pregunta la factibilidad |
| **TMF673** Geographic Address | validar y buscar direcciones | el GIS normaliza la casa 214 |

Junto a ellas, tres más cruzan todo el mapa: **TMF688** define cómo se publican y reciben los eventos, **TMF702** cómo se pide la activación de un recurso (la OLT, RADIUS y el ACS) y **TMF697** cómo se pide una orden de trabajo al FSM.

*Diagrama: **El alta de Carmen con la Open API de cada flecha.** Nueve participantes, de la pasarela de APIs, por donde pide la web, a la activación. En orden: TMF645 para la factibilidad, TMF639 para reservar el puerto, TMF620 para las ofertas, TMF622 para crear el pedido `PC-48213`, un evento TMF688 `pedido.creado`, TMF641 para la orden `OS-77120`, TMF697 para la visita, TMF639 para confirmar el puerto, TMF702 para activar la OLT, RADIUS y el ACS, y otro evento TMF688 `servicio.activado`. Abajo, cada número con su nombre.* ([ver el diagrama](https://aaramirez.github.io/arquitectura-de-sistemas-telco/11-tm-forum-y-contratos.html#11-diagrama-5))

Una Open API es un contrato de *forma*, no de *contenido*. TMF622 dice que un pedido tiene líneas (`productOrderItem`), que cada línea tiene una acción (`add`, `modify`, `delete` o `noChange`) y que la oferta se nombra por referencia, pero no dice qué ofertas existen ni qué características tiene Hogar 500: eso lo define cada operador en su catálogo. Dos sistemas que implementan TMF622 se entienden en la forma; en el contenido, todavía tienen que ponerse de acuerdo.

### Práctica (en la terminal): Envía un pedido de Fibra Ejemplo a un servidor TMF622 simulado

Vas a descargar la especificación OpenAPI pública de TMF622 desde el repositorio del TM Forum en GitHub, levantar con **Prism**, un simulador de código abierto, un servidor falso que la conoce, y enviarle el pedido de Carmen y cuatro pedidos rotos. Necesitas **Node.js** (18 o más nuevo, que trae el comando `npx`), Python 3.8 o más nuevo y el [código del curso](https://aaramirez.github.io/arquitectura-de-sistemas-telco/arquitectura-ejemplo.zip); no hace falta instalar nada más. Usa dos terminales en la carpeta `arquitectura-ejemplo/cap11`.

```
# Windows (PowerShell)
cd arquitectura-ejemplo/cap11
curl.exe -L -o TMF622-ProductOrder-v4.0.0.swagger.json https://raw.githubusercontent.com/tmforum-apis/TMF622_ProductOrder/main/TMF622-ProductOrder-v4.0.0.swagger.json
npx -y @stoplight/prism-cli@5.14.2 mock TMF622-ProductOrder-v4.0.0.swagger.json
python enviar_pedido.py
curl.exe -i -X POST http://127.0.0.1:4010/productOrder -H "Content-Type: application/json" -d "@pedido-carmen.json"

# macOS y Linux
cd arquitectura-ejemplo/cap11
curl -L -o TMF622-ProductOrder-v4.0.0.swagger.json https://raw.githubusercontent.com/tmforum-apis/TMF622_ProductOrder/main/TMF622-ProductOrder-v4.0.0.swagger.json
npx -y @stoplight/prism-cli@5.14.2 mock TMF622-ProductOrder-v4.0.0.swagger.json
python3 enviar_pedido.py
curl -i -X POST http://127.0.0.1:4010/productOrder -H "Content-Type: application/json" -d @pedido-carmen.json
```

1. En la primera terminal, descarga la especificación y levanta Prism (las dos primeras líneas después de `cd`). La primera vez, `npx` descarga Prism y puede tardar uno o dos minutos. Espera a que diga `Prism is listening on http://127.0.0.1:4010` y déjalo corriendo.
2. Abre `pedido-carmen.json` en un editor y busca el cliente (`relatedParty`), las dos líneas (`productOrderItem`), la oferta de cada una (`productOffering`) y el lugar de instalación (`place`).
3. En la segunda terminal, corre `enviar_pedido.py`: manda el pedido bueno y cuatro rotos (sin líneas, con una acción que no existe, una línea sin `id` y una oferta sin `id`).
4. Manda el pedido a mano con `curl` y mira la respuesta completa. Al terminar, detén Prism con Ctrl+C.

**Qué observar:** el pedido completo recibe `201 Created` y una respuesta inventada con la forma del contrato (Prism no guarda nada). Lo obligatorio en TMF622 v4 es poco: al menos una línea, y en cada una un `id` y una `action`; la oferta va por referencia, con su `id`, sin copiar el catálogo, y el lugar de instalación es una referencia a una dirección (que es de otra API, TMF673). Cada pedido roto recibe `400`, y Prism dice en la cabecera `sl-violations` qué campo no cumple el contrato y por qué. Prism a veces avisa también problemas de su propia respuesta inventada: esos dicen `response` y no son tuyos.

## Versionar contratos: cambios compatibles, versiones mayores, convivencia y retiro

Un contrato publicado tiene usuarios que no conoces del todo. Cambiarlo es delicado, y la regla que usa casi toda la industria distingue dos tipos de cambio:

- **Compatibles** (*backward compatible*): agregar un campo opcional, agregar una operación nueva, dar más detalle en un mensaje de error. Los que usan la versión anterior siguen funcionando sin tocar nada. Van en una **versión menor**: de la 4.0 a la 4.1.
- **Incompatibles** (*breaking changes*): renombrar o quitar un campo, volver obligatorio uno que era opcional, cambiar el tipo o el significado de un campo, mover un dato a otra estructura. Alguien se rompe. Van en una **versión mayor**: de la 4 a la 5.

A esa forma de numerar se le dice **versionado semántico** (*semantic versioning*). El TM Forum la usa en sus Open APIs: la versión 5 de TMF622, publicada en 2023, cambió la forma de nombrar al cliente dentro del pedido. En la v4, `relatedParty` trae el `id` y el `role` directamente; en la v5, el `id` va dentro de un objeto nuevo, `partyOrPartyRole`. Un sistema que lee la v4 no encuentra el cliente en un pedido v5.

*Diagrama: **Cómo se versiona un contrato.** Arriba a la izquierda, los cambios compatibles (versión menor); arriba a la derecha, los incompatibles (versión mayor), con el ejemplo de `relatedParty` en TMF622 v4 y v5. Abajo, una línea de tiempo: la v4 sigue publicada cuando se publica la v5; durante la convivencia, la app, las tiendas y el CRM se mudan uno por uno; la v4 se anuncia como obsoleta y se retira cuando ya nadie la usa.* ([ver el diagrama](https://aaramirez.github.io/arquitectura-de-sistemas-telco/11-tm-forum-y-contratos.html#11-diagrama-6))

Un cambio mayor nunca se hace «en el lugar». Se publica la versión nueva **al lado** de la vieja (por ejemplo, en `/v5/productOrder` junto a `/v4/productOrder`), se da un plazo de **convivencia** en el que cada consumidor se muda cuando puede, se anuncia la vieja como **obsoleta** (*deprecated*) con una fecha, se mide quién la sigue usando en la pasarela de APIs y se **retira** cuando ya no la usa nadie. Del otro lado, cada consumidor puede ayudar siendo un **lector tolerante** (*tolerant reader*): leer solo los campos que necesita e ignorar los que no conoce. Un consumidor estricto, que rechaza cualquier campo nuevo, convierte en incompatible hasta el cambio más inocente.

> **Laboratorio interactivo: Rompe el contrato**
>
> Sobre el pedido de Carmen en formato TMF622, marca cambios: agregar un campo opcional, renombrar `productOffering`, quitar el lugar, mandar `quantity` como texto, usar una acción nueva o volver obligatoria la cuenta de facturación. Mira qué sistemas siguen funcionando (el gestor de órdenes, una facturación estricta, un CRM tolerante y una app vieja que manda pedidos) y qué versión le corresponde al cambio.
>
> El pedido de Carmen, simplificado, en el formato de TMF622. Marca uno o varios cambios al contrato y mira qué sistemas siguen funcionando.
>
> Se usa en la página: https://aaramirez.github.io/arquitectura-de-sistemas-telco/11-tm-forum-y-contratos.html#11-lab-2

## Los otros estándares del sector

El TM Forum ordena el negocio y la operación, pero no es el único. Según de qué parte del operador se trate, mandan otros:

- **MEF LSO** (*Lifecycle Service Orchestration*, orquestación del ciclo de vida del servicio), del foro MEF: APIs para que dos operadores se coticen, se pidan y sigan servicios entre sí. Su punto de referencia **Sonata** es el que usaría Fibra Ejemplo si comprara o vendiera acceso mayorista a otro operador.
- **ETSI NFV** (*Network Functions Virtualisation*, virtualización de funciones de red), del instituto europeo de normas ETSI: cómo se describen y se orquestan funciones de red que corren como software en servidores comunes, con su arquitectura de gestión y orquestación, **MANO** (*Management and Orchestration*).
- **ETSI ZSM** (*Zero-touch network and Service Management*, gestión de red y servicios sin intervención): el marco para automatizar la operación de punta a punta, la idea de la red autónoma.
- **3GPP SA5**, el grupo del 3GPP que define la gestión, la orquestación y la tarificación de las redes móviles.
- **Broadband Forum**: las normas de la banda ancha fija. Sus TR-069 y TR-369 son los protocolos del ACS con el equipo de la casa (a fondo en el curso [Gestión remota de equipos](https://aaramirez.github.io/gestion-remota-de-equipos/temario.html)), y su TR-101 describe la agregación de banda ancha sobre Ethernet hacia el BNG.
- **Proyectos abiertos** como **ONAP** (*Open Network Automation Platform*), de la Linux Foundation, que implementa en código abierto la orquestación de servicios y de funciones de red.

*Diagrama: **Dónde se usa cada estándar.** Tres franjas: arriba, negocio y operación, con el TM Forum; en el medio, orquestación y automatización, con ONAP y ETSI ZSM; abajo, la red, con el Broadband Forum (TR-069, TR-369 y TR-101), ETSI NFV y 3GPP SA5. A la derecha, entre operadores, MEF LSO con Sonata hacia otro operador. Cada caja dice quién publica el estándar.* ([ver el diagrama](https://aaramirez.github.io/arquitectura-de-sistemas-telco/11-tm-forum-y-contratos.html#11-diagrama-7))

Un operador de fibra del tamaño de Fibra Ejemplo usa sobre todo dos: el TM Forum para sus sistemas de negocio y operación, y el Broadband Forum para su red de acceso. Los demás se vuelven importantes cuando la empresa crece hacia el móvil, virtualiza su red o empieza a vender acceso a otros operadores.

## Lo que los marcos no resuelven

Los marcos del TM Forum son un idioma, no un sistema listo para usar. Silvana tiene tres advertencias para quien se entusiasma:

- **El modelo perfecto que nadie implementa.** El SID completo tiene miles de entidades y el eTOM, cientos de procesos. Un operador que intenta implementarlos «tal cual» se pasa años modelando y nunca entrega nada. Se usan como referencia para nombrar y para no olvidar, y se adopta solo lo que hace falta.
- **Conforme no es compatible.** Dos productos que dicen implementar TMF622 pueden no entenderse: uno usa la v4 y otro la v5, uno trata la cuenta de facturación como obligatoria, los dos tienen extensiones propias. El TM Forum tiene pruebas de conformidad para sus APIs, y vale la pena pedir el resultado; aun así, la integración se prueba con datos reales.
- **El idioma no decide por ti.** Ningún marco dice si el perfil de velocidad vive en RADIUS o en la OLT, si el alta se orquesta o se coreografía, ni quién atiende la bandeja de excepciones. Esas son decisiones de arquitectura de cada operador, y son el tema de la Parte 5 del curso.

## El marco completo visto desde el negocio

Este capítulo usó el TM Forum para dibujar y negociar la arquitectura. La visión desde el negocio (cómo se usa el eTOM para ordenar las áreas, el catálogo y el pedido en detalle, y las Open APIs de la facturación y los pagos) está en el curso [BSS](https://aaramirez.github.io/bss/temario.html), capítulo 2, «El idioma común de la industria: TM Forum, eTOM, SID y Open APIs». La separación entre producto, servicio y recurso, que el SID formaliza, está a fondo en [OSS, capítulo 2](https://aaramirez.github.io/oss/02-producto-servicio-recurso.html), y la API de un sistema de red real con las Open APIs como referencia, en [Gestores de OLT, capítulo 12](https://aaramirez.github.io/gestores-de-olt/12-la-api-del-gestor.html).

> **Un caso real.** Un operador FTTH de la región licitó un sistema nuevo de pedidos y pidió en las bases que «cumpliera con TM Forum». Ganó el proveedor que más logos de conformidad mostraba. En la integración apareció la sorpresa: el sistema implementaba una versión de TMF622 distinta de la que usaba el portal de autogestión, y guardaba el lugar de instalación en una extensión propia. La segunda licitación, años después, fue distinta: las bases nombraban cada Open API con su número y su versión, pedían el resultado de las pruebas de conformidad y exigían una prueba de integración con un pedido real del operador antes de adjudicar. Tardaron un mes más en elegir y meses menos en integrar.

> **En la práctica.** Si participas en la compra de un sistema, pide que el proveedor responda en el idioma común: qué procesos del eTOM cubre, qué componente de ODA es y qué Open APIs implementa, con número y versión. Si trabajas en sistemas y vas a diseñar una API nueva, revisa primero si existe una Open API para eso: aunque no la implementes completa, usar sus nombres y su forma te ahorra discusiones. Y si trabajas en otra área, reconocer «TMF622» o «eTOM» en una presentación te dice de qué parte del operador se está hablando.

## ¿Qué sistema lo hace?

Las funciones de este capítulo, del catálogo común del curso.

| Función | ★ Dueño | ◇ Consultan |
|---|---|---|
| Publicar el contrato de una API | Pasarela de APIs | — |
| Cambiar un contrato sin romper a los consumidores | Pasarela de APIs | Bus de eventos |

La pasarela publica y controla los contratos de las APIs, pero quien los escribe y los versiona es el sistema dueño de cada API, como se vio en el capítulo 9.

Lo que te llevas de este capítulo es que **hablar el idioma de la industria le da a cada frontera del mapa un nombre, un contrato y una versión**: el eTOM dice qué proceso sirve cada sistema, el SID cómo se llaman sus datos, ODA qué componente es y las Open APIs con qué contrato se habla. Con eso, comparar proveedores, integrar y cambiar un contrato dejan de ser discusiones de vocabulario. La Parte 4 del curso usa todo lo anterior para seguir los flujos de punta a punta, empezando por cómo nace una zona nueva.

### Pruébate

- **¿Qué describe cada uno: eTOM, SID, ODA y las Open APIs?**
  Respuesta: El eTOM, los procesos; el SID, los datos y sus relaciones; ODA, los componentes de software y sus fronteras; las Open APIs, los contratos con que se hablan esos componentes.
- **¿Qué significan las columnas F, A y B del eTOM?**
  Respuesta: Cumplimiento (*fulfillment*: vender y activar), aseguramiento (*assurance*: vigilar y reparar) y facturación (*billing*: cobrar).
- **¿Por qué el SID separa la parte del cliente?**
  Respuesta: Porque una misma persona u organización puede jugar varios papeles (clienta residencial, dueña de una pyme, contacto de otra cuenta); separándolos, sus datos personales viven en un solo lugar.
- **¿Qué Open API usa el CRM para preguntar si hay cobertura y cuál para crear el pedido?**
  Respuesta: TMF645 (Service Qualification) para la factibilidad y TMF622 (Product Ordering) para el pedido.
- **Quieres agregar a TMF622 un campo opcional con el canal de venta. ¿Qué tipo de versión le corresponde y por qué?**
  Respuesta: Una versión menor, porque es un cambio compatible: los consumidores que no conocen el campo siguen funcionando.
- **¿Qué es un lector tolerante y por qué ayuda a versionar?**
  Respuesta: Un consumidor que lee solo los campos que necesita e ignora los desconocidos; con él, los cambios compatibles no lo rompen.

### Para investigar

*Estas preguntas no se responden en el capítulo: búscalas por tu cuenta.*

1. ¿Cómo está hecho por dentro el Canvas de ODA y qué tiene que ver con Kubernetes?
   Pista: busca «TM Forum ODA Canvas Kubernetes».
2. ¿Qué son las pruebas de conformidad de las Open APIs del TM Forum (CTK) y qué certifica un sello de conformidad?
   Pista: busca «TM Forum Open API conformance certification CTK».
3. ¿Qué diferencia hay entre los puntos de referencia Sonata, Cantata y Legato de MEF LSO?
   Pista: busca «MEF LSO reference points».
4. ¿Qué es un VNF y qué cambia, para la orquestación, cuando una función de red pasa a ser un contenedor (CNF)?
   Pista: busca «VNF vs CNF ETSI NFV».
5. ¿Por qué la v5 de las Open APIs del TM Forum usa `@type` en casi todos los objetos y qué es el polimorfismo en un esquema OpenAPI?
   Pista: busca «OpenAPI discriminator oneOf polymorphism».

### Para saber más

- [TM Forum en Wikipedia (inglés)](https://en.wikipedia.org/wiki/TM_Forum) · lectura
- [El eTOM o Business Process Framework en Wikipedia (inglés)](https://en.wikipedia.org/wiki/Business_Process_Framework_(eTOM)) · lectura
- [Las Open APIs del TM Forum en GitHub, con TMF622 (inglés)](https://github.com/tmforum-apis/TMF622_ProductOrder) · norma
- [Prism, el simulador de APIs de Stoplight (inglés)](https://github.com/stoplightio/prism) · herramienta
- [Versionado semántico 2.0.0](https://semver.org/lang/es/) · referencia
