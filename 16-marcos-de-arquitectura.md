---
titulo: "Los marcos de arquitectura empresarial: TOGAF, ArchiMate, Zachman e ISO/IEC 42010"
curso: "Arquitectura de los sistemas de un telco: qué hace cada uno y cómo se hablan"
posicion: "Capítulo 16 de 20"
url: https://aaramirez.github.io/arquitectura-de-sistemas-telco/16-marcos-de-arquitectura.html
autor: "Alexander A. Ramírez M."
licencia: "CC BY-SA 4.0 (https://creativecommons.org/licenses/by-sa/4.0/deed.es)"
---

# Los marcos de arquitectura empresarial: TOGAF, ArchiMate, Zachman e ISO/IEC 42010

*Fernando quiere vender en un barrio nuevo y pregunta qué hay que cambiar en los sistemas. Silvana tiene el mapa de Fibra Ejemplo; le falta un método para decidir, un idioma que todos lean y una forma de mostrar a cada quien lo que le importa. Eso es lo que dan los marcos de arquitectura.*

> Versión en Markdown de la página, para leerla con un asistente de IA. Los laboratorios y diagramas interactivos están en https://aaramirez.github.io/arquitectura-de-sistemas-telco/16-marcos-de-arquitectura.html.

Es lunes y Fernando, el gerente de tecnología de Fibra Ejemplo, entra a la oficina de Silvana Ocampo, la arquitecta de sistemas. «Ventas quiere abrir Los Robles el próximo semestre. Ya sabemos que hoy no tiene red. ¿Qué tenemos que cambiar en los sistemas, cuánto cuesta y en qué orden?».

Silvana tiene el mapa que este curso fue armando capítulo a capítulo: seis capas, unos treinta sistemas, los flujos de punta a punta y el dueño de cada dato. Pero el mapa solo no contesta la pregunta de Fernando. Le falta **un método** para pasar de «queremos vender allá» a una lista de cambios aprobada, **un idioma** para dibujar esos cambios de modo que finanzas, red y el proveedor del CRM lean lo mismo, y **una forma de elegir qué mostrarle a quién**: a Fernando no le sirve el diagrama de servidores y a Noelia no le sirve el de costos.

Este capítulo presenta los marcos que la industria usa para eso. No hace falta adoptarlos completos (ningún operador lo hace), pero sí conocerlos: son el vocabulario de los comités de arquitectura, de los pliegos de compra y de los proveedores.

## La analogía del plan urbano

> **Imagínalo así.** Una ciudad que crece necesita tres cosas distintas. Un **procedimiento** para decidir obras: primero se pregunta qué necesita el barrio, después se diseña, se presupuesta, se aprueba y se vigila que lo construido sea lo aprobado. **Planos que todos leen**: el electricista, el plomero y el inspector municipal entienden el mismo símbolo de una tubería. Y **normas que no cambian con cada obra**: el ancho mínimo de una calle o la distancia entre hidrantes. Sin procedimiento, cada barrio se hace a su manera; sin planos comunes, cada gremio dibuja distinto; sin normas, cada obra rompe lo que dejó la anterior.

En arquitectura de sistemas pasa lo mismo, y cada necesidad tiene su marco:

- **El procedimiento** es un **método de arquitectura**. El más conocido es TOGAF y su ciclo ADM.
- **Los planos** son las **notaciones**: ArchiMate para la empresa completa, BPMN para los procesos, C4 para el software y UML para el detalle.
- **Las normas** son los **principios** y los **estándares** del operador, guardados en un repositorio.
- Hay además **marcos de clasificación**, como Zachman, que no dicen cómo trabajar sino cómo ordenar lo que se describe, y una **norma sobre descripciones**, ISO/IEC/IEEE 42010, que dice qué debe tener un documento de arquitectura para merecer ese nombre.
- Y para un operador existe **contenido del sector**: los mapas de TM Forum (eTOM, SID, ODA) ya traen dibujados los procesos, los datos y los componentes de un telco.

