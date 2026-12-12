---
titulo: "Saber qué hay y dónde: inventario, GIS, factibilidad y direcciones IP"
curso: "Arquitectura de los sistemas de un telco: qué hace cada uno y cómo se hablan"
posicion: "Capítulo 05 de 20"
url: https://aaramirez.github.io/arquitectura-de-sistemas-telco/05-inventario-y-factibilidad.html
autor: "Alexander A. Ramírez M."
licencia: "CC BY-SA 4.0 (https://creativecommons.org/licenses/by-sa/4.0/deed.es)"
---

# Saber qué hay y dónde: inventario, GIS, factibilidad y direcciones IP

*Antes de vender una conexión, alguien tiene que saber si hay fibra en la calle, una caja con un puerto libre y una dirección IP para la casa. Este capítulo presenta los cuatro sistemas que responden «¿se puede?» y «¿con qué?», y la reserva que impide prometer dos veces el mismo puerto.*

> Versión en Markdown de la página, para leerla con un asistente de IA. Los laboratorios y diagramas interactivos están en https://aaramirez.github.io/arquitectura-de-sistemas-telco/05-inventario-y-factibilidad.html.

Un miércoles a la noche, Carmen Díaz escribe su dirección en la web de Fibra Ejemplo: quiere fibra en la casa 214 de Las Acacias. La web tiene que contestarle en segundos si se puede, y no lo sabe de memoria. Detrás de la página hay cuatro sistemas que se reparten la respuesta. Uno sabe por dónde pasa la fibra en la calle. Otro sabe qué puertos de la OLT y de cada caja están ocupados. Un tercero junta esas dos respuestas y le contesta al canal de venta. Y un cuarto sabe qué dirección IP le va a tocar a la casa.

En los capítulos anteriores el mapa de Fibra Ejemplo creció con los canales, el CRM y todo lo que vende y cobra. Ahora entra la primera parte de la capa de operación: los sistemas que saben **qué hay y dónde**. Son los que evitan la peor promesa de un operador, la que no se puede cumplir.

