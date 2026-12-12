---
titulo: "Gestionar y gobernar la tecnología: ITIL 4, COBIT, ISO/IEC 20000, 27001, 22301 y NIST CSF"
curso: "Arquitectura de los sistemas de un telco: qué hace cada uno y cómo se hablan"
posicion: "Capítulo 17 de 20"
url: https://aaramirez.github.io/arquitectura-de-sistemas-telco/17-gestion-de-servicios-y-gobierno.html
autor: "Alexander A. Ramírez M."
licencia: "CC BY-SA 4.0 (https://creativecommons.org/licenses/by-sa/4.0/deed.es)"
---

# Gestionar y gobernar la tecnología: ITIL 4, COBIT, ISO/IEC 20000, 27001, 22301 y NIST CSF

*El mapa dice qué sistemas hay y cómo se hablan. No dice quién los cambia, quién responde cuando fallan, qué pasa si se cae un servidor ni cómo se demuestra todo eso a un auditor. Para eso están ITIL, COBIT, las normas ISO y el marco de ciberseguridad del NIST, y todos piden lo mismo: dueños, registros y controles en cada caja del mapa.*

> Versión en Markdown de la página, para leerla con un asistente de IA. Los laboratorios y diagramas interactivos están en https://aaramirez.github.io/arquitectura-de-sistemas-telco/17-gestion-de-servicios-y-gobierno.html.

Un martes a las once de la noche, el equipo de gestión remota de Fibra Ejemplo quiere actualizar el firmware de las ONT de la marca A: la versión nueva corrige unas caídas del Wi-Fi que generan decenas de llamadas por semana a Contacto Uno. Es un cambio de diez minutos en el ACS. ¿Quién lo autoriza? ¿Qué pasa si sale mal en cien mil casas? ¿Quién avisa a la Farmacia Las Acacias, que tiene un acuerdo de servicio? ¿Y cómo se demuestra, seis meses después, ante un auditor, que el cambio se probó, se aprobó y se vigiló?

Ninguna de esas preguntas se responde con el mapa de sistemas. Este capítulo presenta los marcos que las responden y los pone sobre el mapa de Fibra Ejemplo, para que se vea qué le pide cada uno a cada sistema.

## Arquitectura y operación: la otra mitad

Diseñar bien los sistemas es la mitad del trabajo. La otra mitad empieza el día en que entran en servicio: **operarlos** (que funcionen y, si fallan, que vuelvan), **cambiarlos** (sin romper lo que funciona), **protegerlos** (de errores y de ataques) y **auditarlos** (demostrar que todo lo anterior se hace). Los marcos de este capítulo se reparten esas cuatro tareas, y cada uno mira el mapa desde una altura distinta:

- **El gobierno** decide qué se espera de la tecnología, quién responde por qué y cómo se mide. Es la mirada del directorio y de la gerencia. Su marco de referencia es **COBIT**.
- **La gestión de servicios** organiza el trabajo diario de operar y cambiar: incidentes, problemas, cambios, configuración, catálogo. Su marco es **ITIL** y su norma certificable, **ISO/IEC 20000**.
- **La seguridad** protege la información y los sistemas: **ISO/IEC 27001** como norma certificable y el **NIST CSF** como marco de ciberseguridad.
- **La continuidad** asegura que el operador siga funcionando si pasa algo grave: **ISO 22301**.

