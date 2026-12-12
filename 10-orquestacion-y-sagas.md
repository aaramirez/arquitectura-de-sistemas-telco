---
titulo: "Un pedido que cruza seis sistemas: orquestación, sagas y órdenes atascadas"
curso: "Arquitectura de los sistemas de un telco: qué hace cada uno y cómo se hablan"
posicion: "Capítulo 10 de 20"
url: https://aaramirez.github.io/arquitectura-de-sistemas-telco/10-orquestacion-y-sagas.html
autor: "Alexander A. Ramírez M."
licencia: "CC BY-SA 4.0 (https://creativecommons.org/licenses/by-sa/4.0/deed.es)"
---

# Un pedido que cruza seis sistemas: orquestación, sagas y órdenes atascadas

*El alta de Carmen toca el inventario, el gestor de OLT, RADIUS y el ACS, y ninguno sabe deshacer lo que hizo otro. Este capítulo muestra cómo se coordina un proceso así sin una transacción que lo abarque todo: quién dirige, qué ve el cliente mientras tanto, cómo se deshace un paso, cómo se reintenta sin duplicar y qué pasa con las órdenes que se quedan a medias.*

> Versión en Markdown de la página, para leerla con un asistente de IA. Los laboratorios y diagramas interactivos están en https://aaramirez.github.io/arquitectura-de-sistemas-telco/10-orquestacion-y-sagas.html.

Imagina que el viernes a las 10:58 Jorge termina de instalar la ONT en la casa 214 de Las Acacias y la app del FSM avisa que la visita está hecha. El orquestador de **Fibra Ejemplo** se pone a trabajar con la orden de servicio `OS-77120`: confirma el puerto `0/5/3` en el inventario, le pide al gestor de OLT que autorice la ONT `EJMP0002D214` y después le pide a RADIUS que cree la cuenta de la línea con `PLAN-500`. RADIUS contesta con un error: esa línea ya tiene una cuenta, con otro plan.

En ese momento hay una ONT autorizada en la `OLT-NORTE-1` y un puerto marcado como ocupado en el inventario, para un servicio que no va a funcionar. Nadie apretó «deshacer», porque no hay un botón que deshaga a la vez cosas hechas en tres sistemas distintos, cada uno con su propia base de datos. **Silvana Ocampo**, la arquitecta, lo explica así en la reunión con **Fernando**: «Un banco, cuando mueve plata entre dos cuentas de su misma base, puede hacerlo todo o nada. Nosotros no: el alta cruza seis sistemas. Entonces tenemos que diseñar, para cada paso, cómo se deshace, y para cada orden que se queda a medias, quién la mira».

El capítulo 6 presentó al orquestador y el capítulo 9, las dos formas en que se hablan los sistemas. Este capítulo junta las dos cosas en el problema más delicado del mapa.

## La analogía de la mudanza

> **Imagínalo así.** Organizas una mudanza. El lunes reservas el ascensor del edificio nuevo para el sábado de 9 a 12, el martes contratas el camión y el miércoles pides el día libre en el trabajo. El viernes, la empresa del camión llama: se les rompió y no pueden ir. Nadie va a cancelar por ti el ascensor ni el día libre. Tienes que acordarte de qué reservaste, llamar uno por uno, en orden inverso, y pedir que lo anulen. Si te olvidas del ascensor, el sábado el edificio lo deja libre para nada y el portero te cobra la reserva. Y si en lugar de cancelar consigues otro camión, tienes que asegurarte de no terminar con dos camiones en la puerta.

La mudanza tiene todo lo que tiene un alta: varios pasos con varias empresas que no se conocen entre sí, cada una con su reserva; ninguna puede deshacer lo que hizo otra; alguien tiene que llevar la lista de lo hecho; cancelar es una acción nueva, no un «borrar»; y reintentar con otro proveedor puede duplicar cosas si no se tiene cuidado. Las secciones que siguen ponen nombre técnico a cada una de esas ideas.

