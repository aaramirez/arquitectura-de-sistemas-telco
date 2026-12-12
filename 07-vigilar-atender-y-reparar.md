---
titulo: "Vigilar, atender y reparar: NMS, tickets, gestión de servicio y técnicos en campo"
curso: "Arquitectura de los sistemas de un telco: qué hace cada uno y cómo se hablan"
posicion: "Capítulo 07 de 20"
url: https://aaramirez.github.io/arquitectura-de-sistemas-telco/07-vigilar-atender-y-reparar.html
autor: "Alexander A. Ramírez M."
licencia: "CC BY-SA 4.0 (https://creativecommons.org/licenses/by-sa/4.0/deed.es)"
---

# Vigilar, atender y reparar: NMS, tickets, gestión de servicio y técnicos en campo

*Cuando algo se rompe, cuatro sistemas se reparten el trabajo: uno vigila la red, otro ordena la atención, otro traduce la falla de un equipo en clientes afectados y otro manda al técnico. Este capítulo presenta a los cuatro, muestra cómo los sistemas de activación se vuelven sensores y separa tres cosas que todos confunden: el ticket, la orden de trabajo y la orden de servicio.*

> Versión en Markdown de la página, para leerla con un asistente de IA. Los laboratorios y diagramas interactivos están en https://aaramirez.github.io/arquitectura-de-sistemas-telco/07-vigilar-atender-y-reparar.html.

Lunes, 8:40 de la mañana. Una obra en la calle corta el cable de distribución que lleva la fibra a las manzanas 7 y 8 de Las Acacias. En ese instante, trece ONT dejan de recibir luz y la `OLT-NORTE-1` lo nota en su puerto `0/5/1`. A las 9:00, Héctor Salinas, de la casa 118, llama a Contacto Uno: no tiene Internet. Lucía lo atiende y, antes de que él termine de explicar, ve en su pantalla que hay una falla masiva en su zona, que ya hay una cuadrilla asignada y que no hace falta mandarle un técnico a su casa.

Que Lucía lo sepa en veinte minutos no es suerte. Es el trabajo de cuatro sistemas que el mapa de Fibra Ejemplo enciende en este capítulo: el **NMS** vigila la red, la **gestión de servicio** traduce la falla de un puerto en clientes afectados, el **sistema de tickets** ordena la atención y el **FSM** manda a la cuadrilla. Cada uno tiene su dueño y su dato, y el capítulo cierra con lo que los une.

