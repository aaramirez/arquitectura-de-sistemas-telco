---
titulo: "Cómo se hablan los sistemas: APIs, eventos y buses"
curso: "Arquitectura de los sistemas de un telco: qué hace cada uno y cómo se hablan"
posicion: "Capítulo 09 de 20"
url: https://aaramirez.github.io/arquitectura-de-sistemas-telco/09-apis-eventos-y-buses.html
autor: "Alexander A. Ramírez M."
licencia: "CC BY-SA 4.0 (https://creativecommons.org/licenses/by-sa/4.0/deed.es)"
---

# Cómo se hablan los sistemas: APIs, eventos y buses

*Los sistemas de Fibra Ejemplo se hablan de dos maneras: preguntan y esperan la respuesta, o avisan lo que pasó y siguen con lo suyo. Este capítulo enseña a distinguirlas, muestra las cuatro formas de conectar un mapa que crece y termina con la tabla que dice qué va por API, qué va por evento y qué todavía viaja en un archivo de noche.*

> Versión en Markdown de la página, para leerla con un asistente de IA. Los laboratorios y diagramas interactivos están en https://aaramirez.github.io/arquitectura-de-sistemas-telco/09-apis-eventos-y-buses.html.

Un martes a las once de la mañana, la facturación de **Fibra Ejemplo** se quedó sin responder durante veinte minutos por una actualización que salió mal. Lo que pasó en esos veinte minutos sorprendió a todos. La app de los clientes se colgó en la pantalla de inicio: cada vez que alguien la abría, la app le preguntaba a la facturación cuánto debía y se quedaba esperando. Contacto Uno, el centro de contacto, no podía decirle a nadie su saldo. Pero las altas siguieron como si nada: Jorge instaló dos casas en Las Acacias, el gestor de órdenes las activó, y cuando la facturación volvió, se enteró de las dos y abrió sus cuentas con la fecha correcta.

**Fernando**, el gerente de tecnología, le pidió a **Silvana Ocampo**, la arquitecta de sistemas, que le explicara por qué la misma caída rompió unas cosas y no otras. Silvana dibujó dos flechas en la pizarra, una continua y una discontinua. «La app le *pregunta* a la facturación y necesita la respuesta ya: si la facturación no está, la app no puede seguir. El gestor de órdenes, en cambio, le *avisa* a la facturación que un servicio quedó activo, y el aviso espera en el bus hasta que alguien lo lea. Son dos formas de hablarse, y cada frontera del mapa tiene que elegir una».

Este capítulo es sobre esa elección. Los capítulos 3 a 8 presentaron cada sistema con su ficha; aquí se mira el espacio entre las cajas.

## La analogía de la llamada y el mensaje de voz

> **Imagínalo así.** Necesitas saber si tu hermana puede recoger a los niños hoy. La llamas: suena, contesta, le preguntas, te responde y cuelgas. Mientras dura la llamada no haces otra cosa, y si no contesta, te quedas sin respuesta y tienes que decidir qué hacer. Otro día solo quieres contarle a la familia que conseguiste trabajo. Dejas un mensaje en el grupo y sigues con tu día. No sabes quién lo leyó ni cuándo; tu primo lo verá a la noche, cuando prenda el teléfono, y el mensaje lo estará esperando.

La llamada es una conversación **síncrona** (*synchronous*): los dos están presentes a la vez, uno pregunta y el otro responde, y el que pregunta espera. El mensaje es **asíncrono** (*asynchronous*): el que avisa no espera, y cada destinatario lo recibe cuando puede. Ninguna de las dos es mejor: sirven para cosas distintas. Llamas cuando necesitas la respuesta para seguir; dejas un mensaje cuando a otros les importa lo que pasó.

En el mapa de Fibra Ejemplo, la llamada es una **API** y el mensaje es un **evento**. Desde el capítulo 1 se dibujan distinto: la flecha continua es pedir y esperar; la discontinua es avisar por el bus.

## Síncrono: la API que responde ahora

