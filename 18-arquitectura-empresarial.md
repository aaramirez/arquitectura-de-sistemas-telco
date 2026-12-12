---
titulo: "Arquitectura empresarial práctica: capacidades, decisiones y gobierno"
curso: "Arquitectura de los sistemas de un telco: qué hace cada uno y cómo se hablan"
posicion: "Capítulo 18 de 20"
url: https://aaramirez.github.io/arquitectura-de-sistemas-telco/18-arquitectura-empresarial.html
autor: "Alexander A. Ramírez M."
licencia: "CC BY-SA 4.0 (https://creativecommons.org/licenses/by-sa/4.0/deed.es)"
---

# Arquitectura empresarial práctica: capacidades, decisiones y gobierno

*Fernando tiene sobre la mesa tres propuestas de proveedores, una planilla con cuarenta sistemas y la sospecha de que algunos hacen lo mismo. Silvana le propone cambiar la pregunta: antes de hablar de sistemas, qué tiene que saber hacer Fibra Ejemplo. Con esa lista, el mapa de capacidades y unas cuantas decisiones escritas, la arquitectura deja de ser la suma de lo que se fue comprando.*

> Versión en Markdown de la página, para leerla con un asistente de IA. Los laboratorios y diagramas interactivos están en https://aaramirez.github.io/arquitectura-de-sistemas-telco/18-arquitectura-empresarial.html.

Fibra Ejemplo creció como crecen casi todos los operadores: primero un sistema que hacía un poco de todo, después un CRM porque ventas lo pidió, después un orquestador porque las altas a mano no daban abasto, después una planilla que copia pagos a las órdenes porque «era urgente». Cada decisión tuvo sentido en su momento. El resultado, visto desde arriba, es un mapa con huecos, con datos repetidos y con alguna integración que nadie sabe quién mantiene.

Este capítulo es la caja de herramientas de Silvana para ordenar eso sin detener la operación: el **mapa de capacidades** para saber qué tiene que hacer el operador, el **mapa de aplicaciones** para ver qué sistema lo hace, los criterios para **comprar, construir o contratar**, la **deuda técnica** de arquitectura y los **registros de decisiones**, con el **gobierno** que decide quién aprueba qué. Es la parte práctica del método del capítulo 16.

## Capacidades de negocio: qué tiene que saber hacer el operador

> **Imagínalo así.** Piensa en un restaurante. Tiene que saber **comprar insumos**, **cocinar**, **atender mesas**, **cobrar** y **mantener la cocina limpia**. Eso es igual con un chef o con otro, con una cocina a gas o eléctrica, con caja registradora o con cobro por el celular. Las personas, los aparatos y los métodos cambian; lo que el restaurante tiene que saber hacer cambia muy poco. Si mañana decide vender por aplicación, aparece una capacidad nueva («entregar a domicilio») y recién entonces se pregunta con qué la hará.

Una **capacidad de negocio** (*business capability*) es justamente eso: algo que la empresa tiene que saber hacer para cumplir su propósito, descrito **sin decir cómo ni con qué**. «Facturar» es una capacidad; «el módulo de facturación del proveedor X» no. Se escriben con verbos de negocio, se ordenan en dos o tres niveles y se dibujan en un **mapa de capacidades** (*capability map*), una sola página que casi no cambia de un año a otro.

La gran ventaja del mapa de capacidades es que **todos lo entienden**: ventas, finanzas y red reconocen «consultar factibilidad» o «cobrar y conciliar» sin saber qué es un IPAM. Y es estable: los sistemas se reemplazan, las capacidades quedan. Por eso es la base para decidir inversiones, comparar proveedores y medir huecos.