*Diagrama: **El mapa de Fibra Ejemplo, versión 6.** Encendidos, en la fila de abajo de la operación, el sistema de tickets, la gestión de servicio y el NMS; en la de arriba, el FSM; entre las personas, el técnico; y en la red, la `OLT-NORTE-1`. Las flechas numeradas siguen la falla de Héctor: ① la OLT avisa al NMS (evento), ② el NMS pasa una alarma correlacionada a la gestión de servicio, ③ la gestión de servicio abre un ticket masivo, ④ el ticket pide una orden de trabajo al FSM y ⑤ el FSM despacha a la cuadrilla. Con rombo, los sistemas del capítulo 6 que ahora hacen de sensores: gestor de OLT, ACS y RADIUS.* ([ver el diagrama](https://aaramirez.github.io/arquitectura-de-sistemas-telco/07-vigilar-atender-y-reparar.html#07-diagrama-1))

## La analogía del edificio

> **Imagínalo así.** Piensa en un edificio de oficinas. En cada piso hay detectores de humo y sensores en los ascensores, y todos avisan a un tablero en la conserjería. Cuando alguien llama porque el aire acondicionado no enfría, el conserje anota el reclamo en su libro, con la hora y el piso; si ya sabe que la máquina del techo está parada, no anota diez reclamos distintos: anota uno y le suma las llamadas. El conserje no repara nada: le pasa el trabajo a la cuadrilla de mantenimiento, que tiene su propia agenda, sus herramientas y su lista de visitas. Y para saber a quién avisar cuando se corta el agua en la columna B, el conserje tiene un plano que dice qué oficinas cuelgan de cada cañería.

Los detectores y su tablero son el **NMS**. El libro del conserje es el **sistema de tickets**. El plano de las cañerías con sus oficinas es la **gestión de servicio**. La cuadrilla con su agenda es el **FSM**. Y la regla que cuenta la analogía es la del capítulo: vigilar, atender y reparar son tres trabajos distintos, con tres dueños distintos.

*Diagrama: **Las cuatro fichas, lado a lado.** Una columna por sistema y una fila por cada parte de la ficha. En «Qué no hace» se ve la cadena: el NMS no sabe qué cliente está detrás de cada puerto, la gestión de servicio no recoge alarmas, el sistema de tickets no vigila ni manda técnicos, y el FSM no abre tickets. Cada uno recibe el trabajo del anterior. En «★ Dueño de», cuatro datos distintos: alarmas, impacto, tickets y órdenes de trabajo.* ([ver el diagrama](https://aaramirez.github.io/arquitectura-de-sistemas-telco/07-vigilar-atender-y-reparar.html#07-diagrama-2))

## Ficha del NMS

El **NMS** (*Network Management System*, sistema de gestión de red) es el tablero de los detectores. Vigila unos 250 equipos de Fibra Ejemplo: las OLT, los BNG, los routers de agregación y del core, y los servidores de la red. Las ONT de las casas no las vigila una por una: las ve a través de su OLT, que avisa cuando una ONT pierde la señal.

Hace cuatro cosas. **Descubre** los equipos de la red y los dibuja. **Recoge métricas** cada pocos minutos, como el tráfico de un enlace, la temperatura de una tarjeta o la cantidad de ONT en línea en cada puerto, casi siempre por **SNMP** (*Simple Network Management Protocol*, protocolo simple de gestión de red) o por telemetría. **Recibe alarmas**, los avisos que los equipos mandan por su cuenta cuando algo cambia, como las trece ONT sin señal del puerto `0/5/1`. Y **mide** la disponibilidad de la red para los informes del mes.

Su trabajo más valioso es el menos visible: **correlacionar**. Trece avisos de «ONT sin señal» en el mismo puerto y en el mismo segundo no son trece problemas, son uno: algo pasó aguas arriba de esas trece casas. El NMS los agrupa en una sola alarma, «puerto `0/5/1`, manzanas 7 y 8», y eso es lo que pasa al resto del mapa. Sin esa correlación, el NOC (*Network Operations Center*, centro de operaciones de red) de Daniela y Beatriz vería un muro de avisos.

- **Qué hace:** descubre equipos, recoge métricas y alarmas, muestra el estado de la red y mide la disponibilidad y el tráfico.
- **Qué no hace:** no sabe qué cliente está detrás de cada puerto (eso se lo pregunta la gestión de servicio al inventario) y no configura servicios.
- **★ Dueño de:** las alarmas y los eventos de red, y las métricas de rendimiento.
- **Con quién habla:** las OLT y los BNG, el gestor de OLT, la gestión de servicio, el sistema de tickets y el lago de datos, que guarda la historia de las métricas.
- **Quién lo usa:** el NOC (Daniela en el turno de noche, Beatriz como jefa de turno) e ingeniería (Rodrigo, el ingeniero de guardia).
- **Ejemplos del mercado:** Zabbix, LibreNMS y Prometheus.
- **A fondo en:** el curso [NMS](https://aaramirez.github.io/nms/temario.html) y, para el día a día del NOC, [El NOC, capítulo 31 de Cómo funciona un telco](https://aaramirez.github.io/telco/31-el-noc.html).

Una frontera que conviene fijar: el NMS vigila **la red**. Las aplicaciones (el CRM, la facturación, el propio orquestador) las vigila otro sistema, la observabilidad, que entra en el capítulo 8.

## Ficha del sistema de tickets

El **sistema de tickets** (*trouble ticketing*, gestión de incidencias) es el libro del conserje. Un **ticket** es el registro de un problema: quién lo reportó o quién lo detectó, qué servicio afecta, qué se hizo, quién lo tiene ahora y cuándo se resolvió. Fibra Ejemplo tiene dos clases de tickets en el mismo sistema: los **de cliente**, que nacen de una llamada o un mensaje, como el de Carmen cuando su ONT se apaga, y los **de red**, que nacen de una alarma, como el de las manzanas 7 y 8.

Tres ideas organizan el trabajo con tickets:

- **Niveles.** El primer nivel es atención (Lucía en Contacto Uno), que resuelve lo que se puede por teléfono. Si no alcanza, el ticket pasa al segundo nivel, soporte técnico, y de ahí al NOC o a ingeniería.
- **El ticket masivo.** Cuando una falla afecta a muchos clientes, se abre un ticket **padre** con la lista de servicios afectados, y cada reclamo que llega se vincula como **hijo**. Al cerrar el padre, se cierran los hijos con la misma causa. La llamada de Héctor no abrió otra visita: se sumó al padre.
- **El SLA.** Un **SLA** (*Service Level Agreement*, acuerdo de nivel de servicio) es el compromiso de tiempo con un cliente. La Farmacia Las Acacias tiene una disponibilidad del 99,5 % y una reparación en 8 horas, y el Colegio Los Álamos, 99,9 % y 4 horas. El sistema de tickets mide el reloj de cada ticket contra ese compromiso.

Todo ticket se cierra con un **código de causa** (*root cause code*): «latiguillo dañado en la casa», «cable de distribución cortado», «ONT defectuosa». Parece un detalle administrativo, pero es el dato que después dice dónde se gastan las visitas y qué conviene arreglar primero. Como la orden de servicio del capítulo 6, el ticket también tiene un contrato público del TM Forum, y vale la pena mirarlo.

### Práctica (en la terminal): Lee el contrato de un ticket

Vas a usar el mismo programa `contrato.py` del capítulo 6 (está en la carpeta `cap06` del [código del curso](https://aaramirez.github.io/arquitectura-de-sistemas-telco/arquitectura-ejemplo.zip); si no lo tienes, cópialo de ese capítulo) con la especificación pública de la Open API TMF621 *Trouble Ticket*, versión 4.0.0, del repositorio del TM Forum en GitHub.

```
# Windows
python contrato.py https://raw.githubusercontent.com/tmforum-apis/TMF621_TroubleTicket/main/TMF621-TroubleTicket-v4.0.0.swagger.json

# macOS y Linux
python3 contrato.py https://raw.githubusercontent.com/tmforum-apis/TMF621_TroubleTicket/main/TMF621-TroubleTicket-v4.0.0.swagger.json
```

1. Busca la lista `TroubleTicketStatusType` y compárala con los estados de la orden de servicio que viste en el capítulo 6.
2. Busca entre las rutas los avisos que empiezan con `/listener/`.
3. Abre el archivo en el navegador y busca el campo `troubleTicketRelationship`.

**Qué observar:** el ticket tiene ocho estados, y dos de ellos no existen en la orden de servicio: `resolved` (resuelto) y `closed` (cerrado). La diferencia es la del capítulo: un ticket se **resuelve** cuando el servicio vuelve y se **cierra** cuando se confirma y queda registrada la causa. Entre los avisos aparece `troubleTicketResolvedEvent`, el que escucha el CRM para escribir en la historia del cliente. Y `troubleTicketRelationship` es el campo que permite unir un ticket hijo con su padre, como la llamada de Héctor con la falla de las manzanas 7 y 8. El contrato no dice cómo se diagnostica ni quién repara: eso queda para los otros sistemas.

- **Qué hace:** abre y sigue tickets, agrupa reclamos bajo un ticket masivo, mide el SLA y guarda la causa del cierre.
- **Qué no hace:** no vigila la red (recibe las alarmas del NMS) y no manda técnicos (crea la orden de trabajo en el FSM).
- **★ Dueño de:** los tickets con su SLA y el código de causa del cierre.
- **Con quién habla:** el CRM y Contacto Uno, la gestión de servicio, el NMS, los tres sensores del capítulo 6 (gestor de OLT, ACS y RADIUS), el FSM, la facturación (para los créditos por caída) y la CMDB.
- **Quién lo usa:** atención, el NOC y soporte.
- **Ejemplos del mercado:** Jira Service Management, GLPI, ServiceNow y osTicket.
- **A fondo en:** [OSS, cap. 10 «Gestión de servicio»](https://aaramirez.github.io/oss/10-gestion-de-servicio.html) para el ticket de red, y el curso [Cómo funciona un call center](https://aaramirez.github.io/call-center/temario.html) para el primer nivel y la llamada de Héctor.

## Ficha de la gestión de servicio

El NMS sabe que el puerto `0/5/1` tiene un problema. El sistema de tickets sabe atender reclamos. Falta el plano de las cañerías: alguien que diga **qué clientes** hay detrás de ese puerto. Esa es la **gestión de servicio** (*service assurance*, aseguramiento del servicio): el sistema que ve la red con los ojos del cliente.

Para hacerlo usa el **modelo de servicio** (*service model*), un mapa de dependencias: el servicio de Héctor necesita su ONT, la ONT necesita la caja `NAP-ACA-08`, la caja necesita el cable de distribución, el cable sale de un splitter del armario y el splitter cuelga del puerto `0/5/1`. Ese modelo no lo inventa la gestión de servicio: se lo pregunta al **inventario** del capítulo 5, que es el dueño de qué servicio usa qué recurso. Con la alarma en una mano y el inventario en la otra, calcula el **impacto**: trece servicios afectados en las manzanas 7 y 8, uno de ellos el de Héctor.

Con ese impacto, la gestión de servicio abre el ticket padre con la lista completa, y el ticket avisa al CRM, que marca a los trece clientes y le da a Contacto Uno lo necesario para un aviso proactivo y un mensaje en el **IVR** (*Interactive Voice Response*, respuesta de voz interactiva), el menú telefónico que contesta antes que un agente.

*Diagrama: **La falla del cable de las manzanas 7 y 8, mensaje por mensaje.** Once participantes y el tiempo hacia abajo. «Detectar» (① a ④): la OLT avisa al NMS, el NMS correlaciona, la gestión de servicio pregunta al inventario qué cuelga de las dos cajas y abre el ticket padre. «Avisar y atender» (⑤ a ⑧): el ticket avisa al CRM, el CRM activa el aviso en Contacto Uno, Héctor llama igual a las 9:00 y Lucía vincula su llamada al padre. «Reparar» (⑨ a ⑪): el ticket pide la orden de trabajo y la cuadrilla empalma el cable. «Cerrar» (⑫ a ⑮): las ONT vuelven, el NMS despeja la alarma, el ticket cierra padre e hijos con su causa y avisa a la facturación por si corresponden créditos. Las flechas discontinuas son eventos: casi todo el aviso viaja así.* ([ver el diagrama](https://aaramirez.github.io/arquitectura-de-sistemas-telco/07-vigilar-atender-y-reparar.html#07-diagrama-3))

El trabajo de la gestión de servicio se entiende mejor como un embudo que se angosta y se ensancha: muchos avisos que se vuelven una alarma, una alarma que se vuelve muchos clientes, y muchos clientes que se vuelven un solo trabajo para la cuadrilla.

*Diagrama: **De muchas alarmas a un solo trabajo.** Cinco etapas, cada caja del alto de lo que contiene. En la OLT, trece avisos. En el NMS, una sola alarma. En la gestión de servicio, el modelo de servicio vuelve a abrir el abanico: del puerto `0/5/1` a las cajas `NAP-ACA-07` y `NAP-ACA-08` y a trece servicios, uno de ellos el de Héctor, marcado. En el sistema de tickets, un padre con sus hijos. En el FSM, una sola orden de trabajo: un empalme frente a la `NAP-ACA-08`. Abajo, la cuenta de cada etapa.* ([ver el diagrama](https://aaramirez.github.io/arquitectura-de-sistemas-telco/07-vigilar-atender-y-reparar.html#07-diagrama-4))

Ahora córtalo tú en el mapa, y compáralo con una falla que no avisa la red.

> **Laboratorio interactivo: El mapa de Fibra Ejemplo, versión 6**
>
> Aprieta «Cortar la fibra» y mira cómo la alarma del NMS llega al ticket masivo, a la lista de afectados, al CRM y al FSM, paso a paso. La lectura cuenta cuántos mensajes recibió cada trabajo: vigilar, atender y reparar. Después compara con la luz roja de Carmen, una falla que solo afecta a una casa y que nadie detecta antes de que ella llame.
>
> Se usa en la página: https://aaramirez.github.io/arquitectura-de-sistemas-telco/07-vigilar-atender-y-reparar.html#07-lab-1

- **Qué hace:** correlaciona alarmas con servicios, calcula el impacto de una falla y lleva la salud de cada servicio.
- **Qué no hace:** no recoge las alarmas (las recibe del NMS) y no atiende al cliente.
- **★ Dueño de:** el impacto de cada falla en servicios y clientes, y el estado de salud de cada servicio.
- **Con quién habla:** el NMS, el inventario, el sistema de tickets y el CRM.
- **Quién lo usa:** el NOC y atención, que ve en la pantalla del cliente si su servicio está en una falla conocida.
- **Ejemplos del mercado:** los módulos de aseguramiento de las suites OSS y, en operadores pequeños, los servicios y SLA de Zabbix.
- **A fondo en:** [OSS, cap. 10 «Gestión de servicio: ver la red con los ojos del cliente»](https://aaramirez.github.io/oss/10-gestion-de-servicio.html), con la caída de la tarjeta 5 de la `OLT-NORTE-1` como caso.

## Ficha del FSM

El **FSM** (*Field Service Management*, gestión del servicio en campo) es la agenda de la cuadrilla. Recibe **órdenes de trabajo** (*work orders*), cada una una visita a un lugar para hacer algo: instalar la ONT de Carmen el viernes 5, entre las 9 y las 12, cambiar un latiguillo, empalmar un cable. Las agenda según la disponibilidad del cliente y de los técnicos, las **despacha** al técnico adecuado (Jorge para instalaciones y reparaciones en casas, Raúl para reparaciones y retiros, una cuadrilla con equipo de empalme para la calle) y recibe lo que el técnico registra desde su app.

Esa app es la otra mitad del FSM, y la que más le importa al resto del mapa. Cuando Jorge termina una instalación, carga la serie de la ONT (`EJMP0002D214`), la potencia que midió en la roseta (−21,4 dBm), fotos de la caja y de la instalación, y la firma de Carmen. Esas **evidencias** son las que el capítulo 5 usaba para reconciliar el inventario y las que el capítulo 6 esperaba para autorizar la ONT. Un FSM que permite cerrar una visita sin escanear la serie es una fábrica de errores de inventario.

- **Qué hace:** crea órdenes de trabajo y citas, despacha técnicos y recibe las evidencias de la visita.
- **Qué no hace:** no configura la ONT (eso es de la activación) y no abre tickets: los recibe.
- **★ Dueño de:** las órdenes de trabajo y las citas, y las evidencias de la visita.
- **Con quién habla:** el gestor de órdenes y el sistema de tickets (que le piden visitas), el ERP (que lleva los equipos que el técnico tiene en su camioneta), el GIS (el plano del tramo), el inventario, la app del técnico y el bus de eventos.
- **Quién lo usa:** despacho, los técnicos y los contratistas.
- **Ejemplos del mercado:** Salesforce Field Service, Odoo Field Service y Microsoft Dynamics 365 Field Service.
- **A fondo en:** el curso [Gestión de servicio en campo](https://aaramirez.github.io/gestion-de-servicio-en-campo/temario.html) y [OSS, cap. 9 «Fuerza de campo»](https://aaramirez.github.io/oss/09-fuerza-de-campo.html).

## El gestor de OLT y el ACS como sensores

No todas las fallas avisan. Cuando Carmen pisa sin querer el latiguillo de fibra que va de la roseta a su ONT, la red no ve un puerto caído: ve una sola ONT del puerto `0/5/3` que se apagó, algo que también pasa cuando alguien desenchufa el equipo para limpiar. Nadie abre un ticket hasta que Carmen llama. Y ahí el ticket necesita diagnosticar rápido: ¿es la casa, la zona o la red?

Para eso, los tres sistemas de activación del capítulo 6 cambian de papel. Ya no configuran: **informan**. El sistema de tickets les pregunta a todos a la vez, cada uno sobre su capa, y la respuesta combinada dice dónde está el problema:

- **La zona**, a la gestión de servicio: ¿hay una falla masiva en el puerto `0/5/3`? No: el problema es solo de esa casa.
- **La fibra**, al gestor de OLT: ¿cómo está la ONT `0/5/3/5`? Sin señal óptica. Con potencia, el problema estaría más arriba.
- **La sesión**, a RADIUS: ¿tiene sesión activa? No, desde la tarde.
- **El equipo**, al ACS: ¿cuándo fue la última conexión? Hace dos horas: el ACS no puede arreglarla a distancia, porque no la oye.

*Diagrama: **Los sistemas de activación como sensores.** En el centro, el ticket de Carmen. Alrededor, cinco lecturas, una por capa: la zona (gestión de servicio), la red (NMS), la fibra (gestor de OLT), la sesión (RADIUS) y el equipo (ACS). Las verdes dicen «aquí está todo bien»; las rojas, «aquí falta algo». La combinación cuenta la historia: la zona y el puerto están bien, pero esa ONT no tiene luz, por eso no tiene sesión y por eso el ACS no la oye. Abajo a la derecha, la conclusión: el problema está en la casa o en la acometida, y el ticket pide una visita.* ([ver el diagrama](https://aaramirez.github.io/arquitectura-de-sistemas-telco/07-vigilar-atender-y-reparar.html#07-diagrama-6))

Si el gestor de OLT hubiera dicho «con señal, −21,4 dBm» y RADIUS «sesión activa», el problema estaría dentro de la casa (el Wi-Fi, un equipo del cliente), y el ACS podría revisarlo y reiniciar la ONT a distancia sin mandar a nadie. Esa es la diferencia que pagan los sensores: cada visita evitada es una tarde de un técnico. El curso [Gestión remota de equipos, cap. 9 «Diagnósticos remotos»](https://aaramirez.github.io/gestion-remota-de-equipos/09-diagnosticos-remotos.html) recorre lo que el ACS puede medir, y [No tengo internet, capítulo 42 de Cómo funciona un telco](https://aaramirez.github.io/telco/42-no-tengo-internet.html) cuenta el diagnóstico por capas desde la llamada.

## Ticket, orden de trabajo y orden de servicio

Tres palabras se usan como sinónimos en casi todos los operadores, y no lo son. Confundirlas lleva a errores concretos: medir el tiempo de reparación con la fecha de la visita, contar las instalaciones como si fueran reclamos o buscar en el FSM el estado de un cambio de plan que nunca necesitó técnico.

- Un **ticket** es **un problema**: algo que no funciona, reportado por un cliente o detectado por la red. Vive en el sistema de tickets y se cierra cuando el servicio vuelve y se registra la causa.
- Una **orden de trabajo** es **una visita**: un técnico, un lugar y una hora. Vive en el FSM y se cierra con las evidencias.
- Una **orden de servicio** es **un cambio en los servicios** de un cliente: un alta, un cambio de plan, un corte, una baja. Vive en el gestor de órdenes y se cierra cuando el servicio quedó como se pidió.

Las tres se encadenan, pero no se reemplazan. El ticket de Carmen generó una orden de trabajo para Jorge; la orden de servicio de su alta también generó una. El cambio de plan de Elena (`OS-80455`) no generó ninguna, porque se hizo a distancia: un perfil nuevo en la OLT y un CoA. Y la falla de las manzanas 7 y 8 fue un ticket con hijos y una sola orden de trabajo.

*Diagrama: **Tres cosas distintas que se confunden.** Una columna por cada una y una fila por pregunta: qué es, quién la abre, cuál es su sistema dueño (con estrella), un ejemplo de Fibra Ejemplo, cuándo se cierra, qué contiene y qué Open API del TM Forum la describe (TMF621, TMF697 y TMF641). Fíjate en la fila «Contiene»: el ticket y la orden de servicio pueden contener órdenes de trabajo, pero nunca al revés.* ([ver el diagrama](https://aaramirez.github.io/arquitectura-de-sistemas-telco/07-vigilar-atender-y-reparar.html#07-diagrama-5))

*Diagrama: **La vida de un ticket, con su orden de trabajo adentro.** Arriba, los estados del ticket según la TMF621: recibido, en curso, resuelto y cerrado, con dos desvíos posibles desde «en curso»: pendiente, cuando se espera al cliente, y retenido, cuando se espera a otro. Debajo, la orden de trabajo del FSM con sus propios pasos: agendada, despachada, en el lugar y terminada. La flecha que sube de «terminada» a «resuelto» es el aviso del FSM; entre resuelto y cerrado quedan la confirmación y el código de causa.* ([ver el diagrama](https://aaramirez.github.io/arquitectura-de-sistemas-telco/07-vigilar-atender-y-reparar.html#07-diagrama-7))

Pruébalo con doce situaciones de Fibra Ejemplo. Algunas son fáciles; otras, como la llamada de Héctor o la instalación del viernes, son justo las que se confunden.

> **Laboratorio interactivo: ¿Ticket, orden de trabajo u orden de servicio?**
>
> Clasifica cada una de las doce situaciones y mira qué sistema la abre y por qué. Si fallas, la explicación dice qué era. Al final, la cuenta de aciertos te dice si la diferencia quedó clara.
>
> Se usa en la página: https://aaramirez.github.io/arquitectura-de-sistemas-telco/07-vigilar-atender-y-reparar.html#07-lab-2

Lo que une a los tres sistemas, y a la gestión de servicio y el NMS con ellos, es un dato: **el identificador del servicio**. El ticket de Carmen apunta al servicio de `0/5/3/5`; la gestión de servicio sabe que ese servicio cuelga de la `NAP-ACA-14`; la orden de trabajo lleva la misma referencia; y el CRM puede mostrar, en la pantalla de Lucía, la historia completa de ese servicio. Si cada sistema identificara al cliente a su manera, por nombre en uno, por teléfono en otro y por dirección en el tercero, nadie podría unir la alarma con el reclamo ni el reclamo con la visita.

### ¿Qué sistema lo hace?

Las funciones de este capítulo, con su dueño (★) y los que solo consultan (◇), del catálogo común del curso.

| Función | ★ Dueño | ◇ Consultan |
|---|---|---|
| Recibir la alarma de un puerto PON caído | NMS | Gestión de servicio, tickets |
| Medir la disponibilidad de la red | NMS | BI e IA |
| Ver el tráfico de un enlace | NMS | BI e IA |
| Saber qué clientes afecta una falla | Gestión de servicio | Tickets, CRM, Contacto Uno |
| Saber el estado de salud de un servicio | Gestión de servicio | Tickets, Contacto Uno |
| Abrir un ticket por un reclamo | Tickets | CRM, Contacto Uno |
| Abrir un ticket masivo y agrupar los reclamos | Tickets | Gestión de servicio, Contacto Uno |
| Medir el SLA de un cliente pyme | Tickets | Gestión de servicio, CRM |
| Diagnosticar la conexión de un cliente | Tickets | Gestor de OLT, RADIUS, ACS, NMS |
| Cerrar un ticket con su código de causa | Tickets | CRM, NMS, BI e IA |
| Agendar la visita de un técnico | FSM | Tickets, gestor de órdenes, CRM |
| Despachar al técnico más cercano | FSM | — |
| Registrar fotos, potencias y firma de la visita | FSM | Tickets, inventario |
| Llevar el control de los equipos que lleva el técnico | FSM | ERP |
| Avisar a los clientes de una falla en su zona | CRM | Gestión de servicio, Contacto Uno |

> **Un caso real.** Un operador FTTH de la región medía el desempeño de su soporte por la cantidad de tickets cerrados por día, y los números eran buenos. Pero cada falla masiva generaba decenas de tickets sueltos, uno por llamada, y en más de una ocasión despachó varias visitas a casas de la misma calle por un solo cable cortado. El cambio tuvo dos partes: la correlación de alarmas con el inventario, para que la red abriera un ticket padre antes de que llamaran los clientes, y una regla en el primer nivel, que obligaba a revisar si el servicio estaba en una falla conocida antes de abrir un ticket nuevo. Las visitas por fallas masivas bajaron a una por falla, y el indicador cambió: dejó de contar tickets cerrados y empezó a contar tiempo de restablecimiento por servicio afectado. La lección: vigilar, atender y reparar mejoran juntos solo cuando comparten el identificador del servicio.

> **En la práctica.** Si atiendes clientes, lo primero que conviene mirar no es el equipo del cliente sino si su servicio está en una falla conocida: si lo está, vincula la llamada al ticket padre y da el tiempo estimado; si no, deja que los sensores te digan la capa antes de mandar una visita. Si eres técnico, cada visita que cierras sin causa, sin serie o sin potencia es un dato que le falta al siguiente que llegue a esa casa. Y si te piden un indicador de soporte, pregunta primero si cuenta problemas (tickets), visitas (órdenes de trabajo) o cambios (órdenes de servicio): cada uno sale de un sistema distinto.

Lo que te llevas: **vigilar, atender y reparar son tres sistemas con tres dueños; el identificador del servicio es lo que los une.** El NMS ve los equipos, la gestión de servicio traduce equipos en clientes con la ayuda del inventario, el sistema de tickets ordena la atención y el FSM manda a la persona correcta al lugar correcto. Con el capítulo 8 se completan las capas: los datos que aprenden de todo esto y los sistemas que cruzan el mapa entero.

### Pruébate

- **¿Por qué el NMS no puede decir qué clientes afecta una falla?**
  Respuesta: Porque el NMS sabe de equipos y puertos, no de servicios. Quién usa cada puerto lo sabe el inventario, y la gestión de servicio es la que junta la alarma del NMS con el inventario para calcular el impacto.
- **Héctor llama a las 9:00 durante la falla de las manzanas 7 y 8. ¿Qué pasa con su reclamo?**
  Respuesta: Lucía lo vincula como hijo al ticket padre que la gestión de servicio abrió a partir de la alarma. No se abre otra visita: la cuadrilla ya va a empalmar el cable.
- **La ONT de Carmen está sin señal óptica, sin sesión en RADIUS y el ACS no la oye desde hace dos horas, pero no hay falla masiva en su puerto. ¿Dónde está el problema y qué hace el ticket?**
  Respuesta: En la casa o en la acometida (en este caso, el latiguillo pisado). No se puede arreglar a distancia, así que el ticket pide una orden de trabajo al FSM.
- **¿Qué diferencia hay entre un ticket resuelto y uno cerrado?**
  Respuesta: Resuelto, cuando el servicio volvió; cerrado, cuando se confirmó con el cliente y quedó registrado el código de causa.
- **El cambio de plan de Elena, ¿es un ticket, una orden de trabajo o una orden de servicio?**
  Respuesta: Una orden de servicio (`OS-80455`), del gestor de órdenes. No hay nada roto ni hace falta visita: se resuelve a distancia, con el perfil de la OLT y un CoA.

### Para investigar

*Estas preguntas no se responden en el capítulo: búscalas por tu cuenta.*

1. ¿Qué es una *trap* de SNMP y en qué se diferencia de una consulta periódica?
   Pista: busca «SNMP trap frente a polling».
2. ¿Qué indicadores miden el tiempo de reparación y el tiempo entre fallas, y cómo se calculan?
   Pista: busca «MTTR y MTBF».
3. ¿Qué es el «último aviso» (*dying gasp*) de una ONT y cómo ayuda a distinguir un corte de luz de una fibra cortada?
   Pista: busca «dying gasp GPON».
4. ¿Qué diferencia hay entre un incidente y un problema en ITIL?
   Pista: busca «ITIL 4 gestión de incidentes y gestión de problemas».
5. ¿Cómo calcula un FSM qué técnico conviene despachar?
   Pista: busca «optimización de rutas de técnicos» o «vehicle routing problem».

### Para saber más

- [Gestión de servicio: ver la red con los ojos del cliente, capítulo 10 del curso OSS](https://aaramirez.github.io/oss/10-gestion-de-servicio.html) · lectura
- [Cuando se corta la fibra, capítulo 45 de Cómo funciona un telco](https://aaramirez.github.io/telco/45-cuando-se-corta-la-fibra.html) · lectura
- [No tengo internet, capítulo 42 de Cómo funciona un telco](https://aaramirez.github.io/telco/42-no-tengo-internet.html) · lectura
- [Especificación TMF621 Trouble Ticket en GitHub (inglés)](https://github.com/tmforum-apis/TMF621_TroubleTicket) · norma
- [Documentación de Zabbix (inglés)](https://www.zabbix.com/documentation/current/en/manual) · referencia
