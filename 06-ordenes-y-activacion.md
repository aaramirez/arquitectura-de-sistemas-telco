---
titulo: "De la orden a la red: gestor de órdenes, orquestador y sistemas de activación"
curso: "Arquitectura de los sistemas de un telco: qué hace cada uno y cómo se hablan"
posicion: "Capítulo 06 de 20"
url: https://aaramirez.github.io/arquitectura-de-sistemas-telco/06-ordenes-y-activacion.html
autor: "Alexander A. Ramírez M."
licencia: "CC BY-SA 4.0 (https://creativecommons.org/licenses/by-sa/4.0/deed.es)"
---

# De la orden a la red: gestor de órdenes, orquestador y sistemas de activación

*Una venta firmada todavía no es Internet en la casa. Entre el pedido y la luz verde de la ONT hay un gestor de órdenes que reparte el trabajo, un orquestador que lo ejecuta paso a paso y tres sistemas que les hablan a los equipos. Este capítulo presenta a los cinco y la regla que los ordena: el negocio solo le habla al orquestador.*

> Versión en Markdown de la página, para leerla con un asistente de IA. Los laboratorios y diagramas interactivos están en https://aaramirez.github.io/arquitectura-de-sistemas-telco/06-ordenes-y-activacion.html.

Carmen contrató por la web. Ya existe el pedido comercial `PC-48213`, «Hogar 500 + Voz» para la casa 214, y el puerto 6 de la `NAP-ACA-14` está reservado a su nombre (capítulo 5). Pero en la central Norte nada cambió: la `OLT-NORTE-1` no conoce su ONT, RADIUS no tiene una cuenta para su línea y nadie configuró su Wi-Fi. El pedido dice **qué** compró Carmen; falta que alguien decida **cómo** se entrega, en qué orden y con qué sistema.

Ese trabajo lo hacen cinco sistemas de la capa de operación. Dos organizan: el **gestor de órdenes**, que convierte el pedido en una orden de servicio con sus tareas, y el **orquestador**, que ejecuta los pasos técnicos. Tres ejecutan: el **gestor de OLT**, el **ACS** y **RADIUS**, que son los únicos que les hablan a los equipos de la red. Este capítulo los presenta con su ficha y explica por qué conviene que el resto del mapa no les hable directamente.

