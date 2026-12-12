---
titulo: "Lo que cruza todas las capas: datos, identidad, seguridad y observabilidad"
curso: "Arquitectura de los sistemas de un telco: qué hace cada uno y cómo se hablan"
posicion: "Capítulo 08 de 20"
url: https://aaramirez.github.io/arquitectura-de-sistemas-telco/08-datos-y-transversales.html
autor: "Alexander A. Ramírez M."
licencia: "CC BY-SA 4.0 (https://creativecommons.org/licenses/by-sa/4.0/deed.es)"
---

# Lo que cruza todas las capas: datos, identidad, seguridad y observabilidad

*Hay sistemas que no venden, no entregan ni reparan, pero sin ellos el operador no aprende, no sabe quién hace qué y no puede seguir una orden de punta a punta. Este capítulo presenta la capa de datos y los transversales: el lago y BI, la identidad, la seguridad entre sistemas y la observabilidad, con la etiqueta que viaja con cada pedido.*

> Versión en Markdown de la página, para leerla con un asistente de IA. Los laboratorios y diagramas interactivos están en https://aaramirez.github.io/arquitectura-de-sistemas-telco/08-datos-y-transversales.html.

Fernando, el gerente de tecnología de Fibra Ejemplo, tiene tres preguntas sobre la mesa el mismo lunes. Dirección quiere un tablero con las ventas del mes y la predicción de cuántos clientes van a caer en mora. Seguridad quiere saber quién puede autorizar una ONT y por qué la clave del orquestador estaba escrita en un archivo de configuración. Y atención se queja de que el alta de Carmen tardó cuarenta minutos en activarse después de la visita y nadie sabe dónde se fue el tiempo.

Silvana Ocampo, la arquitecta, toma el mapa y señala dos lugares que todavía no se habían encendido: la franja de **datos**, abajo, y la columna de los **transversales**, a la derecha. Las tres preguntas de Fernando no son de ningún sistema de los capítulos anteriores. Son de los sistemas que miran a todos los demás.

