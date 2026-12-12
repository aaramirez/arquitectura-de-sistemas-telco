---
titulo: "De falla a solución: el reclamo y la alarma de punta a punta"
curso: "Arquitectura de los sistemas de un telco: qué hace cada uno y cómo se hablan"
posicion: "Capítulo 14 de 20"
url: https://aaramirez.github.io/arquitectura-de-sistemas-telco/14-de-falla-a-solucion.html
autor: "Alexander A. Ramírez M."
licencia: "CC BY-SA 4.0 (https://creativecommons.org/licenses/by-sa/4.0/deed.es)"
---

# De falla a solución: el reclamo y la alarma de punta a punta

*Una falla entra al operador por dos puertas: el cliente que llama y la red que avisa. Este capítulo sigue las dos por los sistemas de Fibra Ejemplo, del primer síntoma al cierre con su causa, y muestra por qué todo depende de que lleguen al mismo ticket.*

> Versión en Markdown de la página, para leerla con un asistente de IA. Los laboratorios y diagramas interactivos están en https://aaramirez.github.io/arquitectura-de-sistemas-telco/14-de-falla-a-solucion.html.

Un martes a las seis de la tarde, Carmen Díaz llega a su casa, la 214 de Las Acacias, y ve una luz roja en la ONT. No tiene Internet ni teléfono. Llama a Contacto Uno y la atiende Lucía. Seis días antes, un lunes a las 8:40, una retroexcavadora había cortado un cable de distribución en las manzanas 7 y 8: trece casas se quedaron sin servicio a la vez, y a las 9:00 llamó Héctor Salinas, de la casa 118.

Son dos fallas muy distintas. La de Carmen es de una sola casa: un **latiguillo** (*patch cord*, el cable de fibra corto que va de la roseta a la ONT) pisado bajo el sillón. La de Héctor es de trece casas a la vez, y la red la vio antes que nadie. Pero las dos terminan igual: un **ticket** cerrado con su causa, un técnico que fue (o no) y una facturación que sabe si tiene que descontar algo.

En la industria este proceso se llama ***trouble-to-resolve*** (de la falla a la solución), uno de los procesos de punta a punta que el TM Forum describe en su mapa de procesos. Silvana Ocampo, la arquitecta de Fibra Ejemplo, lo resume con una frase que repite en cada revisión: «la alarma y el reclamo tienen que encontrarse en el mismo ticket, con el mismo identificador de servicio». Este capítulo explica por qué.

## Dos puertas: el reclamo del cliente y la alarma de la red, que tienen que encontrarse en el mismo ticket

Una falla puede entrar por dos puertas:

- **La puerta del cliente.** Alguien llama, escribe por WhatsApp o abre un reclamo en la app. Entra por los **canales**, pasa por el CRM (*Customer Relationship Management*, gestión de la relación con el cliente), que reconoce quién es, y llega al **sistema de tickets** (*trouble ticketing*), el que ordena el trabajo de atención y de red.
- **La puerta de la red.** Un equipo avisa que algo anda mal: una OLT (*Optical Line Terminal*, terminal de línea óptica) dice que trece ONT perdieron la señal, un enlace se satura, un equipo deja de responder. El aviso llega al **NMS** (*Network Management System*, sistema de gestión de red), que lo convierte en una **alarma**, y de ahí a la **gestión de servicio** (*service management*), que traduce la alarma del equipo a clientes y servicios afectados.

> **Imagínalo así.** Piensa en un edificio con portería. Un vecino baja a decir «no tengo agua»; al mismo tiempo, el sensor de la bomba manda una alerta al tablero del conserje. Si el conserje anota las dos cosas en cuadernos distintos, llamará al plomero dos veces y le dirá al vecino «no sabemos nada». Si las anota en la misma hoja («bomba del edificio B: sin agua, vecinos afectados: 3B, 4B, 5B»), cada vecino que baje recibe la misma respuesta y el plomero va una sola vez.

Las dos puertas tienen que llegar al mismo lugar, y eso exige un dato en común: el **identificador de servicio**. El reclamo de Carmen entra con su teléfono; el CRM lo traduce a su cliente y a su servicio, que el inventario sabe que vive en la ONT `0/5/3/5` de la `OLT-NORTE-1`. La alarma de la red entra con un puerto (`0/5/1`); la gestión de servicio pregunta al inventario qué servicios cuelgan de ese puerto. Si los dos caminos terminan en el mismo número de servicio, el ticket los junta. Si uno guarda la dirección y el otro el puerto, no se encuentran nunca.

