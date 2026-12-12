---
titulo: "Proyecto final: la arquitectura completa de Fibra Ejemplo"
curso: "Arquitectura de los sistemas de un telco: qué hace cada uno y cómo se hablan"
posicion: "Capítulo 20 de 20"
url: https://aaramirez.github.io/arquitectura-de-sistemas-telco/20-proyecto-final.html
autor: "Alexander A. Ramírez M."
licencia: "CC BY-SA 4.0 (https://creativecommons.org/licenses/by-sa/4.0/deed.es)"
---

# Proyecto final: la arquitectura completa de Fibra Ejemplo

*El cierre del curso es un encargo real: Fibra Ejemplo pasa de un barrio a tres y suma televisión y voz para todos. Para contestarlo se usa todo lo anterior: el mapa completo, la matriz de fuentes de verdad, las integraciones, los flujos sometidos a fallas, las decisiones escritas y un plan de evolución. Al final, la arquitectura se entrega como un repositorio que cualquiera puede leer.*

> Versión en Markdown de la página, para leerla con un asistente de IA. Los laboratorios y diagramas interactivos están en https://aaramirez.github.io/arquitectura-de-sistemas-telco/20-proyecto-final.html.

Diecinueve capítulos después, el mapa de Fibra Ejemplo tiene todas sus cajas encendidas. Ya sabes qué hace cada sistema, de qué datos es dueño, con quién habla y qué pasa en cada flujo, del correo que Carmen deja en la web a su baja en Los Pinos. Este capítulo no agrega sistemas nuevos: los usa todos a la vez para contestar un encargo, como lo haría Silvana Ocampo, la arquitecta de sistemas, frente al comité de Fernando.

El resultado no es un documento de cien páginas que nadie abre. Es un repositorio chico, de texto, con cuatro piezas: el mapa en C4, las secuencias de los flujos, la matriz de fuentes de verdad y las decisiones. La prueba de que está bien hecho es una sola: una persona de finanzas, de atención o de ventas tiene que poder abrirlo y contestar, sin ayuda, «¿qué sistema es dueño de este dato?» y «¿qué pasa si este sistema se cae?».

## El encargo: tres barrios, con televisión y voz para todos