*Diagrama: **El mapa de capacidades de Fibra Ejemplo.** Siete columnas, una por capacidad de primer nivel: vender, entregar, cobrar, atender y asegurar, gestionar la empresa, aprender, y proteger y operar la tecnología. Debajo de cada una, sus capacidades de segundo nivel en cajas: por ejemplo, en vender, gestionar prospectos y clientes, consultar factibilidad, definir ofertas y precios, tomar pedidos y atender por los canales; en entregar, gestionar la planta, inventariar recursos, asignar direcciones IP, gestionar órdenes, activar servicios e instalar en campo. Ninguna caja nombra un sistema: el mapa dice qué, no con qué.* ([ver el diagrama](https://aaramirez.github.io/arquitectura-de-sistemas-telco/18-arquitectura-empresarial.html#18-diagrama-1))

## El mapa de aplicaciones: qué sistema cubre cada capacidad

El paso siguiente es poner los sistemas encima. Para cada capacidad se pregunta **qué sistema del mapa la cubre** y se pinta según la respuesta. El resultado es un **mapa de calor** (*heat map*) que muestra tres situaciones:

- **Ningún sistema**: un **hueco**. La capacidad se hace a mano, en planillas, o no se hace. En Fibra Ejemplo, gestionar los riesgos y el cumplimiento, llevar la arquitectura misma y la continuidad del negocio no tienen sistema: viven en documentos sueltos.
- **Un sistema**: lo sano. Hay un dueño claro.
- **Dos o más sistemas**: hay que mirar de cerca, porque puede ser una de dos cosas muy distintas. Puede estar **repartido**: cada sistema hace una parte con una frontera clara, como activar un servicio, donde el gestor de OLT configura la OLT, el ACS la ONT y RADIUS la sesión. O puede estar **duplicado**: dos sistemas hacen lo mismo y nadie decidió cuál manda, como el perfil de velocidad, que aparece en el catálogo, en el pedido y en RADIUS con nombres distintos.

*Diagrama: **El mapa de aplicaciones de Fibra Ejemplo, coloreado por cobertura.** Las mismas capacidades de la figura anterior, ahora con el nombre de los sistemas que las cubren debajo de cada una y un color según cuántos son: verde, un sistema; azul, dos o más con la tarea repartida; rojo con un signo de advertencia, dos o más que se pisan (el perfil de velocidad en catálogo, pedido y RADIUS; las interacciones con el cliente en el CRM y en el centro de contacto); y rojo vacío, ningún sistema (riesgos y cumplimiento, la arquitectura, la continuidad). A la derecha, la leyenda y el recuento: treinta y tres capacidades, tres huecos y dos duplicados.* ([ver el diagrama](https://aaramirez.github.io/arquitectura-de-sistemas-telco/18-arquitectura-empresarial.html#18-diagrama-2))

El mapa de aplicaciones responde preguntas que la lista de sistemas no responde: si se retira tal sistema, ¿qué capacidades quedan sin cubrir? Si compramos esta suite, ¿qué capacidades cubre que ya teníamos cubiertas? ¿Dónde invertir primero?

> **Laboratorio interactivo: Mapa de capacidades de Fibra Ejemplo**
>
> Cada capacidad se pinta según cuántos sistemas la cubren. Toca una para ver en el mapa qué sistemas la cubren y si la tarea está repartida o duplicada. Después retira un sistema y mira qué capacidades se quedan sin cubrir.
>
> Toca una capacidad para ver en el mapa qué sistemas la cubren. Las capacidades y los sistemas son los del mapa de aplicaciones del capítulo (figura «El mapa de aplicaciones de Fibra Ejemplo»).
>
> Se usa en la página: https://aaramirez.github.io/arquitectura-de-sistemas-telco/18-arquitectura-empresarial.html#18-lab-1

## Comprar, construir o SaaS

Cada caja del mapa se puede conseguir de tres maneras:

- **Comprar** un producto (con licencia, instalado en los servidores propios o en una nube contratada) y configurarlo.
- **Construir**: desarrollarlo con un equipo propio o contratado, muchas veces sobre piezas de código abierto (FreeRADIUS, GenieACS, NetBox, un motor de procesos como Camunda o Temporal).
- Contratar un **SaaS** (*Software as a Service*, software como servicio): el proveedor lo opera en su nube y se paga una suscripción por uso.

No hay una respuesta buena para todo. Hay cuatro criterios que conviene poner en la mesa siempre, porque cada opción gana en unos y pierde en otros:

- **Costo**: no solo el precio, sino el **costo total de propiedad** (*total cost of ownership*, TCO) a cinco años: licencias o suscripción, infraestructura, personas, soporte y actualizaciones.
- **Plazo**: cuánto tarda en estar en servicio. Un SaaS puede estar listo en semanas; construir lleva meses.
- **Diferenciación y control**: ¿esta capacidad distingue a Fibra Ejemplo de la competencia? Lo que diferencia conviene controlarlo; lo que todos hacen igual (la contabilidad, el correo) conviene comprarlo.
- **Riesgo y salida**: qué pasa si el proveedor sube el precio, cierra o deja de evolucionar, y cuánto cuesta irse (sacar los datos, reemplazar las integraciones). Es el riesgo de quedar **atado al proveedor** (*vendor lock-in*).

*Diagrama: **Dónde cae cada sistema de Fibra Ejemplo.** Un plano con dos ejes: hacia la derecha, cuánto diferencia la capacidad al operador; hacia arriba, cuán particular es el proceso de un telco. Abajo a la izquierda, lo común y genérico: ERP, correo e identidad, que se compran o se contratan como SaaS. Arriba a la izquierda, lo propio del sector pero igual en todos los operadores: facturación, mediación, CRM y FSM, que se compran a especialistas. A la derecha, lo que distingue a Fibra Ejemplo: la app de clientes, el orquestador y el gestor de OLT, donde construir sobre piezas abiertas gana control. En el medio, RADIUS y el ACS, donde el código abierto (FreeRADIUS, GenieACS) hace que construir cueste poco. Cada caja lleva su color de capa.* ([ver el diagrama](https://aaramirez.github.io/arquitectura-de-sistemas-telco/18-arquitectura-empresarial.html#18-diagrama-3))

La matriz de la figura es una guía, no una ley. El gestor de OLT es el mejor ejemplo: muchos operadores lo compran (SmartOLT o el del fabricante, ejemplos del mercado) y les va bien; Fibra Ejemplo decidió construirlo, como cuenta el curso [Gestores de OLT](https://aaramirez.github.io/gestores-de-olt/temario.html), porque tiene OLT de dos marcas y quería controlar la automatización. La misma capacidad, dos respuestas razonables según los pesos que le dé cada operador.

> **Laboratorio interactivo: Comprar o construir**
>
> Cuatro sistemas de Fibra Ejemplo (CRM, facturación, orquestador y gestor de OLT) y tres opciones para cada uno. Mueve los pesos del costo, el plazo, la diferenciación y el riesgo y mira cómo cambia la opción ganadora de cada sistema.
>
> Cada opción tiene una nota de 1 a 5 en cada criterio (más es mejor: más barato, más rápido, más control, menos riesgo). Las notas son un ejemplo razonado para Fibra Ejemplo, no una medición; lo que importa es ver cómo los pesos cambian la decisión.
>
> Se usa en la página: https://aaramirez.github.io/arquitectura-de-sistemas-telco/18-arquitectura-empresarial.html#18-lab-2

## La suite de un proveedor frente a componentes

Al comprar aparece una segunda decisión: ¿una **suite** de un solo proveedor que trae CRM, catálogo, pedido y facturación integrados, o **componentes** de proveedores distintos (lo que en inglés se llama *best of breed*, el mejor de cada clase) que se integran por APIs y por el bus?

**La suite** trae la integración resuelta: los datos de cliente, producto y factura ya están conectados, hay un solo contrato, un solo soporte y un solo plan de versiones. A cambio, el operador queda atado a ese proveedor en varias capacidades a la vez, y si un módulo es flojo (por ejemplo, el CRM) no lo puede cambiar sin tocar todo lo demás.

**Los componentes** permiten elegir lo mejor para cada capacidad y cambiar una pieza sin tocar las otras. A cambio, la integración es trabajo propio: contratos, bus de eventos, orquestación, pruebas entre sistemas y un equipo que mantenga todo eso. Los capítulos 9 a 11 son, en el fondo, el costo de esta libertad.

*Diagrama: **Suite o componentes, el mismo pedazo del mapa.** A la izquierda, una suite: un solo bloque de un proveedor cubre CRM, catálogo, pedido y facturación, con la integración por dentro y una sola puerta hacia el resto del mapa. A la derecha, componentes: cuatro cajas de proveedores distintos, cada una con su contrato publicado, unidas por la pasarela de APIs y el bus de eventos. Debajo de cada lado, lo que gana y lo que paga: la suite gana integración incluida, un contrato y un soporte, y paga atadura y módulos flojos que no se pueden cambiar; los componentes ganan libertad de cambio y lo mejor de cada clase, y pagan la integración, que queda a cargo del operador.* ([ver el diagrama](https://aaramirez.github.io/arquitectura-de-sistemas-telco/18-arquitectura-empresarial.html#18-diagrama-4))

Las Open APIs de TM Forum (capítulo 11) achican la diferencia: si la suite expone TMF620, TMF622 y TMF638, reemplazar un módulo deja de ser imposible. Por eso una buena práctica al comprar una suite es **exigir que sus módulos hablen entre sí por las mismas APIs que publica hacia afuera**, y no por atajos internos.

## Las plataformas de gestión de ISP todo en uno

Para operadores chicos existe una tercera vía: las **plataformas de gestión de ISP** (*Internet Service Provider*, proveedor de servicios de Internet) todo en uno. Productos como Splynx, Sonar o UISP (ejemplos del mercado) combinan, en distinta medida, clientes, planes, facturación, cobros, un servidor RADIUS o la integración con uno, tickets, un portal para el cliente y algo de gestión de la red. Un operador de pocos miles de clientes puede funcionar con una sola de ellas y un par de sistemas al lado.

**Cuándo bastan:** un solo tipo de servicio (Internet residencial), pocas marcas de equipos, procesos simples, un equipo de sistemas chico. La plataforma es, en la práctica, una suite pequeña con la red incluida.

**Cuándo se quedan chicas:** cuando el operador suma televisión y voz con su propio aprovisionamiento, varias centrales con miles de clientes cada una, clientes empresariales con acuerdos de servicio, varias marcas de OLT, un centro de contacto tercerizado que necesita APIs, o reguladores que piden informes que la plataforma no sabe generar. Ahí empieza a aparecer la deuda: planillas al costado, integraciones con la base de datos de la plataforma y procesos que se hacen afuera.

*Diagrama: **Qué cubre una plataforma de ISP todo en uno y dónde se queda chica.** El mapa de Fibra Ejemplo en pequeño, con un marco que encierra lo que suele cubrir una plataforma todo en uno: la web y la app del cliente, el CRM básico, el catálogo de planes, la facturación y los pagos, los tickets y RADIUS. Fuera del marco quedan el orquestador, el gestor de OLT de varias marcas, el FSM, el GIS de planta, el NMS, el lago de datos y el bus. Abajo, una barra que crece con los clientes: con unos pocos miles, la plataforma basta; con decenas de miles, televisión, voz y pymes, se queda chica; con cien mil clientes en ocho centrales, como Fibra Ejemplo, el mapa completo se justifica.* ([ver el diagrama](https://aaramirez.github.io/arquitectura-de-sistemas-telco/18-arquitectura-empresarial.html#18-diagrama-5))

La salida ordenada de una plataforma todo en uno sigue el patrón del capítulo 19: no se reemplaza de golpe, sino que se van sacando capacidades una por una (primero la activación, después la facturación) detrás de una fachada.

## La deuda técnica de arquitectura

La **deuda técnica** (*technical debt*) es el costo futuro de un atajo de hoy: algo que funciona, pero que cada vez cuesta más mantener, cambiar o explicar. En el código se ve como funciones enredadas; en la arquitectura se ve en el mapa, y casi siempre toma una de estas formas:

- **Integraciones ocultas**: un lote nocturno, una planilla o un script que conecta dos sistemas por fuera de la pasarela y del bus, y que nadie dibujó. El lote de cobranza `LOTE-COB-1129` que cortó a Raquel Montes un lunes a las 8:02, aunque había pagado a las 7:40, es una de ellas: leía los pagos con horas de atraso (lo cuenta el curso [Automatizar el BNG](https://aaramirez.github.io/automatizacion-del-bng/temario.html)).
- **Accesos por fuera del flujo**: alguien que cambia la red directo, sin orden, como el CoA mandado a mano desde un portátil que suspendió a Óscar Villalba en lugar de a su vecino.
- **Datos duplicados**: el mismo dato en dos o tres sistemas sin una regla de quién manda. El perfil de velocidad es el ejemplo de este curso.
- **Copias que se volvieron fuente**: la web que muestra el saldo desde la copia nocturna del lago de datos, y no desde la facturación.
- **Sistemas sin dueño**: la mediación sin dueño de seguridad del capítulo 17, o un servidor que «siempre estuvo ahí».

*Diagrama: **La deuda técnica de Fibra Ejemplo, marcada sobre el mapa.** El mapa por capas en pequeño con cinco banderas rojas numeradas. ① Una integración oculta: el lote de cobranza entre pagos y órdenes, por fuera del bus. ② Un acceso por fuera del flujo: un CoA a mano desde un portátil directo a RADIUS y al BNG, sin pasar por órdenes ni por el orquestador. ③ Un dato duplicado: el perfil de velocidad en catálogo, pedido y RADIUS. ④ Una copia que se volvió fuente: la web que lee el saldo del lago de datos. ⑤ Un sistema sin dueño: la mediación. Al costado, para cada bandera, cómo se paga: publicar el pago como evento en el bus, que todo CoA salga de una orden, escribir quién es dueño del perfil, leer el saldo por la pasarela de APIs y nombrar un dueño.* ([ver el diagrama](https://aaramirez.github.io/arquitectura-de-sistemas-telco/18-arquitectura-empresarial.html#18-diagrama-6))

La deuda de arquitectura no se paga toda de una vez. Se **hace visible** (marcarla en el mapa, como en la figura), se **prioriza** por riesgo (el lote de cobranza corta clientes que pagaron: va primero) y se paga de a poco, **aprovechando cada proyecto** que toca esa parte del mapa. Y, sobre todo, se deja de crear: para eso sirven los registros de decisiones y el gobierno de las próximas secciones.

## Registros de decisiones: el ADR

Las decisiones de arquitectura se toman en reuniones, y las reuniones se olvidan. Dos años después, alguien pregunta por qué el perfil de velocidad vive en RADIUS y no en el catálogo, y nadie lo recuerda. El **ADR** (*Architecture Decision Record*, registro de decisión de arquitectura) resuelve eso con un documento corto, uno por decisión, guardado junto al código o en el repositorio de arquitectura.

La plantilla más usada la propuso Michael Nygard en 2011, en su artículo [«Documenting Architecture Decisions»](https://www.cognitect.com/blog/2011/11/15/documenting-architecture-decisions). Tiene cinco partes:

- **Título**: un número y una frase corta que nombra la decisión.
- **Estado**: propuesta, aceptada, obsoleta o reemplazada (con el número del ADR que la reemplaza).
- **Contexto**: las fuerzas en juego, contadas con neutralidad: qué pasa, qué restricciones hay, qué opciones se miraron.
- **Decisión**: lo que se decidió, en voz activa: «Haremos…».
- **Consecuencias**: lo que pasa después de decidir, lo bueno y lo malo. Esta es la parte que más enseña.

Los ADR se conectan con el capítulo 16: viven en el **registro de gobierno** del repositorio de arquitectura y **citan los principios** que aplican («por el principio *un dato, un dueño*…»). Un ADR nunca se borra ni se edita para cambiar la decisión: si cambia, se escribe uno nuevo que **reemplaza** al anterior, y así queda la historia. Cómo se escriben y se revisan como parte del trabajo de un equipo de software está en [Ingeniería de software](https://aaramirez.github.io/desarrollo-de-aplicaciones/temario.html).

### Práctica (en la terminal): Tres ADR para Fibra Ejemplo

Vas a escribir tres registros de decisión en Markdown con la plantilla de Michael Nygard, en una carpeta `adr`. Solo necesitas un editor de texto (el Bloc de notas, TextEdit o Visual Studio Code) y, si quieres verlos con formato, cualquier visor de Markdown. Crea la carpeta y los tres archivos vacíos:

```
# Windows (PowerShell)
mkdir adr
cd adr
New-Item 0001-donde-vive-el-perfil-de-velocidad.md
New-Item 0002-orquestador-propio-o-de-proveedor.md
New-Item 0003-bus-de-eventos-o-punto-a-punto.md

# macOS y Linux
mkdir adr
cd adr
touch 0001-donde-vive-el-perfil-de-velocidad.md
touch 0002-orquestador-propio-o-de-proveedor.md
touch 0003-bus-de-eventos-o-punto-a-punto.md
```

Usa esta plantilla en cada archivo. El primero trae el contexto empezado como ejemplo:

```
# 1. El perfil de velocidad vive en ...

## Estado

Propuesta

## Contexto

El plan «Hogar 500» aparece en cuatro lugares: el catálogo lo vende como
oferta, el pedido lo guarda como producto contratado, RADIUS le entrega al BNG
la política PLAN-500 y la OLT tiene el perfil acceso-500-250 de la ONT. Cuando
Elena subió de 200 a 500 (OS-80455), el cambio tuvo que llegar a los cuatro. Hay que decidir cuál es el
dueño de la velocidad que se aplica en la red y cómo se enteran los demás.
Opciones: ...

## Decisión

Haremos ...

## Consecuencias

- ...
```

1. Completa el ADR 1: ¿quién es el dueño de la velocidad que se aplica en la red (el catálogo define la oferta, RADIUS la aplica) y cómo se traduce una cosa en la otra? Cita el principio «un dato, un dueño» del capítulo 16 y el capítulo 2.
2. Escribe el ADR 2: ¿el orquestador se construye sobre un motor abierto o se compra un producto? Usa los criterios del laboratorio «Comprar o construir» y lo que viste en el capítulo 10.
3. Escribe el ADR 3: ¿los sistemas se avisan por el bus de eventos o se llaman punto a punto? Usa los capítulos 9 y 13 y lo que pasó con el lote de cobranza.
4. En cada uno, escribe al menos tres consecuencias, y que al menos una sea mala.

**Qué observar:** al escribir las consecuencias aparecen cosas que no salían en la conversación: quién mantiene la tabla que traduce «Hogar 500» en `PLAN-500`, quién se despierta si el bus se cae a las tres de la mañana, qué pasa con los clientes cuyo perfil quedó distinto en RADIUS y en el pedido. Si una consecuencia te incomoda, el ADR está funcionando. En el proyecto final (capítulo 20) entregarás tus ADR junto con el resto de la arquitectura.

## Gobierno: quién aprueba qué

Un mapa, unos principios y unos ADR no sirven si cualquiera puede agregar un sistema o una integración sin pasar por nadie. El **gobierno de arquitectura** es el acuerdo sobre **quién decide qué** y **cómo**. En un operador como Fibra Ejemplo alcanza con tres reglas:

| Qué se quiere hacer | Quién lo aprueba | Qué queda escrito |
|---|---|---|
| Un **sistema nuevo** o reemplazar uno | El comité de arquitectura: Fernando, Silvana, el dueño de la capacidad, finanzas y seguridad | Un ADR, el mapa y la CMDB actualizados |
| Una **integración nueva** entre sistemas | Silvana con los dueños de los dos sistemas | Un ADR corto, si se aparta de los principios; el contrato publicado y la flecha en el mapa |
| Un **cambio de contrato**: una versión mayor de una API o una cláusula con un proveedor | Para una API, el dueño del sistema con sus consumidores; para un proveedor, Fernando con compras | La versión nueva, su plan de convivencia y el aviso a los consumidores |

*Diagrama: **Cómo se aprueba un cambio de arquitectura en Fibra Ejemplo.** Un flujo de izquierda a derecha. Un proyecto pide un sistema, una integración o un cambio de contrato. Silvana hace la revisión de arquitectura contra los principios y el mapa. Si es menor y cumple los principios, se registra y sigue. Si es mayor o se aparta de un principio, se escribe un ADR con estado «propuesta», el comité lo revisa y lo acepta, lo rechaza o pide cambios. Un ADR aceptado se guarda en el registro de gobierno, y el mapa y la CMDB se actualizan antes de que el proyecto construya. Debajo, la vida de un ADR: propuesta, aceptada y, años después, reemplazada por uno nuevo, sin borrar el viejo.* ([ver el diagrama](https://aaramirez.github.io/arquitectura-de-sistemas-telco/18-arquitectura-empresarial.html#18-diagrama-7))

El gobierno tiene que ser **liviano**, o la gente lo esquiva. Una revisión de media hora para los cambios mayores y un registro simple para los menores bastan. Lo importante es que **nada entre al mapa sin pasar por ahí**, porque cada integración que se salta la revisión es la deuda técnica del próximo año.

> **Un caso real.** Un operador FTTH de la región compró en cinco años tres sistemas que cubrían la misma capacidad, el registro de casos de atención: uno vino con la plataforma de ISP del principio, otro con el centro de contacto tercerizado y el tercero con un CRM nuevo. Cada compra la aprobó un área distinta, con buenas razones. Cuando dibujaron por primera vez el mapa de capacidades, el duplicado saltó a la vista: tres historias del mismo cliente, ninguna completa. Crearon un comité de arquitectura mensual con una regla única: ningún sistema nuevo sin mostrar en el mapa qué capacidad cubre y cuál deja de cubrir otro. En el primer año, el comité rechazó dos compras y retiró uno de los tres sistemas de casos.

> **En la práctica.** Para empezar: un mapa de capacidades de una página con dos niveles; el mapa de aplicaciones encima, pintado por cobertura, revisado cada seis meses; una carpeta `adr` en el repositorio de arquitectura con una plantilla y las decisiones que ya se tomaron, escritas aunque sea tarde; una lista visible de la deuda técnica, marcada en el mapa y priorizada por riesgo; y un comité mensual corto, con la tabla de quién aprueba qué. Con eso, las conversaciones con los proveedores empiezan por la capacidad y no por la demostración del producto.

Lo que te llevas de este capítulo: **la arquitectura se gobierna con un mapa de capacidades y decisiones escritas, no con la lista de sistemas que se fueron comprando.**

### Pruébate

- **¿Qué diferencia hay entre una capacidad de negocio y un sistema?**
  Respuesta: La capacidad es lo que la empresa tiene que saber hacer (facturar, consultar factibilidad), sin decir cómo ni con qué; el sistema es una de las formas de hacerlo y se puede reemplazar. Las capacidades cambian poco; los sistemas, más.
- **En el mapa de aplicaciones, una capacidad cubierta por tres sistemas, ¿es siempre un problema?**
  Respuesta: No. Si cada sistema hace una parte con una frontera clara (activar un servicio: gestor de OLT, ACS y RADIUS), está repartida y es sano. Es un problema si los tres hacen lo mismo sin una regla de quién manda: eso es un duplicado.
- **¿Qué cuatro criterios conviene pesar al decidir entre comprar, construir o contratar un SaaS?**
  Respuesta: Costo total de propiedad, plazo, diferenciación y control, y riesgo y salida (cuánto cuesta irse del proveedor).
- **¿Qué gana y qué paga una suite frente a componentes?**
  Respuesta: Gana integración incluida, un solo contrato y un solo soporte; paga atadura a un proveedor en varias capacidades y módulos que no se pueden cambiar por separado.
- **¿Cuáles son las cinco partes de un ADR según Michael Nygard?**
  Respuesta: Título, estado, contexto, decisión y consecuencias.
- **Si una decisión registrada en un ADR cambia, ¿qué se hace con el ADR viejo?**
  Respuesta: No se borra ni se edita: se escribe un ADR nuevo y el viejo pasa a estado «reemplazado», con el número del que lo reemplaza.

### Para investigar

*Estas preguntas no se responden en el capítulo: búscalas por tu cuenta.*

1. ¿Qué es el método de mapas de Wardley y cómo ayuda a decidir qué construir y qué comprar?
   Pista: busca «Wardley mapping evolución génesis producto commodity».
2. ¿Cómo se calcula el costo total de propiedad (TCO) de un sistema y qué costos se suelen olvidar?
   Pista: busca «total cost of ownership software costos ocultos».
3. ¿Qué es un modelo de referencia de capacidades del sector, como el que publica TM Forum, y cómo se usa para no empezar de cero?
   Pista: busca «TM Forum business capability map».
4. ¿Qué cláusulas de un contrato de SaaS protegen la salida del cliente (portabilidad de datos, aviso de fin de servicio)?
   Pista: busca «SaaS exit clause data portability».
5. ¿Qué otras plantillas de ADR existen además de la de Nygard, como MADR, y qué agregan?
   Pista: busca en adr.github.io.

### Para saber más

- [Documenting Architecture Decisions, Michael Nygard (inglés)](https://www.cognitect.com/blog/2011/11/15/documenting-architecture-decisions) · lectura
- [Architectural Decision Records: plantillas y herramientas (inglés)](https://adr.github.io/) · referencia
- [Ejemplos y plantillas de ADR, Joel Parker Henderson (inglés)](https://github.com/joelparkerhenderson/architecture-decision-record) · referencia
- [Los marcos de arquitectura empresarial: TOGAF, ArchiMate, Zachman e ISO/IEC 42010, capítulo 16 de este curso](https://aaramirez.github.io/arquitectura-de-sistemas-telco/16-marcos-de-arquitectura.html) · lectura
- [Cambiar un sistema sin apagar el operador, capítulo 19 de este curso](https://aaramirez.github.io/arquitectura-de-sistemas-telco/19-migrar-sin-dejar-de-operar.html) · lectura