Una **API** (*Application Programming Interface*, interfaz de programación de aplicaciones) es la puerta por la que un sistema les ofrece a otros lo que sabe o lo que hace: «pregúntame el saldo de una cuenta», «pídeme que reserve un puerto». La mayoría de las APIs entre sistemas modernos viajan sobre **HTTP** (*Hypertext Transfer Protocol*, protocolo de transferencia de hipertexto), el mismo de la web, y siguen el estilo **REST** (*Representational State Transfer*, transferencia de estado representacional): cada cosa tiene una dirección (`/cuentas/48214/saldo`) y se le aplican unas pocas operaciones (`GET` para leer, `POST` para crear, `PATCH` para cambiar). La respuesta trae un código: `200` si salió bien, `404` si no existe, `503` si el sistema no está disponible.

En Fibra Ejemplo hay tres preguntas que siempre van por API, porque quien pregunta no puede seguir sin la respuesta:

- **La factibilidad.** Lucía, en Contacto Uno, tiene a una vecina en la línea: «¿llega la fibra a mi casa?». El CRM le pregunta a factibilidad y la respuesta tiene que llegar mientras la clienta espera.
- **El saldo.** Carmen abre la app y quiere ver cuánto debe. La app le pregunta a la pasarela de APIs, la pasarela a la facturación, y la respuesta vuelve a la pantalla en unas décimas de segundo.
- **El estado de la ONT.** Un agente que atiende un reclamo le pregunta al gestor de OLT si la ONT de la casa está en línea y con qué potencia.