*Diagrama: **Cinco marcos, cinco preguntas, un mismo mapa.** En el centro, el mapa de Fibra Ejemplo con sus seis capas, en pequeño. Alrededor, cada marco con la pregunta que responde y su color: TOGAF (el método: ¿cómo decidimos?), ArchiMate, BPMN, C4 y UML (las notaciones: ¿cómo lo dibujamos?), Zachman (la clasificación: ¿qué nos falta describir?), ISO/IEC/IEEE 42010 (la descripción: ¿qué le mostramos a cada interesado?) y TM Forum (el contenido del sector: ¿qué ya está inventado para un telco?). Las flechas muestran qué entrega cada uno al mapa.* ([ver el diagrama](https://aaramirez.github.io/arquitectura-de-sistemas-telco/16-marcos-de-arquitectura.html#16-diagrama-1))

## TOGAF y su ciclo ADM

**TOGAF** (*The Open Group Architecture Framework*, marco de arquitectura de The Open Group) es el método de arquitectura empresarial más difundido. Lo publica **The Open Group**, un consorcio de empresas de tecnología; la edición vigente es la décima, de 2022, que separó un núcleo estable («contenido fundamental») de guías que se actualizan aparte. Su corazón es el **ADM** (*Architecture Development Method*, método de desarrollo de arquitectura): un ciclo de fases que lleva de una necesidad del negocio a cambios en los sistemas, y que se repite cada vez que aparece una necesidad nueva.

Las fases, explicadas con la pregunta de Fernando:

- **Preliminar.** Antes de cualquier proyecto: quién hace arquitectura en la empresa, con qué principios y con qué herramientas. En Fibra Ejemplo, es decidir que Silvana lleva el repositorio y que existe un comité que aprueba sistemas nuevos.
- **A. Visión de la arquitectura.** El alcance, los interesados y el resultado esperado, en una página. «Vender Hogar 200 y Hogar 500 en Los Robles a partir de marzo, con los mismos sistemas, en tres meses».
- **B. Arquitectura de negocio.** Qué procesos y capacidades cambian: hay que construir red, vender en un barrio nuevo, instalar y atender. ¿Hay oferta especial de lanzamiento?
- **C. Arquitectura de sistemas de información**, que TOGAF divide en **datos** y **aplicaciones**. Qué datos nuevos aparecen (las direcciones de Los Robles, sus cajas y puertos) y qué sistemas los reciben (GIS, inventario, factibilidad, catálogo).
- **D. Arquitectura de tecnología.** Qué servidores, redes y plataformas hacen falta: más capacidad en el gestor de OLT, un pool de direcciones nuevo en el IPAM, el NMS vigilando las OLT nuevas.
- **E. Oportunidades y soluciones.** Se agrupa el trabajo en paquetes y se decide qué se compra, qué se configura y qué se construye.
- **F. Planificación de la migración.** El orden y las fechas: primero la planta en el GIS, después el inventario, al final abrir la factibilidad a ventas.
- **G. Gobierno de la implementación.** Mientras los proyectos construyen, alguien revisa que lo construido sea lo aprobado: que nadie agregue una integración «provisoria» por fuera del bus.
- **H. Gestión del cambio de la arquitectura.** Ya en operación, se vigila si aparecen necesidades nuevas que reabren el ciclo.
- **Gestión de requisitos**, en el centro del círculo, toca todas las fases: los requisitos entran, cambian y se rastrean durante todo el ciclo.

*Diagrama: **El ciclo ADM con la pregunta de Fernando.** Un círculo de nueve fases que se recorre en el sentido de las agujas del reloj: Preliminar arriba, luego A (visión), B (negocio), C (datos y aplicaciones), D (tecnología), E (oportunidades y soluciones), F (migración), G (gobierno de la implementación) y H (cambio de la arquitectura), que vuelve a A. En el centro, la gestión de requisitos con flechas hacia cada fase. Junto a cada fase, en una línea, lo que entrega para «vender en Los Robles». Las fases B, C y D, que son las que dibujan el mapa, van con el color de las capas que tocan.* ([ver el diagrama](https://aaramirez.github.io/arquitectura-de-sistemas-telco/16-marcos-de-arquitectura.html#16-diagrama-2))

Dos aclaraciones que evitan malentendidos. El ADM **no es una cascada**: TOGAF dice explícitamente que las fases se pueden repetir, recorrer en paralelo o saltar según el caso, y que el ciclo se adapta a la empresa. Y **no es un proyecto de software**: produce decisiones y planos, no código. Los proyectos que construyen son los que vigila la fase G.

Recorre el ciclo con tres necesidades distintas de Fibra Ejemplo y mira qué sistemas del mapa toca cada fase.

> **Laboratorio interactivo: Recorre el ciclo ADM con Fibra Ejemplo**
>
> Elige una necesidad: vender en una zona nueva, cambiar la facturación o sumar televisión para todos. Toca cada fase del ciclo y mira qué entrega, qué se decide y quién participa. En el mapa se encienden los sistemas que esa fase pone sobre la mesa.
>
> Los sistemas encendidos son los que la fase pone sobre la mesa; los demás quedan atenuados. Toca un sistema para ver su ficha.
>
> Se usa en la página: https://aaramirez.github.io/arquitectura-de-sistemas-telco/16-marcos-de-arquitectura.html#16-lab-1

## El repositorio de arquitectura y los principios

Un método sin memoria obliga a empezar de cero cada vez. Por eso TOGAF pide un **repositorio de arquitectura** (*architecture repository*): el lugar donde se guarda todo lo que el equipo de arquitectura produce y usa. Puede ser una herramienta especializada, una carpeta compartida o un repositorio de Git; lo que importa es que tenga partes reconocibles:

- **El metamodelo** (*architecture metamodel*): qué tipos de cosas se describen y cómo se relacionan (sistema, dato, proceso, servidor, «el sistema A es dueño del dato B»).
- **El panorama** (*architecture landscape*): las arquitecturas dibujadas, la actual y las futuras. El mapa de Fibra Ejemplo vive aquí.
- **La base de estándares** (*Standards Information Base*, SIB): los estándares que el operador adopta, como «toda API nueva sigue una Open API de TM Forum si existe» o «los eventos se publican en el bus».
- **La biblioteca de referencia** (*reference library*): modelos de otros, por ejemplo eTOM, SID y ODA.
- **El registro de gobierno** (*governance log*): las decisiones, las excepciones aprobadas y los resultados de las revisiones. Los registros de decisiones (ADR) del capítulo 18 se guardan aquí.
- **Los requisitos** y **el panorama de soluciones**: lo que se pidió y los productos concretos que lo cumplen.

Los **principios de arquitectura** (*architecture principles*) son las normas de la analogía: reglas generales y duraderas que se usan para decidir. TOGAF propone escribir cada uno con cuatro partes: **nombre**, **enunciado** (la regla), **fundamento** (por qué) e **implicaciones** (qué obliga a hacer y qué cuesta). Un principio sin implicaciones es un eslogan.

*Diagrama: **El repositorio de Fibra Ejemplo y sus principios.** A la izquierda, el repositorio como un archivador con seis cajones: metamodelo, panorama (con el mapa en miniatura), base de estándares, biblioteca de referencia (eTOM, SID, ODA), registro de gobierno (con los ADR) y requisitos. A la derecha, cuatro tarjetas de principios con sus cuatro partes: «Un dato, un dueño», «Integrar por contrato publicado», «Comprar lo común, construir lo que diferencia» y «Ningún cambio en la red sin orden». Una flecha va de los principios a una decisión concreta: la factibilidad de Los Robles se publica por la pasarela de APIs y no con una consulta directa a la base del GIS.* ([ver el diagrama](https://aaramirez.github.io/arquitectura-de-sistemas-telco/16-marcos-de-arquitectura.html#16-diagrama-3))

Los cuatro principios de la figura resumen lo que este curso fue mostrando:

| Principio | Enunciado | Implicación para Los Robles |
|---|---|---|
| Un dato, un dueño | Cada dato tiene un solo sistema que lo crea y lo corrige (capítulo 2) | Las direcciones nuevas entran al GIS; el CRM solo las consulta |
| Integrar por contrato publicado | Los sistemas se hablan por APIs y eventos con contrato, nunca leyendo la base del otro (capítulos 9 y 11) | La factibilidad se consulta por la pasarela de APIs |
| Comprar lo común, construir lo que diferencia | Lo que todos los operadores hacen igual se compra; lo que distingue al operador se construye (capítulo 18) | No se desarrolla un GIS propio para el barrio nuevo |
| Ningún cambio en la red sin orden | Toda configuración de la red sale de una orden registrada (capítulo 6) | Las OLT nuevas se dan de alta en el inventario antes de configurarse |

Cuando Fernando pregunte por qué no conviene que ventas lea directo la base del GIS «porque es más rápido», Silvana no tiene que inventar una respuesta: señala el principio, su fundamento y las implicaciones que el comité ya aceptó.

## ArchiMate: la notación por capas

TOGAF dice qué hacer; no dice cómo dibujarlo. Para eso The Open Group mantiene **ArchiMate**, un lenguaje gráfico para describir la empresa completa. Su versión 3.2, de 2022, es la que soportan hoy casi todas las herramientas; en abril de 2026 se publicó **ArchiMate 4**, que simplifica el lenguaje y mantiene la compatibilidad con lo que ya existe.

ArchiMate ordena todo en una cuadrícula de **capas** y **aspectos**:

- Tres **capas centrales**: **negocio** (*business*: actores, roles, procesos, servicios de negocio, objetos de negocio), **aplicación** (*application*: componentes de aplicación, servicios de aplicación, objetos de datos) y **tecnología** (*technology*: nodos, dispositivos, software de sistema, redes). A su alrededor hay capas de **estrategia** (capacidades, recursos), **motivación** (interesados, objetivos, principios, requisitos) e **implementación y migración** (paquetes de trabajo, mesetas, brechas).
- Tres **aspectos**: la **estructura activa** (quién hace: un actor, un componente, un nodo), el **comportamiento** (qué se hace: un proceso, una función, un servicio) y la **estructura pasiva** (sobre qué se hace: un objeto de negocio, un objeto de datos, un archivo).
- Unas pocas **relaciones** con significado preciso: **sirve a** (*serving*), **realiza** (*realization*), **asignada a** (*assignment*), **accede a** (*access*), **compuesta por** y **agregación** (*composition*, *aggregation*), **dispara** (*triggering*) y **fluye** (*flow*).

La gracia de ArchiMate es que **cada caja y cada flecha significan una sola cosa**. Una flecha de «sirve a» entre el servicio «consultar factibilidad» y el proceso «vender» dice exactamente que el proceso usa ese servicio; no es una línea que alguien trazó porque «tienen algo que ver». Eso permite preguntarle al modelo «¿qué procesos dejan de funcionar si cae este nodo?» y recibir una respuesta.

*Diagrama: **El mapa de Fibra Ejemplo en ArchiMate, en tres capas.** Arriba, la capa de negocio: el actor Cliente (Carmen), el proceso «Vender e instalar», el servicio de negocio «Internet Hogar 500» y el objeto de negocio «Pedido». En el medio, la capa de aplicación: los componentes CRM, Pedido, Órdenes, Orquestador y RADIUS, cada uno con el servicio de aplicación que ofrece («consultar cliente», «registrar pedido», «activar servicio», «autenticar línea»). Abajo, la capa de tecnología: los nodos del centro de datos (servidores de aplicaciones, `radius-1` y `radius-2`), la red de gestión `10.10.0.0/16` y los equipos `OLT-NORTE-1` y `BNG-NORTE-1/2`. Las flechas de «sirve a» suben de una capa a la otra y las de «realiza» unen cada componente con su servicio. A la derecha, la leyenda con la forma de cada elemento y de cada relación.* ([ver el diagrama](https://aaramirez.github.io/arquitectura-de-sistemas-telco/16-marcos-de-arquitectura.html#16-diagrama-4))

En la figura, los colores siguen la costumbre de ArchiMate (negocio cálido, aplicación azul, tecnología verde), que no son los colores de las seis capas de este curso: ArchiMate y el mapa de Fibra Ejemplo cortan la empresa de manera distinta. El mapa del curso separa canales, negocio, integración y operación porque responde «¿de quién es cada dato y quién habla con quién?»; ArchiMate separa negocio, aplicación y tecnología porque responde «¿qué servicio presta cada capa a la de arriba?». En ArchiMate, el CRM y el orquestador son los dos **componentes de aplicación**; la diferencia entre negocio y operación queda en los servicios que prestan.

### Práctica (en la terminal): Dibuja el mapa de Fibra Ejemplo en Archi

**Archi** es una herramienta gratuita y de código abierto para dibujar en ArchiMate, con instaladores para Windows, macOS y Linux. Descárgala de [su página oficial](https://www.archimatetool.com/downloads/archi/), que publica también la suma SHA-256 de cada archivo. Los comandos bajan la versión 5.12.0 (noviembre de 2026, con ArchiMate 3.2) y comprueban que el archivo descargado es el publicado: si la página muestra una versión más nueva, cambia el número en los nombres.

```
# Windows (PowerShell)
curl.exe -LO https://github.com/archimatetool/archi.io/releases/download/5_12/Archi-Win64-Setup-5.12.0.exe
curl.exe -LO https://github.com/archimatetool/archi.io/releases/download/5_12/Archi-5.12.0-SHA256.txt
certutil -hashfile Archi-Win64-Setup-5.12.0.exe SHA256
Select-String -Path Archi-5.12.0-SHA256.txt -Pattern Win64-Setup
.\Archi-Win64-Setup-5.12.0.exe

# macOS (Apple Silicon; con Intel, usa Archi-Mac-5.12.0.dmg)
curl -LO https://github.com/archimatetool/archi.io/releases/download/5_12/Archi-Mac-Silicon-5.12.0.dmg
curl -LO https://github.com/archimatetool/archi.io/releases/download/5_12/Archi-5.12.0-SHA256.txt
shasum -a 256 Archi-Mac-Silicon-5.12.0.dmg
grep Mac-Silicon Archi-5.12.0-SHA256.txt
open Archi-Mac-Silicon-5.12.0.dmg

# Linux
curl -LO https://github.com/archimatetool/archi.io/releases/download/5_12/Archi-Linux64-5.12.0.tgz
curl -LO https://github.com/archimatetool/archi.io/releases/download/5_12/Archi-5.12.0-SHA256.txt
sha256sum Archi-Linux64-5.12.0.tgz
grep Linux64 Archi-5.12.0-SHA256.txt
tar -xzf Archi-Linux64-5.12.0.tgz
./Archi/Archi
```

1. Compara las dos sumas: la que calculó tu computadora y la línea del archivo publicado deben ser idénticas. Instala (en macOS, arrastra Archi a Aplicaciones).
2. Crea un modelo nuevo (*File → New → Empty Model*) llamado «Fibra Ejemplo» y abre su vista por omisión (*Default View*). La paleta del editor de vistas trae los elementos agrupados por capa.
3. En la capa de negocio, agrega el actor «Cliente», el proceso «Vender e instalar» y el servicio de negocio «Internet Hogar 500». En la de aplicación, los componentes CRM, Pedido, Órdenes, Orquestador, Gestor de OLT, ACS y RADIUS, cada uno con un servicio de aplicación. En la de tecnología, un nodo «Centro de datos» con los servidores, el dispositivo `OLT-NORTE-1` y la red de gestión.
4. Une con relaciones: cada componente **realiza** su servicio; cada servicio **sirve a** un proceso o a otro componente; cada componente está **asignado** a un nodo. Archi solo te deja trazar las relaciones válidas: si una no aparece, el lenguaje te está diciendo algo.
5. Haz dos vistas del mismo modelo (clic derecho sobre la carpeta *Views* del árbol → *New → ArchiMate View*): «Para dirección», con el servicio de negocio, el proceso y los componentes, sin tecnología; y «Para sistemas», con los componentes, los nodos y la red. Arrastra a cada vista los elementos que ya existen en el árbol del modelo, sin crearlos de nuevo.
6. Exporta cada vista como imagen (*File → Export → View As Image…*) y guarda el modelo (`.archimate`).

**Qué observar:** los elementos son del modelo y las vistas solo los muestran; si renombras «Órdenes» en una vista, cambia en las dos. En la vista para dirección sobran los nodos y las redes, y en la de sistemas sobra el proceso. Anota qué relación no supiste dibujar: lo habitual es dudar entre «sirve a» y «fluye» para un evento del bus, o no saber dónde poner al centro de contacto tercerizado. Esas dudas son decisiones de modelado que el equipo tiene que tomar una vez y escribir en el repositorio.

## Zachman: la matriz de preguntas y perspectivas

En 1987, John Zachman, entonces en IBM, publicó una idea simple que sigue en uso: describir una empresa es responder **seis preguntas** (**qué**, **cómo**, **dónde**, **quién**, **cuándo** y **por qué**) desde **seis perspectivas**, de la más general a la más concreta. Su versión 3.0, de 2011, nombra las perspectivas por su público: la **dirección** (el alcance), la **gerencia del negocio** (los conceptos del negocio), el **arquitecto** (la lógica del sistema), el **ingeniero** (la tecnología), el **técnico** (las piezas) y, en la última fila, **la empresa funcionando**.

El resultado es una **matriz de 36 celdas**. Zachman insiste en que no es un método, sino una **ontología** (una forma de clasificar): no dice en qué orden llenar las celdas ni con qué notación, solo que cada celda es una descripción distinta y que confundirlas trae problemas.

*Diagrama: **La matriz de Zachman con Fibra Ejemplo.** Seis columnas (qué, cómo, dónde, quién, cuándo, por qué) y seis filas (dirección, gerencia del negocio, arquitecto, ingeniero, técnico, empresa funcionando). Algunas celdas traen un ejemplo de Fibra Ejemplo: en «arquitecto × qué», el modelo de datos con cliente, producto, servicio y recurso; en «arquitecto × cómo», los flujos de punta a punta; en «ingeniero × dónde», la red de gestión `10.10.0.0/16`; en «gerencia × quién», las áreas y sus sistemas; en «gerencia × por qué», los principios. Las celdas que este curso ya cubrió van con color; las que casi nadie dibuja (cuándo y por qué en las filas bajas) quedan en blanco.* ([ver el diagrama](https://aaramirez.github.io/arquitectura-de-sistemas-telco/16-marcos-de-arquitectura.html#16-diagrama-5))

¿Para qué sirve hoy? Para **revisar completitud**. Cuando Silvana arma la carpeta de Los Robles, la matriz le recuerda lo que suele olvidarse: el «cuándo» (¿a qué hora corre el lote que copia las direcciones del GIS a la factibilidad?) y el «por qué» bajado a las filas técnicas (¿qué principio justifica que la OLT nueva se gestione desde el mismo gestor?). Casi todos los equipos dibujan bien el «qué» y el «cómo», y casi ninguno el «cuándo».

## ISO/IEC/IEEE 42010: qué es una descripción de arquitectura

Cuando alguien entrega «la arquitectura» en un documento de doscientas páginas, ¿cómo se sabe si está completa? La norma **ISO/IEC/IEEE 42010** (su edición vigente es de 2022) responde eso. No propone un método ni una notación: define qué es una **descripción de arquitectura** (*architecture description*) y qué tiene que contener. Sus conceptos centrales son pocos:

- **Interesados** (*stakeholders*): las personas o grupos con algo en juego. Fernando, el NOC, atención, finanzas, el regulador, el proveedor del CRM.
- **Preocupaciones** (*concerns*): lo que a cada interesado le importa. A Fernando, el costo y el plazo; al NOC, qué pasa si cae un servidor; a atención, qué sistema le responde cada pregunta del cliente.
- **Puntos de vista** (*viewpoints*): la «receta» de un tipo de vista: qué preocupaciones atiende, para quién y con qué tipos de modelo. Se definen una vez y se reutilizan.
- **Vistas** (*views*): la aplicación de un punto de vista a un sistema concreto. «La vista de dependencias de Fibra Ejemplo al 1 de diciembre».
- **Tipos de modelo** (*model kinds*) y **correspondencias**: con qué se dibuja cada vista y cómo se enlazan elementos de vistas distintas, para que «Órdenes» en una sea el mismo «Órdenes» en la otra.
- **Decisiones y fundamentos** (*rationale*): por qué la arquitectura es como es.

La idea que deja la norma es que **no existe «el» diagrama de la arquitectura**. Existe un conjunto de vistas, cada una pensada para preocupaciones concretas, y una descripción está completa cuando toda preocupación de todo interesado tiene una vista que la atiende.

*Diagrama: **De los interesados a las vistas, con Fibra Ejemplo.** Cuatro columnas de izquierda a derecha: interesados (Fernando, el NOC, atención en Contacto Uno, el proveedor del CRM), sus preocupaciones (costo y plazo; qué se cae si cae un servidor; qué sistema responde cada pregunta; qué API tiene que cumplir), el punto de vista que las atiende (inversión, dependencias, funciones por sistema, contratos) y la vista concreta (el plan de Los Robles con montos, el grafo de la CMDB del capítulo 17, la tabla «¿Qué sistema lo hace?», la especificación TMF622). Una flecha une cada interesado con su vista. En la última fila, el regulador pregunta qué pasa si cae el centro de datos y ninguna vista le responde: una preocupación sin flecha marca un hueco en la descripción.* ([ver el diagrama](https://aaramirez.github.io/arquitectura-de-sistemas-telco/16-marcos-de-arquitectura.html#16-diagrama-6))

En la práctica de Archi ya aplicaste la norma sin nombrarla: dos vistas del mismo modelo para dos interesados distintos, con elementos que se corresponden.

## Otras notaciones del día a día: BPMN, C4 y UML

ArchiMate describe la empresa completa, pero se queda corto para el detalle de un proceso o de un programa. En el trabajo diario aparecen otras tres notaciones, cada una para su pregunta:

- **BPMN** (*Business Process Model and Notation*, modelo y notación de procesos de negocio), del **OMG** (*Object Management Group*, el consorcio que también mantiene UML). La versión 2.0 es también la norma ISO/IEC 19510. Dibuja **quién hace cada tarea y en qué orden**: carriles (*lanes*) por área o sistema, tareas, decisiones (los rombos llamados *gateways*), eventos de inicio y fin. Es la notación natural de un proceso como el cambio de plan o la reconexión por pago.
- **C4**, propuesto por Simon Brown, describe **software en cuatro niveles de zoom**: contexto (el sistema y quién lo usa), contenedores (las aplicaciones y bases que lo forman), componentes y código. Es el que conviene para explicar cómo está hecho el servicio de órdenes por dentro. C4 a fondo está en [Ingeniería de software](https://aaramirez.github.io/desarrollo-de-aplicaciones/temario.html).
- **UML** (*Unified Modeling Language*, lenguaje unificado de modelado), también del OMG, es una familia de catorce tipos de diagrama. En arquitectura de sistemas se usan sobre todo dos: el de **secuencia**, que es el que usa este curso para los flujos (quién le habla a quién, en qué orden), y el de **estados**, para el ciclo de vida de un pedido o una orden.

> **Laboratorio interactivo: Un sistema, cuatro vistas**
>
> El mismo cambio de plan de Elena, de 200 a 500 megas, dibujado en ArchiMate, en BPMN, en C4 y como diagrama de secuencia. Elige una pregunta («¿qué sistemas participan?», «¿quién hace cada paso?», «¿en qué orden se hablan?», «¿en qué servidor corre?») y mira cuál de las cuatro la responde, cuál la responde a medias y cuál no la ve.
>
> Se usa en la página: https://aaramirez.github.io/arquitectura-de-sistemas-telco/16-marcos-de-arquitectura.html#16-lab-2

La regla práctica: **una notación por pregunta, no una notación para todo**. Un comité que discute si comprar un orquestador necesita ArchiMate; un analista que rediseña la reconexión necesita BPMN; el equipo que programa el servicio de órdenes necesita C4 y secuencias.

## TOGAF con TM Forum: el método y el contenido del sector

TOGAF es genérico: sirve igual para un banco, un hospital o un operador. Le dice al arquitecto **qué** producir en cada fase, pero no trae los procesos, los datos ni los componentes de un telco. Eso lo pone **TM Forum**, la asociación del sector que el capítulo 11 presenta a fondo, con cuatro piezas que encajan en las fases del ADM como **arquitecturas de referencia**:

- **eTOM** (*enhanced Telecom Operations Map*, mapa mejorado de operaciones de telecomunicaciones), el mapa de procesos del operador, alimenta la **fase B** (negocio).
- **SID** (*Shared Information/Data model*, modelo compartido de información y datos), el diccionario de cliente, producto, servicio y recurso, alimenta la **fase C de datos**.
- **ODA** (*Open Digital Architecture*, arquitectura digital abierta), el operador armado por componentes, y su antecesor, el mapa de aplicaciones **TAM** (*Application Framework*), alimentan la **fase C de aplicaciones**.
- **Las Open APIs**, las interfaces con número (TMF620, TMF622, TMF641…), alimentan las **fases D y E**: son los estándares técnicos que se exigen al construir o al comprar.

*Diagrama: **TOGAF pone el método, TM Forum pone el contenido.** A la izquierda, las fases del ADM de la A a la F en una columna. A la derecha, las piezas de TM Forum que cada fase toma de la biblioteca de referencia: eTOM para la fase B, SID para la fase C de datos, ODA y el TAM para la fase C de aplicaciones, y las Open APIs para las fases D y E. En el medio, lo que produce Fibra Ejemplo al cruzarlas: su mapa de procesos, su modelo de datos (el del capítulo 2), su mapa de sistemas y sus contratos de integración.* ([ver el diagrama](https://aaramirez.github.io/arquitectura-de-sistemas-telco/16-marcos-de-arquitectura.html#16-diagrama-7))

Así trabajan muchos operadores: **el ADM como esqueleto y TM Forum como relleno**. En vez de inventar el modelo de datos de Los Robles, Silvana parte del SID; en vez de diseñar la API de factibilidad, exige la TMF645 al proveedor. El método asegura que nada se salte; el contenido del sector asegura que no se reinvente lo que ya existe.

> **Un caso real.** Un operador FTTH de la región compró la licencia de una herramienta de arquitectura empresarial y contrató a un consultor para «implantar TOGAF». A los seis meses tenía un repositorio con cientos de elementos que nadie consultaba, porque cada proyecto seguía decidiendo por correo. Lo que finalmente funcionó fue mucho más chico: un mapa de sistemas de una página, ocho principios con sus implicaciones, una revisión de arquitectura de media hora para cada proyecto que agregara un sistema o una integración, y los diagramas guardados junto al código, en el mismo repositorio. Tomaron del marco el ciclo y el repositorio, de ArchiMate solo tres tipos de vista, y dejaron el resto.

> **En la práctica.** Para empezar en un operador pequeño basta con poco: **un mapa** (como el de este curso) en el repositorio, **cinco a diez principios** escritos con sus implicaciones, **una plantilla de visión** de una página para la fase A y **una revisión de arquitectura** obligatoria para todo lo que agregue un sistema, una integración o un dato nuevo. Las notaciones se eligen por pregunta: ArchiMate o el mapa por capas para la dirección, BPMN para los procesos, secuencias para los flujos y C4 para el software. Lo demás de los marcos se agrega cuando hace falta, no antes.

Lo que te llevas de este capítulo: **un marco da el método y una notación da el idioma; se toma lo que sirve al operador y se deja el resto.**

### Pruébate

- **¿Qué diferencia hay entre TOGAF y ArchiMate?**
  Respuesta: TOGAF es un método (qué hacer y en qué orden para decidir la arquitectura, con su ciclo ADM); ArchiMate es una notación (cómo dibujarla). Los publica la misma organización y se usan juntos.
- **¿Qué fase del ADM se ocupa de que lo construido sea lo aprobado?**
  Respuesta: La fase G, gobierno de la implementación.
- **¿Por qué el ADM no es una cascada?**
  Respuesta: Porque sus fases se pueden repetir, recorrer en paralelo o saltar según la necesidad, y el ciclo entero se repite cada vez que aparece una necesidad nueva.
- **¿Qué cuatro partes tiene un principio de arquitectura según TOGAF?**
  Respuesta: Nombre, enunciado, fundamento e implicaciones.
- **En ArchiMate, ¿qué relación usas para decir que el componente RADIUS ofrece el servicio «autenticar línea»? ¿Y para decir que ese servicio lo usa el orquestador?**
  Respuesta: Realización (el componente realiza el servicio) y «sirve a» (el servicio sirve al orquestador).
- **¿Qué dice ISO/IEC/IEEE 42010 sobre «el diagrama de la arquitectura»?**
  Respuesta: Que no hay uno solo: una descripción de arquitectura es un conjunto de vistas, cada una construida con un punto de vista que atiende las preocupaciones de ciertos interesados.

### Para investigar

*Estas preguntas no se responden en el capítulo: búscalas por tu cuenta.*

1. ¿Qué es el *Enterprise Continuum* de TOGAF y qué lugar ocupan en él las arquitecturas «de la industria» como las de TM Forum?
   Pista: busca «TOGAF Enterprise Continuum foundation common systems industry organization-specific».
2. ¿Qué certificaciones de TOGAF y de ArchiMate existen y qué evalúa cada nivel?
   Pista: busca en el sitio de The Open Group las certificaciones de personas.
3. ¿Qué es el formato de intercambio de modelos de ArchiMate (*Open Exchange File Format*) y qué problema resuelve entre herramientas?
   Pista: busca «ArchiMate Model Exchange File Format».
4. ¿Qué cambió en ArchiMate 4 respecto de la versión 3.2 y qué elementos se fusionaron?
   Pista: busca la especificación y su guía de bolsillo en el sitio de The Open Group.
5. ¿Qué es DMN y cómo se usa junto a BPMN para escribir reglas de decisión?
   Pista: busca «Decision Model and Notation OMG».
6. ¿Qué otros marcos de arquitectura empresarial existen además de TOGAF, como FEAF o DoDAF, y en qué sectores se usan?
   Pista: busca «Federal Enterprise Architecture Framework» y «DoDAF».

### Para saber más

- [El estándar TOGAF, décima edición (The Open Group, inglés)](https://www.opengroup.org/togaf) · referencia
- [ArchiMate: presentación del lenguaje (The Open Group, inglés)](https://www.opengroup.org/archimate-forum/archimate-overview) · referencia
- [Archi: descarga oficial (inglés)](https://www.archimatetool.com/downloads/archi/) · herramienta
- [El modelo C4 (Simon Brown, inglés)](https://c4model.com/) · referencia
- [BPMN, especificación del OMG (inglés)](https://www.omg.org/spec/BPMN/) · norma
- [El idioma común: TM Forum, eTOM, SID, ODA y las Open APIs, capítulo 11 de este curso](https://aaramirez.github.io/arquitectura-de-sistemas-telco/11-tm-forum-y-contratos.html) · lectura