## Orquestación y coreografía: un director o sistemas que reaccionan

Hay dos maneras de coordinar los cuatro pasos técnicos del alta.

**Orquestación** (*orchestration*). Un sistema, el **orquestador**, tiene la lista de pasos y el orden. Le pide a cada sistema su parte, por API, espera la respuesta y decide qué sigue: el siguiente paso, un reintento o deshacer. Los sistemas de activación no se conocen entre sí; solo conocen al orquestador. Es la forma que eligió Fibra Ejemplo para el alta, la mudanza y la baja, como se vio en el capítulo 6.

**Coreografía** (*choreography*). No hay director. Cada sistema escucha en el bus el aviso del anterior y publica el suyo: el inventario reserva el puerto y publica `puerto.reservado`; el gestor de OLT, suscrito a ese tema, autoriza la ONT y publica `ont.autorizada`; RADIUS escucha ese aviso, crea la cuenta y publica `cuenta.creada`; y así. El proceso existe, pero no está escrito en ningún lugar: es la suma de quién escucha qué.

*Diagrama: **Orquestación y coreografía, con los mismos cuatro pasos.** A la izquierda, el orquestador le pide a cada sistema su paso en orden (① a ④) y espera cada respuesta: un solo lugar sabe el orden. A la derecha, cada sistema escucha en el bus el aviso del anterior y publica el suyo (`puerto.reservado`, `ont.autorizada`, `cuenta.creada`, `equipo.configurado`): nadie tiene el dibujo completo. Debajo de cada panel, cuándo conviene y cuál es su riesgo.* ([ver el diagrama](https://aaramirez.github.io/arquitectura-de-sistemas-telco/10-orquestacion-y-sagas.html#10-diagrama-1))

¿Cuál conviene? La regla práctica de Silvana tiene dos partes:

- **Orquesta cuando importa el orden y hay que poder deshacer.** El alta es el caso típico: sin la OLT no tiene sentido crear la cuenta, y si RADIUS falla hay que saber exactamente qué deshacer. Con un orquestador, «en qué paso se quedó la orden de Carmen» se contesta mirando un solo sistema.
- **Coreografía cuando las reacciones son independientes.** Cuando el servicio de Carmen queda activo, el CRM actualiza su historia, la facturación abre la cuenta, el lago guarda una copia y la app le manda una notificación. Ninguno depende de los otros y a ninguno le importa el orden. Que cada uno escuche `servicio.activado` es más simple que poner un director para eso.

Los operadores reales combinan las dos: un orquestador para los pasos que tienen que ir en orden y eventos para avisar a los demás cuando termina. En el mercado hay motores de flujo genéricos que hacen de orquestador, como **Camunda** o **Temporal**, y plataformas de orquestación de red como **ONAP**; el curso [OSS, capítulo 7](https://aaramirez.github.io/oss/07-orquestacion.html) abre el orquestador por dentro.

## No hay transacción entre seis sistemas: la consistencia eventual

Dentro de una sola base de datos existe la **transacción** (*transaction*): un grupo de cambios que se aplica completo o no se aplica, sin estados intermedios visibles. Las bases de datos lo garantizan con las propiedades **ACID** (*Atomicity, Consistency, Isolation, Durability*: atomicidad, consistencia, aislamiento y durabilidad).

Entre el inventario, el gestor de OLT, RADIUS y el ACS no hay transacción posible. Cada uno tiene su base, su equipo y su ritmo, y algunos le hablan a un equipo de red que no sabe nada de transacciones (la OLT aplica la configuración y listo). Existieron protocolos para coordinar transacciones entre varias bases, como el **commit en dos fases** (*two-phase commit*), pero exigen que todos los participantes los soporten y que todos estén disponibles a la vez, y casi ningún sistema de un operador cumple eso.

Lo que queda es la **consistencia eventual** (*eventual consistency*): durante un rato, los sistemas no están de acuerdo entre sí, y si no hay más cambios, terminan coincidiendo. No es un defecto que haya que esconder, sino un hecho que hay que diseñar: cuánto dura ese rato, qué ve cada persona mientras tanto y qué pasa si nunca terminan de coincidir.

*Diagrama: **Lo que cree cada sistema durante el alta de Carmen.** Siete filas (la app de Carmen, el pedido, órdenes, el gestor de OLT, RADIUS, la facturación y el CRM) y seis momentos, del miércoles en que se crea el pedido al viernes a las 11:05. En la columna de las 11:04 Carmen ya navega, pero su app todavía dice «activando» y la facturación y el CRM no lo saben: es la ventana de inconsistencia, en color cálido. Un minuto después, cuando leen el aviso `servicio.activado`, todos coinciden.* ([ver el diagrama](https://aaramirez.github.io/arquitectura-de-sistemas-telco/10-orquestacion-y-sagas.html#10-diagrama-2))

Para la clienta, lo importante es que lo que ve tenga sentido. Por eso los estados que muestra la app (pedido recibido, instalación agendada, activando, activo) salen del **pedido**, el dueño del estado comercial, y no de cada sistema técnico. Y por eso Lucía, en Contacto Uno, no debe decir «ya está activo» mirando solo RADIUS: el pedido es la versión que la empresa le promete al cliente. La ventana dura segundos cuando todo funciona; el problema es cuando dura días, y de eso se ocupan las dos últimas secciones.

## Sagas y compensaciones: deshacer la ONT autorizada cuando falla RADIUS

Una **saga** (*saga*) es un proceso largo dividido en pasos, cada uno con su propia transacción local en su propio sistema, y cada uno con una **compensación** (*compensating action*): la acción que deshace su efecto si un paso posterior falla. El nombre viene de un artículo de bases de datos de 1987 y se volvió el patrón estándar para coordinar sistemas que no comparten base.

La saga del alta en Fibra Ejemplo tiene cuatro pasos técnicos, como en la ficha del orquestador del capítulo 6:

| Paso | Sistema | Hacer | Compensación |
|---|---|---|---|
| 1 | Inventario | reservar el puerto 6 de `NAP-ACA-14` (`0/5/3`, ONT 5) | liberar la reserva |
| 2 | Gestor de OLT | autorizar `EJMP0002D214` en `0/5/3/5` con `acceso-500-250` | desautorizar la ONT |
| 3 | RADIUS | crear la cuenta `OLT-NORTE-1 xpon 0/5/3:5` con `PLAN-500` | borrar la cuenta |
| 4 | ACS | aplicar el perfil `hogar-500-voz` | volver el equipo a la configuración de fábrica |

Tres ideas hacen que una saga funcione. La primera: **se compensa al revés**. Si falla RADIUS, primero se desautoriza la ONT y después se libera el puerto, en el orden inverso al que se hicieron, igual que en la mudanza. La segunda: **solo se compensa lo que se hizo**. El ACS nunca recibió nada, así que no hay nada que deshacer en él. La tercera: **compensar no es borrar la historia**. El inventario no hace como si la reserva nunca hubiera existido: registra que se reservó y que se liberó, con la hora y la orden. Eso es lo que después permite entender qué pasó.

*Diagrama: **La saga del alta, con falla en RADIUS.** Seis participantes: orquestador, inventario, gestor de OLT, RADIUS, ACS y la bandeja de excepciones. Hacia adelante, el orquestador pide reservar el puerto (① y ②), autorizar la ONT (③ y ④) y crear la cuenta (⑤); RADIUS responde con un error (⑥). Debajo de la línea punteada, las compensaciones en color cálido y al revés: desautorizar la ONT (⑦ y ⑧) y liberar el puerto (⑨ y ⑩). Al final (⑪), un evento deja la orden en la bandeja como «fallida y compensada». El ACS nunca recibió nada.* ([ver el diagrama](https://aaramirez.github.io/arquitectura-de-sistemas-telco/10-orquestacion-y-sagas.html#10-diagrama-3))

No todo se puede compensar de verdad. Una notificación enviada a Carmen («¡tu servicio está activo!») no se puede «desenviar»: su compensación es otra notificación que explique. Un cobro no se borra: se compensa con una nota de crédito. Por eso los pasos que no se pueden deshacer, como avisar al cliente o cobrar, van **al final** de la saga, cuando ya no queda nada que pueda fallar.

Con un orquestador, la lista de lo hecho está en un solo lugar y compensar es recorrerla al revés. Con coreografía, cada sistema tiene que escuchar los avisos de falla de los que vienen después y saber deshacer lo suyo; funciona, pero nadie tiene la lista. Compáralo en el laboratorio.

> **Laboratorio interactivo: Alta con falla**
>
> Elige qué paso falla (el gestor de OLT, RADIUS o el ACS) y avanza mensaje por mensaje sobre el mapa de Fibra Ejemplo. Mira las fichas de abajo: qué quedó hecho, qué falló y qué se deshizo. Después cambia a coordinación coreografiada y repite: fíjate en quién sabe, en cada momento, qué falta deshacer.
>
> Se usa en la página: https://aaramirez.github.io/arquitectura-de-sistemas-telco/10-orquestacion-y-sagas.html#10-lab-1

## Idempotencia: reintentar sin crear dos servicios ni cobrar dos veces

Entre sistemas, la pregunta más incómoda es «¿llegó o no llegó?». Carmen pulsa «Contratar», la pasarela de APIs manda su pedido y la respuesta no vuelve: se cortó la red, venció el tiempo de espera. ¿El sistema de pedidos lo creó y se perdió la respuesta, o nunca lo recibió? La pasarela no puede saberlo, así que hace lo único razonable: **reintenta**. Y si el pedido sí se había creado, ahora hay dos.

La solución se llama **idempotencia** (*idempotency*): una operación es idempotente si hacerla dos veces deja todo igual que hacerla una. Hay dos maneras de lograrla, y Fibra Ejemplo usa las dos:

- **Una clave de idempotencia** (*idempotency key*). El que pide manda un identificador único de *esa intención*, por ejemplo `Idempotency-Key: PC-48213`. El que recibe guarda la clave junto con la respuesta que dio. Si la misma clave llega otra vez, devuelve la misma respuesta sin hacer nada nuevo.
- **Pedir el estado final, no la acción.** «Que la ONT `EJMP0002D214` quede autorizada en `0/5/3/5`» es idempotente por naturaleza: si ya lo está, no pasa nada. «Agrega una ONT» no lo es. El curso [Gestores de OLT, capítulo 10](https://aaramirez.github.io/gestores-de-olt/10-tareas-idempotentes.html) muestra cómo se escribe así cada tarea contra la OLT.

*Diagrama: **El mismo pedido enviado tres veces.** En los dos paneles, las dos primeras respuestas se pierden (las cruces) y la pasarela reintenta. A la izquierda, sin clave: cada intento crea un pedido nuevo y quedan tres pedidos, tres órdenes y tres cargos de instalación. A la derecha, con la clave `PC-48213`: el primer intento crea el pedido y los otros dos reciben la misma respuesta sin crear nada.* ([ver el diagrama](https://aaramirez.github.io/arquitectura-de-sistemas-telco/10-orquestacion-y-sagas.html#10-diagrama-4))

La idempotencia no es un detalle del programador: es lo que permite que todo lo demás funcione. El bus entrega cada aviso «al menos una vez», como se vio en el capítulo 9, así que cada consumidor puede recibir un aviso repetido. La saga reintenta los pasos que no respondieron. La bandeja de excepciones permite a una persona reintentar a mano. Sin idempotencia, cada uno de esos reintentos es un riesgo de duplicar un servicio o un cargo.

> **Laboratorio interactivo: Repetir sin duplicar**
>
> Envía el pedido de Carmen y reenvíalo tres veces, como haría la pasarela de APIs cuando no recibe respuesta. Cuenta los pedidos, las órdenes y los cargos que quedan. Mueve cuántas respuestas se pierden en la red. Después activa la clave de idempotencia, empieza de cero y repite.
>
> Se usa en la página: https://aaramirez.github.io/arquitectura-de-sistemas-telco/10-orquestacion-y-sagas.html#10-lab-2

## El outbox: guardar y avisar sin perder el evento

Hay un momento delicado en cada sistema que publica eventos. El gestor de órdenes termina el alta y tiene que hacer dos cosas: guardar en su base que la orden `OS-77120` está activa y publicar `servicio.activado` en el bus. Son dos sistemas distintos (su base y el bus) y, de nuevo, no hay transacción entre ellos. Si el proceso se cae justo entre las dos, la base dice «activa» y nadie se entera: Carmen navega, la facturación no cobra y el CRM sigue diciendo «en curso». Si lo hace al revés, avisa primero y se cae antes de guardar, el resto del mapa cree algo que el gestor de órdenes no sabe. A este problema se le dice la **doble escritura** (*dual write*).

El patrón **outbox** (*transactional outbox*, bandeja de salida transaccional) lo resuelve con una idea simple: en la misma transacción de la base, junto con el cambio de estado, se guarda una fila en una tabla de «mensajes por enviar». Las dos cosas quedan juntas o no queda ninguna. Después, un proceso **repartidor** (*relay*) lee esa tabla y publica en el bus lo que esté pendiente, marcándolo como enviado. Si el repartidor se cae a la mitad, al volver publica otra vez lo que no alcanzó a marcar. El aviso puede llegar dos veces, nunca cero, y para eso está la idempotencia de la sección anterior: cada mensaje sale con un identificador fijo y el que lo recibe reconoce el repetido.

*Diagrama: **El outbox, antes y después.** A la izquierda, guardar y avisar por separado: el gestor de órdenes guarda que la orden está activa (①) y publica (②); si se cae entre los dos, nadie se entera. A la derecha, con outbox: en una sola transacción se guardan el estado y una fila en la tabla de salida (①), y un repartidor la publica en el bus con un id fijo (②). Si se cae, al volver publica lo pendiente.* ([ver el diagrama](https://aaramirez.github.io/arquitectura-de-sistemas-telco/10-orquestacion-y-sagas.html#10-diagrama-5))

Muchos buses ofrecen además una variante que lee directamente el registro de cambios de la base de datos, la **captura de cambios** (*change data capture*, CDC). La idea es la misma: el aviso sale de lo que de verdad quedó guardado.

## Fallout: órdenes atascadas, la bandeja de excepciones y quién las resuelve

Por bien diseñada que esté una saga, siempre hay órdenes que no terminan solas. RADIUS rechaza la cuenta, el ACS no contesta durante horas, la serie de la ONT cargada en la app no coincide con la instalada. En la jerga de los operadores, eso es el ***fallout***: las órdenes que se salen del camino automático y necesitan a una persona. Un operador mediano tiene decenas por día, y cada una es un cliente esperando.

El diseño del fallout tiene tres piezas:

- **Un plazo por paso.** El orquestador no espera para siempre: si un sistema no contesta en el tiempo acordado, la orden pasa a **atascada**. El comando no se pierde, sigue esperando en el bus, y si el sistema vuelve, la orden sigue sola.
- **Una bandeja de excepciones.** Un solo lugar donde aparecen las órdenes atascadas y fallidas, cada una con su paso, su sistema, su causa y desde cuándo está ahí. En Fibra Ejemplo la lleva el gestor de órdenes (es su función del catálogo: «atender las órdenes atascadas»), alimentada por el evento `orden.excepcion` que publica el orquestador.
- **Un dueño para cada tipo de excepción.** No todas las resuelve la misma persona, y una bandeja sin dueños es una lista que crece.

*Diagrama: **Los estados de una orden de alta.** Arriba, el camino feliz: recibida, en curso y completada. Desde en curso, si un sistema no contesta en el plazo, la orden pasa a atascada, y vuelve cuando el sistema responde o alguien reintenta. Si un paso falla, o si la bandeja pide compensar, pasa a compensando, y de ahí a fallida y compensada o, si algo no se pudo deshacer, a compensación atascada. Los tres estados con borde cálido son los que aparecen en la bandeja.* ([ver el diagrama](https://aaramirez.github.io/arquitectura-de-sistemas-telco/10-orquestacion-y-sagas.html#10-diagrama-6))

Para cada orden de la bandeja, la decisión sigue unas pocas preguntas, en este orden:

*Diagrama: **Qué hacer con una orden de la bandeja.** La orden llega con su paso, su sistema y su causa. ¿El sistema está caído o lento? Esperar o reintentar con la misma clave (lo hace la mesa de órdenes). ¿Falta o está mal un dato, como la dirección, la serie o el plan? Corregirlo en el sistema dueño y reintentar (el área dueña del dato). ¿El paso no se puede hacer, porque no hay puerto o el cliente canceló? Compensar y avisar al cliente (atención). ¿No se sabe? Escalar al equipo del sistema, con la traza.* ([ver el diagrama](https://aaramirez.github.io/arquitectura-de-sistemas-telco/10-orquestacion-y-sagas.html#10-diagrama-7))

Fíjate en la segunda pregunta: el dato se corrige **en su dueño**. Si la serie está mal, se corrige en el FSM, donde la cargó el técnico, y no a mano en el gestor de OLT; si no, el inventario y el gestor quedan diciendo cosas distintas, el problema del capítulo 2. Y fíjate en la última: escalar sirve si va con el identificador de correlación de la orden, que permite seguirla por todos los sistemas, como se vio en el capítulo 8.

> **Laboratorio interactivo: La bandeja de fallout**
>
> Seis órdenes de alta llegaron a la bandeja de excepciones. Para cada una, lee el paso, el sistema y el síntoma, y decide: reintentar, corregir el dato y reintentar, compensar y avisar, o escalar. Después revisa y lee por qué.
>
> Seis órdenes de alta llegaron a la bandeja de excepciones de Fibra Ejemplo. Para cada una, lee el paso, el sistema y el síntoma, y elige qué hacer. Después aprieta «Revisar».
>
> Se usa en la página: https://aaramirez.github.io/arquitectura-de-sistemas-telco/10-orquestacion-y-sagas.html#10-lab-3

### Práctica (en la terminal): Una saga de alta con compensaciones sobre el bus

Vas a correr, sobre el bus mínimo del capítulo 9, un orquestador que ejecuta la saga de alta de Carmen en cuatro pasos, los cuatro sistemas simulados que los cumplen y una bandeja de excepciones. Primero todo bien, después con RADIUS rechazando el alta y al final con el ACS apagado a mitad de camino. Necesitas Python 3.8 o más nuevo y el [código del curso](https://aaramirez.github.io/arquitectura-de-sistemas-telco/arquitectura-ejemplo.zip) (si hiciste la práctica del capítulo 9, ya lo tienes).

```
# Windows
cd arquitectura-ejemplo/cap10
python demo.py

# macOS y Linux
cd arquitectura-ejemplo/cap10
python3 demo.py
```

1. `demo.py` corre tres escenarios, cada uno desde cero, con el orquestador y los sistemas como procesos separados. Lee la salida del segundo (RADIUS rechaza) y del tercero (el ACS apagado).
2. Repite el tercero a mano con tres terminales en la carpeta `cap10`. En la primera, `python saga.py correr`; en la segunda, `python participantes.py --sin acs`; en la tercera, `python saga.py alta` (en macOS y Linux, `python3`).
3. Espera unos diez segundos y, en la tercera terminal, mira `python bandeja.py`, `python bandeja.py recursos` y `python ../bus/bus.py estado`.
4. Prueba `python bandeja.py reintentar OS-77120` con el ACS todavía apagado. Después enciende el ACS con `python participantes.py --solo acs` y mira la terminal del orquestador. Termina con `python bandeja.py historia OS-77120`.

**Qué observar:** con RADIUS rechazando, el orquestador deshace al revés (primero la OLT, después el puerto) y no toca el ACS, que nunca hizo nada; `recursos` muestra que no quedó nada a medias, y la orden queda en la bandeja como «fallida y compensada». Con el ACS apagado, la orden queda «atascada» en el paso 4, con la OLT, RADIUS y el puerto hechos, y `estado` muestra el comando esperando en `acs.comandos`. El reintento manda la misma clave (`OS-77120:4:hacer`): cuando el ACS vuelve, lo hace una sola vez y contesta lo mismo al repetido. La orden sale sola de la bandeja, porque el comando nunca se perdió.

## La mecánica está en Backend y APIs

Este capítulo explicó *por qué* existen la saga, la compensación, la clave de idempotencia y el outbox, y *dónde* van en el mapa. Cómo se programan (el receptor idempotente, el repartidor del outbox, los reintentos con espera creciente, las colas de mensajes muertos) es materia del curso [Backend y APIs](https://aaramirez.github.io/backend/temario.html), capítulo 21, «Patrones de integración empresarial». El orquestador por dentro está en [OSS, capítulo 7](https://aaramirez.github.io/oss/07-orquestacion.html), y la versión para todo el libro, en [Cómo funciona un telco, capítulo 38](https://aaramirez.github.io/telco/38-el-orquestador.html).

> **Un caso real.** Un operador FTTH de la región medía la calidad de sus altas por el número de órdenes completadas, y el número era bueno. Lo que no medía era cuántas órdenes había en estados intermedios: cuando un área nueva miró, encontró varios cientos de órdenes «activando» con más de una semana, la mayoría con la ONT autorizada y sin cuenta en RADIUS, de clientes que habían llamado, desistido y contratado de nuevo. Cada uno había dejado un puerto ocupado y una ONT autorizada. El arreglo no fue técnico al principio: fue nombrar un dueño para la bandeja, ponerle un plazo a cada paso y revisar la bandeja cada mañana. Después vinieron las compensaciones automáticas para los casos que se repetían.

> **En la práctica.** Si trabajas en atención y un cliente dice «el técnico vino pero no tengo servicio», pregunta en qué paso está su orden: si está atascada, no hace falta otra visita, sino que alguien resuelva la bandeja. Si trabajas en campo, la serie y la potencia que cargas en la app son los datos que más órdenes atascan: un dígito mal escrito frena el paso 2. Si trabajas en sistemas, para cada paso nuevo que agregues a una saga responde tres preguntas antes de escribir código: cómo se deshace, con qué clave se reintenta y quién mira la orden si se atasca.

## ¿Qué sistema lo hace?

Las funciones de este capítulo, del catálogo común del curso.

| Función | ★ Dueño | ◇ Consultan |
|---|---|---|
| Saber en qué paso técnico se quedó una instalación | Orquestador | Órdenes, observabilidad |
| Reintentar un paso que falló | Orquestador | Órdenes |
| Deshacer los pasos de un alta que falló | Orquestador | Órdenes, inventario |
| Desautorizar la ONT cuando falla la cuenta RADIUS | Orquestador | Gestor de OLT, RADIUS |
| Atender las órdenes atascadas | Órdenes | Orquestador, observabilidad |
| No cobrar dos veces el mismo pedido | Facturación | Pedido |

Lo que te llevas de este capítulo es que **entre sistemas no hay deshacer automático: cada paso necesita su compensación, cada mensaje su clave y cada orden atascada un dueño**. Con esas tres cosas, un alta que cruza seis sistemas puede fallar en cualquier punto sin dejar recursos ocupados, cargos duplicados ni clientes olvidados. El capítulo siguiente sube un nivel: el idioma común con el que la industria nombra estos sistemas y sus contratos.

### Pruébate

- **¿Por qué el alta de Carmen no se puede hacer en una sola transacción?**
  Respuesta: Porque cruza varios sistemas, cada uno con su propia base y algunos hablando con equipos de red; no hay una base común que pueda aplicar todo o nada.
- **RADIUS falla en el paso 3. ¿Qué se compensa, en qué orden y qué no se toca?**
  Respuesta: Se desautoriza la ONT en el gestor de OLT y después se libera el puerto en el inventario, al revés del orden en que se hicieron. El ACS no se toca, porque nunca hizo nada.
- **¿Cuándo conviene coreografía en lugar de orquestación?**
  Respuesta: Cuando las reacciones son independientes y no importa su orden, como avisar al CRM, a la facturación y al lago que el servicio quedó activo.
- **¿Qué hace un sistema que recibe por segunda vez un pedido con la misma clave de idempotencia?**
  Respuesta: Devuelve la misma respuesta que la primera vez y no crea nada nuevo.
- **¿Qué problema resuelve el outbox?**
  Respuesta: El de guardar un cambio y publicar su evento sin poder hacer las dos cosas en una transacción: si el proceso se cae entre las dos, el aviso se pierde. Con el outbox, el aviso queda guardado junto con el cambio y se publica después.
- **La serie de la ONT de una orden atascada está mal escrita. ¿Dónde se corrige y por qué?**
  Respuesta: En el FSM, donde la cargó el técnico, que es el dueño de ese dato en la instalación; corregirla a mano en otro sistema deja dos versiones distintas.

### Para investigar

*Estas preguntas no se responden en el capítulo: búscalas por tu cuenta.*

1. ¿Qué decía el artículo «Sagas» de Héctor García-Molina y Kenneth Salem (1987) y para qué tipo de transacciones lo escribieron?
   Pista: busca «Garcia-Molina Salem Sagas 1987».
2. ¿Qué es el teorema CAP y qué dice sobre la consistencia y la disponibilidad cuando la red se corta?
   Pista: busca «CAP theorem Brewer».
3. ¿Cómo funciona un reintento con espera exponencial y fluctuación (*exponential backoff with jitter*) y por qué evita saturar al sistema que se recupera?
   Pista: busca «exponential backoff and jitter».
4. ¿Qué es la captura de cambios (CDC) y cómo lee una herramienta como Debezium el registro de una base de datos?
   Pista: busca «Debezium change data capture».
5. ¿Qué es un BPMN y por qué los motores de flujo lo usan para dibujar los pasos de una saga?
   Pista: busca «BPMN 2.0 notación».

### Para saber más

- [Orquestación: el director que coordina los sistemas, capítulo 7 del curso OSS](https://aaramirez.github.io/oss/07-orquestacion.html) · lectura
- [Tareas idempotentes, transacciones y vuelta atrás, capítulo 10 de Gestores de OLT](https://aaramirez.github.io/gestores-de-olt/10-tareas-idempotentes.html) · lectura
- [El patrón saga (Microsoft, en español)](https://learn.microsoft.com/es-es/azure/architecture/patterns/saga) · referencia
- [El patrón saga (microservices.io, inglés)](https://microservices.io/patterns/data/saga.html) · referencia
- [El patrón outbox transaccional (microservices.io, inglés)](https://microservices.io/patterns/data/transactional-outbox.html) · referencia