*Diagrama: **Una pregunta síncrona: «¿cuánto debo?».** Cuatro participantes: Carmen, la app, la pasarela de APIs y la facturación; el tiempo corre hacia abajo. Arriba, el caso normal: la pregunta baja de la app a la facturación (① a ③) y la respuesta sube (④ y ⑤); mientras tanto, la app espera (la barra sobre su línea de vida). Abajo, la facturación caída: la pasarela pregunta, nadie contesta, y a los 3 segundos devuelve un error `504` que la app convierte en «no pudimos consultar tu saldo». A la derecha, una barra por fase.* ([ver el diagrama](https://aaramirez.github.io/arquitectura-de-sistemas-telco/09-apis-eventos-y-buses.html#09-diagrama-1))

La figura muestra la virtud y el costo de una API. La virtud: la respuesta es la verdad del momento, sacada del dueño del dato (la facturación es la ★ del saldo, como se vio en el capítulo 4). El costo: **quien pregunta depende de que el otro esté**. Si la facturación no responde, la app no tiene a quién más preguntarle. Por eso toda API se usa con un **tiempo de espera** (*timeout*): cuánto se espera antes de rendirse. Sin él, la app se quedaría colgada para siempre, que es lo que pasó aquel martes con una versión vieja de la app que no lo tenía bien puesto.

Hay un segundo costo, más escondido: **las esperas se suman**. Si la app pregunta a la pasarela, la pasarela a la facturación y la facturación al catálogo para saber el precio del plan, el tiempo que espera Carmen es la suma de las tres esperas, y la probabilidad de que algo falle es la suma de las tres probabilidades. Una cadena de cinco APIs síncronas es tan frágil como su eslabón más lento. La regla práctica de Silvana: una API debe responder con lo que su sistema sabe, sin llamar a su vez a otros tres.

## Asíncrono: el evento que avisa

Un **evento** (*event*) es un aviso de algo que ya pasó: «se creó el pedido PC-48213», «el servicio de la orden OS-77120 quedó activo», «se recibió el pago de la cuenta 48214». Se escribe en pasado, porque no pide nada: cuenta un hecho. El sistema que lo emite no sabe ni le importa quién lo va a leer.

Los eventos viajan por un **bus de eventos** (*event bus*), el sistema de la capa de integración que los recibe y los reparte. Las palabras que hay que conocer son pocas:

- Cada clase de aviso va en un **tema** (*topic*): `pedido.creado`, `servicio.activado`, `pago.recibido`.
- El que avisa **publica** (*publish*) en el tema. Los interesados **se suscriben** (*subscribe*). Al patrón completo se le dice **publicar y suscribirse** (*publish/subscribe*, o *pub/sub*).
- En los buses modernos, cada tema es un registro que solo crece: cada aviso queda guardado con su número de **posición** (*offset*), y nadie lo borra al leerlo.
- Cada sistema que escucha lo hace con su **grupo de consumidores** (*consumer group*). El bus recuerda, por cada grupo, hasta qué posición leyó. Por eso, si el CRM se apaga un rato, al volver recibe lo que se publicó mientras tanto.

*Diagrama: **Un evento y sus suscriptores.** A la izquierda, el pedido publica `pedido.creado` y se olvida. En el medio, el bus guarda el tema como un registro de avisos numerados del 1 al 5, y debajo, la posición de cada grupo: órdenes, facturación y el lago de datos van en el 5; el CRM, que estuvo apagado, va en el 3 y tiene 2 avisos esperándolo. A la derecha, los cuatro suscriptores reciben el mismo aviso y cada uno hace algo distinto: el gestor de órdenes crea la orden de servicio, la facturación prepara la cuenta, el lago guarda una copia y el CRM se entera al volver.* ([ver el diagrama](https://aaramirez.github.io/arquitectura-de-sistemas-telco/09-apis-eventos-y-buses.html#09-diagrama-2))

El evento cambia la pregunta de quién depende de quién. Con una API, el que pregunta depende del que responde. Con un evento, **el que avisa no depende de nadie**: publica y sigue. Y los que escuchan dependen del bus, no del emisor: si el pedido se apaga después de publicar, los avisos ya están guardados. Esa es la razón por la que aquel martes las altas siguieron: el gestor de órdenes publicó `servicio.activado`, el aviso esperó en el bus y la facturación lo leyó al volver, con la fecha original adentro.

A cambio, el evento tiene dos costos. El primero: **el que avisa no sabe si alguien hizo algo**. Si la facturación tiene un error y descarta el aviso, el gestor de órdenes no se entera. El segundo: **los demás se enteran un poco después**, segundos o minutos, y durante ese rato el mapa no está de acuerdo consigo mismo; el capítulo siguiente le pone nombre a eso, la consistencia eventual. Para el primer costo, los buses tienen dos herramientas. Un aviso se marca como leído (se **confirma**) solo *después* de procesarlo; si el consumidor se cae a la mitad, lo vuelve a recibir. Eso se llama entrega **al menos una vez** (*at-least-once*), y obliga a que cada consumidor reconozca un aviso repetido, por eso cada uno lleva un identificador único. Y si procesar un aviso falla una y otra vez, se aparta a una **cola de mensajes muertos** (*dead letter queue*) para que una persona lo mire, en lugar de trabar a todos los que vienen detrás.

*Diagrama: **API o evento, en seis preguntas.** Quién empieza (el que necesita algo, o el que hizo algo); si espera la respuesta; si sabe quién recibe; qué pasa si el receptor se cae (error inmediato, o el aviso espera en el bus); cuándo conviene; y ejemplos de Fibra Ejemplo. Arriba, cada columna con su flecha: continua para la API, discontinua para el evento.* ([ver el diagrama](https://aaramirez.github.io/arquitectura-de-sistemas-telco/09-apis-eventos-y-buses.html#09-diagrama-3))

En el mercado, los buses de eventos más conocidos son **Apache Kafka** y **Redpanda**, que guardan cada tema como un registro con posiciones, y **RabbitMQ**, que nació como un repartidor de colas y hoy también guarda registros. Los tres son de código abierto. En la práctica que sigue usas uno mínimo, escrito en un solo archivo de Python para este curso, que hace lo mismo en pequeño.

### Práctica (en la terminal): Publica `pedido.creado` y suscribe tres sistemas

Vas a correr el bus de eventos mínimo del curso, un solo archivo de Python que guarda los temas en una base SQLite, publicar el pedido de Carmen y escucharlo con tres consumidores: la facturación, el gestor de órdenes y el CRM. Después apagas el CRM, publicas otros dos pedidos y lo vuelves a encender. Necesitas Python 3.8 o más nuevo; no hay nada más que instalar.

```
# Windows (PowerShell)
Invoke-WebRequest -Uri https://aaramirez.github.io/arquitectura-de-sistemas-telco/arquitectura-ejemplo.zip -OutFile arquitectura-ejemplo.zip
Expand-Archive arquitectura-ejemplo.zip -DestinationPath .
cd arquitectura-ejemplo/cap09
python demo.py

# macOS y Linux
curl -LO https://aaramirez.github.io/arquitectura-de-sistemas-telco/arquitectura-ejemplo.zip
unzip arquitectura-ejemplo.zip
cd arquitectura-ejemplo/cap09
python3 demo.py
```

1. `demo.py` enciende los tres consumidores como procesos separados, publica el alta de Carmen (`PC-48213`), apaga el CRM de golpe, publica dos pedidos más y lo vuelve a encender. Lee la salida de arriba abajo.
2. Hazlo ahora a mano. Abre tres terminales en la carpeta `cap09` y en cada una corre un consumidor: `python consumidor.py facturacion`, `python consumidor.py ordenes` y `python consumidor.py crm` (en macOS y Linux, `python3`).
3. En una cuarta terminal, publica con `python publicar_pedido.py` y mira cómo reaccionan los tres.
4. Apaga el CRM con Ctrl+C, publica `python publicar_pedido.py casa219` y `python publicar_pedido.py elena`, y mira el estado del bus con `python ../bus/bus.py estado`. Vuelve a encender el CRM.

**Qué observar:** `publicar_pedido.py` termina enseguida: no espera a nadie y no sabe quién escucha. Los tres consumidores reciben el mismo aviso y cada uno hace algo distinto. Con el CRM apagado, `estado` muestra que su grupo va atrasado (2 pendientes) mientras los otros están al día; al volver, el CRM recibe los dos avisos en orden y dice cuántos segundos esperaron en el bus. Kafka, Redpanda y RabbitMQ hacen lo mismo a escala de producción, con los temas repartidos en varios servidores y copiados para no perderlos.

## Punto a punto, ESB, iPaaS y bus de eventos: cuatro formas de conectar

Hasta aquí, dos formas de hablar. Ahora, cuatro formas de tender los cables entre los sistemas, que no son excluyentes: un operador real suele tener un poco de cada una.

**Punto a punto** (*point-to-point*). Cada sistema se conecta directamente con los que necesita: el CRM con la facturación, la facturación con el ERP, el pedido con el gestor de órdenes. Es lo natural al empezar, cuando hay cuatro sistemas, y no necesita nada en el medio. El problema aparece al crecer: con *n* sistemas que se hablan todos con todos hay *n* × (*n* − 1) ÷ 2 conexiones posibles. Con 6 son 15; con 20, 190. Cada conexión tiene su formato, sus pruebas y alguien que la mantiene, y cambiar un sistema obliga a tocar todas las que llegan a él. A eso se le dice el «código espagueti» de la integración.

**ESB** (*Enterprise Service Bus*, bus de servicios empresarial). Un sistema central al que se conectan todos, que **enruta** (decide a quién va cada mensaje), **traduce** formatos y aplica **reglas** («si el pedido es de una pyme, mandarlo también a ventas corporativas»). Fue la respuesta de los años 2000 al espagueti. Resolvió el número de conexiones, pero creó otro problema: la lógica de negocio se fue acumulando en el centro, en manos de un solo equipo, y cada cambio de cualquier área terminaba en su cola de trabajo. Ejemplos del mercado: MuleSoft, WSO2 y Apache Camel como biblioteca de enrutamiento.

**iPaaS** (*Integration Platform as a Service*, plataforma de integración como servicio). La versión en la nube de la misma idea: conectores ya hechos para los sistemas más comunes (un CRM en la nube, un ERP, una pasarela de pagos) y flujos que se arman de forma visual, sin programar. Sirve mucho cuando varios sistemas son a su vez servicios en la nube. Se paga por uso, y tiene el mismo riesgo que el ESB si se llena de reglas. Ejemplos: Boomi, Workato y el propio MuleSoft en su versión en la nube.

**Bus de eventos.** Los sistemas publican lo que pasó y se suscriben a lo que les importa. Cada uno se conecta una sola vez, al bus; nadie conoce a nadie, y el bus no tiene reglas de negocio: reparte. Las reglas se quedan en los sistemas, que es donde están sus dueños. Es la opción que eligió Fibra Ejemplo para los avisos entre sistemas, y por eso el bus aparece en la versión 8 del mapa. Para las preguntas que necesitan respuesta ya, usa además la pasarela de APIs, que no traduce ni enruta reglas: autentica, limita y arma las pantallas de los canales.

*Diagrama: **Cuatro formas de conectar los mismos seis sistemas.** Arriba a la izquierda, punto a punto: quince conexiones posibles, cada una con su formato. Arriba a la derecha, el ESB: seis conexiones, pero el centro enruta, traduce y guarda reglas. Abajo a la izquierda, la iPaaS: una plataforma en la nube con conectores y flujos visuales. Abajo a la derecha, el bus de eventos: cada sistema publica y se suscribe con flechas discontinuas, nadie conoce a nadie y las reglas se quedan en cada sistema.* ([ver el diagrama](https://aaramirez.github.io/arquitectura-de-sistemas-telco/09-apis-eventos-y-buses.html#09-diagrama-4))

Mira cómo crece la diferencia a medida que el mapa suma sistemas.

> **Laboratorio interactivo: Crece el mapa**
>
> Agrega sistemas uno por uno y compara las conexiones punto a punto con las de un bus. La línea cálida es lo que cuesta sumar el último sistema. Baja el porcentaje de pares que de verdad se hablan, para imitar un mapa real, y mira si el bus sigue ganando.
>
> El porcentaje imita la realidad: no todos los sistemas necesitan hablar con todos. Aun así, punto a punto crece mucho más rápido que el bus.
>
> Se usa en la página: https://aaramirez.github.io/arquitectura-de-sistemas-telco/09-apis-eventos-y-buses.html#09-lab-2

## Archivos y procesos por lotes: lo que todavía viaja de noche

Ni API ni evento: una parte importante del dinero de un operador todavía se mueve en **archivos** que se dejan en una carpeta a una hora fija y que otro sistema procesa de una vez. A eso se le dice **proceso por lotes** (*batch*). En el mapa del curso se dibuja con una flecha de puntos.

Tres lotes son clásicos en un telco:

- **El banco.** Muchos bancos entregan los pagos del día en un archivo, por **SFTP** (*SSH File Transfer Protocol*, protocolo de transferencia de archivos seguro), y no por una API. Pagos y cobranza lo lee de noche, lo concilia con las facturas y avisa con un evento `pago.recibido` por cada pago encontrado.
- **La mediación.** La central de voz deja los **CDR** (*Call Detail Records*, registros detallados de llamadas) de la línea `(02) 555-0148` de Carmen y de todas las demás; la mediación los limpia, les pone precio y los pasa a la facturación en un lote al final del día.
- **La contabilidad.** Al cierre del día, pagos y cobranza pasa al ERP un solo asiento con la conciliación, no un mensaje por cada pago.

*Diagrama: **La noche de los lotes en Fibra Ejemplo.** Una línea de tiempo de las 21:00 a las 06:00. A las 22:00, el banco deja el archivo de pagos; a las 23:30, la mediación pasa el uso del día con precio a la facturación; a las 00:05, la facturación pasa la cartera vencida a pagos y cobranza; a la 01:00, la conciliación va al ERP; a las 02:00, los sistemas copian sus datos al lago; a las 05:00, cobranza arma la lista de llamadas preventivas para Contacto Uno. Todas las flechas son de puntos.* ([ver el diagrama](https://aaramirez.github.io/arquitectura-de-sistemas-telco/09-apis-eventos-y-buses.html#09-diagrama-5))

El lote no es un atraso que haya que eliminar a toda costa. Es barato, fácil de auditar (el archivo queda guardado) y adecuado cuando el negocio funciona por día: la contabilidad cierra por día y la factura sale por ciclo. Lo que hay que saber es su precio: **lo que viaja en un lote llega tarde, todo junto, y falla todo junto**. Si el archivo del banco llega incompleto, cien clientes que pagaron siguen apareciendo como deudores hasta la noche siguiente. Por eso, cuando un dato del lote dispara algo urgente, como reconectar a Marcos cuando paga, conviene que ese pago llegue por API o por evento, aunque el resto siga en el archivo.

## Contratos: OpenAPI para las APIs y esquemas para los eventos

Dos sistemas solo pueden hablarse si se ponen de acuerdo en qué se dicen: qué campos, de qué tipo, cuáles son obligatorios, qué errores pueden volver. Ese acuerdo escrito es un **contrato** (*contract*), y es tan importante como el código.

Para las APIs, el estándar de hecho es **OpenAPI** (antes llamado Swagger): un archivo en **YAML** o **JSON** (*JavaScript Object Notation*, notación de objetos de JavaScript), dos formatos de texto con llaves y sangrías, que describe cada ruta, cada operación, cada parámetro y cada respuesta posible. Con ese archivo, quien va a usar la API sabe exactamente qué mandar sin preguntarle a nadie, y existen herramientas que generan documentación, pruebas y servidores simulados a partir de él; el capítulo 11 usa una.

Para los eventos, el contrato es el **esquema** (*schema*) del mensaje: qué campos trae `pedido.creado`, en qué versión. Se escribe con **JSON Schema**, un estándar para describir la forma de un JSON, y a veces se documenta el conjunto de temas con **AsyncAPI**, que es a los eventos lo que OpenAPI es a las APIs. Algunos operadores envuelven todos sus eventos en un formato común, **CloudEvents**, que fija los campos de cualquier evento (quién lo emitió, cuándo, de qué tipo) para que el bus y las herramientas de observabilidad los entiendan a todos.

*Diagrama: **Dos contratos lado a lado.** A la izquierda, el de una API en OpenAPI: la ruta `/cuentas/{cuenta}/saldo`, el parámetro obligatorio y las tres respuestas posibles (`200`, `404` y `503`). Lo publica su dueño, la facturación, y los canales lo leen antes de programar. A la derecha, el de un evento: `pedido.creado` versión 1 con sus seis campos, su tipo y si son obligatorios. Lo publica el emisor, el pedido, y cada consumidor sabe qué puede esperar.* ([ver el diagrama](https://aaramirez.github.io/arquitectura-de-sistemas-telco/09-apis-eventos-y-buses.html#09-diagrama-6))

La pregunta de arquitectura no es qué formato usar, sino **quién es dueño del contrato**. La regla de Fibra Ejemplo sigue a la del capítulo 2: el contrato de una API lo escribe el sistema que la ofrece, y el de un evento, el que lo publica. Los demás lo leen y se adaptan; no le piden al dueño un campo «para mí». Cambiar un contrato sin romper a los que lo usan tiene sus reglas, y se ven en el capítulo 11.

## Qué va por API y qué por evento en Fibra Ejemplo

Con todo lo anterior, Silvana escribió para Fernando la tabla de decisiones de las fronteras más importantes del mapa. La pregunta que ordena cada fila es siempre la misma: **¿el que habla necesita la respuesta para seguir, o solo cuenta algo que ya pasó?**

| Frontera | Cómo | Por qué |
|---|---|---|
| CRM → factibilidad: «¿hay cobertura en la casa 214?» | API | La clienta espera en la línea |
| App → pasarela → facturación: «¿cuánto debo?» | API | La pantalla necesita el saldo ya |
| CRM → pedido: crear `PC-48213` | API | El CRM necesita el número de pedido para dárselo a Carmen |
| Pedido → gestor de órdenes: `pedido.creado` | Evento | El pedido no necesita esperar a la operación; mañana puede escuchar otro |
| Orquestador → gestor de OLT, RADIUS y ACS | API | Cada paso necesita saber si el anterior funcionó |
| Gestor de órdenes → pedido, facturación y CRM: `servicio.activado` | Evento | A varios les importa, y ninguno debe frenar la activación |
| Pagos → facturación y órdenes: `pago.recibido` | Evento | La facturación baja el saldo y órdenes reconecta, cada uno a su ritmo |
| Banco → pagos: archivo del día | Lote | El banco lo entrega así; se concilia de noche |
| Mediación → facturación: uso del día | Lote | La factura sale por ciclo; no hace falta antes |
| Todos → lago de datos: copias | Evento o lote | El análisis tolera horas de retraso |

*Diagrama: **Las fronteras de Fibra Ejemplo, cada una con su tipo.** Un mapa simplificado por capas. Continuas, las APIs: la app pide el saldo por la pasarela, el CRM pregunta la cobertura y el orquestador les pide a los tres sistemas de activación. Discontinuas, los eventos que cruzan el bus: `pedido.creado`, `servicio.activado` y `pago.recibido`. De puntos, los lotes: el archivo del banco, la conciliación al ERP y el uso del día de la mediación.* ([ver el diagrama](https://aaramirez.github.io/arquitectura-de-sistemas-telco/09-apis-eventos-y-buses.html#09-diagrama-7))

Dos errores comunes se ven en esta tabla. El primero es **usar una API donde va un evento**: si el gestor de órdenes llamara por API a la facturación para avisarle de cada alta, aquel martes las activaciones se habrían frenado, o peor, se habrían hecho sin que la facturación se enterara nunca. El segundo es el contrario, **usar un evento donde hace falta una respuesta**: si el CRM publicara «quiero saber si hay cobertura» y esperara un evento de vuelta, Lucía tendría a la clienta esperando sin saber cuánto. Pruébalo sobre el mapa.

> **Laboratorio interactivo: El mapa de Fibra Ejemplo, versión 8**
>
> Elige un flujo (el alta de Carmen, el cambio de plan de Elena o el corte de Marcos) y avánzalo paso a paso. En cada paso, cambia la flecha actual entre API y evento con el botón de tipo. Después apaga un sistema (la facturación, el CRM, el ACS o el bus) y mira qué paso espera, cuál se entera tarde y dónde se corta el flujo. Las cifras de abajo cuentan cuántos pasos van por cada vía.
>
> Avanza el flujo con «Siguiente». En cada paso, el botón de tipo cambia la flecha actual entre API (continua) y evento (discontinua). Con «Apagar un sistema» ves qué espera y qué se corta.
>
> Se usa en la página: https://aaramirez.github.io/arquitectura-de-sistemas-telco/09-apis-eventos-y-buses.html#09-lab-1

## La mecánica está en Backend y APIs

Este capítulo eligió *qué* conviene en cada frontera. El *cómo* (diseñar una API REST, escribir su contrato OpenAPI, versionarla, protegerla, montar colas y temas, y los patrones de integración que los combinan) es materia del curso [Backend y APIs](https://aaramirez.github.io/backend/temario.html), capítulos 12 a 21. Del lado de los sistemas de red, dos cursos muestran APIs reales de Fibra Ejemplo por dentro: la del gestor de OLT, con órdenes que tardan y avisan al terminar ([Gestores de OLT, capítulo 12](https://aaramirez.github.io/gestores-de-olt/12-la-api-del-gestor.html)), y el servicio de órdenes que recibe los cortes del BSS y manda los CoA ([Automatizar el BNG, capítulo 8](https://aaramirez.github.io/automatizacion-del-bng/08-el-servicio-de-ordenes.html)).

> **Un caso real.** Un operador FTTH de la región conectó su portal de clientes directamente a la base de datos de su plataforma de facturación para mostrar el saldo. Funcionó mientras tuvo pocos miles de clientes. Cuando una campaña llevó a miles de personas a consultar el portal el mismo día del vencimiento, las consultas del portal frenaron la facturación, y la corrida del ciclo, que usaba la misma base, terminó con horas de atraso. La solución tuvo dos partes: el portal pasó a consultar el saldo por una API de la facturación, con un límite de consultas por segundo en la pasarela, y los cambios de saldo empezaron a publicarse como eventos, para que el portal guardara una copia propia y no le preguntara a la facturación cada vez. La lección: una pregunta síncrona es una dependencia, y una dependencia se diseña.

> **En la práctica.** Si trabajas en atención o en ventas y una pantalla «se queda cargando», casi siempre hay detrás una API esperando a un sistema que no responde: vale la pena reportar qué dato faltaba (el saldo, la cobertura, el estado de la ONT), porque eso dice qué sistema está mal. Si trabajas en finanzas, pregunta qué datos te llegan por lote y a qué hora: un pago hecho a las 23:00 puede no aparecer hasta el día siguiente, y no es un error. Si trabajas en sistemas, antes de conectar dos sistemas haz la pregunta de la tabla: ¿el que habla necesita la respuesta para seguir? Si la respuesta es no, publica un evento.

## ¿Qué sistema lo hace?

Las funciones de este capítulo, del catálogo común del curso. La estrella (★) es el dueño y el rombo (◇), quien participa o consulta.

| Función | ★ Dueño | ◇ Consultan |
|---|---|---|
| Avisar que un pedido se creó | Bus de eventos | Pedido, órdenes, facturación, CRM |
| Avisar que un pago se recibió | Bus de eventos | Pagos, facturación, órdenes |
| Guardar los avisos mientras un sistema está apagado | Bus de eventos | — |
| Publicar una API para los canales | Pasarela de APIs | Web, app |
| Limitar cuántas consultas hace un canal | Pasarela de APIs | — |
| Recibir el archivo de pagos del banco | Pagos y cobranza | ERP |

El bus es dueño del *aviso*, no del dato que lleva adentro: el pedido sigue siendo del sistema de pedidos y el pago, de pagos y cobranza.

Lo que te llevas de este capítulo es una pregunta para cada flecha del mapa: **se pregunta por API cuando hace falta la respuesta ya; se avisa por evento cuando a otros les importa lo que pasó**, y lo que puede esperar a la noche viaja en un lote. El capítulo siguiente toma el caso más difícil: un alta que cruza seis sistemas, donde un paso puede fallar cuando los anteriores ya están hechos.

### Pruébate

- **¿Por qué aquel martes la app se colgó pero las altas siguieron?**
  Respuesta: Porque la app le pregunta el saldo a la facturación por una API síncrona y necesita la respuesta para seguir; el gestor de órdenes, en cambio, le avisa a la facturación con un evento que espera en el bus hasta que ella vuelva.
- **¿Qué es un grupo de consumidores y para qué sirve la posición que el bus guarda de cada uno?**
  Respuesta: Es el nombre con que un sistema escucha un tema. El bus guarda, por grupo, hasta qué aviso confirmó; así cada sistema lee a su ritmo y, si se apaga, al volver sigue desde donde quedó.
- **Con 12 sistemas que se hablan todos con todos, ¿cuántas conexiones punto a punto hay y cuántas con un bus?**
  Respuesta: 12 × 11 ÷ 2 = 66 punto a punto, frente a 12 con un bus.
- **¿Qué diferencia hay entre un ESB y un bus de eventos?**
  Respuesta: El ESB enruta, traduce y guarda reglas de negocio en el centro; el bus de eventos solo reparte avisos, y las reglas se quedan en cada sistema.
- **El CRM necesita saber si hay cobertura antes de ofrecer un plan. ¿API o evento? ¿Por qué?**
  Respuesta: API, porque necesita la respuesta para seguir la conversación con la clienta.
- **¿Por qué cada aviso del bus lleva un identificador único?**
  Respuesta: Porque la entrega es «al menos una vez»: si un consumidor se cae antes de confirmar, recibe el aviso otra vez, y con el identificador reconoce que ya lo procesó.

### Para investigar

*Estas preguntas no se responden en el capítulo: búscalas por tu cuenta.*

1. ¿Qué es la «latencia de cola» (*tail latency*) o percentil 99, y por qué una cadena de APIs síncronas empeora con cada eslabón?
   Pista: busca «tail latency at scale».
2. ¿Cómo reparte Kafka un tema en particiones y qué pasa con el orden de los mensajes entre particiones distintas?
   Pista: busca «Kafka partitions ordering guarantees».
3. ¿Qué es un *webhook* y en qué se parece y se diferencia de un evento publicado en un bus?
4. ¿Qué es el patrón «circuito abierto» (*circuit breaker*) y cómo protege a quien llama a una API que no responde?
   Pista: busca «circuit breaker pattern».
5. ¿Por qué tantos bancos todavía entregan los pagos en archivos de texto de ancho fijo, y qué es la norma ISO 20022?
   Pista: busca «ISO 20022 pagos».

### Para saber más

- [Backend y APIs: el curso que explica la mecánica de REST, colas y patrones de integración](https://aaramirez.github.io/backend/temario.html) · lectura
- [Qué significa «dirigido por eventos» (Martin Fowler, inglés)](https://martinfowler.com/articles/201701-event-driven.html) · lectura
- [Especificación OpenAPI (inglés)](https://spec.openapis.org/oas/latest.html) · norma
- [Documentación de AsyncAPI (inglés)](https://www.asyncapi.com/docs) · referencia
- [Patrones de integración empresarial (Hohpe y Woolf, inglés)](https://www.enterpriseintegrationpatterns.com/) · referencia