*Diagrama: **El mapa de Fibra Ejemplo, versión 5.** Encendidos, el gestor de órdenes y el orquestador en la fila de arriba de la operación, y los tres sistemas de activación en la de abajo: gestor de OLT, ACS y RADIUS. Debajo, en la franja punteada de la red, los equipos que cada uno configura: la `OLT-NORTE-1`, la ONT de la casa y los BNG. La flecha discontinua del pedido al gestor de órdenes es un evento (el pedido avisa que se creó); las continuas bajan, siempre en el mismo sentido, del gestor de órdenes al orquestador, del orquestador a la activación y de cada sistema de activación a su equipo.* ([ver el diagrama](https://aaramirez.github.io/arquitectura-de-sistemas-telco/06-ordenes-y-activacion.html#06-diagrama-1))

## La analogía del director de orquesta

> **Imagínalo así.** Un director de orquesta no toca ningún instrumento. Tiene la partitura completa y sabe en qué compás entra cada sección: primero las cuerdas, después los vientos, al final todos juntos. Si el oboe se pierde, el director lo nota, espera y le vuelve a marcar la entrada. Los músicos, en cambio, no leen la partitura entera: cada uno tiene la suya y sabe tocar su instrumento mejor que nadie. Y el público no le grita al violinista qué tocar: le compra la entrada al teatro, y el teatro le entrega al director el programa de la noche.

En Fibra Ejemplo, el público es Carmen, la boletería es el pedido y el programa de la noche es la **orden de servicio**. El **gestor de órdenes** recibe el programa y decide qué hay que hacer. El **orquestador** es el director: tiene la partitura del alta y le marca la entrada a cada sistema. Los músicos son el gestor de OLT, el ACS y RADIUS, cada uno experto en su equipo. Y la regla de la analogía es la regla del capítulo: nadie del público le habla directo a un músico.

*Diagrama: **Las cinco fichas, lado a lado.** Una columna por sistema y una fila por cada parte de la ficha. La fila «Qué no hace» cuenta la historia del capítulo: el gestor de órdenes no configura equipos, el orquestador no los toca, y los tres sistemas de activación no deciden el plan ni saben si el cliente pagó. En «★ Dueño de» cada uno tiene su dato: las órdenes, el estado de cada paso, la configuración de las OLT, la de los equipos de casa y las cuentas de acceso.* ([ver el diagrama](https://aaramirez.github.io/arquitectura-de-sistemas-telco/06-ordenes-y-activacion.html#06-diagrama-2))

## Ficha del gestor de órdenes

Cuando el CRM crea el pedido `PC-48213`, el sistema de pedidos publica un aviso: `pedido.creado`. El **gestor de órdenes** (*service order management*, gestión de órdenes de servicio) lo escucha y hace tres cosas.

Primero, **traduce**. El pedido habla el idioma del catálogo: «Hogar 500 + Voz». El gestor de órdenes lo convierte en el idioma de la operación: dos servicios técnicos, el acceso a Internet con el perfil `acceso-500-250` y la configuración de la casa con el perfil `hogar-500-voz`. Esa traducción vive en una tabla que une cada producto del catálogo comercial con los servicios técnicos que lo forman: un producto se arma con uno o varios.

Segundo, **crea la orden de servicio** y le da su propio número: `OS-77120`. Desde ese momento hay dos identificadores para la misma venta, y ninguno reemplaza al otro: el pedido es del negocio y la orden es de la operación.

Tercero, **reparte el trabajo y lleva la cuenta**. Una parte va al orquestador, que hace los pasos técnicos, y otra al **FSM** (*Field Service Management*, gestión del servicio en campo), que agenda la visita del técnico. Mientras tanto, el gestor de órdenes mantiene el estado de la orden y avisa al pedido de cada avance, para que el CRM y atención sepan en qué va.

*Diagrama: **Del pedido a las tareas.** Arriba, el pedido `PC-48213` avisa con el evento `pedido.creado` y el gestor de órdenes crea la `OS-77120` con sus dos servicios. Abajo, las tareas en cuatro fases, de izquierda a derecha, con flechas de dependencia: no se puede autorizar la ONT antes de la visita, porque la serie de la ONT la carga el técnico; RADIUS y el ACS van a la vez, después de la OLT; y la verificación espera a los dos. La única tarea en blanco, la visita, la pide el gestor de órdenes al FSM; todas las azules las ejecuta el orquestador.* ([ver el diagrama](https://aaramirez.github.io/arquitectura-de-sistemas-telco/06-ordenes-y-activacion.html#06-diagrama-3))

Para que todos los sistemas usen las mismas palabras, la orden tiene una lista cerrada de **estados** (*states*): recibida, en curso, pendiente, retenida, completada, fallida. El TM Forum la fija en su Open API **TMF641** (*Service Ordering*, pedido de servicios), el contrato público que muchos operadores y proveedores usan para que un sistema le pida servicios a otro. El curso [OSS, cap. 6 «La orden de servicio»](https://aaramirez.github.io/oss/06-orden-de-servicio.html) explica cada estado y los hitos que ve el cliente. Puedes leer ese contrato tú mismo.

### Práctica (en la terminal): Lee el contrato de una orden de servicio

Vas a descargar la especificación pública de la TMF641, versión 4.1.0, desde el repositorio del TM Forum en GitHub, y a mostrar sus rutas y sus listas de estados con un programa corto de Python que solo usa la biblioteca estándar. Guarda el programa como `contrato.py` (también está en la carpeta `cap06` del [código del curso](https://aaramirez.github.io/arquitectura-de-sistemas-telco/arquitectura-ejemplo.zip)).

```
import json, sys, urllib.request

with urllib.request.urlopen(sys.argv[1], timeout=30) as r:
    spec = json.loads(r.read())
info = spec.get("info", {})
print(f"{info.get('title')} · versión {info.get('version')} · base {spec.get('basePath', '')}")
print("\nRutas:")
for ruta, metodos in spec.get("paths", {}).items():
    print(f"  {', '.join(m.upper() for m in metodos if m != 'parameters'):<28} {ruta}")
print("\nListas cerradas de valores (enum):")
for nombre, d in spec.get("definitions", {}).items():
    if "enum" in d:
        print(f"  {nombre}: {', '.join(d['enum'])}")
```

```
# Windows
python contrato.py https://raw.githubusercontent.com/tmforum-apis/TMF641_ServiceOrder/main/TMF641-ServiceOrdering-v4.1.0.swagger.json

# macOS y Linux
python3 contrato.py https://raw.githubusercontent.com/tmforum-apis/TMF641_ServiceOrder/main/TMF641-ServiceOrdering-v4.1.0.swagger.json
```

1. Busca en la lista de rutas `/serviceOrder`: es la puerta por donde el sistema de pedidos crea la orden (`POST`) y la consulta (`GET`).
2. Busca las rutas que empiezan con `/listener/`: son los avisos que el gestor de órdenes publica para quien quiera escucharlos.
3. En las listas de valores, busca `ServiceOrderStateType` y `ServiceStateType`.

**Qué observar:** la orden tiene once estados posibles (`acknowledged`, `inProgress`, `held`, `completed`, `failed` y los demás), y esa lista es la misma para cualquier operador que use el contrato: por eso atención, el CRM y el tablero de la gerencia pueden mostrar el estado sin inventar palabras. Entre los avisos aparecen `serviceOrderStateChangeEvent` (cambió el estado), `serviceOrderMilestoneEvent` (un hito, como «instalación agendada») y `serviceOrderJeopardyEvent` (la orden está en riesgo de atrasarse). Fíjate también en `ServiceStateType`: los estados del servicio, no de la orden, empiezan en `feasibilityChecked` y `reserved`, los dos pasos del capítulo 5. Si el archivo cambia de nombre, búscalo en el repositorio `tmforum-apis/TMF641_ServiceOrder`.

- **Qué hace:** descompone el pedido en órdenes de servicio, manda la visita al FSM y la configuración al orquestador, y avisa al pedido cuando termina.
- **Qué no hace:** no configura equipos y no conoce precios.
- **★ Dueño de:** las órdenes de servicio y su estado.
- **Con quién habla:** el pedido, el orquestador, el FSM, pagos (las órdenes de corte y reconexión del capítulo 15 nacen ahí) y el bus de eventos.
- **Quién lo usa:** aprovisionamiento y el back office técnico, que atiende las órdenes que se traban.
- **Ejemplos del mercado:** los módulos de órdenes de las suites OSS, y motores de procesos genéricos como Camunda, sobre los que algunos operadores lo construyen.
- **A fondo en:** [OSS, cap. 6 «La orden de servicio: del pedido comercial a las tareas técnicas»](https://aaramirez.github.io/oss/06-orden-de-servicio.html).

## Ficha del orquestador

El **orquestador** (*orchestrator*) recibe del gestor de órdenes la parte técnica de la `OS-77120` y la ejecuta. Tiene la «partitura» del alta, que en Fibra Ejemplo es siempre la misma y viene del curso OSS: **primero la OLT; después, a la vez, RADIUS y el ACS; al final, la verificación.** Antes de eso prepara los recursos: confirma en el inventario la reserva del puerto `0/5/3` con la ONT 5 y le pide al **IPAM** (el sistema de las direcciones IP del capítulo 5) que anote `100.64.12.142` para la línea.

Lo que distingue a un orquestador de un programa que llama a tres sistemas en fila es lo que hace cuando algo sale mal:

- **Espera.** La visita del técnico puede llegar dos días después. El orquestador guarda el estado de cada paso y retoma cuando llega el aviso del FSM con la serie `EJMP0002D214`.
- **Reintenta.** Si el gestor de OLT no responde, prueba de nuevo unas cuantas veces, con pausas cada vez más largas, antes de declarar el paso fallido.
- **Deshace.** Si un paso falla de forma definitiva, ejecuta la **compensación** (*compensation*) de cada paso ya hecho, en orden inverso: borra la cuenta de RADIUS, desautoriza la ONT, devuelve la IP al pool y libera el puerto.
- **Avisa.** Cada paso terminado, retenido o fallido queda registrado, y el gestor de órdenes se entera.

*Diagrama: **La activación del alta de Carmen, mensaje por mensaje.** Once participantes arriba y el tiempo hacia abajo. En la fase «Preparar» (① a ③), el gestor de órdenes pasa la parte técnica al orquestador, que confirma el puerto y anota la IP. En «Visita» (④ y ⑤), el FSM agenda la instalación y avisa con un evento que terminó, días después. Entonces empieza la activación: ⑥ y ⑦, primero la OLT; ⑧ a ⑩, RADIUS y el ACS a la vez, y el ACS configura la ONT con el Wi-Fi y la línea `(02) 555-0148`. En ⑪, la ONT se conecta y el BNG le pregunta a RADIUS, que responde con `PLAN-500` y la IP. En ⑫, el orquestador avisa que la orden quedó verificada. Las flechas grises son las que bajan a los equipos.* ([ver el diagrama](https://aaramirez.github.io/arquitectura-de-sistemas-telco/06-ordenes-y-activacion.html#06-diagrama-4))

Las mismas ideas se ven mejor en movimiento. El laboratorio anima el alta completa sobre el mapa.

> **Laboratorio interactivo: El mapa de Fibra Ejemplo, versión 5**
>
> Avanza el alta de Carmen paso a paso, desde el pedido, y mira encenderse el gestor de órdenes, el orquestador y cada sistema de activación, con el dato que recibe cada uno. Cambia lo que se escribe sobre la flecha: el dato, la Open API del TM Forum que implementa ese paso o lo que pasa en palabras. La lectura cuenta cuántos de los cinco sistemas del capítulo ya trabajaron.
>
> Se usa en la página: https://aaramirez.github.io/arquitectura-de-sistemas-telco/06-ordenes-y-activacion.html#06-lab-1

- **Qué hace:** ejecuta los pasos de cada orden en el orden correcto, reintenta y compensa, y es el único al que le habla el negocio para tocar la red.
- **Qué no hace:** no toca los equipos (llama a los sistemas de activación) y no decide qué se vende.
- **★ Dueño de:** el estado de cada paso de la ejecución.
- **Con quién habla:** el gestor de órdenes, el inventario, el IPAM, el gestor de OLT, el ACS, RADIUS y el bus de eventos.
- **Quién lo usa:** aprovisionamiento, que mira por qué una orden se detuvo, y desarrollo, que escribe las partituras.
- **Ejemplos del mercado:** motores de flujos genéricos como Camunda y Temporal, y orquestadores de red como Cisco NSO y el de ONAP.
- **A fondo en:** [OSS, cap. 7 «Orquestación: el director que coordina los sistemas»](https://aaramirez.github.io/oss/07-orquestacion.html). El diseño de las compensaciones y de las órdenes atascadas está en el capítulo 10 de este curso, [Orquestación y sagas](https://aaramirez.github.io/arquitectura-de-sistemas-telco/10-orquestacion-y-sagas.html).

## Ficha del gestor de OLT

La **OLT** (*Optical Line Terminal*, terminal de línea óptica) es el equipo de la central que ilumina la fibra hacia las casas; la de Las Acacias es la `OLT-NORTE-1`, con 8 puertos **GPON** (*Gigabit-capable Passive Optical Network*, red óptica pasiva con capacidad de gigabits) en su tarjeta 5. Una OLT no es un sistema: es un equipo que obedece. El que le da las órdenes es el **gestor de OLT** (*OLT manager*), el software que sabe hablar con las OLT de cada marca.

En el alta, el orquestador le pide una sola cosa: «autoriza la ONT `EJMP0002D214` en la posición `0/5/3/5` con el perfil `acceso-500-250`». El gestor de OLT la traduce a lo que entiende la OLT, se conecta y la configura. Autorizar significa que la OLT acepte esa ONT por su número de serie y le asigne su lugar en el puerto, sus **VLAN** (*Virtual LAN*, red local virtual: los carriles separados de cada servicio) y su perfil de velocidad en la fibra compartida.

El gestor de OLT también **lee**: el estado de cada ONT, su potencia óptica (Carmen llega con −21,4 dBm, dentro del rango de −8 a −27 dBm de una ONT clase B+) y las alarmas. Esas lecturas son las que usa atención cuando Carmen llama sin servicio, como se verá en el capítulo 7.

- **Qué hace:** autoriza y da de baja ONT, aplica perfiles y VLAN, y lee estados, potencias y alarmas de las ONT.
- **Qué no hace:** no decide qué plan tiene el cliente (se lo dice la orden) y no configura el Wi-Fi de la casa, que es del ACS.
- **★ Dueño de:** la configuración aplicada en las OLT y los estados y potencias leídos de las ONT.
- **Con quién habla:** el orquestador, las OLT, el inventario (al que le cuenta qué ONT existen de verdad), el NMS y el sistema de tickets.
- **Quién lo usa:** aprovisionamiento, el NOC y soporte.
- **Ejemplos del mercado:** SmartOLT, los gestores que vende cada fabricante con sus OLT y el proyecto abierto VOLTHA.
- **A fondo en:** el curso [Gestores de OLT](https://aaramirez.github.io/gestores-de-olt/temario.html), que construye uno de punta a punta; su capítulo 13, [ACS, RADIUS y BNG](https://aaramirez.github.io/gestores-de-olt/13-acs-radius-y-bng.html), cuenta esta misma alta desde adentro del gestor.

## Ficha del ACS

La ONT de Carmen es, además, un router con Wi-Fi y un puerto de teléfono. Alguien tiene que ponerle el nombre y la clave del Wi-Fi, configurar la línea `(02) 555-0148` y, con los años, actualizarle el **firmware** (el programa interno del equipo). Ese es el **ACS** (*Auto Configuration Server*, servidor de autoconfiguración), el sistema de la gestión remota de equipos.

El ACS habla con el equipo de la casa por **TR-069** (*Technical Report 069*, informe técnico 069), la norma del Broadband Forum para gestionar equipos de cliente, o por su sucesora, **TR-369** (también llamada USP, *User Services Platform*, plataforma de servicios al usuario). Tiene una particularidad que importa para el orquestador: en TR-069 **el equipo llama primero**. El orquestador no puede «empujar» la configuración a una ONT que todavía no existe para el ACS; lo que hace es dejarle al ACS una ficha («cuando se presente el equipo `EJMP0002D214`, cárgale el perfil `hogar-500-voz`»), y el ACS la aplica cuando la ONT se conecta por primera vez. Por eso el ACS va después de la OLT: sin la ONT autorizada, el equipo no tiene cómo llamar.

- **Qué hace:** configura el Wi-Fi y la voz, actualiza el firmware, y hace diagnósticos y reinicios a distancia.
- **Qué no hace:** no autoriza la ONT en la OLT y no sabe cuánto debe el cliente.
- **★ Dueño de:** la configuración y el firmware de cada equipo de casa.
- **Con quién habla:** el orquestador, la ONT, el sistema de tickets (para los diagnósticos) y la pasarela de APIs, por donde la app del cliente cambia la clave del Wi-Fi.
- **Quién lo usa:** soporte, atención y los propios clientes desde la app.
- **Ejemplos del mercado:** GenieACS y Axiros AXACT.
- **A fondo en:** el curso [Gestión remota de equipos](https://aaramirez.github.io/gestion-remota-de-equipos/temario.html); su capítulo 2, [Quién configura qué](https://aaramirez.github.io/gestion-remota-de-equipos/02-quien-configura-que.html), traza la misma frontera entre la OLT y el ACS.

## Ficha de RADIUS, AAA y el BNG

La última pieza decide si la casa navega y a qué velocidad. Cuando la ONT de Carmen se conecta, su tráfico llega al **BNG** (*Broadband Network Gateway*, puerta de enlace de banda ancha), el equipo que abre la sesión de cada casa hacia Internet. En la central Norte son dos, `BNG-NORTE-1` (principal) y `BNG-NORTE-2` (respaldo). El BNG no sabe nada de Carmen: le pregunta a **RADIUS** (*Remote Authentication Dial-In User Service*, servicio de autenticación remota), el servidor de **AAA** (*Authentication, Authorization and Accounting*: autenticar, autorizar y contar).

La conversación es corta. El BNG manda un `Access-Request` con la identidad de la línea, que en Fibra Ejemplo es el circuito `OLT-NORTE-1 xpon 0/5/3:5`. RADIUS busca la cuenta, comprueba que esté habilitada y responde con un `Access-Accept` que lleva la política `PLAN-500` y la dirección `100.64.12.142`. Desde ahí, el BNG le reporta a RADIUS cuánto se usa la sesión: esa es la parte de contar. Fibra Ejemplo tiene dos servidores, `radius-1` y `radius-2`.

En el alta, el orquestador solo le pide a RADIUS una cosa: **crear la cuenta de la línea** con su plan. RADIUS también es la puerta para cambiar una sesión abierta sin cortarla: con un **CoA** (*Change of Authorization*, cambio de autorización, [RFC 5176](https://www.rfc-editor.org/rfc/rfc5176)) le dice al BNG «esta sesión ahora es `PLAN-500`» o «esta sesión queda suspendida». En el curso [Automatizar el BNG](https://aaramirez.github.io/automatizacion-del-bng/temario.html), el programa que manda esos CoA se llama **servicio de órdenes**, lo lleva Ramiro y vive junto al servidor RADIUS: es la puerta de entrada del sistema RADIUS para las órdenes que llegan del orquestador, y el único que manda CoA. No hay que confundirlo con el gestor de órdenes de este capítulo, que está más arriba en el mapa y no le habla nunca al BNG.

- **Qué hace:** autentica la línea, le entrega al BNG el plan y la IP, registra cada sesión y, con su servicio de órdenes, manda el CoA que cambia o corta el plan.
- **Qué no hace:** no sabe si el cliente pagó (se lo dice la orden) y no configura la OLT.
- **★ Dueño de:** las cuentas de acceso con su perfil y los registros de sesión (*accounting*).
- **Con quién habla:** el orquestador, el BNG, el IPAM, la mediación (que cuenta el uso), el lago de datos y el sistema de tickets.
- **Quién lo usa:** ingeniería de red y soporte.
- **Ejemplos del mercado:** FreeRADIUS y Radiator.
- **A fondo en:** [RADIUS y AAA](https://aaramirez.github.io/radius-y-aaa/temario.html) para el protocolo, [BNG, cap. 6 «Cambiar en caliente»](https://aaramirez.github.io/bng/06-cambiar-en-caliente.html) para el CoA y [Automatizar el BNG, cap. 8 «El servicio de órdenes»](https://aaramirez.github.io/automatizacion-del-bng/08-el-servicio-de-ordenes.html) para el programa que los manda.

## Quién toca qué

Con los cinco sistemas presentados, la regla del capítulo se puede decir en una línea: **el negocio solo le habla al orquestador** (a través del gestor de órdenes), y **solo los sistemas de activación les hablan a los equipos**. Parece burocracia. Es lo contrario: es lo que permite que el mapa crezca.

Mira primero qué pasa sin la regla. Si el CRM, el pedido y la facturación le hablaran cada uno directo al gestor de OLT, al ACS, a RADIUS, al inventario y al IPAM, cada par de sistemas necesitaría su propia integración: su contrato, su código, sus pruebas y alguien que la mantenga. Con ocho sistemas son 28 conexiones; con doce, 66. Y cada sistema de negocio tendría que conocer la partitura del alta: qué va primero, qué se deshace si falla.

*Diagrama: **Todo con todo frente a un orquestador.** A la izquierda, ocho sistemas en círculo, unidos cada uno con cada uno: 28 líneas rojas, cada una una integración. A la derecha, los mismos ocho alrededor del orquestador: el CRM y la facturación hablan con el pedido, el pedido con el gestor de órdenes y este con el orquestador, que es el único que llama a los sistemas de activación. Quedan 8 conexiones, y cada sistema tiene una sola frontera hacia la red.* ([ver el diagrama](https://aaramirez.github.io/arquitectura-de-sistemas-telco/06-ordenes-y-activacion.html#06-diagrama-5))

> **Laboratorio interactivo: Todo con todo frente a un orquestador**
>
> Agrega sistemas con el deslizador y mira crecer las conexiones punto a punto. Después pon el orquestador en medio y compara: cuántas conexiones quedan, cuántas integraciones cambian si Fibra Ejemplo compra una OLT de otra marca y cuántos sistemas necesitan saber hablarle a la red.
>
> Se usa en la página: https://aaramirez.github.io/arquitectura-de-sistemas-telco/06-ordenes-y-activacion.html#06-lab-2

La regla también dice qué atajos están prohibidos, y son atajos tentadores. Un vendedor que quiere «activar ya» a un cliente y pide un botón en el CRM que autorice la ONT. Un área de cobranza que quiere cortar a los morosos con un script que le habla directo a RADIUS. Un ingeniero que cambia el perfil de una sesión a mano en el BNG un sábado de madrugada. Cada atajo funciona el primer día; después, nadie sabe por qué el inventario dice una cosa y la red otra, y el orquestador ya no puede deshacer lo que no hizo.

*Diagrama: **Quién toca qué.** Cuatro franjas: negocio, orden, activación y la red. Las flechas azules son el único camino permitido: el pedido avisa al gestor de órdenes, este le pasa la orden al orquestador, el orquestador llama a los tres sistemas de activación y cada uno le habla a su equipo. Las tres flechas rojas tachadas son los atajos prohibidos: el CRM que autoriza la ONT, pagos que corta directo en RADIUS y un script que cambia el BNG a mano.* ([ver el diagrama](https://aaramirez.github.io/arquitectura-de-sistemas-telco/06-ordenes-y-activacion.html#06-diagrama-6))

La regla tiene una consecuencia práctica que conviene mirar de cerca: si el camino es uno solo, también hay un solo lugar donde se ve qué pasó cuando algo falla. Apaga un sistema a mitad del alta y míralo.

> **Laboratorio interactivo: Apaga un sistema**
>
> Elige qué sistema se cae a mitad del alta de Carmen (el ACS, RADIUS, el gestor de OLT o el IPAM) y mira en el mapa dónde se corta el flujo. Las tres columnas dicen qué quedó hecho, en qué paso se cortó y qué quedó pendiente; la lectura cuenta quién se entera y qué habría que deshacer si el fallo fuera definitivo.
>
> Se usa en la página: https://aaramirez.github.io/arquitectura-de-sistemas-telco/06-ordenes-y-activacion.html#06-lab-3

Fíjate en lo que el laboratorio muestra cuando cae el ACS: la OLT ya autorizó la ONT y RADIUS ya creó la cuenta, así que Carmen podría navegar, pero su Wi-Fi tiene la configuración de fábrica y su teléfono no funciona. El orquestador lo sabe porque es el único que llevaba la cuenta de los pasos. Sin él, cada sistema sabría su parte y nadie sabría que la orden quedó a medias.

## Abstraer al fabricante

Fibra Ejemplo tiene OLT de dos marcas: la `OLT-NORTE-1`, de la marca A, y la `OLT-NORTE-3`, de la marca B. Cada marca se configura distinto: una por consola, con comandos de texto (**CLI**, *Command-Line Interface*, interfaz de línea de comandos), y otra por **NETCONF** (*Network Configuration Protocol*, protocolo de configuración de red), que manda la configuración como documentos **XML** (*Extensible Markup Language*, lenguaje de marcado extensible) descritos con modelos **YANG** (*Yet Another Next Generation*, el lenguaje en que se escriben esos modelos). Si el orquestador tuviera que saber eso, cada marca nueva obligaría a reescribir la partitura del alta.

Por eso la orden que el orquestador le manda al gestor de OLT es **la misma para todas las marcas**: acción, serie, posición y perfil. El gestor de OLT tiene un **modelo común** (qué es una ONT, un puerto, un perfil, una VLAN) y, debajo, un **driver** (controlador) por marca que traduce ese modelo a los comandos de cada equipo.

*Diagrama: **Una orden, dos marcas.** A la izquierda, dos órdenes con la misma forma: la de Carmen en la `OLT-NORTE-1` y la de otra casa en la `OLT-NORTE-3`. En el centro, el gestor de OLT con su modelo común y un driver por marca. A la derecha, lo que cada driver le manda a su equipo: comandos de consola para la marca A, una configuración por NETCONF para la marca B. Los comandos son ilustrativos: cada fabricante tiene los suyos. Lo que importa es dónde vive la diferencia: solo en el driver.* ([ver el diagrama](https://aaramirez.github.io/arquitectura-de-sistemas-telco/06-ordenes-y-activacion.html#06-diagrama-7))

El mismo principio se repite en cada sistema de activación. El ACS habla TR-069 con unos equipos y TR-369 con otros, y el orquestador le pide lo mismo a los dos. RADIUS traduce un plan abstracto («Hogar 500») a los atributos que entiende cada marca de BNG. La regla general: **cuanto más arriba en el mapa, más abstracta la orden; cuanto más abajo, más cerca de la marca.** El curso [Gestores de OLT, cap. 6 «El driver por marca»](https://aaramirez.github.io/gestores-de-olt/06-el-driver-por-marca.html) construye esa capa de traducción, y [OSS, cap. 8 «Activación»](https://aaramirez.github.io/oss/08-activacion.html) muestra los adaptadores de los tres destinos de un alta FTTH.

### ¿Qué sistema lo hace?

Las funciones de este capítulo, con su dueño (★) y los que solo consultan (◇), del catálogo común del curso.

| Función | ★ Dueño | ◇ Consultan |
|---|---|---|
| Crear la orden de servicio a partir del pedido | Gestor de órdenes | Pedido, orquestador |
| Saber en qué estado está una orden de servicio | Gestor de órdenes | CRM, Contacto Uno, pedido |
| Saber en qué paso técnico se quedó una instalación | Orquestador | Gestor de órdenes, observabilidad |
| Reintentar un paso que falló | Orquestador | Gestor de órdenes |
| Deshacer los pasos de un alta que falló | Orquestador | Gestor de órdenes, inventario |
| Autorizar la ONT en la OLT | Gestor de OLT | Orquestador, inventario |
| Ver la potencia de la ONT | Gestor de OLT | Tickets, Contacto Uno, NMS, FSM |
| Dar de alta una OLT nueva en el gestor | Gestor de OLT | Inventario, NMS |
| Reiniciar la ONT a distancia | ACS | Tickets, Contacto Uno |
| Actualizar el firmware de las ONT | ACS | CMDB, tickets |
| Configurar la línea de voz en el equipo | ACS | Orquestador |
| Ver los equipos conectados al Wi-Fi de la casa | ACS | Contacto Uno, app |
| Crear la cuenta de acceso de una línea | RADIUS | Orquestador |
| Subir la velocidad sin cortar la conexión | RADIUS | Orquestador, BNG |
| Ver si un cliente tiene sesión activa | RADIUS | Tickets, Contacto Uno |
| Cortar la navegación de un cliente moroso | RADIUS | Pagos, gestor de órdenes, BNG |
| Limitar la velocidad de cada sesión | BNG (equipo) | RADIUS |

> **Un caso real.** Un operador FTTH de la región creció con integraciones directas: el sistema comercial autorizaba las ONT llamando al gestor de OLT, la facturación suspendía a los morosos escribiendo en la base de RADIUS y el portal de clientes cambiaba el Wi-Fi hablándole al ACS. Cada conexión tenía sentido sola. El problema apareció al cambiar de proveedor de OLT en dos centrales: hubo que modificar y probar cinco sistemas distintos, de tres equipos distintos, y durante semanas las altas en esas centrales se hicieron a mano. La reforma puso un orquestador en medio y obligó a todos los sistemas de negocio a pedir servicios en lugar de configurar equipos. La siguiente migración de fabricante tocó solo el driver del gestor de OLT. La lección: cada atajo hacia la red es una integración que va a haber que reescribir el día que cambie el equipo.

> **En la práctica.** Si trabajas en atención, cuando un cliente pregunta por su instalación pide el estado de la **orden de servicio** y el paso del **orquestador**, no el del pedido: el pedido dirá «en curso» durante días, la orden te dirá si falta la visita o si una activación quedó retenida. Si trabajas en ventas o en cobranza y te piden un botón que «active ya» o «corte ya», la respuesta correcta no es el botón sino una orden: tarda unos segundos más y deja todo registrado. Y si trabajas en red, cada cambio a mano en un equipo es una diferencia que el inventario y el orquestador no conocen; si no hay más remedio, regístralo como orden después.

Lo que te llevas: **el negocio pide servicios; el orquestador los traduce en pasos, y solo los sistemas de activación les hablan a los equipos.** El gestor de órdenes decide qué hay que hacer, el orquestador lleva la partitura y la cuenta de cada paso, y el gestor de OLT, el ACS y RADIUS son los únicos que conocen las marcas. En el capítulo 7, esos mismos tres sistemas cambian de papel: dejan de configurar y se vuelven los sensores que ayudan a diagnosticar una falla.

### Pruébate

- **¿Qué diferencia hay entre el pedido `PC-48213` y la orden `OS-77120`?**
  Respuesta: El pedido es del negocio y dice qué compró Carmen («Hogar 500 + Voz»); la orden es de la operación y dice qué servicios técnicos hay que entregar (`acceso-500-250` y `hogar-500-voz`) con sus tareas. Los crean sistemas distintos y conviven: ninguno reemplaza al otro.
- **¿Por qué el ACS va después de la OLT en el alta?**
  Respuesta: Porque en TR-069 el equipo llama primero al ACS, y la ONT no puede conectarse hasta que la OLT la autorice. El orquestador deja la configuración preparada en el ACS y el ACS la aplica cuando la ONT se presenta.
- **¿Qué cuatro cosas hace un orquestador además de llamar a los sistemas en orden?**
  Respuesta: Espera (guarda el estado mientras llega la visita), reintenta (cuando un sistema no responde), deshace (compensa los pasos hechos si el fallo es definitivo) y avisa (registra cada paso y le informa al gestor de órdenes).
- **Con diez sistemas conectados todos con todos, ¿cuántas integraciones hay? ¿Y con un orquestador en medio?**
  Respuesta: Todo con todo, 10 × 9 ÷ 2 = 45; con un orquestador, 10.
- **¿Dónde vive la diferencia entre una OLT de la marca A y una de la marca B?**
  Respuesta: Solo en el driver de cada marca, dentro del gestor de OLT. La orden del orquestador tiene la misma forma para las dos.
- **¿Qué sistema manda el CoA que sube a Elena de 200 a 500 Mbps sin cortarla?**
  Respuesta: RADIUS, a través de su servicio de órdenes, a pedido del orquestador. El BNG aplica el cambio en la sesión abierta.

### Para investigar

*Estas preguntas no se responden en el capítulo: búscalas por tu cuenta.*

1. ¿Qué es un motor de flujos de trabajo (*workflow engine*) y en qué se diferencia de un programa que llama a otros en orden?
   Pista: busca «BPMN motor de procesos» o «durable execution».
2. ¿Qué es el «retroceso exponencial» (*exponential backoff*) y por qué se usa al reintentar?
   Pista: busca «exponential backoff jitter».
3. ¿Qué diferencia hay entre los mensajes `Access-Accept`, `Access-Reject` y `Access-Challenge` de RADIUS?
   Pista: busca «[RFC 2865](https://www.rfc-editor.org/rfc/rfc2865) tipos de paquete».
4. ¿Qué es el ONU-ID y cuántas ONT puede atender como máximo un puerto GPON?
   Pista: busca «UIT-T G.984.3 ONU-ID».
5. ¿Por qué NETCONF trabaja con transacciones (*commit*) y qué ventaja tiene frente a mandar comandos sueltos por consola?
   Pista: busca «[RFC 6241](https://www.rfc-editor.org/rfc/rfc6241) candidate datastore».

### Para saber más

- [Orquestación: el director que coordina los sistemas, capítulo 7 del curso OSS](https://aaramirez.github.io/oss/07-orquestacion.html) · lectura
- [Activación: hablarle a la OLT, al ACS y al RADIUS, capítulo 8 del curso OSS](https://aaramirez.github.io/oss/08-activacion.html) · lectura
- [El orquestador, capítulo 38 de Cómo funciona un telco](https://aaramirez.github.io/telco/38-el-orquestador.html) · lectura
- [Una instalación sin tocar nada, capítulo 40 de Cómo funciona un telco](https://aaramirez.github.io/telco/40-una-instalacion-sin-tocar-nada.html) · lectura
- [Especificación TMF641 Service Ordering en GitHub (inglés)](https://github.com/tmforum-apis/TMF641_ServiceOrder) · norma