*Diagrama: **Cuatro miradas sobre el mismo mapa.** Abajo, el mapa de Fibra Ejemplo con sus seis capas, en pequeño. Encima, cuatro franjas transparentes, cada una con su pregunta y sus marcos: gobierno (¿quién responde y cómo se mide?: COBIT), gestión de servicios (¿cómo se opera y se cambia?: ITIL e ISO/IEC 20000), seguridad (¿cómo se protege?: ISO/IEC 27001 y NIST CSF) y continuidad (¿cómo se sigue si algo grave pasa?: ISO 22301). A la derecha, los tres sistemas transversales del mapa que dan soporte a esas miradas: identidad, observabilidad y la CMDB, con los tickets de la capa de operación.* ([ver el diagrama](https://aaramirez.github.io/arquitectura-de-sistemas-telco/17-gestion-de-servicios-y-gobierno.html#17-diagrama-1))

Fíjate en el lado derecho de la figura: los sistemas **transversales** del mapa (identidad, observabilidad y la CMDB) y el **sistema de tickets** existen justamente para estas tareas. Son las herramientas con que los marcos se vuelven algo concreto.

## ITIL 4: el sistema de valor y las prácticas

**ITIL** (antes *Information Technology Infrastructure Library*, biblioteca de infraestructura de tecnologías de la información; hoy solo se usa la sigla) es el marco de buenas prácticas de gestión de servicios de tecnología más usado del mundo. Nació en el gobierno británico a fines de los años ochenta; hoy lo publica **PeopleCert**, dueña de **Axelos**. ITIL 4 salió en 2019, y en febrero de 2026 PeopleCert publicó **ITIL (Versión 5)**, que se construye sobre los mismos conceptos de ITIL 4 con más foco en productos digitales y un modelo de ciclo de vida en ocho etapas (descubrir, diseñar, adquirir, construir, transicionar, operar, entregar y dar soporte). Lo que sigue usa ITIL 4, que es el que encontrarás en casi todos los equipos y herramientas; las ideas siguen valiendo en la versión 5.

ITIL 4 se ordena alrededor del **sistema de valor del servicio** (*service value system*, SVS): una **oportunidad** o una **demanda** entra, pasa por la organización y sale convertida en **valor**. Adentro hay cinco piezas:

- **Siete principios guía** (*guiding principles*): enfocarse en el valor; empezar donde se está; avanzar por iteraciones con retroalimentación; colaborar y hacer visible el trabajo; pensar y trabajar de forma integral; mantenerlo simple y práctico; optimizar y automatizar.
- **El gobierno** (*governance*): cómo se dirige y se controla la organización.
- **La cadena de valor del servicio** (*service value chain*), con seis actividades: planificar, mejorar, involucrar (a clientes y usuarios), diseñar y hacer la transición, obtener o construir, y entregar y dar soporte.
- **Las prácticas** (*practices*): 34 conjuntos de recursos para un tipo de trabajo, agrupadas en prácticas generales de gestión, de gestión de servicios y de gestión técnica.
- **La mejora continua** (*continual improvement*), que atraviesa todo.

Además, ITIL pide mirar todo servicio desde **cuatro dimensiones**: las organizaciones y las personas, la información y la tecnología, los socios y proveedores, y los flujos de valor y procesos.

*Diagrama: **El sistema de valor de ITIL 4 sobre Fibra Ejemplo.** A la izquierda entra la demanda (un cliente que no navega, una vulnerabilidad en un firmware, una zona nueva). En el centro, el sistema de valor: los principios guía arriba, el gobierno debajo, la cadena de valor con sus seis actividades en el medio y la mejora continua abajo. A la derecha sale el valor. Debajo, seis prácticas con el sistema del mapa que las sostiene: gestión de incidentes y de problemas en los tickets, habilitación del cambio en los tickets con la CMDB, gestión de la configuración en la CMDB, monitoreo y eventos en el NMS y la observabilidad, y catálogo de servicios en el catálogo del operador.* ([ver el diagrama](https://aaramirez.github.io/arquitectura-de-sistemas-telco/17-gestion-de-servicios-y-gobierno.html#17-diagrama-2))

De las 34 prácticas, cinco tocan a todos los sistemas del mapa:

- **Gestión de incidentes** (*incident management*): devolver el servicio lo antes posible cuando se interrumpe. La luz roja de Carmen es un incidente; también lo es que el CRM no cargue.
- **Gestión de problemas** (*problem management*): encontrar y eliminar la causa de los incidentes. Si cien clientes de la marca A pierden el Wi-Fi, el problema es el firmware; los cien reclamos son incidentes.
- **Habilitación del cambio** (*change enablement*; en la primera edición de ITIL 4 se llamaba *change control*): que los cambios se hagan con el riesgo evaluado y la autorización correcta. Distingue tres tipos: **estándar** (de bajo riesgo y preautorizado, como reiniciar una ONT), **normal** (que pasa por una evaluación y una **autoridad de cambio**) y **de emergencia** (que se autoriza rápido y se documenta después).
- **Gestión de la configuración del servicio** (*service configuration management*): saber qué elementos forman cada servicio y cómo se relacionan. Su herramienta es la CMDB.
- **Gestión del catálogo de servicios** (*service catalogue management*): una sola fuente de información sobre los servicios que se ofrecen. En un operador hay dos catálogos: el de productos para clientes (el sistema de catálogo del mapa) y el de servicios internos de tecnología («cuenta de correo», «acceso al CRM»).

Así se ve el cambio de firmware del principio cuando pasa por la práctica de cambios:

*Diagrama: **Un cambio de firmware de ONT con ITIL.** Participantes arriba: el equipo de gestión remota, el sistema de tickets, la CMDB, la autoridad de cambio (Fernando), el ACS, el NMS y Contacto Uno. El tiempo corre hacia abajo. ① El equipo registra la solicitud de cambio en los tickets. ② Los tickets consultan en la CMDB qué servicios y clientes dependen de las ONT de la marca A. ③ El análisis de impacto vuelve con las casas afectadas y las pymes con acuerdo de servicio. ④ La autoridad de cambio aprueba con una ventana de madrugada y en lotes. ⑤ Se avisa a Contacto Uno con un evento. ⑥ El ACS aplica el firmware al primer lote del 1 %. ⑦ El NMS confirma que no hay alarmas nuevas. ⑧ Siguen los lotes del 10 % y del 100 %. ⑨ La CMDB se actualiza con la versión nueva. ⑩ El cambio se cierra con su revisión. A la derecha, las fases: registrar, evaluar, autorizar, ejecutar y cerrar.* ([ver el diagrama](https://aaramirez.github.io/arquitectura-de-sistemas-telco/17-gestion-de-servicios-y-gobierno.html#17-diagrama-3))

Cómo se hace técnicamente cada paso del ACS (los lotes, la vuelta atrás, la verificación) está en el curso de [Gestión remota de equipos](https://aaramirez.github.io/gestion-remota-de-equipos/13-firmware.html). Aquí importa otra cosa: **qué registro deja cada paso** y **quién responde**.

## ITIL y eTOM: dos mapas que se cruzan

El capítulo 11 presentó **eTOM** (*enhanced Telecom Operations Map*, mapa mejorado de operaciones de telecomunicaciones), el mapa de procesos de TM Forum. eTOM e ITIL parecen hablar de lo mismo y a veces chocan. La diferencia está en **qué servicio miran**:

- **eTOM** describe los procesos con que el operador entrega su servicio **a los clientes**: Internet, voz, televisión. Sus columnas de operación son el **cumplimiento** (*fulfillment*: vender y activar), el **aseguramiento** (*assurance*: vigilar y reparar) y la **facturación** (*billing*).
- **ITIL** describe cómo se gestiona el servicio **de tecnología**: los sistemas, las cuentas, los servidores, las aplicaciones. Nació para el área de sistemas de cualquier empresa.

Se cruzan en el **aseguramiento**. Cuando Carmen llama porque no tiene Internet, el proceso es de eTOM (gestión de problemas del cliente y del servicio, el capítulo 14). Cuando Lucía, en Contacto Uno, llama porque el CRM no le carga, el proceso es de ITIL (gestión de incidentes de un servicio interno). Pero los dos terminan en el **mismo sistema de tickets**, a veces en la **misma cola**, y los dos pueden tener la **misma causa**: si se cae el servidor del CRM, Lucía tiene un incidente interno y cien clientes tienen un reclamo sin respuesta.

*Diagrama: **ITIL y eTOM se cruzan en el aseguramiento.** A la izquierda, eTOM con sus tres columnas de operación (cumplimiento, aseguramiento y facturación) y el servicio al cliente. A la derecha, ITIL con sus prácticas de incidentes, problemas y cambios y el servicio de tecnología. En el medio, la zona de cruce: el sistema de tickets con dos colas. Arriba, la de clientes: Carmen sin Internet, que entra por Contacto Uno y sigue el flujo de falla del capítulo 14. Abajo, la mesa de ayuda interna: Lucía sin CRM, que entra por el portal de empleados. Una flecha une las dos colas cuando la causa es la misma: un servidor caído genera un incidente interno y muchos reclamos.* ([ver el diagrama](https://aaramirez.github.io/arquitectura-de-sistemas-telco/17-gestion-de-servicios-y-gobierno.html#17-diagrama-4))

La regla práctica que usan muchos operadores: **una sola herramienta de tickets con dos colas y una relación entre ellas**. La cola de clientes sigue eTOM y los flujos del capítulo 14; la mesa de ayuda interna (*service desk* de ITIL) atiende a los empleados. Cuando un incidente interno tiene impacto en clientes, se enlazan, para que atención sepa qué decir y para que el informe del mes cuente bien la causa.

## La CMDB: el inventario de los sistemas

La **CMDB** (*Configuration Management Database*, base de datos de gestión de la configuración) es la herramienta de la práctica de configuración. Guarda los **elementos de configuración** (*configuration items*, CI): cada sistema, cada servidor, cada base de datos, cada certificado, cada contrato de soporte, y sobre todo **sus relaciones**: «el CRM corre en `srv-crm-1` y usa la base `db-ventas-1`», «el gestor de órdenes depende del bus de eventos».

En el mapa de Fibra Ejemplo la CMDB es una de las tres cajas transversales, y su ficha lo dice claro: es **distinta del inventario de red**. El inventario (capítulo 5) sabe qué puerto PON de la `OLT-NORTE-1` tiene asignada la casa de Carmen; la CMDB sabe en qué servidores corre el sistema de inventario. Mezclarlos es un error común: los puertos PON cambian miles de veces al día con las altas y las bajas y los gestiona la operación de red; los servidores y sus dependencias cambian poco y los gestiona la operación de sistemas.

*Diagrama: **La CMDB de Fibra Ejemplo como grafo de dependencias.** Tres columnas. A la izquierda, doce servidores en dos salas: `srv-crm-1`, `db-ventas-1`, dos de pedidos, dos del gestor de órdenes, `srv-orq-1`, `radius-1`, `radius-2` y tres nodos del bus. En el medio, seis sistemas del mapa con el color de su capa: CRM, pedido, órdenes, orquestador, RADIUS y bus de eventos. A la derecha, seis flujos: alta, cambio de plan, corte, reconexión, baja y falla por reclamo. Las líneas continuas unen cada servidor con el sistema que aloja; las discontinuas, cada sistema con los que depende; las de puntos, cada sistema con los flujos que lo usan. Los tres servidores que son punto único de falla (`srv-crm-1`, `db-ventas-1` y `srv-orq-1`) van marcados. Dos relaciones van en rojo: las que se olvidaron registrar (el pedido y el gestor de órdenes dependen del bus).* ([ver el diagrama](https://aaramirez.github.io/arquitectura-de-sistemas-telco/17-gestion-de-servicios-y-gobierno.html#17-diagrama-5))

Con ese grafo, la pregunta «¿qué pasa si apago este servidor?» deja de ser una conversación y pasa a ser un cálculo: se recorren las relaciones desde el servidor hasta los sistemas, de los sistemas a los flujos y de los flujos a los clientes. Es el **análisis de impacto** que la práctica de cambios necesita antes de autorizar. Y tiene una trampa: **vale lo que valen las relaciones registradas**. Una dependencia que nadie anotó no aparece en el análisis, y el cambio «sin impacto» deja a medio operador sin servicio.

> **Laboratorio interactivo: La CMDB de Fibra Ejemplo**
>
> Apaga uno o varios servidores y mira, en el grafo y en el mapa, qué sistemas caen, cuáles se quedan sin respaldo, qué flujos se cortan y qué clientes lo notan. Después registra las dependencias olvidadas y repite: el mismo apagado cambia de impacto.
>
> Marca los servidores que se apagan:
>
> El mapa tacha los sistemas que cayeron. El impacto en los flujos sale de las reglas del mapa: si cae quien recibe una API, el flujo se corta; si recibe un evento, el aviso queda en cola.
>
> Se usa en la página: https://aaramirez.github.io/arquitectura-de-sistemas-telco/17-gestion-de-servicios-y-gobierno.html#17-lab-2

### Práctica (en la terminal): Una CMDB en un archivo YAML y el análisis de impacto

El curso trae una CMDB mínima de Fibra Ejemplo en un archivo **YAML** (*YAML Ain't Markup Language*, un formato de texto para datos que se lee como una lista con sangrías) y un programa en Python que calcula el impacto de apagar servidores. Está en la carpeta `cap17` del [código del curso](https://aaramirez.github.io/arquitectura-de-sistemas-telco/arquitectura-ejemplo.zip). Descomprime el archivo, entra a esa carpeta y crea un entorno virtual con la única biblioteca que usa, PyYAML.

```
# Windows (PowerShell)
cd arquitectura-ejemplo\cap17
python -m venv venv-cmdb
venv-cmdb\Scripts\Activate.ps1
pip install -r requirements.txt
python impacto.py --lista
python impacto.py radius-1
python impacto.py radius-1 radius-2
python impacto.py db-ventas-1
python impacto.py bus-1 bus-2
python impacto.py --todos

# macOS y Linux
cd arquitectura-ejemplo/cap17
python3 -m venv venv-cmdb
source venv-cmdb/bin/activate
pip install -r requirements.txt
python impacto.py --lista
python impacto.py radius-1
python impacto.py radius-1 radius-2
python impacto.py db-ventas-1
python impacto.py bus-1 bus-2
python impacto.py --todos
```

1. Abre `cmdb.yaml` con un editor de texto. Cada sistema dice en qué servidores corre, cuántos necesita encendidos (`minimo`), qué otros servidores necesita (`necesita`) y de qué sistemas depende (`depende_de`).
2. Corre los comandos y anota qué sistemas y flujos aparecen en cada caso.
3. Busca en el archivo las dos líneas marcadas con «¿Falta algo?». Agrega `bus` a `depende_de` del pedido (queda `[crm, bus]`) y del gestor de órdenes (queda `[bus]`), guarda y vuelve a correr `python impacto.py bus-1 bus-2`.
4. Agrega un sistema más del mapa, por ejemplo el ACS, con un servidor `srv-acs-1`, y súmalo al flujo `alta`. Corre `python impacto.py --todos` otra vez.

**Qué observar:** apagar `radius-1` no tumba nada, pero el informe avisa que RADIUS se quedó sin margen; apagar `db-ventas-1`, una base que nadie mira, tumba el CRM y el pedido a la vez. Antes de corregir las dependencias, perder dos nodos del bus parece cortar solo el alta y el cambio de plan; después, caen el pedido y el gestor de órdenes, y se cortan cinco flujos de seis. El análisis no se equivocó: hizo la cuenta con lo que estaba registrado. Lo mismo hacen, con interfaz, base de datos y descubrimiento automático, CMDB de código abierto como [i-doit](https://i-doit.com/) y [GLPI](https://glpi-project.org/).

## COBIT: el gobierno de la tecnología

ITIL dice cómo hacer el trabajo; no dice quién responde ante el directorio ni cómo se sabe si la tecnología cumple lo que la empresa espera. Eso es **gobierno**, y su marco de referencia es **COBIT** (antes *Control Objectives for Information and Related Technologies*, objetivos de control para la información y las tecnologías relacionadas), de **ISACA**, la asociación internacional de auditoría y gobierno de sistemas.

COBIT separa dos niveles que en una empresa chica suelen confundirse:

- **Gobierno** (*governance*): el directorio **evalúa** las opciones, **dirige** la gestión y **monitorea** los resultados. Es un solo dominio, EDM (*Evaluate, Direct and Monitor*, evaluar, dirigir y monitorear).
- **Gestión** (*management*): la gerencia **planifica**, **construye**, **opera** y **monitorea** dentro de lo que el gobierno fijó. Son cuatro dominios: APO (*Align, Plan and Organize*, alinear, planificar y organizar), BAI (*Build, Acquire and Implement*, construir, adquirir e implementar), DSS (*Deliver, Service and Support*, entregar, dar servicio y soporte) y MEA (*Monitor, Evaluate and Assess*, monitorear, evaluar y valorar).

En **COBIT 2019**, la versión que se usó hasta 2026, esos cinco dominios suman **40 objetivos de gobierno y gestión**: 5 de gobierno y 35 de gestión. Cada objetivo tiene un propósito, prácticas, métricas y una tabla de **responsabilidades** que dice quién es responsable de hacer, quién responde, a quién se consulta y a quién se informa: la matriz **RACI** (*Responsible, Accountable, Consulted, Informed*). Entre los objetivos están la gestión de la arquitectura empresarial (APO03), de los cambios de tecnología (BAI06), de la configuración (BAI10), de las solicitudes e incidentes (DSS02), de los problemas (DSS03) y de la continuidad (DSS04). A fines de octubre de 2026, ISACA publicó **COBIT 7**, que actualiza esos objetivos (más actividades por objetivo, un modelo de evaluación nuevo, escenarios de riesgo de inteligencia artificial) y mantiene la separación entre gobierno y gestión.

*Diagrama: **COBIT en Fibra Ejemplo: dominios y responsables.** Arriba, el dominio de gobierno, EDM, con sus 5 objetivos, en manos del directorio. Debajo, los cuatro dominios de gestión con su cantidad de objetivos en COBIT 2019: APO (14), BAI (11), DSS (6) y MEA (4). En cada dominio, un ejemplo de Fibra Ejemplo: APO03, la arquitectura empresarial de Silvana; BAI06, los cambios como el firmware de la marca A; DSS02, los incidentes en los tickets; MEA, la auditoría. A la derecha, la matriz RACI del objetivo BAI06 para el cambio de firmware: Fernando responde (A), el equipo de gestión remota hace (R), Silvana y el NOC son consultados (C) y Contacto Uno es informado (I).* ([ver el diagrama](https://aaramirez.github.io/arquitectura-de-sistemas-telco/17-gestion-de-servicios-y-gobierno.html#17-diagrama-6))

Lo útil de COBIT para un operador no es implantarlo entero, sino dos cosas concretas: **la lista de objetivos como lista de control** («¿tenemos a alguien a cargo de la continuidad?, ¿quién decide la arquitectura?») y **la matriz RACI como herramienta para cada sistema del mapa**. Un sistema sin una A (alguien que responde) es un sistema sin dueño, y el capítulo 18 muestra que eso es deuda de arquitectura.

## Las normas ISO que piden los clientes y los reguladores

COBIT e ITIL son marcos: se adoptan en la medida que sirven. Las normas **ISO** (*International Organization for Standardization*, Organización Internacional de Normalización), en cambio, tienen **requisitos** que un organismo externo verifica y, si se cumplen, **certifica**. Un operador las busca porque se las piden: un banco que contrata un enlace dedicado, una licitación del Estado, un regulador. Las tres que más aparecen son estas:

- **ISO/IEC 20000-1** (edición vigente de 2018): los requisitos de un **sistema de gestión de servicios** (*service management system*, SMS). Es la versión certificable de la gestión de servicios que describe ITIL: pide un catálogo de servicios, acuerdos de nivel de servicio, gestión de incidentes, problemas, cambios y configuración, y mejora continua, todo con evidencia.
- **ISO/IEC 27001** (edición vigente de 2022): los requisitos de un **sistema de gestión de seguridad de la información** (*information security management system*, SGSI). Pide evaluar los riesgos y tratarlos con controles. Su anexo A trae **93 controles** en cuatro temas: organizacionales (37), de personas (8), físicos (14) y tecnológicos (34). El documento clave es la **declaración de aplicabilidad** (*statement of applicability*, SoA): qué controles se aplican, cuáles no y por qué.
- **ISO 22301** (edición vigente de 2019): los requisitos de un **sistema de gestión de continuidad del negocio**. Su pieza central es el **análisis de impacto en el negocio** (*business impact analysis*, BIA): qué actividades son críticas, cuánto tiempo pueden estar detenidas y cuántos datos se pueden perder, con dos números que la continuidad usa siempre: el **RTO** (*recovery time objective*, tiempo objetivo de recuperación) y el **RPO** (*recovery point objective*, punto objetivo de recuperación).

Para Fibra Ejemplo, el BIA es una tabla que el mapa ayuda a llenar. Si se cae el RADIUS, las casas que se reinician se quedan sin Internet: RTO de minutos, y por eso hay `radius-1` y `radius-2`. Si se cae el lago de datos, nadie lo nota hasta el informe del lunes: RTO de días. Si se cae la facturación el día del ciclo, se atrasan los cobros: RTO de horas, RPO cercano a cero.

## NIST CSF y la ciberseguridad sobre el mapa

El **NIST** (*National Institute of Standards and Technology*, Instituto Nacional de Estándares y Tecnología de los Estados Unidos) publica el **CSF** (*Cybersecurity Framework*, marco de ciberseguridad), cuya versión **2.0** salió en febrero de 2024. Es gratuito, no se certifica y se usa en todo el mundo como un lenguaje común para hablar de ciberseguridad con la dirección. Organiza los resultados esperados en **seis funciones**, que se trabajan a la vez y no en orden:

- **Gobernar** (*Govern*, nueva en la versión 2.0): la estrategia, los roles, las políticas y la gestión del riesgo, incluida la cadena de proveedores.
- **Identificar** (*Identify*): saber qué activos hay y qué riesgos corren. Aquí entra la CMDB.
- **Proteger** (*Protect*): accesos, capacitación, cifrado, copias de respaldo. Aquí entra el sistema de identidad.
- **Detectar** (*Detect*): vigilar para notar un ataque o una anomalía. Aquí entran la observabilidad y el NMS.
- **Responder** (*Respond*): actuar ante un incidente. Aquí entran los tickets y los procedimientos.
- **Recuperar** (*Recover*): volver a operar. Aquí entra la continuidad.

Las seis funciones se dividen en 22 categorías y 106 subcategorías. Leídas sobre el mapa de Fibra Ejemplo, se vuelven una pregunta por sistema: ¿quién es el dueño de su seguridad?, ¿está en la CMDB?, ¿sus usuarios entran por el sistema de identidad?, ¿lo vigila alguien?, ¿tiene un procedimiento si lo atacan?, ¿se probó su recuperación? La seguridad a fondo (ataques, defensas y respuesta) está en el curso de [Seguridad informática](https://aaramirez.github.io/seguridad-informatica/temario.html), y su aplicación a un operador, en el capítulo 32 de [Cómo funciona un telco](https://aaramirez.github.io/telco/32-seguridad-en-un-telco.html).

> **Laboratorio interactivo: Mapa de controles**
>
> Cruza los sistemas del mapa con las seis funciones del NIST CSF o con los cuatro temas de los controles de ISO/IEC 27001 y mira qué sistemas tienen cada resultado cubierto. Busca los que no tienen dueño de seguridad, asígnales uno y mira cómo cambia la cobertura en la tabla y en el mapa.
>
> Toca el encabezado de una columna para resaltar en el mapa los sistemas a los que les falta ese resultado. Los datos de cobertura son un ejemplo armado con las relaciones del mapa: quien habla con la identidad tiene accesos gestionados, quien habla con el NMS, la observabilidad o el bus está vigilado y quien habla con los tickets tiene a dónde escalar un incidente.
>
> Se usa en la página: https://aaramirez.github.io/arquitectura-de-sistemas-telco/17-gestion-de-servicios-y-gobierno.html#17-lab-3

## Certificarse sin burocracia

Los tres marcos de procesos y las tres normas parecen montañas de papeles. No tienen por qué serlo, si se aprovecha que **casi todo lo que piden ya lo producen los sistemas del mapa**. Un cambio de firmware, por ejemplo, tiene que dejar la misma evidencia para ITIL, para la ISO/IEC 20000 y para el control de cambios de la ISO/IEC 27001. Si el ACS y los tickets la registran solos, nadie tiene que escribirla.

> **Laboratorio interactivo: Un cambio en la red, tres marcos**
>
> Sigue paso a paso un cambio de firmware de ONT y mira qué registro pide ITIL (la práctica de cambios), qué proceso de eTOM se activa (aseguramiento y aprovisionamiento) y qué control de ISO/IEC 27001 se cumple. Cambia el alcance (una ONT de prueba, toda la flota o una vulnerabilidad urgente) y mira cómo cambia la autorización.
>
> En el mapa se encienden los sistemas que trabajan en el paso elegido. Los números de los controles son los del anexo A de la ISO/IEC 27001:2022.
>
> Se usa en la página: https://aaramirez.github.io/arquitectura-de-sistemas-telco/17-gestion-de-servicios-y-gobierno.html#17-lab-1

*Diagrama: **Qué pide cada marco y quién lo produce solo.** Una tabla de cuatro filas: ISO/IEC 20000-1 (catálogo, acuerdos de servicio, incidentes, cambios), ISO/IEC 27001 (riesgos, declaración de aplicabilidad, 93 controles), ISO 22301 (análisis de impacto, RTO y RPO, pruebas del plan) y NIST CSF 2.0 (seis funciones con sus resultados). En cada fila, la evidencia que pide y, con una flecha, el sistema del mapa que la deja registrada sin trabajo manual: los tickets (incidentes y cambios), la CMDB (configuración y dependencias), la identidad (altas, bajas y revisión de accesos), la observabilidad y el NMS (registros y alarmas) y el lago de datos (informes para la auditoría).* ([ver el diagrama](https://aaramirez.github.io/arquitectura-de-sistemas-telco/17-gestion-de-servicios-y-gobierno.html#17-diagrama-7))

Tres reglas para que la certificación ayude y no estorbe:

1. **Un registro, varios marcos.** El cambio se registra una vez en los tickets, con los campos que piden ITIL, la ISO/IEC 20000 y el control 8.32 de la ISO/IEC 27001 (gestión de cambios). No se lleva una planilla por norma.
2. **La evidencia la deja el sistema, no la persona.** Quién entró al CRM lo registra la identidad; qué se cambió en la OLT lo registra el gestor; qué alarmas hubo lo registra el NMS. La auditoría consulta, no pide capturas de pantalla.
3. **El alcance, chico y claro.** Se certifica primero lo que los clientes piden (por ejemplo, el servicio empresarial y sus sistemas), y se amplía después.

> **Un caso real.** Un operador FTTH de la región se certificó en ISO/IEC 27001 para vender enlaces a bancos. El primer año, cada control tenía su planilla y una persona del equipo de seguridad dedicaba semanas a juntar capturas de pantalla para la auditoría. El segundo año cambiaron el enfoque: conectaron la gestión de cambios con la CMDB, hicieron que toda alta y baja de usuarios pasara por el sistema de identidad y sacaron del NMS y de los tickets los informes que pedía el auditor. La auditoría se hizo en la mitad del tiempo, y encontraron algo que las planillas escondían: tres sistemas sin dueño de seguridad, entre ellos la mediación, que nadie había incluido en el inventario de activos.

> **En la práctica.** Para un operador que empieza: una sola herramienta de tickets con colas para clientes e internas; los cambios de red y de sistemas registrados ahí, con su tipo (estándar, normal, emergencia) y su análisis de impacto; una CMDB que empiece por los sistemas del mapa y sus servidores, aunque sea un archivo versionado como el de la práctica; un dueño (la A de la matriz RACI) para cada sistema; y un BIA de una página con el RTO y el RPO de los diez sistemas más críticos. Con eso, la mayor parte de lo que piden ITIL, COBIT y las tres normas ya tiene de dónde salir.

Lo que te llevas de este capítulo: **los marcos de gestión y las normas no reemplazan la arquitectura: le exigen dueños, registros y controles en cada sistema del mapa.**

### Pruébate

- **¿Qué diferencia hay entre un incidente y un problema en ITIL?**
  Respuesta: El incidente es la interrupción del servicio, que hay que resolver rápido (la luz roja de una casa); el problema es la causa de uno o varios incidentes, que hay que eliminar (el firmware que hace caer el Wi-Fi en cien casas).
- **¿Qué tres tipos de cambio distingue ITIL y en qué se diferencian?**
  Respuesta: Estándar (de bajo riesgo, preautorizado), normal (pasa por una evaluación y una autoridad de cambio) y de emergencia (se autoriza rápido por la urgencia y se documenta después).
- **¿Por qué la CMDB no es el inventario de red?**
  Respuesta: Porque guarda sistemas, servidores y sus dependencias, que cambian poco y los gestiona la operación de sistemas; el inventario de red guarda puertos, ONT y VLAN, que cambian con cada alta y baja y los gestiona la operación de red.
- **¿Qué separa COBIT entre gobierno y gestión?**
  Respuesta: El gobierno (el directorio) evalúa, dirige y monitorea; la gestión (la gerencia) planifica, construye, opera y monitorea dentro de lo que el gobierno fijó. En COBIT 2019 son un dominio de gobierno (EDM) y cuatro de gestión (APO, BAI, DSS y MEA).
- **¿Qué norma certificaría la gestión de servicios de Fibra Ejemplo, cuál su seguridad y cuál su continuidad?**
  Respuesta: ISO/IEC 20000-1, ISO/IEC 27001 e ISO 22301.
- **¿Qué función agregó el NIST CSF 2.0 y qué cubre?**
  Respuesta: Gobernar: la estrategia, los roles, las políticas y la gestión del riesgo de ciberseguridad, incluida la cadena de proveedores.

### Para investigar

*Estas preguntas no se responden en el capítulo: búscalas por tu cuenta.*

1. ¿Qué es un CAB (*Change Advisory Board*) y por qué ITIL 4 prefiere hablar de «autoridad de cambio»?
   Pista: busca «ITIL 4 change authority CAB».
2. ¿Qué son los niveles de capacidad de COBIT y cómo se usan para evaluar un proceso?
   Pista: busca «COBIT capability levels 0 to 5».
3. ¿Qué es la norma ISO/IEC 38500 y qué relación tiene con COBIT?
   Pista: busca «ISO/IEC 38500 gobierno corporativo de TI».
4. ¿Cómo se descubren automáticamente los elementos de una CMDB y qué protocolos se usan para eso?
   Pista: busca «CMDB discovery SNMP WMI agentes».
5. ¿Qué son los perfiles (*profiles*) y los niveles (*tiers*) del NIST CSF 2.0?
   Pista: busca en el documento del CSF 2.0 las secciones sobre perfiles y niveles.
6. ¿Qué pide el regulador de telecomunicaciones de tu país sobre continuidad del servicio y notificación de incidentes de seguridad?
   Pista: busca el reglamento de calidad de servicio o de seguridad de redes de tu regulador.

### Para saber más

- [ITIL: la certificación y el marco (PeopleCert, inglés)](https://www.peoplecert.org/browse-certifications/it-governance-and-service-management/ITIL-1) · referencia
- [COBIT (ISACA, inglés)](https://www.isaca.org/resources/cobit) · referencia
- [NIST Cybersecurity Framework 2.0 (NIST, inglés)](https://www.nist.gov/cyberframework) · norma
- [The NIST Cybersecurity Framework (CSF) 2.0, el documento (NIST, inglés)](https://doi.org/10.6028/NIST.CSWP.29) · norma
- [La seguridad en un telco, capítulo 32 de Cómo funciona un telco](https://aaramirez.github.io/telco/32-seguridad-en-un-telco.html) · lectura
- [i-doit, una CMDB de código abierto (inglés)](https://i-doit.com/) · herramienta