*Diagrama: **El mapa de Fibra Ejemplo, versión 7.** Encendidos, abajo, el lago de datos y BI e IA; a la derecha, en la columna transversal, identidad y observabilidad. Las flechas de puntos son copias por lotes que llegan al lago desde el CRM, la facturación y RADIUS; la discontinua es la copia por eventos que llega desde el bus; y la última, del lago a BI e IA. Fíjate en el sentido: todas las flechas de la capa de datos **llegan** al lago, ninguna sale de él hacia un sistema que opera.* ([ver el diagrama](https://aaramirez.github.io/arquitectura-de-sistemas-telco/08-datos-y-transversales.html#08-diagrama-1))

## La analogía de la ciudad

> **Imagínalo así.** Una ciudad tiene oficinas que hacen cosas: el registro civil, el catastro, el hospital, la escuela. Y tiene servicios que no hacen ninguna de esas cosas, pero las cruzan todas. La oficina de estadísticas copia datos de todas las oficinas, con fecha, para saber cuánta gente nació este año; nadie va a estadísticas a sacar su partida de nacimiento. El sistema de llaves y guardias decide quién entra a cada edificio con su credencial, y es el mismo para todos. Y las cámaras de las avenidas permiten seguir una ambulancia de punta a punta por la ciudad, aunque cruce diez barrios distintos.

La oficina de estadísticas es la **capa de datos**: el lago y los tableros que se alimentan de él. Las llaves y los guardias son la **identidad** y la **seguridad entre sistemas**. Las cámaras son la **observabilidad**. Ninguno de los cuatro vende, entrega ni repara, y cada uno tiene una regla que lo define por lo que **no** debe hacer: el lago no es fuente de verdad, la identidad no decide reglas de negocio, la observabilidad no corrige nada.

*Diagrama: **Las cuatro fichas, lado a lado.** Dos columnas en verde, la capa de datos (almacén y lago de datos, y BI e IA), y dos en rosa, los transversales (identidad y observabilidad). La fila «Qué no hace» tiene las cuatro reglas del capítulo. En «★ Dueño de», el lago aclara entre paréntesis lo más importante: tiene copias y modelos, no datos maestros.* ([ver el diagrama](https://aaramirez.github.io/arquitectura-de-sistemas-telco/08-datos-y-transversales.html#08-diagrama-2))

## Ficha del almacén y el lago de datos

Los sistemas de los capítulos anteriores guardan **el presente**: el CRM sabe quién es cliente hoy, la facturación cuánto debe cada uno ahora, RADIUS qué sesiones están abiertas. Para preguntas sobre **la historia** («¿cuántas altas hubo cada mes de los últimos tres años?», «¿qué barrios consumen más los domingos?») hace falta otro lugar, que junte copias de todos con su fecha.

Ese lugar tiene dos nombres que se usan juntos. Un **almacén de datos** (*data warehouse*) guarda datos ya ordenados en tablas pensadas para analizar: ventas por mes, clientes por barrio. Un **lago de datos** (*data lake*) guarda los datos como llegan, en archivos baratos, incluso los que todavía nadie sabe cómo usar, como años de registros de sesión de RADIUS. Hoy muchos operadores combinan los dos en una sola plataforma, y en el mapa de Fibra Ejemplo es una sola caja: el lago de datos.

Las copias llegan por dos caminos. **Por lotes** (*batch*): cada noche, a las 2:00, una copia completa del CRM y de la facturación; cada hora, los archivos de la mediación y los registros de sesión de RADIUS; cada cinco minutos, un resumen de las métricas del NMS. **Por eventos**: cada aviso que pasa por el bus de eventos (pedido creado, servicio activado, pago recibido) llega al lago en segundos. El proceso que extrae, transforma y carga esas copias se llama **ETL** (*Extract, Transform, Load*) o **ELT** si primero se carga y después se transforma.

*Diagrama: **Con cuánto retraso llega cada copia.** Una barra por fuente, en una escala de tiempo que va de segundos a un día (cada marca multiplica el tiempo, no lo suma). El bus llega en segundos; el NMS, cada 5 minutos; RADIUS y la mediación, cada hora; el CRM y la facturación, hasta 24 horas tarde, en la copia de cada noche. Abajo, la regla que más se olvida: un tablero que cruza dos fuentes es tan fresco como la más lenta.* ([ver el diagrama](https://aaramirez.github.io/arquitectura-de-sistemas-telco/08-datos-y-transversales.html#08-diagrama-4))

La consecuencia de esas barras es la regla de la ficha: **el lago es una copia con fecha, nunca la fuente de verdad.** Si a las 10:00 el tablero dice que Carmen no es clienta, es porque la copia del CRM es de las 2:00 y Carmen firmó a las 9:00. Nadie debe «corregir» a Carmen en el lago, y nadie debe atender una llamada mirando el lago: para operar se pregunta al dueño del dato.

> **Laboratorio interactivo: El mapa de Fibra Ejemplo, versión 7**
>
> Elige una pregunta del tablero y la hora en que lo miras. El mapa enciende las copias que usa esa pregunta, con su retraso escrito sobre cada flecha, y la tabla dice cuándo llegó la última copia de cada fuente. Prueba la pregunta que cruza la mora con el consumo a las 9:00 y a las 23:00, y mira cuál de las dos copias manda.
>
> Las copias del CRM y de la facturación corren cada noche a las 2:00; la mediación y RADIUS mandan archivos cada hora en punto; el NMS, un resumen cada 5 minutos; el bus, cada evento en segundos.
>
> Se usa en la página: https://aaramirez.github.io/arquitectura-de-sistemas-telco/08-datos-y-transversales.html#08-lab-1

- **Qué hace:** recibe copias por lotes y por eventos, guarda años de historia y alimenta tableros y modelos.
- **Qué no hace:** no es fuente de verdad y no se usa para operar: nadie corrige un cliente aquí.
- **★ Dueño de:** las copias históricas y los modelos analíticos, no los datos maestros.
- **Con quién habla:** el bus de eventos, el CRM, la facturación, RADIUS, el NMS, la mediación y BI e IA.
- **Quién lo usa:** analistas y científicos de datos.
- **Ejemplos del mercado:** Snowflake, Google BigQuery y Databricks; en operadores pequeños, una base PostgreSQL dedicada.
- **A fondo en:** [Ingeniería de datos, cap. 5 «Data warehouse»](https://aaramirez.github.io/ingenieria-de-datos/05-data-warehouse.html) y [cap. 6 «Data lake y lakehouse»](https://aaramirez.github.io/ingenieria-de-datos/06-data-lake-y-lakehouse.html).

Una obligación viaja con las copias: los datos personales. El lago guarda nombres, direcciones y teléfonos de cien mil clientes durante años, y eso lo vuelve un blanco. Por eso las copias para analizar se **enmascaran** (*masking*): el analista que estudia el consumo por barrio no necesita el nombre de Carmen, le basta un identificador que no la delata. Cuánto se guarda, cuánto tiempo y quién lo ve es tema del curso [Protección de datos](https://aaramirez.github.io/proteccion-de-datos/temario.html).

## Ficha de BI e IA

Encima del lago viven los que lo usan. **BI** (*Business Intelligence*, inteligencia de negocios) son los tableros e indicadores: las ventas del mes que pide Dirección, la disponibilidad de la red que pide el NOC, la mora por ciclo que pide Finanzas. La **IA** (*inteligencia artificial*) son los modelos que aprenden de la historia para predecir: qué clientes van a caer en mora el mes que viene, cuáles tienen señales de que se van a ir a otro operador, cuántas llamadas va a recibir Contacto Uno el lunes.

En los últimos años apareció un tercer uso: el **asistente** que responde preguntas en lenguaje natural («¿por qué Carmen tuvo dos visitas este mes?») consultando varios sistemas. Ese asistente es el caso más delicado de la ficha. Si contesta con datos del lago, puede responder con información de ayer; si contesta preguntando a los sistemas en vivo, tiene que hacerlo por las mismas puertas que los demás: la pasarela de APIs, con una identidad propia y permisos limitados. Un asistente con acceso directo a la base del CRM rompe todas las reglas de este capítulo a la vez.

- **Qué hace:** arma tableros e indicadores, predice mora y abandono, y responde preguntas con un asistente.
- **Qué no hace:** no consulta en vivo la base del CRM ni la de la facturación, y no corrige datos.
- **★ Dueño de:** los tableros, los indicadores y los modelos predictivos.
- **Con quién habla:** el lago de datos y, para mostrar lo que predice donde se usa, el CRM y el GIS.
- **Quién lo usa:** dirección, finanzas, marketing y el NOC.
- **Ejemplos del mercado:** Metabase, Apache Superset y Power BI.
- **A fondo en:** el curso [Ingeniería de datos](https://aaramirez.github.io/ingenieria-de-datos/temario.html).

## Datos operacionales frente a analíticos

La regla del lago se entiende mejor con un error que todo operador comete alguna vez. Alguien de ventas necesita un tablero «en vivo» y le piden a sistemas que lo conecte directo a la base del CRM. Funciona. Pero a las 9:00, cuando Lucía y los vendedores empiezan a trabajar, el tablero corre su consulta de todos los clientes del mes, la base del CRM se pone lenta y la pantalla de Lucía tarda veinte segundos en abrir la ficha de un cliente.

Son dos trabajos distintos con necesidades opuestas. Los **datos operacionales** (*operational data*) son los que usan los sistemas para trabajar: muchas consultas pequeñas, rápidas, sobre un cliente a la vez, con el dato exacto de este segundo. Los **datos analíticos** (*analytical data*) son los que se usan para entender: pocas consultas enormes, sobre millones de filas, donde una diferencia de horas no importa. Ponerlos en la misma base es hacer que cada uno moleste al otro.

*Diagrama: **Antes y después.** A la izquierda, el tablero consulta en vivo la misma base donde trabajan Lucía y ventas: la flecha roja gruesa es la consulta pesada de las 9:00 que bloquea a los demás. A la derecha, el CRM, la facturación, RADIUS y el bus mandan copias al lago (lotes de puntos, eventos discontinuos) y los tableros y modelos leen solo del lago. El CRM queda libre para operar, y el tablero muestra la fecha de cada dato en vez de fingir que es «en vivo».* ([ver el diagrama](https://aaramirez.github.io/arquitectura-de-sistemas-telco/08-datos-y-transversales.html#08-diagrama-3))

Cuando de verdad hace falta un dato fresco en un tablero (las altas de hoy, por ejemplo), la respuesta no es volver a la base del CRM sino usar el camino rápido: los eventos del bus llegan al lago en segundos. El capítulo 9 explica cuándo conviene avisar por evento.

## Ficha de identidad y accesos

Fibra Ejemplo tiene unos veinte sistemas, y cada uno necesita saber quién le está hablando. Si cada sistema tuviera sus propios usuarios y claves, Lucía tendría diez claves, el día que alguien se va de la empresa habría que acordarse de borrarlo en diez lugares, y nadie sabría con certeza quién puede autorizar una ONT. El sistema de **identidad y accesos** (*identity and access management*, IAM) resuelve eso en un solo lugar.

Lleva tres cosas. **El directorio**: quién es cada empleado, cada técnico de un contratista, cada cliente de la app y cada sistema. **Los roles y permisos**: Lucía es «agente de atención», que puede ver la ficha del cliente y el estado de su ONT pero no autorizarla; Jorge es «técnico», que ve sus visitas en el FSM; el orquestador tiene el permiso «activar ONT». Y **el inicio de sesión único** (*single sign-on*, SSO): Lucía se identifica una vez por la mañana, con su clave y un **segundo factor** (*multi-factor authentication*, MFA: un código en su celular), y entra a todos los sistemas que su rol le permite.

El inicio de sesión único funciona con un protocolo estándar, **OpenID Connect** (identidad sobre OAuth 2.0, el protocolo de autorización de la web). El CRM no le pide la clave a Lucía: la manda al sistema de identidad, que la autentica y le devuelve al CRM un **token** (*token*, ficha firmada) con su nombre y su rol. El CRM confía en la firma y le muestra la pantalla que le corresponde.

*Diagrama: **Identidad para una persona y para un sistema.** Arriba (① a ⑤), Lucía abre el CRM, el CRM la manda a identidad con OpenID Connect, ella se identifica con usuario, clave y segundo factor, identidad le entrega al CRM un token con su rol y el CRM le muestra su pantalla. Abajo (⑥ a ⑨), lo mismo sin personas: el orquestador presenta su credencial de servicio, recibe un token con el permiso «activar ONT», lo manda con su pedido al gestor de OLT, y el gestor verifica la firma y el permiso antes de obedecer. Las flechas rosas son las de identidad: son pocas, pero están en todos los flujos.* ([ver el diagrama](https://aaramirez.github.io/arquitectura-de-sistemas-telco/08-datos-y-transversales.html#08-diagrama-5))

- **Qué hace:** autentica personas y sistemas, asigna roles y permisos, y guarda las credenciales de servicio y los secretos.
- **Qué no hace:** no decide reglas de negocio (no sabe qué plan puede vender Lucía, solo que puede vender) y no reemplaza la seguridad de cada sistema.
- **★ Dueño de:** los usuarios, los roles y los permisos, y las credenciales de servicio y los secretos.
- **Con quién habla:** la pasarela de APIs, la web y la app, Contacto Uno, las tiendas, el CRM y el FSM: todos los que tienen personas del otro lado.
- **Quién lo usa:** todos los empleados, los clientes y los propios sistemas.
- **Ejemplos del mercado:** Keycloak, Microsoft Entra ID y OpenLDAP como directorio e inicio de sesión; HashiCorp Vault para los secretos.
- **A fondo en:** el curso [Seguridad informática](https://aaramirez.github.io/seguridad-informatica/temario.html).

## Seguridad entre sistemas

La pregunta de seguridad de Fernando no era sobre personas: era sobre la clave del orquestador, escrita en un archivo de configuración. Entre sistemas hay tantas credenciales como entre personas, y se olvidan más. Cuatro ideas ordenan esa seguridad.

**Credenciales de servicio.** Cada sistema tiene su propia identidad, como un empleado más: el orquestador se presenta como el orquestador, no con la clave de un administrador ni con la de un desarrollador. Si una credencial se filtra, se sabe de quién es y se cambia sin tocar a los demás.

**Secretos en una bóveda.** Una clave escrita en el código o en un archivo de configuración termina, tarde o temprano, en un repositorio o en una captura de pantalla. Los **secretos** (*secrets*) van en una **bóveda** (*vault*), un sistema que los guarda cifrados, los entrega al sistema que los necesita cuando arranca y registra quién los pidió.

**La red de gestión.** Los equipos de la red se administran por una red separada de la de los clientes, la `10.10.0.0/16` de Fibra Ejemplo. Solo los sistemas de activación y el NMS llegan a ella, y entre zonas hay **cortafuegos** (*firewalls*) que dejan pasar solo las conexiones previstas. Desde la web o la app nadie llega a una OLT, aunque encuentre un error en la pasarela.

**Mínimo privilegio** (*least privilege*). Cada credencial puede solo lo que su sistema necesita. El CRM puede leer el estado de una ONT, pero no autorizarla; el orquestador puede autorizarla, pero no cambiar la configuración de un BNG; el tablero de BI puede leer el lago, pero no la base del CRM. Es la misma regla de «quién toca qué» del capítulo 6, escrita como permisos.

*Diagrama: **Seguridad entre sistemas en tres zonas.** La zona expuesta (web, app y pasarela de APIs), la de aplicaciones (CRM, órdenes y orquestador) y la red de gestión `10.10.0.0/16` (gestor de OLT, ACS, RADIUS, las OLT y los BNG), separadas por cortafuegos. Las flechas grises y azules son las únicas conexiones permitidas; la roja punteada tachada es la que nunca debe existir. Abajo, la bóveda de secretos y la tabla de mínimo privilegio, con lo que cada credencial puede (✔) y no puede (✕) hacer.* ([ver el diagrama](https://aaramirez.github.io/arquitectura-de-sistemas-telco/08-datos-y-transversales.html#08-diagrama-6))

El detalle de cada pieza (cifrado entre servicios, rotación de claves, auditoría) está en el curso [Seguridad informática](https://aaramirez.github.io/seguridad-informatica/temario.html), y el panorama del sector en [Seguridad en un telco, capítulo 32 de Cómo funciona un telco](https://aaramirez.github.io/telco/32-seguridad-en-un-telco.html).

## Ficha de la observabilidad

La tercera pregunta de Fernando es la del alta de cuarenta minutos. El NMS no la puede contestar: vigila equipos, no aplicaciones. Hace falta la **observabilidad** (*observability*): la capacidad de entender qué pasa dentro de los sistemas a partir de lo que ellos mismos cuentan. Se apoya en tres señales:

- **Registros** (*logs*): líneas de texto con fecha que cada sistema escribe sobre lo que hace. «12:04:10 autorizar EJMP0002D214: tiempo agotado».
- **Métricas** (*metrics*): números a lo largo del tiempo. Altas por hora, tiempo promedio de cada paso, errores por minuto.
- **Trazas** (*traces*): el recorrido de un pedido por todos los sistemas, como una sola historia. Cada sistema aporta uno o varios **tramos** (*spans*), con su inicio, su duración y su padre, y todos comparten el mismo **identificador de traza** (*trace ID*).

Las trazas son las que responden la pregunta de Fernando, porque muestran en una sola imagen dónde se fue el tiempo. Para que funcionen, cada sistema tiene que pasarle al siguiente el identificador de la traza en cada llamada. El estándar para hacerlo es **W3C Trace Context**: una cabecera HTTP llamada `traceparent` que lleva el identificador de la traza y el del tramo que llama. Y la herramienta abierta que la mayoría usa para instrumentar los programas es **OpenTelemetry**, un proyecto de la CNCF (*Cloud Native Computing Foundation*) con bibliotecas para casi todos los lenguajes.

### Práctica (en la terminal): Sigue un alta con OpenTelemetry

Vas a correr tres servicios mínimos de Fibra Ejemplo (pedido, orquestador y activación), escritos en Python e instrumentados con OpenTelemetry, que escriben cada tramo de la traza en la terminal. Corren en tu computadora, en los puertos 8101 a 8103 de `127.0.0.1`, sin Docker ni servidores: solo Python 3.9 o más nuevo y dos bibliotecas que se instalan en un entorno virtual. Descarga el [código del curso](https://aaramirez.github.io/arquitectura-de-sistemas-telco/arquitectura-ejemplo.zip), descomprímelo y entra a la carpeta `arquitectura-ejemplo/cap08`.

```
# Windows (PowerShell)
python -m venv venv-otel
venv-otel\Scripts\python -m pip install -r requirements.txt
venv-otel\Scripts\python alta.py
venv-otel\Scripts\python alta.py --sin-propagar

# macOS y Linux
python3 -m venv venv-otel
venv-otel/bin/python -m pip install -r requirements.txt
venv-otel/bin/python alta.py
venv-otel/bin/python alta.py --sin-propagar
```

1. Con `alta.py`, mira la segunda columna de cada línea: los primeros ocho caracteres del identificador de traza. Cuenta cuántos tramos lo comparten y de cuántos servicios son.
2. Las líneas salen cuando cada tramo termina, así que los hijos aparecen antes que sus padres. Lee de abajo hacia arriba y sigue la columna «padre» desde `crear pedido comercial` hasta las hojas.
3. Corre `alta.py --sin-propagar`: el orquestador «olvida» pasarle la cabecera `traceparent` a la activación. Compara los identificadores de traza de los tramos de la activación con los del orquestador.

**Qué observar:** en la primera corrida, los nueve tramos de los tres servicios comparten el mismo identificador de traza: el contexto viajó en la cabecera `traceparent` de cada llamada HTTP, y cada tramo apunta a su padre, así que se puede dibujar el alta completa. En la segunda, los tres tramos de la activación (gestor de OLT, RADIUS y ACS) dicen `padre (raíz)` y tienen identificadores de traza distintos: son tres trazas sueltas, y en la traza del pedido quedan los pasos del orquestador sin saber qué pasó adentro. Lo único que todavía los une es la última columna, `OS-77120`: el identificador de la orden que cada servicio anotó por su cuenta. Los identificadores cambian en cada corrida; las duraciones son simuladas.

*Diagrama: **Una traza, con y sin propagación.** Cada fila es un tramo y cada barra, su duración, en el mismo eje de tiempo; la sangría muestra quién es hijo de quién y el color, de qué servicio es. Arriba, la traza completa de la práctica: el pedido, la orden y, dentro de cada paso del orquestador, el tramo de la activación. Abajo, la misma alta sin propagación: los pasos del orquestador quedan con huecos y los tramos de la activación aparecen aparte, como tres trazas sueltas. Solo el atributo `fibra.orden` los vuelve a encontrar.* ([ver el diagrama](https://aaramirez.github.io/arquitectura-de-sistemas-telco/08-datos-y-transversales.html#08-diagrama-7))

- **Qué hace:** junta registros, métricas y trazas de las aplicaciones, une los pasos de una orden por su identificador y avisa cuando un sistema se demora.
- **Qué no hace:** no vigila la red (eso es del NMS: vigila las aplicaciones) y no corrige nada.
- **★ Dueño de:** los registros, las métricas y las trazas de las aplicaciones.
- **Con quién habla:** el bus de eventos, el orquestador, la pasarela de APIs, el gestor de órdenes y la CMDB (que le dice en qué servidor corre cada sistema).
- **Quién lo usa:** desarrollo y operación de sistemas.
- **Ejemplos del mercado:** OpenTelemetry para instrumentar; Jaeger, Grafana y Elastic para guardar y mirar.
- **A fondo en:** el curso [DevOps](https://aaramirez.github.io/devops/temario.html), en su capítulo 9 «Observabilidad: logs, métricas y trazas».

## El identificador de correlación

La práctica dejó una pista: cuando la traza se rompe, lo que salva la investigación es el número de la orden. Esa es la idea más simple y más útil del capítulo. Un **identificador de correlación** (*correlation ID*) es una etiqueta que viaja con cada pedido por todos los sistemas, y que cada uno escribe en sus registros, sus tramos y sus eventos.

En Fibra Ejemplo hay dos niveles. El **identificador de traza** lo genera la observabilidad, es técnico (32 caracteres hexadecimales) y une las llamadas de una misma ejecución. El **identificador de negocio** lo genera el sistema dueño y lo entiende cualquiera: el pedido `PC-48213`, la orden `OS-77120`. Los dos se complementan. Con el de traza, desarrollo ve la cadena de llamadas; con el de negocio, atención puede buscar «OS-77120» y encontrar todo lo que le pasó al alta de Carmen en todos los sistemas, aunque la traza se haya cortado.

La regla de diseño es pedirle a cada sistema dos cosas: que **propague** lo que recibe (la cabecera `traceparent` y el número de la orden) y que lo **escriba** en todo lo que registra. El capítulo 2 decía que cada dato tiene un identificador estable; este capítulo agrega que ese identificador también tiene que aparecer en la historia de lo que se hizo con él.

Ahora usa ese identificador para contestar la pregunta de Fernando.

> **Laboratorio interactivo: Sigue la traza**
>
> El alta de Carmen tardó 40 minutos entre la visita y el servicio activo. Abre su traza con el identificador de correlación `OS-77120`, toca cada barra para ver el detalle del tramo y elige qué sistema se demoró. Después marca que el gestor de OLT no propaga la traza y mira qué queda: un hueco de casi 35 minutos sin explicación.
>
> Toca una barra (o enfócala con Tab y pulsa Enter) para ver el detalle del tramo. Los tiempos están en minutos desde que el FSM avisó que terminó la visita.
>
> Se usa en la página: https://aaramirez.github.io/arquitectura-de-sistemas-telco/08-datos-y-transversales.html#08-lab-2

El laboratorio cuenta un caso que se repite: la traza no culpa al gestor de OLT ni a la OLT, sino a una tarea programada (la colecta nocturna de estados) que chocaba con las altas. Sin la traza, la discusión habría sido entre el equipo del gestor y el de la red, cada uno con sus propios registros. Con la traza, la causa estuvo a la vista en un minuto. El curso [Gestores de OLT, cap. 14 «Colectar sin saturar»](https://aaramirez.github.io/gestores-de-olt/14-colectar-sin-saturar.html) muestra cómo se evita ese choque.

### ¿Qué sistema lo hace?

Las funciones de este capítulo, con su dueño (★) y los que solo consultan (◇), del catálogo común del curso.

| Función | ★ Dueño | ◇ Consultan |
|---|---|---|
| Ver el tablero de ventas del mes | BI e IA | Lago de datos |
| Predecir qué clientes van a caer en mora | BI e IA | Lago de datos, pagos |
| Predecir qué clientes se van a ir | BI e IA | Lago de datos, CRM |
| Responder preguntas con un asistente que consulta varios sistemas | BI e IA | APIs, CRM, facturación |
| Guardar la historia de consumo de varios años | Lago de datos | RADIUS, BI e IA |
| Enmascarar los datos personales en las copias para analizar | Lago de datos | Identidad |
| Dar acceso a un empleado nuevo | Identidad | CRM, FSM |
| Quitarle los accesos a quien se va de la empresa | Identidad | — |
| Entrar una sola vez a todos los sistemas | Identidad | — |
| Guardar las claves con que se hablan los sistemas | Identidad | APIs, orquestador |
| Seguir una orden por todos los sistemas | Observabilidad | Orquestador, bus |
| Saber qué sistema se demoró en un alta | Observabilidad | Gestor de órdenes |
| Ver los registros de una aplicación | Observabilidad | — |

> **Un caso real.** Un operador FTTH de la región tenía las claves de sus integraciones repartidas en archivos de configuración de cada servidor, y varias eran la misma clave de administrador, compartida por cinco sistemas porque «así fue más rápido». El día que un contratista dejó de trabajar con el operador, nadie pudo decir con certeza qué claves conocía, y cambiarlas obligó a detener las altas durante una tarde para tocar los cinco sistemas a la vez. La reforma tuvo tres pasos: una credencial de servicio por sistema, los secretos en una bóveda que los entrega al arrancar y los registra, y permisos recortados a lo que cada integración usaba de verdad. El siguiente cambio de claves se hizo un martes por la mañana sin que nadie lo notara. La lección: los transversales se diseñan una vez para todos, o se pagan muchas veces, sistema por sistema.

> **En la práctica.** Si te piden un tablero, pregunta de qué copia sale y con qué fecha, y escríbela en el tablero: «datos del CRM hasta las 2:00 de hoy» evita la mitad de las discusiones. Si te piden acceso a un sistema para alguien nuevo, el pedido va al sistema de identidad con un rol, no a cada sistema con una clave. Si integras dos sistemas, pide una credencial de servicio propia, con los permisos justos, y nunca escribas la clave en el código. Y si diseñas o pides un desarrollo, exige que cada mensaje lleve el número de la orden y la cabecera `traceparent`: es barato el primer día y no tiene precio el día del incidente.

Lo que te llevas: **los datos analíticos son copias con fecha; la identidad, la seguridad y la observabilidad se diseñan una vez para todos los sistemas.** El lago aprende de todos sin mandar sobre ninguno, la identidad dice quién es quién en un solo lugar, la seguridad recorta lo que cada credencial puede hacer, y el identificador de correlación permite contar la historia completa de cada pedido. Con este capítulo el mapa de Fibra Ejemplo tiene todas sus cajas; la Parte 3 se ocupa de las flechas: cómo se hablan.

### Pruébate

- **A las 10:00 el tablero de BI dice que Carmen no es clienta, pero firmó a las 9:00. ¿Qué pasó y qué se hace?**
  Respuesta: La copia del CRM en el lago es de las 2:00 de la mañana: el dato todavía no llegó. No se corrige nada en el lago; para operar se consulta al CRM, que es el dueño del dato.
- **¿Por qué un tablero no debe consultar directo la base del CRM?**
  Respuesta: Porque los datos operacionales y los analíticos tienen necesidades opuestas: las consultas grandes del tablero ponen lenta la base donde trabajan atención y ventas. El tablero debe leer copias en el lago.
- **¿Qué tres cosas lleva el sistema de identidad y qué no decide?**
  Respuesta: El directorio de personas y sistemas, los roles y permisos, y el inicio de sesión único (con las credenciales y secretos). No decide reglas de negocio ni reemplaza la seguridad de cada sistema.
- **¿Qué diferencia hay entre lo que vigila el NMS y lo que vigila la observabilidad?**
  Respuesta: El NMS vigila la red (equipos, puertos, enlaces); la observabilidad vigila las aplicaciones (registros, métricas y trazas de los sistemas).
- **¿Qué pasa con una traza si un servicio no propaga la cabecera `traceparent`?**
  Respuesta: Los tramos de ese servicio empiezan trazas nuevas, sueltas, y la traza original queda con un hueco. Solo un identificador de negocio escrito en cada tramo, como la orden `OS-77120`, permite volver a encontrarlos.
- **¿Por qué cada sistema necesita su propia credencial de servicio?**
  Respuesta: Para saber quién hizo cada cosa, darle solo los permisos que necesita y poder cambiar una credencial filtrada sin tocar a los demás.

### Para investigar

*Estas preguntas no se responden en el capítulo: búscalas por tu cuenta.*

1. ¿Qué es un esquema en estrella y por qué los almacenes de datos ordenan así sus tablas?
   Pista: busca «modelo dimensional tabla de hechos y dimensiones».
2. ¿Qué diferencia hay entre autenticación y autorización, y qué papel cumple OAuth 2.0 en cada una?
   Pista: busca «OAuth 2.0 frente a OpenID Connect».
3. ¿Qué es un JWT y cómo comprueba un sistema que un token no fue modificado?
   Pista: busca «JSON Web Token firma [RFC 7519](https://www.rfc-editor.org/rfc/rfc7519)».
4. ¿Qué es el muestreo de trazas y por qué un sistema con mucho tráfico no guarda todas?
   Pista: busca «OpenTelemetry sampling head tail».
5. ¿Qué diferencia hay entre enmascarar, seudonimizar y anonimizar un dato personal?
   Pista: busca «seudonimización y anonimización protección de datos».

### Para saber más

- [Calidad, linaje y gobierno, capítulo 12 del curso Ingeniería de datos](https://aaramirez.github.io/ingenieria-de-datos/12-calidad-linaje-y-gobierno.html) · lectura
- [Trazas en OpenTelemetry (inglés)](https://opentelemetry.io/docs/concepts/signals/traces/) · referencia
- [W3C Trace Context (inglés)](https://www.w3.org/TR/trace-context/) · norma
- [Cómo funciona OpenID Connect (inglés)](https://openid.net/developers/how-connect-works/) · referencia
- [Seguridad en un telco, capítulo 32 de Cómo funciona un telco](https://aaramirez.github.io/telco/32-seguridad-en-un-telco.html) · lectura