*Diagrama: **El mapa de Fibra Ejemplo, versión 4.** Las seis capas de siempre, con los sistemas en las mismas posiciones que en todo el curso. Encendidos, en la capa de operación (azul), los cuatro de este capítulo: GIS, inventario, factibilidad e IPAM. Atenuados, los que vienen después. La flecha continua del CRM a la factibilidad es la primera pregunta de toda venta: «¿hay cobertura en la casa 214?». Es continua porque el CRM pide y espera la respuesta.* ([ver el diagrama](https://aaramirez.github.io/arquitectura-de-sistemas-telco/05-inventario-y-factibilidad.html#05-diagrama-1))

## La analogía de la bodega con su plano

> **Imagínalo así.** Piensa en una ferretería grande con una bodega atrás. El vendedor del mostrador no promete un taladro sin mirar la pantalla: el sistema de la bodega le dice cuántos quedan, en qué estante y si alguno ya está apartado para otro cliente. Detrás de ese sistema hay un plano de la bodega con los pasillos y los estantes, y un inventario con lo que hay en cada uno. Cuando el vendedor cobra, el taladro queda apartado a nombre del cliente; cuando el cliente lo retira, sale del inventario. Si alguien sacó un taladro sin registrarlo, el plano y el inventario dicen una cosa y el estante dice otra, y el próximo vendedor promete algo que no existe.

En un operador de fibra, la bodega es la red y lo que se vende es un camino de luz desde la central hasta la casa. El plano de la bodega es el **GIS** de planta; el inventario de los estantes es el **inventario de red**; el vendedor que mira la pantalla le pregunta a la **factibilidad**; y las direcciones IP, que también se acaban, las lleva el **IPAM**. Cada uno tiene su trabajo, y el capítulo los presenta con la ficha de siempre: qué hace, qué no hace, de qué datos es dueño, con quién habla, quién lo usa, ejemplos del mercado y dónde se estudia a fondo.

*Diagrama: **Las cuatro fichas, lado a lado.** Una columna por sistema y una fila por cada parte de la ficha. Léela por filas para comparar: en «Qué no hace» se ve que ninguno de los cuatro configura equipos ni vende; en «★ Dueño de», que cada dato tiene un solo dueño (la planta es del GIS, los puertos del inventario, las respuestas de la factibilidad y las direcciones del IPAM). La última fila dice en qué capítulo de qué curso se estudia cada uno a fondo.* ([ver el diagrama](https://aaramirez.github.io/arquitectura-de-sistemas-telco/05-inventario-y-factibilidad.html#05-diagrama-2))

## Ficha del GIS de planta

Un **GIS** (*Geographic Information System*, sistema de información geográfica) es un programa que guarda objetos con su posición sobre la Tierra y los dibuja en un mapa. En un operador de fibra, el GIS de planta es el plano de la **planta externa** (*outside plant*): todo lo que está fuera de la central, en postes, ductos y fachadas. Para Las Acacias tiene la troncal de unos 3 km desde la central Norte hasta el armario `ARM-ACA-01` de la entrada, los cables de distribución que recorren las 32 manzanas y la caja de cada manzana.

Esas cajas son las **NAP** (*Network Access Point*, punto de acceso a la red), la caja de la calle donde se conecta la acometida de cada casa. En Las Acacias se llaman `NAP-ACA-NN`, con NN el número de la manzana, y tienen dos **splitters** (divisores ópticos) de 1:8, uno por cada mitad de la manzana. El GIS sabe dónde está cada caja, qué fibra la alimenta y qué splitter del armario está más arriba. Sabe, por ejemplo, que la casa 214 queda frente a la `NAP-ACA-14`.

El GIS también es dueño de algo que parece de otro mundo: **las direcciones**. La misma casa puede llegar escrita como «Las Acacias 214», «Acacias mz 14 casa 214» o «Urb. Las Acacias, manzana catorce». El GIS tiene la lista oficial de direcciones del barrio, cada una con su punto en el mapa, y **normaliza**: convierte cualquier forma de escribirla en una sola, con un identificador estable. El capítulo 2 explicó por qué esa dirección normalizada es un dato maestro ([De quién es cada dato](https://aaramirez.github.io/arquitectura-de-sistemas-telco/02-fuente-de-verdad.html)).

- **Qué hace:** dibuja y documenta la planta externa (postes, cables, cajas NAP, splitters y fibras), normaliza las direcciones y diseña las redes nuevas, de donde sale la lista de materiales.
- **Qué no hace:** no sabe qué cliente usa cada puerto de la OLT, porque eso es del inventario de red, y no configura ningún equipo.
- **★ Dueño de:** la planta externa y las direcciones normalizadas.
- **Con quién habla:** la factibilidad, que le pregunta qué caja atiende una dirección; el inventario, con el que comparte el punto donde la fibra entra a la OLT; el ERP, al que le pasa la lista de materiales de una obra; y el FSM, que le lleva al técnico el plano del tramo.
- **Quién lo usa:** ingeniería de planta, proyectos y los técnicos en la calle.
- **Ejemplos del mercado:** OZMap, QGIS y 3-GIS.
- **A fondo en:** [OSS, cap. 3 «Inventario físico»](https://aaramirez.github.io/oss/03-inventario-fisico.html) para la planta en el mapa, y el curso [GPON](https://aaramirez.github.io/gpon/temario.html) para los splitters, las pérdidas y las potencias, que son su dueño.

## Ficha del inventario de red

Si el GIS es el plano de la calle, el **inventario de red** es el registro de todo lo que hay dentro de la central y de cada casa, y de quién lo usa. Guarda dos clases de cosas. Los **recursos físicos** (*physical resources*), que se pueden tocar: la `OLT-NORTE-1`, su tarjeta 5, sus 8 puertos **PON** (*Passive Optical Network*, red óptica pasiva, el árbol de fibra que sale de cada puerto) y cada **ONT** (*Optical Network Terminal*, terminal de red óptica), el equipo en casa del cliente. Y los **recursos lógicos** (*logical resources*), que no se tocan pero se acaban: las **VLAN** (*Virtual LAN*, red local virtual), los carriles separados por donde viaja cada servicio, y los números de ONT dentro de cada puerto PON.

Lo que lo hace indispensable es la tercera cosa que guarda: **la relación entre cada servicio y sus recursos**. El servicio de Internet de Carmen, con el perfil `acceso-500-250`, usa la ONT 5 del puerto `0/5/3` (`0/5/3/5`), con serie `EJMP0002D214`, la VLAN 100 de Internet y la C-VLAN 1305 hacia el BNG. Con esa relación se contesta, en las dos direcciones, «¿qué usa el servicio de Carmen?» y «¿a quién afecta si se cae el puerto `0/5/3`?».

*Diagrama: **La casa 214 en tres sistemas.** Tres columnas, una por sistema, y en cada una lo que ese sistema sabe de la misma casa, de arriba abajo. El GIS va de la dirección normalizada a la caja `NAP-ACA-14`, al splitter del armario y al puerto PON `0/5/3` donde llega la fibra. El inventario va de la tarjeta 5 de la OLT al puerto `0/5/3`, a la ONT 5 y al servicio con sus VLAN. El IPAM va del pool de Las Acacias a la dirección `100.64.12.142`. Las dos flechas entre columnas llevan la **clave compartida**: el puerto `0/5/3` une el GIS con el inventario y la línea `0/5/3:5` une el inventario con el IPAM. Sin esas claves, cada sistema sabría su parte y nadie podría unirlas.* ([ver el diagrama](https://aaramirez.github.io/arquitectura-de-sistemas-telco/05-inventario-y-factibilidad.html#05-diagrama-3))

- **Qué hace:** registra los recursos físicos y lógicos, asigna y reserva puertos, y une cada servicio con los recursos que usa.
- **Qué no hace:** no configura la OLT (eso lo hace el gestor de OLT, capítulo 6) y no sabe de precios ni de facturas.
- **★ Dueño de:** los recursos (puertos, ONT, VLAN) y los servicios instalados con sus recursos.
- **Con quién habla:** el GIS, la factibilidad, el IPAM, el orquestador (que confirma las reservas durante el alta), el gestor de OLT (del que recibe lo que la red dice que existe), la gestión de servicio (que le pregunta a quién afecta una falla) y el ERP (que lleva el costo de cada equipo).
- **Quién lo usa:** ingeniería, aprovisionamiento y el NOC.
- **Ejemplos del mercado:** NetBox y los módulos de inventario de las suites OSS.
- **A fondo en:** [OSS, cap. 3 «Inventario físico»](https://aaramirez.github.io/oss/03-inventario-fisico.html) y [cap. 4 «Inventario lógico y de servicios»](https://aaramirez.github.io/oss/04-inventario-logico.html).

Una aclaración que evita confusiones: el inventario de red **no es** la **CMDB** (*Configuration Management Database*, base de datos de gestión de la configuración), el inventario de los sistemas informáticos y los servidores donde corren. La CMDB sabe en qué servidor corre el RADIUS; el inventario de red sabe qué ONT tiene Carmen. Las dos son inventarios, pero de mundos distintos, y la CMDB aparece en el capítulo 17.

## Ficha de la factibilidad

La **factibilidad** (*service qualification*, calificación del servicio) es la respuesta a la pregunta de ventas: «¿le puedo vender esto a esta dirección?». No es un dato que alguien guarde de antemano, sino una cuenta que se hace en el momento con lo que saben los otros dos. Por eso en muchos operadores es un módulo pequeño, y en otros es una función dentro del GIS o del inventario. En el mapa de Fibra Ejemplo es una caja propia porque tiene una frontera clara: recibe una dirección y devuelve un «sí» o un «no» con su motivo, y nada más.

Para contestar, la factibilidad hace tres preguntas en orden:

1. **¿Qué caja atiende la dirección?** Se lo pregunta al GIS, que normaliza la dirección y busca la caja NAP más cercana por recorrido real.
2. **¿Hay un puerto libre en esa caja y espacio en el puerto PON?** Se lo pregunta al inventario. No basta con la caja: el puerto PON de la OLT del que cuelga también tiene un límite de ONT y de capacidad.
3. **¿Qué se puede vender ahí?** Esa no la contesta la factibilidad: el canal se la pregunta al catálogo, que sabe qué planes se ofrecen en cada zona.

*Diagrama: **La factibilidad de la casa 214, mensaje por mensaje.** Participantes arriba, el tiempo hacia abajo. ① y ② son la dirección que Carmen escribe en la web y la pregunta que la web le pasa a la pasarela de APIs, la puerta única de los canales. En ③ la pasarela le pregunta a la factibilidad; en el mundo TM Forum esa pregunta tiene contrato propio, la Open API TMF645. En ④ y ⑤ la factibilidad le pregunta al GIS qué caja atiende la dirección. De ⑥ a ⑧ habla con el inventario: puerto libre, espacio en el PON y el apartado del puerto por unas horas. En ⑨ contesta «factible», y en ⑩ y ⑪ la pasarela le pide al catálogo las ofertas (TMF620). A la derecha, las fases: la mitad de los mensajes son del inventario.* ([ver el diagrama](https://aaramirez.github.io/arquitectura-de-sistemas-telco/05-inventario-y-factibilidad.html#05-diagrama-4))

La respuesta tiene **fecha de vencimiento**. Entre el «sí» y el momento en que Carmen pulsa «Contratar» pueden pasar minutos u horas, y en ese tiempo otro vendedor puede tomar el puerto. Por eso la factibilidad hace algo más que contestar: **aparta** el puerto por unas horas. La sección «Reservar y confirmar» cuenta qué pasa con ese apartado.

- **Qué hace:** busca la caja NAP más cercana a la dirección, verifica que haya un puerto libre y capacidad, y aparta el puerto por unas horas.
- **Qué no hace:** no vende (le responde al canal o al CRM) y no dibuja la planta (la consulta en el GIS).
- **★ Dueño de:** las respuestas de factibilidad y las reservas temporales.
- **Con quién habla:** el GIS, el inventario, el CRM, la pasarela de **APIs** (*Application Programming Interfaces*, interfaces de programación: las puertas por donde un programa le pide datos a otro), por donde preguntan la web y la app y el catálogo.
- **Quién lo usa:** ventas, tiendas y los canales digitales, cuando el cliente escribe su dirección en la web.
- **Ejemplos del mercado:** la función de factibilidad de OZMap y los módulos de factibilidad de las suites OSS.
- **A fondo en:** [OSS, cap. 5 «Factibilidad, reserva y asignación de recursos»](https://aaramirez.github.io/oss/05-factibilidad-y-asignacion.html).

Míralo con cinco casas distintas. Fíjate en qué sistema contesta cada pregunta y en que una respuesta negativa también lleva su motivo.

> **Laboratorio interactivo: El mapa de Fibra Ejemplo, versión 4**
>
> Elige una de las cinco casas de Las Acacias (o una de Los Robles) y mira en el mapa qué sistema contesta cada pregunta de la factibilidad, con el dato escrito sobre cada flecha. La estrella marca al dueño de la respuesta y el rombo a los que consultó. Compara la casa 214 con la dirección mal escrita, con la que ya tiene servicio y con la del barrio sin red.
>
> Toca o enfoca un sistema del mapa para ver su ficha. Las flechas rojas son respuestas negativas.
>
> Se usa en la página: https://aaramirez.github.io/arquitectura-de-sistemas-telco/05-inventario-y-factibilidad.html#05-lab-1

## Ficha del IPAM, DHCP y DNS

Las direcciones IP también se acaban, y alguien tiene que llevar la cuenta. Ese es el **IPAM** (*IP Address Management*, gestión de direcciones IP): el registro de qué bloques de direcciones tiene el operador, cómo se reparten entre zonas y qué dirección tiene cada cosa. A su lado viven dos servicios clásicos de Internet. El **DHCP** (*Dynamic Host Configuration Protocol*, protocolo de configuración dinámica de equipos) entrega una dirección a cada equipo que la pide al conectarse. El **DNS** (*Domain Name System*, sistema de nombres de dominio) traduce nombres como `radius-1` a direcciones.

En Fibra Ejemplo el IPAM lleva tres repartos que conviene distinguir:

- **Los pools de clientes.** Un **pool** (conjunto de direcciones) es un bloque que se reparte a medida que las casas se conectan. El de Las Acacias es `100.64.12.0/22`, dentro del bloque `100.64.0.0/16` del `BNG-NORTE-1`. Carmen tiene `100.64.12.142` y Elena, `100.64.12.37`. El IPAM sabe qué pool usa cada barrio; la dirección exacta de cada sesión la entrega el BNG con RADIUS, como explica el curso [BNG, cap. 7 «Asignación de IP»](https://aaramirez.github.io/bng/07-asignacion-de-ip.html).
- **Las IP fijas.** Las pymes que necesitan siempre la misma dirección la reciben del bloque `198.51.100.0/25`. La Farmacia Las Acacias tiene `198.51.100.30`. Aquí el IPAM sí asigna una por una, porque una IP fija repetida deja a dos clientes sin servicio.
- **La red de gestión.** Las OLT, los BNG y los servidores se administran por una red separada de la de los clientes, `10.10.0.0/16`, con la VLAN 50 en las casas. Sus direcciones y sus nombres DNS también son del IPAM.

- **Qué hace:** administra pools y prefijos, asigna las IP fijas y las direcciones de gestión, y publica los nombres en el DNS.
- **Qué no hace:** no abre sesiones (eso lo hace el BNG con RADIUS) y no sabe de clientes: solo de direcciones.
- **★ Dueño de:** los pools, las direcciones IP asignadas y los nombres DNS.
- **Con quién habla:** el inventario, el orquestador (que le pide una dirección durante el alta), RADIUS y el BNG.
- **Quién lo usa:** ingeniería de red y aprovisionamiento.
- **Ejemplos del mercado:** NetBox y phpIPAM como IPAM; Kea como servidor DHCP y BIND como servidor DNS.
- **A fondo en:** [OSS, cap. 4 «Inventario lógico y de servicios»](https://aaramirez.github.io/oss/04-inventario-logico.html) y [BNG, cap. 7](https://aaramirez.github.io/bng/07-asignacion-de-ip.html).

NetBox es un buen ejemplo para ver dónde termina cada sistema, porque hace a la vez de inventario y de IPAM. Pruébalo con los datos de la central Norte.

### Práctica (en el navegador): Carga la central Norte en NetBox y pregúntale por su API

Vas a usar la demostración pública de **NetBox**, un inventario de red e IPAM de código abierto, en `demo.netbox.dev`. Es una instancia compartida para pruebas: creas un usuario de demostración en un clic, sin correo, y los datos se borran cada noche a las 04:00 UTC. No instalas nada. Como otros visitantes cargan datos a la vez, agrega tus iniciales (aquí, `XX`) a los nombres para no chocar.

1. Entra a [demo.netbox.dev](https://demo.netbox.dev/), toca el enlace para crear una cuenta (*Create a Personal Demo Account*) y deja que genere el usuario y la clave.
2. En *Organization → Sites*, agrega el sitio `Central Norte XX`. En *Devices*, crea un fabricante `Marca A XX`, un tipo de equipo `OLT-A XX` de ese fabricante y un rol `OLT`. Después agrega el equipo `OLT-NORTE-1-XX`, con ese tipo, ese rol y ese sitio.
3. En la página del equipo, usa *Add Components → Interfaces* y crea las interfaces `pon 0/5/[0-7]` de tipo *GPON*: el rango entre corchetes crea las ocho de una vez. Si tu versión no acepta el rango, crea al menos `pon 0/5/3`. En su descripción escribe `Las Acacias, manzanas 13 a 16`.
4. En *IPAM → Prefixes*, agrega `100.64.12.0/22` con la descripción `Pool Las Acacias XX`. En *IPAM → IP Addresses*, agrega `100.64.12.142/22` con la descripción `casa 214 XX, linea 0/5/3:5`. Si NetBox avisa que el prefijo o la dirección ya existen (otro visitante los cargó), crea antes una **VRF** (*Virtual Routing and Forwarding*, enrutamiento y reenvío virtual), un espacio de direcciones aparte, llamada `FIBRA-XX`, en *IPAM → VRFs* y elígela en los dos formularios.
5. En el menú de tu usuario, arriba a la derecha, abre *API Tokens*, crea un token y cópialo: NetBox lo muestra una sola vez. Empieza con `nbt_`.
6. En la terminal, guarda el token en una variable (reemplaza el texto entre comillas) y haz las tres consultas. Cambia `XX` por tus iniciales.

```
# Windows (PowerShell)
$env:NB = "pega-aqui-tu-token"
curl.exe -s -H "Authorization: Bearer $env:NB" -H "Accept: application/json; indent=4" "https://demo.netbox.dev/api/dcim/interfaces/?device=OLT-NORTE-1-XX&name=pon%200/5/3"
curl.exe -s -H "Authorization: Bearer $env:NB" -H "Accept: application/json; indent=4" "https://demo.netbox.dev/api/ipam/ip-addresses/?q=casa%20214%20XX"
curl.exe -s -H "Authorization: Bearer $env:NB" -H "Accept: application/json; indent=4" "https://demo.netbox.dev/api/ipam/prefixes/?q=Pool%20Las%20Acacias%20XX"

# macOS y Linux
export NB="pega-aqui-tu-token"
curl -s -H "Authorization: Bearer $NB" -H "Accept: application/json; indent=4" "https://demo.netbox.dev/api/dcim/interfaces/?device=OLT-NORTE-1-XX&name=pon%200/5/3"
curl -s -H "Authorization: Bearer $NB" -H "Accept: application/json; indent=4" "https://demo.netbox.dev/api/ipam/ip-addresses/?q=casa%20214%20XX"
curl -s -H "Authorization: Bearer $NB" -H "Accept: application/json; indent=4" "https://demo.netbox.dev/api/ipam/prefixes/?q=Pool%20Las%20Acacias%20XX"
```

7. Con la sesión abierta en el navegador, abre también `https://demo.netbox.dev/api/`: es la misma API, navegable con clics.

**Qué observar:** cada respuesta es un objeto **JSON** (*JavaScript Object Notation*, notación de objetos de JavaScript), texto con pares de nombre y valor, con su `id`, su `url` y los campos que cargaste; el puerto trae su `device` y su `type` (`gpon`), y la dirección trae su `address` y su `description`. NetBox modela bien la parte de **adentro** de la central: sitio, equipo, tarjetas y puertos, prefijos y direcciones, con una **API REST** (*Representational State Transfer*, transferencia de estado representacional), una dirección web por cada tipo de objeto, para cada uno. Pero fíjate en lo que tuviste que escribir a mano en una descripción: que la línea `0/5/3:5` es la casa 214 y que el puerto `0/5/3` atiende las manzanas 13 a 16. La planta óptica (el armario, las cajas NAP, los splitters, la fibra por la calle) y la dirección normalizada no tienen un lugar natural aquí: son del GIS. Es la misma frontera de las fichas: un sistema para lo que hay en los equipos y otro para lo que hay en la calle, unidos por el puerto. Si tu versión de NetBox muestra otros nombres de menú, búscalos por el objeto (*Sites*, *Devices*, *Interfaces*, *Prefixes*). Los datos se borran solos esa noche.

## Reservar y confirmar

Volvamos al apartado que la factibilidad hizo para Carmen. La venta de un alta de fibra no ocurre en un instante: entre la consulta y la instalación pasan horas y días, y en ese tiempo el puerto 6 de la `NAP-ACA-14` puede quedar prometido a otra persona. La solución es dar la vida del puerto en pasos, cada uno con su dueño y su vencimiento.

1. **Apartado** (unas horas). Cuando la factibilidad responde «sí» a una venta en curso, le pide al inventario que aparte el puerto. Si Carmen no contrata en ese plazo, el apartado expira solo y el puerto vuelve a estar libre.
2. **Reservado** (15 días). Cuando Carmen contrata y se crea el pedido `PC-48213`, el apartado se convierte en una reserva a nombre del pedido, con un plazo que alcanza para agendar e instalar. En Fibra Ejemplo son 15 días, como en el curso OSS.
3. **Asignado.** Cuando Jorge instala la ONT y carga en su app la serie `EJMP0002D214` y la potencia, el orquestador le confirma al inventario la reserva: el puerto pasa a estar en uso por el servicio de Carmen.
4. **Liberado.** Si la venta se cae en cualquier punto, alguien tiene que devolver el puerto. Y cuando un servicio se da de baja, el puerto pasa un tiempo en cuarentena antes de volver a ofrecerse.

*Diagrama: **La vida de un puerto de caja.** Cinco estados en fila, con el evento que provoca cada paso escrito sobre la flecha: el cliente elige (apartado), firma el pedido (reservado), el técnico confirma (asignado) y la baja (cuarentena). Las flechas verdes son las que devuelven el puerto a «libre»: el apartado que expira, la venta que se cae o la reserva que vence, y el fin de la cuarentena. Son las que más se olvidan. Aparte, «bloqueado», al que se llega desde cualquier estado por daño u obra.* ([ver el diagrama](https://aaramirez.github.io/arquitectura-de-sistemas-telco/05-inventario-y-factibilidad.html#05-diagrama-5))

Fíjate en quién hace cada paso: la factibilidad aparta, el pedido convierte el apartado en reserva, el orquestador confirma y el inventario guarda el estado de todos. Ninguno de los cuatro sistemas del capítulo decide la venta, pero sin ellos dos vendedores pueden prometer el mismo puerto. El laboratorio lo muestra con el último puerto libre de una caja.

> **Laboratorio interactivo: La reserva que expira**
>
> La caja `NAP-ACA-11` tiene un solo puerto libre en su mitad norte y dos ventas lo quieren: Andrés en la tienda y una venta por la web. Prueba primero sin reserva y mira dónde aparece el choque. Después activa el apartado y mueve su plazo y la hora en que Andrés firma: busca el caso en que el apartado vence y Andrés pierde la venta.
>
> La caja NAP-ACA-11 tiene un solo puerto libre en su mitad norte. Andrés consulta la factibilidad de la casa 170 en la tienda a las 0 h; la venta web es de la casa 172, en la misma mitad.
>
> Se usa en la página: https://aaramirez.github.io/arquitectura-de-sistemas-telco/05-inventario-y-factibilidad.html#05-lab-2

El laboratorio deja una lección que no es técnica: el plazo del apartado lo decide el negocio. Muy corto, y el vendedor que tarda en cerrar pierde el puerto; muy largo, y los puertos quedan apartados para clientes que nunca firman. Lo técnico es que el plazo exista y que alguien lo haga cumplir.

## Cuando el mapa no coincide con la calle

Todo lo anterior funciona si los sistemas dicen la verdad. En la práctica, la planta cambia todos los días: un técnico conecta una casa en el puerto 7 porque el 6 está dañado y lo anota después, o no lo anota; una cuadrilla reemplaza un tramo de cable y el plano de lo construido llega una semana tarde; una ONT se cambia en una reparación y la serie nueva nunca llega al inventario. A esa distancia entre lo documentado y lo real se le llama **deuda de documentación** (*documentation debt*), y crece en silencio hasta que una venta choca con ella.

El caso clásico de Fibra Ejemplo es la casa 231, en el puerto 2 de la `NAP-ACA-15`. La ONT instalada es la `EJMP0002E531`, pero la orden se cargó con la `EJMP0002E351`: dos cifras invertidas. El inventario dice una serie; la red, otra. Mientras nadie compare, todo parece estar bien.

La defensa es la **reconciliación** (*reconciliation*): comparar periódicamente lo que dicen los sistemas con lo que dice la red, y tratar cada diferencia. La red habla a través del gestor de OLT, que lee qué ONT están conectadas en cada puerto y con qué serie. El técnico habla a través del FSM, con las fotos y las lecturas de su visita. Y lo documentado está en el GIS y el inventario.

*Diagrama: **La reconciliación del inventario.** A la izquierda, las tres fuentes: lo documentado (GIS e inventario), lo que la red dice (gestor de OLT) y lo que el técnico vio (FSM), unidas al comparador con flechas de puntos porque la comparación corre por lotes, de noche. En el centro, el comparador cruza las tres por el puerto y por la serie. A la derecha, tres diferencias típicas con su salida: una serie distinta se corrige con la lectura de la red; un puerto que figura libre pero está ocupado se verifica con una orden de trabajo; una reserva de un pedido cancelado se libera. Abajo, la regla que vale para las tres.* ([ver el diagrama](https://aaramirez.github.io/arquitectura-de-sistemas-telco/05-inventario-y-factibilidad.html#05-diagrama-6))

Dos reglas hacen que la reconciliación ayude en lugar de crear más desorden. La primera: **cada diferencia tiene un sentido de corrección.** Para lo que está conectado, la red manda: si el gestor de OLT ve la `EJMP0002E531` en `0/5/3/6`, esa es la ONT, y se corrige el inventario. Para lo que está en la calle, manda la visita: si el GIS dice que el puerto 4 de una caja está libre y el técnico encontró un cliente conectado, se verifica antes de vender. La segunda: **se corrige sin borrar la historia.** La corrección queda registrada con su causa, su fecha y su evidencia, porque la próxima vez que algo no cuadre alguien va a preguntar quién cambió qué.

> **Un caso real.** Un operador FTTH de la región tenía una tasa de instalaciones fallidas que nadie lograba bajar: los técnicos llegaban a casas vendidas como factibles y encontraban la caja llena. Al revisar, el problema no estaba en la factibilidad, que respondía bien con los datos que tenía, sino en los datos: las reparaciones cambiaban puertos y nadie actualizaba el inventario. La solución fue doble. Por un lado, una reconciliación nocturna entre las lecturas de las OLT y el inventario, con una bandeja de diferencias que un equipo pequeño revisaba cada mañana. Por el otro, la app del técnico dejó de permitir cerrar una visita sin escanear la serie de la ONT y elegir el puerto en la caja. La lección: una factibilidad es tan buena como el inventario que consulta, y el inventario se mantiene en la misma operación diaria, no con campañas de limpieza.

## El detalle está en OSS y en GPON

Estos cuatro sistemas son, en el lenguaje del capítulo 1, parte del **OSS** (*Operations Support System*, sistema de soporte de operaciones). El curso [OSS](https://aaramirez.github.io/oss/temario.html) los desarrolla a fondo: el inventario físico, con las jerarquías de nombres y el ciclo de vida de cada equipo, en el capítulo 3; el inventario lógico, el IPAM y el análisis de impacto en el capítulo 4; y la factibilidad, la reserva, las reglas de asignación y la concurrencia entre dos vendedores en el capítulo 5. La planta óptica, con sus splitters, sus pérdidas y el cálculo de potencia de la casa más lejana, es del curso [GPON](https://aaramirez.github.io/gpon/temario.html). Y el recorrido de un técnico por el mapa de la planta está contado en [La planta en el mapa, capítulo 37 de Cómo funciona un telco](https://aaramirez.github.io/telco/37-la-planta-en-el-mapa.html).

Lo que este curso agrega es la vista del conjunto: quién es dueño de cada dato y quién solo lo consulta. La matriz lo resume.

*Diagrama: **Matriz de dueños de los datos del capítulo.** Una fila por dato y una columna por sistema. Cada fila tiene una sola estrella (★), el sistema que crea y corrige el dato, y rombos (◇) para los que lo leen o guardan la referencia. Fíjate en dos filas parecidas que tienen dueños distintos: la respuesta y el apartado de horas son de la factibilidad, pero la reserva del puerto a nombre del pedido es del inventario. Y en la fila de la configuración aplicada en la OLT: el inventario la consulta, pero su dueño es el gestor de OLT, que aparece en el capítulo 6.* ([ver el diagrama](https://aaramirez.github.io/arquitectura-de-sistemas-telco/05-inventario-y-factibilidad.html#05-diagrama-7))

### ¿Qué sistema lo hace?

Las funciones de este capítulo, en lenguaje de negocio, con el sistema dueño (★) y los que solo consultan (◇). Salen del catálogo común del curso, el mismo que usa el buscador del mapa.

| Función | ★ Dueño | ◇ Consultan |
|---|---|---|
| Saber si una casa tiene cobertura | Factibilidad | CRM, web, app, tiendas, GIS, inventario |
| Ubicar la caja NAP más cercana a una casa | GIS | Factibilidad, FSM |
| Ver por dónde pasa un cable de fibra | GIS | FSM, gestión de servicio |
| Normalizar la dirección de un cliente | GIS | CRM, factibilidad |
| Documentar la planta construida | GIS | FSM, inventario |
| Saber cuántos puertos libres quedan en una caja | Inventario | Factibilidad, GIS |
| Reservar un puerto al vender | Inventario | Factibilidad, órdenes |
| Confirmar el puerto al instalar | Inventario | Orquestador, FSM |
| Saber qué VLAN lleva cada servicio | Inventario | Gestor de OLT, BNG |
| Saber qué clientes cuelgan de un splitter | Inventario | Gestión de servicio, GIS |
| Ver la ocupación de los puertos PON de una OLT | Inventario | Gestor de OLT, BI e IA |
| Asignar una IP fija a una pyme | IPAM | Orquestador, RADIUS |
| Saber qué pool de IP usa un barrio | IPAM | BNG, RADIUS |
| Dar de alta un nombre en el DNS | IPAM | — |

> **En la práctica.** Si trabajas en ventas o en atención, la pregunta útil no es «¿hay cobertura?» sino «¿qué dice la factibilidad y por qué?»: un «no» por barrio sin red es demanda para el próximo despliegue, un «no» por caja sin puertos es un aviso para ingeniería y un «ya tiene servicio» es un caso del CRM. Si trabajas en campo, cada serie mal escaneada y cada puerto cambiado sin registrar se convierten, semanas después, en una venta que choca en la calle. Y si te piden un tablero de ocupación de puertos, sale del inventario, no de una planilla aparte: una segunda copia de los puertos es el comienzo de la próxima reconciliación.

Lo que te llevas: **solo se vende lo que el inventario sabe que existe, y se reserva antes de prometerlo.** El GIS sabe qué hay en la calle, el inventario qué hay en los equipos y quién lo usa, el IPAM qué direcciones quedan, y la factibilidad junta las tres respuestas en el momento de la venta. En el capítulo 7 este mismo inventario vuelve a aparecer, del otro lado: cuando se corta una fibra, es el que dice a quién afecta.

### Pruébate

- **¿Por qué el GIS es el dueño de las direcciones y no el CRM?**
  Respuesta: Porque la dirección normalizada es un dato maestro ligado a un punto del mapa y a la planta que lo atiende. El CRM guarda la referencia a esa dirección para cada cliente, pero si cada sistema la escribiera a su manera la factibilidad no encontraría la caja y no se podrían cruzar los datos.
- **¿Qué tres preguntas hace la factibilidad y a quién le hace cada una?**
  Respuesta: Qué caja atiende la dirección (al GIS), si hay un puerto libre en la caja y espacio en el puerto PON (al inventario) y, ya fuera de la factibilidad, qué se puede vender ahí (el CRM al catálogo).
- **¿Qué diferencia hay entre el apartado de la factibilidad y la reserva del pedido?**
  Respuesta: El apartado dura unas horas, mientras se cierra la venta, y expira solo; la reserva nace cuando se firma el pedido, queda a su nombre y dura lo necesario para instalar (15 días en Fibra Ejemplo).
- **El inventario dice que la casa 231 tiene la ONT `EJMP0002E351` y el gestor de OLT lee la `EJMP0002E531`. ¿Quién tiene razón y qué se hace?**
  Respuesta: Para lo que está conectado manda la red: se corrige el inventario con la lectura del gestor de OLT, dejando registrada la causa y la fecha, sin borrar la historia.
- **¿Por qué el IPAM asigna una por una las IP fijas y no las direcciones de las casas normales?**
  Respuesta: Porque las casas reciben su dirección del pool del barrio cuando se conectan (la entrega el BNG con RADIUS), mientras que una IP fija se promete a un cliente y no puede repetirse.

### Para investigar

*Estas preguntas no se responden en el capítulo: búscalas por tu cuenta.*

1. ¿Qué significa el «/22» de `100.64.12.0/22` y cómo se calcula cuántas direcciones tiene un bloque así?
   Pista: busca «notación CIDR».
2. ¿Por qué el bloque `100.64.0.0/10` no se usa en Internet y para qué lo reservó la IETF?
   Pista: busca «[RFC 6598](https://www.rfc-editor.org/rfc/rfc6598) shared address space».
3. ¿Qué es un sistema de coordenadas geográficas y por qué dos GIS pueden dibujar el mismo poste en lugares distintos si usan sistemas diferentes?
   Pista: busca «WGS84 y proyecciones cartográficas».
4. ¿Cómo sabe un servidor DHCP de qué casa viene un pedido si todas las ONT piden lo mismo?
   Pista: busca «DHCP opción 82 identificador de circuito».
5. ¿Qué es un registro PTR del DNS y por qué un operador lo configura para sus bloques de direcciones?
   Pista: busca «DNS inverso in-addr.arpa».

### Para saber más

- [Factibilidad, reserva y asignación de recursos, capítulo 5 del curso OSS](https://aaramirez.github.io/oss/05-factibilidad-y-asignacion.html) · lectura
- [Inventario lógico y de servicios, capítulo 4 del curso OSS](https://aaramirez.github.io/oss/04-inventario-logico.html) · lectura
- [La planta en el mapa, capítulo 37 de Cómo funciona un telco](https://aaramirez.github.io/telco/37-la-planta-en-el-mapa.html) · lectura
- [Documentación de la API REST de NetBox (inglés)](https://netboxlabs.com/docs/netbox/integrations/rest-api/) · referencia
- [Demostración pública de NetBox](https://demo.netbox.dev/) · herramienta