Fernando trae el encargo en una hoja: en dos años, Fibra Ejemplo quiere ofrecer en tres barrios lo que hoy ofrece bien en uno. Las Acacias, el barrio de 512 casas de la central Norte, ya funciona. Los Pinos, en la central Sur, tiene red (la `OLT-SUR-1` y el `BNG-SUR-1`) y es el barrio al que se mudó Carmen. Los Robles, el barrio sin red que hasta ahora servía de ejemplo de factibilidad negativa, entra con el flujo de zona nueva del [capítulo 12](https://aaramirez.github.io/arquitectura-de-sistemas-telco/12-construir-una-zona-nueva.html). Y en los tres, Internet, televisión y voz para todos los clientes, no como agregados opcionales.

*Diagrama: **El encargo, antes y después.** A la izquierda, hoy: Las Acacias con su central, su OLT y sus BNG, con Internet para todos y la televisión y la voz como opcionales. A la derecha, el encargo: tres barrios (Las Acacias en la central Norte, Los Pinos en la central Sur, Los Robles todavía sin red) con Internet, televisión y voz para todos. Abajo, las cinco preguntas que el encargo le hace a la arquitectura antes de comprar nada.* ([ver el diagrama](https://aaramirez.github.io/arquitectura-de-sistemas-telco/20-proyecto-final.html#20-diagrama-1))

Fibra Ejemplo atiende a unos cien mil clientes en ocho centrales, así que tres barrios parecen poco. Por eso sirven de piloto: lo que funcione para tres barrios con tres servicios es lo que después se repite en todas las centrales. Y obliga a contestar las cinco preguntas de la figura, que son las de cualquier proyecto de arquitectura:

1. **¿Qué sistema crece?** Más OLT en el gestor, más direcciones en el GIS, más pools en el IPAM, más volumen en la facturación. Casi todos crecen, pero crecer no cambia el mapa.
2. **¿Qué sistema falta?** Lo que el encargo pide y ninguna caja del mapa hace.
3. **¿Qué dato cambia de dueño?** O qué dato nuevo aparece sin dueño.
4. **¿Qué flujo cambia?** El alta de un cliente con televisión tiene pasos que hoy no existen.
5. **¿Qué decisión hay que escribir?** Lo que no es obvio y alguien va a discutir dentro de un año.

Las siguientes secciones contestan cada pregunta con una pieza de la arquitectura.

## El mapa de capacidades y el de aplicaciones

El [capítulo 18](https://aaramirez.github.io/arquitectura-de-sistemas-telco/18-arquitectura-empresarial.html) separó dos mapas que se confunden. El **mapa de capacidades** (*capability map*) dice **qué** sabe hacer el operador, sin nombrar sistemas: gestionar clientes, facturar, activar servicios, vigilar la red. El **mapa de aplicaciones** (*application map*) dice **con qué** lo hace: el CRM, la facturación, el orquestador, el NMS. Ponerlos uno encima del otro muestra las capacidades bien cubiertas, las que tienen dos sistemas haciendo lo mismo (**duplicados**) y las que no tienen ninguno (**huecos**).

*Diagrama: **Mapa de capacidades de Fibra Ejemplo.** Siete columnas, una por grupo de capacidades (cliente y venta, producto y pedido, dinero, red y recursos, entrega, aseguramiento, datos y control), con el color de la capa que más las cubre. Cada caja es una capacidad y abajo lleva los sistemas que la cubren. Las dos cajas punteadas en rojo son lo que el encargo pone en primer plano y el mapa no dibuja como sistema: la plataforma de televisión y la plataforma de voz. La activación tiene cuatro sistemas a propósito, uno por tipo de equipo, coordinados por el orquestador.* ([ver el diagrama](https://aaramirez.github.io/arquitectura-de-sistemas-telco/20-proyecto-final.html#20-diagrama-2))

Mirando el mapa de capacidades, Silvana encuentra lo importante del encargo en dos cajas rojas. La televisión y la voz ya existen en Fibra Ejemplo: la OLT reparte la televisión por la VLAN 40 de multidifusión y el ACS configura la línea de voz de cada ONT. Pero el mapa de sistemas no tiene una caja para la **plataforma de televisión** (el sistema que administra canales, paquetes, derechos de cada cliente y decodificadores) ni para la **plataforma de voz** (la central de telefonía y la numeración, con la portabilidad). Mientras eran opcionales y pocos clientes los tenían, se podían manejar a mano. Para todos los clientes de tres barrios, no.

Eso no se resuelve dibujando dos cajas: se resuelve con una decisión escrita, porque tiene consecuencias en el catálogo (los paquetes de televisión), en el pedido (los canales contratados), en el orquestador (pasos nuevos en el alta) y en la facturación. Queda anotado como el primer ADR pendiente del proyecto.

El mapa de aplicaciones es el que ya conoces. Es el mismo en los veinte capítulos, y aquí aparece completo en la figura grande de la sección siguiente.

## La matriz de fuentes de verdad y los identificadores

La pieza que más preguntas contesta es la **matriz de fuentes de verdad**: una fila por dato, una columna por sistema, una estrella en el dueño y un rombo en los que consultan. Es la regla del [capítulo 2](https://aaramirez.github.io/arquitectura-de-sistemas-telco/02-fuente-de-verdad.html) escrita para todo el operador a la vez.

*Diagrama: **El mapa completo y la matriz de fuentes de verdad.** Arriba, el mapa de Fibra Ejemplo con las mismas cajas, posiciones y colores del mapa interactivo; la estrella roja en la esquina de una caja dice que ese sistema es dueño de al menos un dato de la matriz. Abajo, la matriz: quince datos, el identificador que los cruza (con el ejemplo de Carmen) y una columna por sistema. Cada fila tiene una sola estrella. Se lee de dos maneras: por fila («¿de quién es la dirección?» → del GIS) y por columna («¿de qué es dueña la facturación y qué consulta?»).* ([ver el diagrama](https://aaramirez.github.io/arquitectura-de-sistemas-telco/20-proyecto-final.html#20-diagrama-3))

La matriz se lee rápido si se tienen claras tres reglas:

- **Una sola estrella por fila.** Si una fila tiene dos, hay un problema que va a aparecer como el perfil de velocidad del capítulo 2: escrito en el pedido, en RADIUS y en la OLT, y distinto en cada uno.
- **Los que consultan guardan la referencia, no el dato.** El CRM guarda el identificador de la dirección del GIS, no su propio texto; la pantalla de Lucía pide el saldo a la facturación, no lo calcula.
- **El lago de datos nunca tiene estrella.** Tiene copias de casi todo, con fecha, para analizar. Nadie corrige un cliente en el lago.

Debajo de la matriz corre la cadena de identificadores que une los sistemas en cada flujo. La de Carmen: el **número de cliente** `48214` en el CRM, el pedido `PC-48213`, la orden de servicio `OS-77120`, el puerto `0/5/3/5` de la `OLT-NORTE-1` en el inventario, la serie `EJMP0002D214` de su ONT, la cuenta RADIUS de su línea (`OLT-NORTE-1 xpon 0/5/3:5`) y su dirección `100.64.12.142` en el IPAM. Si alguien llama por la luz roja, el agente parte del teléfono y llega a la ONT siguiendo esa cadena, sistema por sistema.

El encargo agrega filas. Con la televisión para todos aparece un dato nuevo: **qué canales tiene contratados cada cliente**. El catálogo es dueño de los paquetes que se venden y el pedido, de lo que cada cliente contrató, pero alguien tiene que ser dueño de los **derechos** que la red aplica (qué canales abre el decodificador de Carmen). Con la voz aparece otro: el **número de teléfono**, que hoy vive en la configuración del ACS (`(02) 555-0148`) y que, con portabilidad, necesita un dueño propio. Las dos filas nuevas son, otra vez, decisiones para escribir.

Antes de seguir, repasa el mapeo de funciones a sistemas, que es lo más importante del curso. Cada pregunta del negocio tiene un dueño.

> **Laboratorio interactivo: ¿Qué sistema lo hace? El repaso final**
>
> Elige el sistema dueño de ocho funciones tomadas al azar del catálogo del curso («emitir la factura», «ver la potencia de la ONT», «saber si una casa tiene cobertura»…) y aprieta «Comprobar»: verás el dueño, los que consultan y el capítulo donde se explica. Pide otras ocho hasta acertar todas. Abajo está el buscador: escribe cualquier función con tus palabras y mira quién la hace en el mapa.
>
> Las funciones salen del mismo catálogo que las tablas «¿Qué sistema lo hace?» de los capítulos 2 a 8. Abajo, el buscador: escribe una función con tus palabras («la clave del wifi», «cuánto debo», «potencia de la ONT») y mira el dueño (★), los que consultan (◇) y el capítulo.
>
> Se usa en la página: https://aaramirez.github.io/arquitectura-de-sistemas-telco/20-proyecto-final.html#20-lab-2

## Las integraciones: qué va por API, qué por evento y qué por lotes

Cada flecha del mapa es de una de tres formas, con la regla del [capítulo 9](https://aaramirez.github.io/arquitectura-de-sistemas-telco/09-apis-eventos-y-buses.html):

- **API** (*Application Programming Interface*, interfaz de programación), la flecha continua: el que pide necesita la respuesta para seguir. «¿Hay cobertura en la casa 214?», «autoriza esta ONT en el puerto 0/5/3/5».
- **Evento** (*event*), la flecha discontinua: el que avisa no espera a nadie. «Se creó el pedido», «el servicio quedó activo», «llegó el pago». El bus lo reparte a quien se suscribió.
- **Lote** (*batch*), la flecha de puntos: mucho volumen y el reloj no apura. La cartera vencida de cada noche, la conciliación del banco, las copias al lago.

*Diagrama: **Las integraciones de Fibra Ejemplo agrupadas por forma.** Tres columnas, sacadas de los diez flujos del curso: pide y espera por API (42 flechas distintas), avisa por evento (19) y por lotes (10). Cada fila se lee «quien pide o avisa → a quién»; el nombre del emisor lleva el color de su capa. El CRM, el orquestador y los tickets son los que más piden; el pedido, las órdenes y el FSM, los que más avisan; y casi todos los lotes terminan en el lago de datos. Una flecha aparece en dos columnas: la suspensión que pide cobranza va por API y la reconexión, por evento.* ([ver el diagrama](https://aaramirez.github.io/arquitectura-de-sistemas-telco/20-proyecto-final.html#20-diagrama-4))

Dos patrones saltan a la vista. Todo lo que cruza de **negocio a operación** va por evento (el pedido avisa, el gestor de órdenes escucha), y todo lo que **toca la red** va por API desde un solo punto, el orquestador, que necesita saber si cada paso se cumplió para seguir o deshacer. Es el principio «ningún cambio en la red sin orden» del [capítulo 16](https://aaramirez.github.io/arquitectura-de-sistemas-telco/16-marcos-de-arquitectura.html), visto en las flechas.

Para el encargo, las preguntas son concretas. La activación de la televisión de un cliente nuevo, ¿es un paso más del orquestador, por API, como la OLT, RADIUS y el ACS? Sí: hay que saber si se cumplió antes de dar la orden por verificada. El aviso a la facturación de que la televisión quedó activa, ¿por API o por evento? Por evento, como el `servicio.activado` de hoy: la facturación no tiene por qué estar despierta en el momento exacto. Y la lista de canales vistos para las estadísticas de audiencia, por lotes al lago.

## Los diagramas de secuencia del alta, la falla, el cambio de plan, el corte y la baja

Los flujos son la prueba de que el mapa funciona. Los capítulos [13](https://aaramirez.github.io/arquitectura-de-sistemas-telco/13-de-prospecto-a-cobro.html), [14](https://aaramirez.github.io/arquitectura-de-sistemas-telco/14-de-falla-a-solucion.html) y [15](https://aaramirez.github.io/arquitectura-de-sistemas-telco/15-la-vida-del-cliente.html) los recorrieron paso a paso; en el proyecto se dibujan como **diagramas de secuencia** (*sequence diagrams*), uno por flujo, en Mermaid. La plantilla de la práctica trae el alta y el corte completos, generados con los mismos pasos del mapa, y los otros tres para completar.

*Diagrama: **Cinco flujos en una lámina.** Una fila por flujo: el alta de Carmen, la falla por reclamo, el cambio de plan de Elena, el corte por mora de Marcos y la baja de Carmen. En cada fila, los sistemas en el orden en que entran al flujo, con el color de su capa, y a la izquierda cuántos pasos tiene y cuántos son API, evento o lote. El alta es el flujo más largo, con 33 pasos y 24 participantes; el corte, el más corto, con 10.* ([ver el diagrama](https://aaramirez.github.io/arquitectura-de-sistemas-telco/20-proyecto-final.html#20-diagrama-6))

Un diagrama de secuencia muestra el camino feliz. La arquitectura se prueba en el camino triste: **someter cada flujo a fallas**. Hay tres que cubren casi todo lo que sale mal en un operador:

- **Un sistema caído.** Se apaga una caja y se recorre cada flujo con la regla del mapa: si el emisor está apagado, el paso no ocurre; si el receptor de una API está apagado, el emisor recibe un error y el flujo se detiene; si el receptor de un evento o de un lote está apagado, el aviso espera en el bus o en el archivo. Sin el bus, ningún evento se reparte.
- **Un evento perdido.** El aviso salió y no llegó, por un error del bus o del receptor. Es peor que un sistema caído porque **nadie recibe un error**: el flujo queda a medias en silencio. Solo lo encuentra una reconciliación.
- **Un dato en dos lugares.** Dos sistemas guardan versiones distintas de algo que debería ser uno: lo contratado y lo aplicado, el saldo y su copia de anoche, la dirección del GIS y la que tipeó un agente.

El laboratorio final usa todo lo que sabe hacer el mapa para que pruebes las tres.

> **Laboratorio interactivo: El mapa de Fibra Ejemplo, versión final**
>
> El mapa con todos los sistemas encendidos. Elige cualquiera de los diez flujos y avánzalo paso a paso; toca una caja para ver su ficha; cambia la flecha del paso actual entre API y evento. Después somételo a fallas con las tres pestañas: apaga un sistema y mira en la tabla qué flujos se cortan y en qué paso; pierde un evento y mira qué queda sin hacer; escribe un dato en dos lugares y mira el síntoma que nota el cliente.
>
> Todo lo del mapa funciona aquí: elige un flujo, avanza paso a paso, apaga un sistema, cambia la flecha del paso entre API y evento y toca cualquier caja para ver su ficha. La tabla de «Un sistema caído» respeta los cambios de API a evento que hagas en el flujo que está en el mapa.
>
> Se usa en la página: https://aaramirez.github.io/arquitectura-de-sistemas-telco/20-proyecto-final.html#20-lab-1

Si haces la prueba con cada sistema, aparece la matriz de impacto completa. Es la respuesta escrita a «¿qué pasa si este sistema se cae?», y vale la pena tenerla en el repositorio.

*Diagrama: **Matriz de impacto: qué le pasa a cada flujo si se cae un sistema.** Una fila por flujo y una columna por sistema o equipo. Un cuadrado rojo con un número: el flujo se corta en ese paso. Un círculo: no se corta, pero algún aviso queda en cola hasta que el sistema vuelva. Vacío: ese flujo no lo toca. Sale del mismo cálculo que el mapa interactivo. La columna del bus está llena de rojo; la del lago casi vacía; la de la facturación, llena de círculos, porque casi todo le llega por eventos.* ([ver el diagrama](https://aaramirez.github.io/arquitectura-de-sistemas-telco/20-proyecto-final.html#20-diagrama-5))

La matriz enseña cosas que el mapa solo no muestra:

- **El bus de eventos es el sistema más crítico del operador**: sin él se cortan los diez flujos. Por eso va duplicado y es de lo primero que se vigila.
- **Sin el gestor de órdenes** se cortan el alta, el cambio de plan, el corte, la reconexión, el traslado y la baja; las dos fallas y la zona nueva siguen, porque no pasan por él.
- **Sin la facturación** casi nada se corta: lo que le llega son eventos y esperan en el bus. Se cortan el corte por mora, que empieza con su lote de cartera vencida, la primera factura del alta y la copia de las facturas al lago.
- **Sin el lago de datos** ninguna operación con clientes se detiene: solo la decisión de una zona nueva, que se toma con los datos de demanda, y los tableros.

Ahora te toca predecir sin ayuda.

> **Laboratorio interactivo: Predice la caída**
>
> Elige un sistema (o uno al azar) y, para cada uno de los diez flujos, predice si sigue igual, si sigue con avisos en cola o si se corta. Aprieta «Comprobar»: verás cuántas acertaste, el paso exacto donde se corta cada flujo y el motivo, y podrás verlo en el mapa. Repite con el bus, con RADIUS y con el lago de datos, y compara.
>
> «Sigue» quiere decir que el flujo no toca ese sistema. «En cola»: no se corta, pero algún aviso o lote espera a que el sistema vuelva. «Se corta»: un paso no puede ocurrir y lo que sigue tampoco. Las respuestas salen del mismo cálculo del mapa.
>
> Se usa en la página: https://aaramirez.github.io/arquitectura-de-sistemas-telco/20-proyecto-final.html#20-lab-3

> **En la práctica.** Cuando el NOC avisa «se cayó el gestor de órdenes» un viernes a las 18:00, la matriz de impacto se convierte en un guion para Contacto Uno: las ventas nuevas y los cambios de plan quedan registrados como pedidos pero no avanzan, los reclamos por fallas se atienden normalmente, y los pagos se reciben aunque la reconexión espere. Lucía puede decirle al cliente qué pasa y cuándo se resuelve, en lugar de un «tenemos problemas en el sistema». Esa diferencia la paga una tabla que alguien escribió antes.

## Las decisiones (ADR) y los riesgos

Un **ADR** (*Architecture Decision Record*, registro de decisión de arquitectura) es una nota corta, de una página, que guarda una decisión con su contexto, las opciones que se miraron, lo que se decidió y sus consecuencias. La forma más usada es la de Michael Nygard, de 2011, y la técnica se estudia a fondo en el curso de [Ingeniería de software](https://aaramirez.github.io/desarrollo-de-aplicaciones/temario.html). En un proyecto de arquitectura los ADR valen más que los diagramas: el diagrama dice cómo es, el ADR dice por qué, y el porqué es lo que se olvida.

*Diagrama: **Decisiones y riesgos.** A la izquierda, la anatomía de un ADR con el ejemplo que trae la plantilla, «0004: los canales le hablan solo a la pasarela de APIs»: estado, contexto, decisión y consecuencias. A la derecha, una matriz de riesgos de tres por tres (probabilidad por impacto) con los seis riesgos del proyecto, R1 a R6, y su descripción. Las celdas rojas son las que piden un plan antes de empezar.* ([ver el diagrama](https://aaramirez.github.io/arquitectura-de-sistemas-telco/20-proyecto-final.html#20-diagrama-7))

Los tres primeros ADR son los que escribiste en el [capítulo 18](https://aaramirez.github.io/arquitectura-de-sistemas-telco/18-arquitectura-empresarial.html): dónde vive el perfil de velocidad (0001), orquestador propio o de proveedor (0002) y bus de eventos o integración punto a punto (0003). Los siguientes salen de las preguntas del encargo:

| ADR | Decisión | Por qué importa |
|---|---|---|
| 0004 | Los canales le hablan solo a la pasarela de APIs | Una regla en un solo lugar y la puerta para migrar sin tocar los canales (viene en la plantilla) |
| 0005 | ¿La televisión entra como una plataforma propia, comprada, con su caja en el mapa? | Define quién es dueño de los derechos de cada cliente y qué pasos nuevos tiene el alta |
| 0006 | ¿Quién es dueño del número de teléfono? | Con portabilidad, el número no puede vivir solo en la configuración del ACS |
| 0007 | Los Pinos y Los Robles se gestionan con el mismo gestor de OLT, el mismo inventario y el mismo orquestador | Crecer sin duplicar sistemas por barrio |
| 0008 | La facturación nueva entra con fachada y convivencia, no de una vez | Aplica el [capítulo 19](https://aaramirez.github.io/arquitectura-de-sistemas-telco/19-migrar-sin-dejar-de-operar.html) al sistema más temido |

Cada riesgo, igual, se escribe con su respuesta:

| Riesgo | Qué se hace |
|---|---|
| R1 · La pasarela de APIs se cae y ningún canal propio funciona | Dos copias, monitoreo propio y un aviso de mantenimiento en la app |
| R2 · El perfil de velocidad queda escrito en dos lugares | La orden no se cierra hasta verificar el perfil en RADIUS; reconciliación diaria |
| R3 · Se pierde un `servicio.activado` y queda un cliente activo sin factura | El bus entrega al menos una vez; reconciliación de servicios activos contra facturas |
| R4 · Traslados y bajas que no liberan los recursos de la casa vieja | El paso de liberar es parte de la orden y la orden no se cierra sin él |
| R5 · La migración de la facturación se atrasa | Va en la última etapa, con convivencia y sin fecha fija de apagado |
| R6 · Un solo proveedor para el ACS | Equipos con TR-069 y TR-369 estándar, y el modelo de datos TR-181 en los contratos |

## El plan de evolución: qué se compra, qué se construye y en qué orden

El último dibujo dice en qué orden se hace todo. Para cada pieza hay tres caminos, con el criterio del capítulo 18 y el principio «comprar lo común, construir lo que diferencia»: **comprar** un producto del mercado, **construir** con el equipo propio, o **configurar o reusar** lo que ya se tiene.

*Diagrama: **El plan de evolución en tres etapas y tres carriles.** Columnas: etapa 1 (meses 0 a 6), etapa 2 (6 a 12) y etapa 3 (12 a 24). Carriles: construir, configurar o reusar, y comprar. Las flechas punteadas son dependencias: los contratos de eventos y la reconciliación van primero porque los necesita todo lo demás; la plataforma de televisión espera al catálogo con sus paquetes; la facturación nueva llega al final, con la base de eventos ya probada; y Los Robles se abre con lo aprendido en Los Pinos.* ([ver el diagrama](https://aaramirez.github.io/arquitectura-de-sistemas-telco/20-proyecto-final.html#20-diagrama-8))

El orden sigue tres reglas que sirven para cualquier plan:

- **Primero lo que necesitan todos.** Los contratos de eventos, el bus y la reconciliación diaria no se ven desde afuera, pero sin ellos cada pieza nueva se integra punto a punto.
- **Después lo que se aprende barato.** Los Pinos ya tiene red: llevarlo a los mismos sistemas que Las Acacias (gestor de OLT, inventario, factibilidad) es configurar, no comprar, y enseña lo que después hará falta en Los Robles.
- **Al final lo más riesgoso, con método.** La facturación nueva llega en la tercera etapa, migrada con la fachada y la convivencia del capítulo 19, cuando todo lo demás ya está estable.

Un plan así no tiene fechas de apagado de sistemas viejos. Tiene condiciones: el sistema viejo se apaga cuando la conciliación de la última semana da cero.

## Cómo revisar una arquitectura: preguntas para el comité y para el proveedor

Revisar una arquitectura no es opinar sobre los diagramas. Es hacer preguntas que tienen respuesta escrita y comprobar que la tengan. Estas son las que Silvana lleva al comité y al proveedor; están también en la plantilla, como lista para marcar.

**Funciones y dueños**

1. Elijan diez funciones del negocio al azar. ¿Qué sistema es el dueño de cada una? ¿Está en la matriz?
2. ¿Cada dato tiene un solo dueño? ¿Quién guarda una copia y cómo se entera de los cambios?
3. ¿Qué identificador cruza de un sistema a otro? ¿Alguno usa la dirección escrita en lugar de un número?

**Flujos**

4. ¿Están dibujados el alta, la falla, el cambio de plan, el corte, la reconexión, el traslado y la baja? ¿Quién empieza y quién termina cada uno?
5. En cada flecha, ¿API, evento o lote? ¿Por qué esa?
6. Si el flujo se corta a la mitad, ¿qué paso deshace cada paso?

**Fallas**

7. Para cada sistema: si se cae una hora, ¿qué flujos se cortan, cuáles quedan en cola y qué nota el cliente?
8. Si se pierde un evento, ¿quién se da cuenta y cuándo?
9. ¿Qué sistemas no tienen respaldo y cuánto tardan en volver?

**Decisiones y evolución**

10. ¿Cada decisión importante tiene su ADR?
11. ¿Qué se compra, qué se construye y qué depende de qué?
12. ¿Cómo se reemplaza cada sistema sin apagar el operador?

**Para el proveedor**

13. ¿De qué datos será dueño su sistema y cuáles solo consultará?
14. ¿Qué APIs y eventos publica, con qué contrato (OpenAPI, AsyncAPI, las Open API de TM Forum del [capítulo 11](https://aaramirez.github.io/arquitectura-de-sistemas-telco/11-tm-forum-y-contratos.html)) y con qué versión?
15. ¿Cómo sacamos todos nuestros datos si dejamos de usarlo, en qué formato y en cuánto tiempo?
16. ¿Qué pasa con nuestros flujos cuando su sistema se actualiza o se cae?

La pregunta 15 es la que más incomoda a un proveedor y la que más protege al operador: un sistema del que no se pueden sacar los datos no se puede migrar, y un sistema que no se puede migrar no se puede reemplazar.

> **Un caso real.** Un operador FTTH de la región contrató una plataforma de televisión y, en la reunión de cierre, nadie preguntó de qué datos sería dueña. El proveedor configuró los paquetes de canales en su propia plataforma, el equipo comercial los cargó también en el catálogo y durante un año hubo dos listas de paquetes que se alejaban un poco cada mes. Las quejas llegaban como «me cobran un paquete que no veo». La solución fue escribir el ADR que faltaba: el catálogo es dueño de los paquetes y la plataforma los recibe por API. Tardaron dos meses en reconciliar las dos listas. La pregunta 13 de la lista habría costado cinco minutos.

### Práctica (en la terminal): Entrega la arquitectura como repositorio

Vas a convertir la plantilla mínima del curso en el repositorio de tu arquitectura: C4 en Structurizr DSL, secuencias en Mermaid, la matriz de fuentes de verdad en Markdown y los ADR. Necesitas Python 3.8 o más nuevo y Git; nada más (sin Docker ni servidores). Descarga el código del curso, copia la carpeta del capítulo y revísala:

```
# Windows (PowerShell)
Invoke-WebRequest -Uri https://aaramirez.github.io/arquitectura-de-sistemas-telco/arquitectura-ejemplo.zip -OutFile arquitectura-ejemplo.zip
Expand-Archive arquitectura-ejemplo.zip -DestinationPath .
Copy-Item -Recurse arquitectura-ejemplo\cap20 arquitectura-fibra-ejemplo
cd arquitectura-fibra-ejemplo
python revisar.py
git init
git add .
git commit -m "Arquitectura de Fibra Ejemplo: punto de partida"

# macOS y Linux
curl -LO https://aaramirez.github.io/arquitectura-de-sistemas-telco/arquitectura-ejemplo.zip
unzip arquitectura-ejemplo.zip
cp -r arquitectura-ejemplo/cap20 arquitectura-fibra-ejemplo
cd arquitectura-fibra-ejemplo
python3 revisar.py
git init
git add .
git commit -m "Arquitectura de Fibra Ejemplo: punto de partida"
```

1. Lee el `README.md`. Abre `workspace.dsl` en el editor en línea de Structurizr, https://playground.structurizr.com, y mira las vistas «Contexto» y «Contenedores».
2. Pega `secuencias/alta.mmd` en https://mermaid.live y compáralo con el alta del laboratorio final. Completa `falla.mmd`, `cambio-de-plan.mmd` y `baja.mmd` con los pasos de los capítulos 14 y 15.
3. Agrega a la matriz las dos filas que trae el encargo (los canales contratados y el número de teléfono), copia en `adr/` tus tres ADR del capítulo 18 (0001 a 0003) y escribe el 0005 sobre la plataforma de televisión con `adr/0000-plantilla.md`. Si decides que es una caja nueva, agrégala al DSL.
4. Corre `revisar.py` otra vez después de cada cambio y haz un commit por pieza: así el historial cuenta cómo se tomó cada decisión.
5. Dale el repositorio a alguien de otra área y pídele que conteste las tres preguntas del final del `README.md`.

**Qué observar:** `revisar.py` empieza con avisos, no con errores: los `TODO` de las secuencias y un consultor de la matriz (la mediación) que todavía no está en el DSL; cada aviso es una tarea. Si al agregar una fila escribes dos dueños, el revisor la rechaza: la matriz no acepta dos estrellas. Lo que importa al final es la prueba con la persona de otra área: si para contestar «¿qué sistema es dueño del saldo de Carmen?» o «¿qué pasa si se cae el gestor de órdenes?» tiene que preguntarte a ti, al repositorio le falta algo, y casi siempre es una fila de la matriz o un ADR.

Con esto termina el curso. El mapa de Fibra Ejemplo empezó como seis franjas en una pizarra y termina como un repositorio que se revisa, se discute y se versiona. Cada sistema tiene su curso para ir más hondo, del [gestor de OLT](https://aaramirez.github.io/gestores-de-olt/temario.html) al [BSS](https://aaramirez.github.io/bss/temario.html); este curso te deja lo que ninguno de ellos tiene: el dibujo donde todos encajan.

**Lo que te llevas:** una arquitectura está bien hecha cuando cualquiera puede seguir un flujo, encontrar al dueño de un dato y predecir qué pasa si un sistema se cae.

### Pruébate

- **¿Qué diferencia hay entre un mapa de capacidades y uno de aplicaciones?**
  Respuesta: El de capacidades dice qué sabe hacer el operador sin nombrar sistemas; el de aplicaciones dice con qué sistemas lo hace. Encimados, muestran huecos y duplicados.
- **¿Por qué la televisión y la voz aparecen como huecos si Fibra Ejemplo ya las vende?**
  Respuesta: Porque el mapa no tiene una caja que sea dueña de los canales y derechos de cada cliente ni de la numeración; para todos los clientes de tres barrios hace falta decidir quién lo es.
- **¿Qué tres reglas sigue la matriz de fuentes de verdad?**
  Respuesta: Una sola estrella por fila; los que consultan guardan la referencia, no el dato; y el lago de datos nunca es dueño.
- **Si se cae el gestor de órdenes, ¿qué flujos se cortan y cuáles siguen?**
  Respuesta: Se cortan el alta, el cambio de plan, el corte, la reconexión, el traslado y la baja; siguen las dos fallas, la zona nueva y las copias al lago.
- **¿Por qué un evento perdido es peor que un sistema caído?**
  Respuesta: Porque con el sistema caído el aviso espera en el bus y llega tarde, mientras que perdido no llega nunca y nadie recibe un error; solo lo encuentra una reconciliación.
- **¿Por qué casi ningún flujo se corta si se cae la facturación?**
  Respuesta: Porque lo que le llega son eventos, que esperan en el bus; solo se cortan los pasos que ella misma emite, como la cartera vencida del corte, la primera factura del alta y su copia al lago.
- **¿Qué partes tiene un ADR con la plantilla de Nygard?**
  Respuesta: Título, estado, contexto, decisión y consecuencias.

### Para investigar

*Estas preguntas no se responden en el capítulo: búscalas por tu cuenta.*

1. ¿Qué es AsyncAPI y en qué se diferencia de OpenAPI para describir eventos?
   Pista: busca «AsyncAPI specification».
2. ¿Qué es la portabilidad numérica y cómo se organiza en tu país?
   Pista: busca el sitio del regulador de telecomunicaciones de tu país y «portabilidad numérica».
3. ¿Qué es un sistema de acceso condicional en televisión y qué datos necesita de cada cliente?
   Pista: busca «conditional access system IPTV».
4. ¿Qué propone el modelo arc42 para documentar arquitecturas y en qué se parece a C4?
   Pista: busca «arc42 template».
5. ¿Qué es la «arquitectura como código» y qué herramientas generan diagramas desde texto además de Structurizr y Mermaid?
   Pista: busca «diagrams as code PlantUML D2».

### Para saber más

- [El modelo C4, de Simon Brown (inglés)](https://c4model.com/) · referencia
- [Structurizr DSL: el lenguaje (inglés)](https://docs.structurizr.com/dsl) · referencia
- [Diagramas de secuencia en Mermaid (inglés)](https://mermaid.js.org/syntax/sequenceDiagram.html) · referencia
- [Documenting Architecture Decisions, de Michael Nygard (inglés)](https://cognitect.com/blog/2011/11/15/documenting-architecture-decisions) · lectura
- [Architecture Decision Records: plantillas y herramientas (inglés)](https://adr.github.io/) · referencia
- [Diagramas en GitHub con Mermaid (inglés)](https://docs.github.com/en/get-started/writing-on-github/working-with-advanced-formatting/creating-diagrams) · referencia
- [OSS y BSS, capítulo 33 de Cómo funciona un telco](https://aaramirez.github.io/telco/33-oss-y-bss.html) · lectura