*Diagrama: **Dos puertas, un ticket.** A la izquierda, la puerta del cliente: Carmen, el centro de contacto y el CRM, que traduce el teléfono a cliente y servicio. A la derecha, la puerta de la red: la OLT-NORTE-1, el NMS, que agrupa los avisos en una alarma, y la gestión de servicio, que pregunta al inventario qué servicios cuelgan del puerto. Las dos flechas llegan al sistema de tickets, en el centro, con el mismo dato escrito encima: el identificador de servicio. Debajo del ticket salen las tres salidas posibles: resolver a distancia, enviar a campo por el FSM o sumar el reclamo a un ticket padre de falla masiva.* ([ver el diagrama](https://aaramirez.github.io/arquitectura-de-sistemas-telco/14-de-falla-a-solucion.html#14-diagrama-1))

## El diagnóstico por capas, contado por sistemas: gestor de OLT, RADIUS, ACS y NMS consultados en paralelo

El capítulo [«No tengo Internet»: el diagnóstico por capas](https://aaramirez.github.io/telco/42-no-tengo-internet.html) de «Cómo funciona un telco» enseña el orden de las preguntas, de abajo hacia arriba: ¿la ONT está en línea? ¿La potencia está en rango? ¿Hay sesión? ¿Está suspendido? ¿La prueba de velocidad está bien? ¿Es el Wi-Fi o el dispositivo? Cada respuesta descarta ramas enteras del árbol. Aquí la pregunta es otra: **¿qué sistema contesta cada pregunta?**

| Pregunta del diagnóstico | Quién la contesta | Qué dato devuelve |
|---|---|---|
| ¿Hay una falla masiva en su zona? | Gestión de servicio | Si su puerto tiene una alarma abierta y un ticket padre |
| ¿La ONT está en línea? ¿Por qué se cayó? | Gestor de OLT | Estado, causa de la última caída (pérdida de señal o último aliento) |
| ¿La potencia está en rango? | Gestor de OLT | Potencia recibida, por ejemplo −21,4 dBm |
| ¿Hay sesión? ¿Está suspendido? | **RADIUS** (*Remote Authentication Dial-In User Service*) | Si hay sesión, desde cuándo y con qué perfil |
| ¿El equipo de la casa responde? ¿Cómo está el Wi-Fi? | **ACS** (*Auto Configuration Server*, servidor de autoconfiguración) | Última conexión, prueba de velocidad, canal y dispositivos |
| ¿El equipo está sano a nivel de red? | NMS | Métricas e historial de la OLT y su puerto |

Fíjate en el detalle de arquitectura: **cuatro de esas preguntas no dependen unas de otras**. El gestor de OLT no necesita la respuesta de RADIUS para contestar, ni el ACS la del gestor. Si el sistema de tickets las hace una detrás de otra, el agente espera la suma de los tiempos; si las hace a la vez, espera solo la más lenta. Es la misma idea que el capítulo [Orquestación y sagas](https://aaramirez.github.io/arquitectura-de-sistemas-telco/10-orquestacion-y-sagas.html) aplica a la activación: lo que no depende entre sí se hace en paralelo.

Así se ve el reclamo de Carmen de punta a punta, con los trece pasos del flujo «falla por reclamo».

*Diagrama: **El flujo «falla por reclamo» de Carmen, como diagrama de secuencia.** Participantes: la clienta, el centro de contacto, el CRM, el sistema de tickets, la gestión de servicio, el gestor de OLT, RADIUS, el ACS, el FSM, el técnico y la facturación. Carmen llama (1); el CRM la reconoce por su número (2); Lucía abre el ticket del servicio de `0/5/3/5` (3). El ticket pregunta primero si hay falla masiva (4: no) y después, a la vez, al gestor de OLT (5: sin señal), a RADIUS (6: sin sesión) y al ACS (7: última conexión hace dos horas): la llave a la derecha marca esos tres como la consulta en paralelo. Sin señal óptica no hay arreglo a distancia: el ticket pide una visita al FSM (8), Jorge la recibe (9) y cambia el latiguillo (10). El cierre vuelve con eventos: el FSM avisa al ticket (11), el ticket cierra con su causa en el CRM (12) y avisa a la facturación por si corresponde un crédito (13).* ([ver el diagrama](https://aaramirez.github.io/arquitectura-de-sistemas-telco/14-de-falla-a-solucion.html#14-diagrama-2))

*Diagrama: **La misma consulta, en serie y en paralelo.** Dos líneas de tiempo con los tiempos de respuesta típicos de cada sistema en Fibra Ejemplo: la gestión de servicio (0,5 s), el gestor de OLT (1,8 s, porque tiene que preguntarle a la OLT), RADIUS (0,3 s, una consulta a su base) y el ACS (4 s, porque toca el timbre del equipo y espera que llame). Arriba, en serie: las cuatro barras una detrás de otra, 6,6 segundos. Abajo, en paralelo: la gestión de servicio primero (si hay falla masiva, no hace falta seguir) y las otras tres a la vez, 4,5 segundos, lo que tarda la más lenta. A la derecha, lo que significa en un día con mil reclamos: 2,1 segundos por reclamo, unos treinta y cinco minutos de agentes esperando que se ahorran.* ([ver el diagrama](https://aaramirez.github.io/arquitectura-de-sistemas-telco/14-de-falla-a-solucion.html#14-diagrama-3))

Prueba tú el diagnóstico. Elige un caso, consulta los tres sistemas y decide qué harías.

> **Laboratorio interactivo: Consulta en paralelo**
>
> Elige el caso de un cliente y aprieta «Consultar». Mira qué responden el gestor de OLT, RADIUS y el ACS, cuánto tarda la consulta en serie y en paralelo, y decide: resolver a distancia, enviar al técnico o sumar el reclamo al ticket de una falla masiva. La lectura te dice si acertaste y por qué.
>
> Se usa en la página: https://aaramirez.github.io/arquitectura-de-sistemas-telco/14-de-falla-a-solucion.html#14-lab-2

### Práctica (en la terminal): Consulta en serie y en paralelo con Python

Un programa corto simula las cuatro consultas del diagnóstico con sus tiempos de respuesta y las hace primero una detrás de otra y después a la vez, con `asyncio`, la biblioteca de Python para esperar varias cosas al mismo tiempo. Solo necesitas Python 3.8 o más nuevo. El mismo archivo está en la carpeta `cap14` del [código del curso](https://aaramirez.github.io/arquitectura-de-sistemas-telco/arquitectura-ejemplo.zip).

Guarda esto como `diagnostico.py`:

```
import asyncio, time

# tiempo de respuesta (segundos) y respuesta de cada sistema para la casa 214
SISTEMAS = {
    "gestion de servicio": (0.5, "sin falla masiva en 0/5/3"),
    "gestor de OLT":       (1.8, "ONT 0/5/3/5 sin señal (pérdida de señal)"),
    "RADIUS":              (0.3, "sin sesión desde las 15:10"),
    "ACS":                 (4.0, "última conexión hace 2 h"),
}

async def consultar(nombre):
    espera, respuesta = SISTEMAS[nombre]
    await asyncio.sleep(espera)          # aquí iría la llamada a la API del sistema
    return nombre, respuesta

async def en_serie():
    return [await consultar(n) for n in SISTEMAS]

async def en_paralelo():
    primero = await consultar("gestion de servicio")
    if "sin falla masiva" not in primero[1]:
        return [primero]                 # hay falla masiva: se suma al ticket padre
    resto = await asyncio.gather(*(consultar(n) for n in ["gestor de OLT", "RADIUS", "ACS"]))
    return [primero, *resto]

for nombre, modo in [("En serie", en_serie), ("En paralelo", en_paralelo)]:
    t0 = time.perf_counter()
    respuestas = asyncio.run(modo())
    print(f"{nombre}: {time.perf_counter() - t0:.1f} s")
    for sistema, r in respuestas:
        print(f"   {sistema:20} {r}")
```

```
# Windows
python diagnostico.py

# macOS y Linux
python3 diagnostico.py
```

1. Corre el programa y anota los dos tiempos.
2. Cambia el tiempo del ACS de `4.0` a `10.0` (un equipo que tarda en atender el timbre) y córrelo otra vez.
3. Cambia la respuesta de la gestión de servicio por `"falla masiva en 0/5/3"` y mira qué pasa con el modo en paralelo.

**Qué observar:** en serie tarda la suma de los cuatro tiempos (unos 6,6 s; Python agrega algunas centésimas); en paralelo, la gestión de servicio más el más lento de los otros tres (4,5 s). Cuando el ACS tarda 10 s, el paralelo pasa a 10,5 s: el sistema más lento manda, y por eso las pantallas de diagnóstico muestran cada respuesta apenas llega, en lugar de esperar a todas. Con falla masiva, el diagnóstico termina en medio segundo: no tiene sentido revisar una casa que está dentro de un corte conocido.

## La pantalla del agente: un ticket que consulta cinco sistemas sin que el agente cambie de ventana

Cuando Lucía atiende a Carmen no tiene tiempo de abrir cinco programas. Necesita una sola pantalla, y esa pantalla es un problema de arquitectura: tiene que **mostrar** datos de cinco sistemas sin **guardar** ninguno. El CRM pone quién es Carmen y su historia; el sistema de tickets, el caso abierto; la gestión de servicio, si hay una falla en su zona; el gestor de OLT, RADIUS y el ACS, el estado de cada capa; la facturación, si está al día.

La pantalla no es dueña de esos datos: los pide en el momento, por la pasarela de APIs, y los muestra con la hora a la que llegaron. Si guardara una copia, mañana Lucía vería la potencia de ayer. El capítulo [Por dónde entra el cliente](https://aaramirez.github.io/arquitectura-de-sistemas-telco/03-canales-y-crm.html) explica el patrón que lo hace posible, el **BFF** (*Backend for Frontend*, servicio intermedio para una pantalla), y el capítulo [CTI y la ficha del cliente](https://aaramirez.github.io/call-center/06-cti-y-ficha-del-cliente.html) del curso de call center muestra cómo la ficha se abre sola cuando entra la llamada.

*Diagrama: **La pantalla del agente, y de dónde sale cada panel.** Un esquema de la pantalla con seis paneles: la clienta y su historia (del CRM), el ticket abierto (del sistema de tickets), «¿falla en su zona?» (de la gestión de servicio), las tres capas del diagnóstico con su semáforo: óptica (del gestor de OLT), sesión (de RADIUS) y equipo (del ACS), y la cuenta (de la facturación). Cada panel tiene el color de la capa de su sistema y la hora a la que llegó la respuesta. Una línea punteada separa lo que la pantalla muestra de lo que guarda: solo guarda el ticket; todo lo demás lo pide en el momento por la pasarela de APIs.* ([ver el diagrama](https://aaramirez.github.io/arquitectura-de-sistemas-telco/14-de-falla-a-solucion.html#14-diagrama-4))

Hay una regla que vale escribir en la pared: **el agente actúa sobre el ticket, no sobre los sistemas**. Si Lucía decide reiniciar la ONT de Carmen, aprieta un botón en el ticket, y es el ticket el que le pide al ACS que lo haga y deja escrito quién, cuándo y por qué. Así la historia del caso queda completa y nadie tiene que darle a un agente acceso directo al ACS o al gestor de OLT.

## Falla masiva: correlación por puerto PON, ticket padre, lista de afectados y aviso proactivo

Volvamos al lunes de Héctor. A las 8:40, una retroexcavadora corta el cable de distribución que alimenta las cajas `NAP-ACA-07` y `NAP-ACA-08`. Trece ONT del puerto `0/5/1` pierden la señal en el mismo segundo, y la OLT manda trece avisos. Si cada aviso se volviera un ticket, y cada llamada otro más, a las 9:30 habría treinta tickets por un solo cable.

Lo que lo impide es la **correlación** (*correlation*): agrupar los síntomas que tienen una misma causa. Pasa en dos lugares:

1. **En el NMS**, que ve trece alarmas del mismo puerto en el mismo segundo y las agrupa en una sola: «0/5/1, manzanas 7 y 8». Para eso necesita saber qué ONT cuelgan de qué puerto y de qué caja: lo sabe porque el inventario se lo dice.
2. **En la gestión de servicio**, que traduce esa alarma a servicios: pregunta al inventario qué servicios cuelgan de las dos cajas y obtiene la lista de los trece afectados. Con esa lista abre un **ticket padre** (*parent ticket*, el caso de la falla general) que tiene a los trece servicios como hijos.

*Diagrama: **El flujo «falla por alarma» del cable cortado, como diagrama de secuencia.** Participantes: la OLT-NORTE-1, el NMS, la gestión de servicio, el inventario, el sistema de tickets, el CRM, el centro de contacto, el cliente, el FSM, el técnico y la facturación. La OLT avisa a las 8:40 que trece ONT perdieron la señal (1); el NMS agrupa las alarmas (2); la gestión de servicio pregunta al inventario qué servicios cuelgan de las dos cajas (3) y abre el ticket padre con trece servicios (4). El CRM marca a los afectados (5) y el centro de contacto pone el aviso en el IVR (6). Héctor llama a las 9:00 (7) y Lucía suma su llamada al ticket padre (8). La cuadrilla va al tramo cortado (9 a 11); las ONT vuelven (12), la alarma se despeja (13), se cierran padre e hijos con la misma causa (14) y la facturación aplica los créditos que correspondan (15). A la derecha, tres fases: la red avisa, el cliente llama y reparar y cerrar.* ([ver el diagrama](https://aaramirez.github.io/arquitectura-de-sistemas-telco/14-de-falla-a-solucion.html#14-diagrama-5))

Con el ticket padre abierto pasan tres cosas que el cliente nota. El CRM marca a los trece clientes como afectados (paso 5), y cualquier agente que abra la ficha de uno de ellos ve la falla arriba de todo. El centro de contacto pone un mensaje en el **IVR** (*Interactive Voice Response*, respuesta de voz interactiva) para los números de esas manzanas, y los clientes reciben un **aviso proactivo** (*proactive notification*) por WhatsApp o en la app: «sabemos que no tienes servicio, estamos reparando» (paso 6). Y cuando Héctor llama igual, a las 9:00, Lucía no abre un caso nuevo: **vincula su llamada al ticket padre** (paso 8) y le dice lo que ya se sabe. La llamada dura poco más de cinco minutos y no genera una visita.

*Diagrama: **Correlación: de trece avisos a un ticket padre.** De izquierda a derecha. Trece avisos de la OLT, uno por ONT, todos del puerto 0/5/1 a las 8:40. El NMS los agrupa en una alarma usando la topología del inventario: puerto 0/5/1, cajas NAP-ACA-07 y NAP-ACA-08. La gestión de servicio pregunta qué servicios cuelgan de esas cajas y obtiene trece servicios. El sistema de tickets abre un ticket padre con trece hijos. Abajo, en gris, lo que pasaría sin correlación: trece tickets de alarma, más uno por cada llamada, y varias visitas a casas que estaban dentro del mismo corte.* ([ver el diagrama](https://aaramirez.github.io/arquitectura-de-sistemas-telco/14-de-falla-a-solucion.html#14-diagrama-6))

Mira las dos fallas en el mapa. Elige la puerta: llama como Carmen o corta el cable de las manzanas 7 y 8.

> **Laboratorio interactivo: El mapa de Fibra Ejemplo, flujo «falla»**
>
> Elige una puerta: «Llama como cliente» recorre el reclamo de Carmen y «Corta un tramo de fibra» recorre la alarma del cable de las manzanas 7 y 8. Avanza paso a paso y mira qué sistema se enciende y qué dato cruza cada flecha. Después apaga la gestión de servicio o el inventario y mira qué pasa con el ticket padre.
>

>
> Se usa en la página: https://aaramirez.github.io/arquitectura-de-sistemas-telco/14-de-falla-a-solucion.html#14-lab-1

## Resolver a distancia o enviar a campo: del ticket a la orden de trabajo del FSM

Con el diagnóstico en pantalla, el ticket tiene tres salidas, y elegir bien es lo que más dinero ahorra en todo el proceso. Una **visita técnica** (*truck roll*) cuesta un técnico, un vehículo y una cita que el cliente tiene que esperar; una solución remota cuesta minutos.

- **Resolver a distancia.** El equipo responde, la sesión está y la luz llega: el problema está arriba. Un canal de Wi-Fi saturado, una clave cambiada, un equipo que necesita reiniciarse. El ticket le pide al ACS el cambio y verifica el resultado. Si el cliente está suspendido, no hay falla: se pasa a cobranza.
- **Enviar a campo.** No hay señal óptica, o la potencia está fuera de rango (por debajo de −27 dBm, el límite de una ONT GPON clase B+). Nada de lo que está arriba puede funcionar: hace falta alguien que toque la fibra. El ticket pide una **orden de trabajo** (*work order*) al FSM (*Field Service Management*, gestión del servicio en campo) con la causa probable ya escrita: «sin señal en la ONT, revisar latiguillo y roseta». Así Jorge llega sabiendo qué buscar.
- **Sumar al ticket padre.** Si la casa está dentro de una falla masiva, ni remoto ni visita individual: la llamada se vincula y el cliente recibe el aviso de la reparación.

La orden de trabajo es de otro sistema, con otro dueño. El ticket es dueño del caso; el FSM es dueño de la visita: la cita, el técnico, la ruta, los materiales y lo que el técnico carga desde la app. Por eso la flecha entre los dos lleva una referencia: la orden guarda el número del ticket, y el ticket, el de la orden. Cuando Jorge cierra la visita en la app (paso 10), el FSM avisa con un evento (paso 11) y el ticket sigue su camino. El curso de [gestión de servicio en campo](https://aaramirez.github.io/gestion-de-servicio-en-campo/temario.html) trata la visita por dentro.

## Cerrar bien: el código de causa que vuelve al NMS, al CRM y a los indicadores

Un ticket que se cierra con «resuelto» no le enseña nada a nadie. Uno que se cierra con un **código de causa** (*root cause code*) sí: «latiguillo dañado en casa», «cable de distribución cortado por obra de terceros», «Wi-Fi saturado», «sin electricidad en casa». Ese código es un dato con dueño (el sistema de tickets) que tres sistemas consultan:

- **El CRM** lo guarda en la historia del cliente (paso 12 del reclamo, paso 14 de la alarma). La próxima vez que Carmen llame, el agente verá que ya hubo un latiguillo pisado y podrá preguntar primero por ahí.
- **El NMS** relaciona la causa con la alarma que la originó. Con el tiempo, eso permite saber qué alarmas suelen terminar en qué causas, y ordenarlas mejor.
- **El lago de datos y el BI** cuentan las causas por zona, por mes y por tipo. Si las «fibras dañadas en casa» suben en un barrio, quizás el problema es cómo se instalan los latiguillos; si los cortes por obra se repiten en la misma calle, quizás hay que cambiar la ruta.

*Diagrama: **El cierre que enseña.** En el centro, el ticket cerrado con su código de causa, «latiguillo dañado en casa», el tiempo hasta la solución y si hubo visita. Cuatro flechas discontinuas (eventos) salen de él: al CRM, que lo guarda en la historia de Carmen; al NMS, que lo asocia a la alarma; al lago de datos, que lo suma a los indicadores (fallas por causa, por zona, reparaciones al primer intento), y a la facturación, que decide si corresponde un crédito. Abajo, en gris, el mismo ticket cerrado como «resuelto», sin causa: ninguna flecha sale de él.* ([ver el diagrama](https://aaramirez.github.io/arquitectura-de-sistemas-telco/14-de-falla-a-solucion.html#14-diagrama-7))

## ¿Se descuenta? Créditos por caída y el aviso a la facturación

El último paso de los dos flujos (13 en el reclamo, 15 en la alarma) es un evento del ticket a la facturación: **crédito por caída (si pasa el umbral)**. El condicional importa. El ticket no decide si se descuenta: avisa cuánto duró la caída y a qué servicio afectó. La facturación, dueña de los cargos y los descuentos, aplica la regla del contrato.

Las reglas cambian según el cliente. Un plan residencial suele tener una regla simple, a veces exigida por el regulador: si la caída pasa de cierto número de horas seguidas, se descuenta la parte proporcional del abono. Un cliente empresa tiene un **SLA** (*Service Level Agreement*, acuerdo de nivel de servicio) escrito. La Farmacia Las Acacias, por ejemplo, tiene una disponibilidad prometida del 99,5 % y una reparación en 8 horas; si una caída rompe ese compromiso, el contrato fija un crédito escalonado en la factura siguiente. El curso de OSS explica cómo se calcula en [Gestión de servicio](https://aaramirez.github.io/oss/10-gestion-de-servicio.html).

Aquí importa la frontera: **desde cuándo cuenta la caída**. Si el ticket la cuenta desde la llamada del cliente, la caída de Héctor empieza a las 9:00; si la cuenta desde la alarma, a las 8:40. Para los trece afectados, la fuente correcta es la alarma: es la hora real. Por eso conviene que los hijos de un ticket padre hereden la hora de inicio del padre, y no la de cada llamada.

## Dónde se rompe: tickets duplicados, visitas a casas que estaban dentro de una falla masiva y cierres sin causa

**Tickets duplicados.** La alarma abre un ticket en el sistema de red y cada llamada abre otro en el de atención, porque los dos sistemas no comparten el identificador de servicio. Pasa cuando el NOC y atención tienen herramientas distintas que nadie conectó, o cuando una guarda la dirección y la otra el puerto. El síntoma es un tablero con treinta casos abiertos para un solo cable. Lo evita que la gestión de servicio publique la lista de afectados con identificadores de servicio y que el ticket de atención busque un padre antes de crear un caso.

**La visita a una casa que estaba dentro de una falla masiva.** El agente no ve la falla (el CRM no marcó al cliente, el paso 5 se cortó) y agenda una visita individual. El técnico llega, encuentra la ONT sin señal, revisa el latiguillo y no encuentra nada: el problema está en la calle. Es una visita perdida y un cliente que esperó en vano. Lo evita consultar siempre primero a la gestión de servicio (el paso 4 del reclamo), antes de diagnosticar la casa.

**El cierre sin causa.** El técnico arregló, el ticket se cerró con «resuelto» y nadie sabe qué pasó. Al mes siguiente nadie puede decir si las fallas fueron de casa, de calle o de equipo. Lo evita que el ticket no se pueda cerrar sin un código de causa de una lista corta, y que el FSM traiga la causa que encontró el técnico en el evento de cierre de la visita.

*Diagrama: **Tres cortes en la falla, antes y después.** Tres filas. Primera: tickets duplicados; la flecha de la gestión de servicio al sistema de tickets no lleva identificador de servicio y el tablero muestra treinta casos; la regla es buscar el ticket padre por identificador antes de crear un caso. Segunda: la visita a una casa dentro de una falla masiva; el evento del ticket al CRM que marca a los afectados no llega y el agente agenda una visita inútil; la regla es preguntar primero a la gestión de servicio. Tercera: el cierre sin causa; el evento de cierre del ticket al CRM sale sin código y nadie aprende; la regla es que el código de causa sea obligatorio para cerrar.* ([ver el diagrama](https://aaramirez.github.io/arquitectura-de-sistemas-telco/14-de-falla-a-solucion.html#14-diagrama-8))

> **Un caso real.** Un operador FTTH de la región notó que muchas visitas de reparación terminaban con el técnico escribiendo «sin falla en domicilio». Al cruzar esas visitas con las alarmas del mismo día, encontró que una parte importante eran casas que estaban dentro de un corte de calle ya conocido por el centro de operaciones, pero que el sistema de atención no mostraba. Conectó la alarma correlacionada con la ficha del cliente y obligó a la pantalla del agente a consultar primero si había una falla en la zona. Las visitas inútiles bajaron, las llamadas durante los cortes se acortaron y, por primera vez, el operador pudo medir cuántos clientes afectaba cada falla.

> **En la práctica.** Si trabajas en atención, lo primero que miras en la pantalla es si el cliente está dentro de una falla conocida, no la luz de su ONT. Si trabajas en el NOC, una alarma sin lista de afectados es una alarma a medias: o no afecta a nadie o el inventario de servicios está incompleto. Si trabajas en campo, la causa que cargas en la app al cerrar la visita es el dato que dice si mañana hay que volver. Y si trabajas en finanzas, la hora de inicio de una caída es una decisión de arquitectura: la alarma o la llamada cambian el crédito.

## ¿Qué sistema lo hace?

Las funciones de este capítulo, del catálogo común del curso. La estrella (★) es el dueño y el rombo (◇), quien consulta.

| Función | ★ Dueño | ◇ Consultan |
|---|---|---|
| Abrir un ticket por un reclamo | Tickets | CRM, centro de contacto |
| Saber qué clientes afecta una falla | Gestión de servicio | Tickets, CRM, centro de contacto |
| Abrir un ticket masivo y agrupar los reclamos | Tickets | Gestión de servicio, centro de contacto |
| Vincular una llamada a una falla masiva | Tickets | Centro de contacto, gestión de servicio |
| Avisar a los clientes de una falla en su zona | CRM | Gestión de servicio, centro de contacto |
| Cerrar un ticket con su código de causa | Tickets | CRM, NMS, BI e IA |
| Dar un crédito por caída del servicio | Facturación | Tickets |

### Pruébate

- **¿Qué dato tienen que compartir la alarma y el reclamo para encontrarse en el mismo ticket?**
  Respuesta: El identificador de servicio. El reclamo llega con el teléfono, que el CRM traduce a cliente y servicio; la alarma llega con el puerto, que la gestión de servicio traduce a servicios con el inventario.
- **¿Por qué el ticket consulta al gestor de OLT, a RADIUS y al ACS en paralelo y no uno detrás de otro?**
  Respuesta: Porque las tres preguntas no dependen entre sí. En paralelo, el agente espera solo la respuesta más lenta en lugar de la suma de todas.
- **¿Por qué la consulta a la gestión de servicio va antes que las demás?**
  Respuesta: Porque si la casa está dentro de una falla masiva, no tiene sentido diagnosticarla: la llamada se suma al ticket padre.
- **La ONT de un cliente recibe −28,9 dBm. ¿Se resuelve a distancia?**
  Respuesta: No. Está por debajo del límite de una ONT clase B+ (−27 dBm): hace falta una visita para revisar conectores, curvas o empalmes.
- **¿Quién decide si se descuenta una caída: el ticket o la facturación?**
  Respuesta: La facturación, dueña de los cargos y descuentos. El ticket solo avisa cuánto duró la caída y a qué servicio afectó.
- **¿Desde qué hora conviene contar la caída de Héctor, y por qué?**
  Respuesta: Desde la alarma de las 8:40 y no desde su llamada de las 9:00, porque es la hora real del corte. Los hijos del ticket padre heredan la hora del padre.

### Para investigar

*Estas preguntas no se responden en el capítulo: búscalas por tu cuenta.*

1. ¿Qué es el eTOM del TM Forum y dónde aparece *trouble-to-resolve* en su mapa de procesos?
   Pista: busca «eTOM Business Process Framework end-to-end processes».
2. ¿Qué técnicas usan los NMS para correlacionar alarmas además de la topología (por tiempo, por reglas, por aprendizaje automático)?
   Pista: busca «event correlation root cause analysis network».
3. ¿Qué dice la API abierta TMF621 sobre la relación entre un ticket y otros tickets?
   Pista: busca «TMF621 Trouble Ticket relatedEntity».
4. ¿Cómo funciona por dentro `asyncio` en Python y qué diferencia hay entre concurrencia y paralelismo?
   Pista: busca «asyncio event loop concurrency vs parallelism».
5. ¿Qué obliga la regulación de tu país sobre la compensación a los usuarios por interrupciones del servicio de Internet?
   Pista: busca en el sitio del regulador de telecomunicaciones «compensación por interrupción».

### Para saber más

- [«No tengo Internet»: el diagnóstico por capas, capítulo 42 de Cómo funciona un telco](https://aaramirez.github.io/telco/42-no-tengo-internet.html) · lectura
- [Gestión de servicio: ver la red con los ojos del cliente, del curso de OSS](https://aaramirez.github.io/oss/10-gestion-de-servicio.html) · lectura
- [La llamada de punta a punta, del curso de call center](https://aaramirez.github.io/call-center/02-la-llamada-de-punta-a-punta.html) · lectura
- [Documentación de asyncio en Python](https://docs.python.org/es/3/library/asyncio.html) · referencia

Lo que te llevas de este capítulo cabe en una frase: **una falla se resuelve más rápido cuando la alarma y el reclamo llegan al mismo ticket con el mismo identificador de servicio.**
