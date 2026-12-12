---
titulo: "El mapa completo: los sistemas de un telco en seis capas"
curso: "Arquitectura de los sistemas de un telco: qué hace cada uno y cómo se hablan"
posicion: "Capítulo 01 de 20"
url: https://aaramirez.github.io/arquitectura-de-sistemas-telco/01-el-mapa-completo.html
autor: "Alexander A. Ramírez M."
licencia: "CC BY-SA 4.0 (https://creativecommons.org/licenses/by-sa/4.0/deed.es)"
---

# El mapa completo: los sistemas de un telco en seis capas

*Un operador de fibra, aun pequeño, tiene una treintena de sistemas que se reparten el trabajo. Este capítulo los pone en un solo dibujo de seis capas, presenta a Fibra Ejemplo y enseña a leer un mapa de sistemas para contestar la pregunta que ordena todo el curso: ¿qué sistema lo hace?*

> Versión en Markdown de la página, para leerla con un asistente de IA. Los laboratorios y diagramas interactivos están en https://aaramirez.github.io/arquitectura-de-sistemas-telco/01-el-mapa-completo.html.

Es lunes, nueve de la mañana, en la sala de reuniones de **Fibra Ejemplo**, un proveedor de Internet por fibra con unos cien mil clientes. **Fernando**, el gerente de tecnología, abre la reunión con una pregunta que parece sencilla: «Cuando una clienta cambia la clave del Wi-Fi desde la app, ¿qué sistema lo hace?».

La jefa de ventas dice que la app. El supervisor de atención dice que el CRM, porque ahí queda registrado. Un ingeniero de red dice que la ONT, porque la clave vive en el equipo de la casa. Los tres tienen un pedazo de razón y ninguno tiene la respuesta completa. **Silvana Ocampo**, la arquitecta de sistemas de la empresa, se levanta, toma un marcador y dibuja en la pizarra seis franjas, una encima de otra. «Antes de contestar», dice, «pongamos todos los sistemas en el mismo dibujo».

Ese dibujo es el **mapa de sistemas** de Fibra Ejemplo, y es el hilo de todo este curso. Aquí lo verás completo por primera vez: qué sistema vive en cada capa, qué hace cada uno en una frase y quién lo usa. Al final del capítulo sabrás contestar la pregunta de Fernando y, con el buscador del mapa, cualquier otra parecida.

*Diagrama: **El mapa de sistemas de Fibra Ejemplo.** Seis capas de arriba abajo. Arriba, los **canales** (verde azulado): web, app, centro de contacto y tiendas, junto a las dos personas que empiezan los flujos, el técnico y el cliente. Debajo, el **negocio** (óxido): CRM, catálogo, pedido, mediación, facturación, pagos y cobranza y ERP. En el medio, la **integración** (violeta): la pasarela de APIs y el bus de eventos. Después, la **operación** (azul), en dos filas de sistemas, y debajo, con borde punteado, los equipos de la red que esos sistemas configuran: la `OLT-NORTE-1`, la ONT de la casa y los BNG de la central Norte. Abajo, los **datos** (verde): el lago de datos y BI e IA. A la derecha, la columna de los **transversales** (rosa): identidad, observabilidad y CMDB. Las dos flechas de ejemplo muestran la regla de lectura: la continua es pedir y esperar la respuesta; la discontinua es avisar por el bus.* ([ver el diagrama](https://aaramirez.github.io/arquitectura-de-sistemas-telco/01-el-mapa-completo.html#01-diagrama-1))

## La analogía del aeropuerto

> **Imagínalo así.** Piensa en un aeropuerto. Los pasajeros entran por los **mostradores**, las máquinas de autoservicio y la app de la aerolínea: son los canales. Detrás, cada **aerolínea** vende pasajes, guarda las reservas y cobra. La **torre de control**, los equipos de rampa y mantenimiento hacen que los aviones salgan a tiempo y lleguen enteros. Las **cintas de equipaje** llevan cada maleta del mostrador al avión correcto sin que nadie la cargue a mano. Las **pantallas** de salidas y llegadas muestran lo que pasa, y las estadísticas de fin de mes dicen qué rutas convienen. Y por todas partes hay **seguridad**: credenciales, controles y cámaras que no pertenecen a ninguna área, sino a todas.

Nadie en un aeropuerto espera que el mostrador aterrice el avión, ni que la torre de control venda pasajes. Cada parte tiene su trabajo, y lo hace bien porque **no hace el de las demás**. Lo que sí espera todo el mundo es que se hablen: la reserva que se vendió en la app aparece en el mostrador, la maleta que se despachó llega al avión, y el retraso que decidió la torre aparece en la pantalla.

Un operador de telecomunicaciones funciona igual. Los canales son los mostradores; el negocio, las aerolíneas; la operación, la torre y la rampa; la integración, las cintas; los datos, las pantallas y las estadísticas; y los sistemas transversales, la seguridad y las cámaras. La analogía no es perfecta (un operador no tiene aviones), pero sirve para una idea que repetiremos todo el curso: **cada sistema tiene un trabajo, y los problemas serios aparecen en las fronteras entre ellos.**

*Diagrama: **Del aeropuerto al operador.** Dos columnas unidas por líneas. A la izquierda, las seis partes del aeropuerto: mostradores y app, aerolíneas, cintas de equipaje, torre y rampa, pantallas y estadísticas, y seguridad. A la derecha, la capa del operador que cumple el mismo papel, con su color y dos sistemas de ejemplo: canales (app, centro de contacto), negocio (CRM, facturación), integración (APIs, bus de eventos), operación (gestor de OLT, ACS), datos (lago de datos, BI) y transversales (identidad, observabilidad). Debajo de cada par, la pregunta que responde la capa.* ([ver el diagrama](https://aaramirez.github.io/arquitectura-de-sistemas-telco/01-el-mapa-completo.html#01-diagrama-2))

## De BSS y OSS a seis capas

El [capítulo 33 de «Cómo funciona un telco»](https://aaramirez.github.io/telco/33-oss-y-bss.html) parte los sistemas de un operador en dos familias. Los **BSS** (*Business Support Systems*, sistemas de soporte al negocio) se ocupan del cliente, el producto y el dinero: el catálogo, el CRM, el pedido, la facturación y la cobranza. Los **OSS** (*Operations Support Systems*, sistemas de soporte a la operación) se ocupan de la red y el servicio: el inventario, la activación, el monitoreo y el trabajo de campo. El BSS habla de clientes y planes; el OSS, de puertos y equipos. Ese capítulo también presenta los mapas del **TM Forum**, la asociación de la industria que publica marcos comunes; aquí volveremos a ellos en el capítulo 11.

La frontera entre BSS y OSS sigue siendo útil, y la usaremos. Pero cuando Silvana intentó poner todos los sistemas de Fibra Ejemplo en una de las dos columnas, le sobraron cajas por cuatro lados:

- **Lo que une a los dos.** La **pasarela de APIs** y el **bus de eventos** no son del negocio ni de la operación: son las cintas de equipaje. Una **API** (*Application Programming Interface*, interfaz de programación de aplicaciones) es la puerta por la que un sistema le pide algo a otro y espera la respuesta; un **bus de eventos** (*event bus*) reparte avisos («pedido creado», «pago recibido») a todos los sistemas que quieran enterarse. Sin ellos, cada sistema tendría que conocer la dirección y el idioma de todos los demás.
- **Lo que mira a los dos.** El **lago de datos** (*data lake*) recibe copias de todos los sistemas para analizar la historia, y **BI** (*Business Intelligence*, inteligencia de negocios) arma tableros y modelos con esas copias. No atienden a ningún cliente en vivo.
- **Lo que protege y vigila a todos.** La **identidad** (quién es cada persona o sistema y qué puede hacer), la **observabilidad** (seguir una orden de punta a punta por todos los sistemas) y la **CMDB** (*Configuration Management Database*, base de datos de gestión de la configuración), el inventario de los propios sistemas y de los servidores donde corren. No pertenecen a ninguna capa: las cruzan todas.
- **Lo que está en la frontera.** El pedido comercial es negocio, pero su trabajo es pasarle la orden a la operación. Pagos y cobranza es negocio, pero de ahí sale la orden de suspender a un cliente en la red. La mediación es negocio, pero lee el uso que cuenta un sistema de la operación. Los problemas más caros del operador viven justo ahí.

Por eso el curso usa **seis capas** en lugar de dos columnas. El BSS sigue siendo «canales y negocio», y el OSS, «operación»; las otras tres capas hacen visible lo que la frontera de dos columnas esconde.

*Diagrama: **Dos columnas o seis capas.** A la izquierda, el dibujo clásico: una columna BSS y una columna OSS, y entre ellas una flecha de doble punta con un signo de pregunta. Abajo, fuera de las columnas, quedan sueltas siete cajas que no entran en ninguna: APIs, bus de eventos, lago de datos, BI, identidad, observabilidad y CMDB. A la derecha, las mismas cajas ordenadas en seis capas: canales y negocio (lo que antes era BSS), integración en el medio, operación (lo que antes era OSS), datos abajo y transversales en una columna a la derecha. Ninguna caja queda suelta.* ([ver el diagrama](https://aaramirez.github.io/arquitectura-de-sistemas-telco/01-el-mapa-completo.html#01-diagrama-3))

## Las seis capas

Cada capa responde a una pregunta. Si aprendes las seis preguntas, sabes dónde buscar cualquier sistema, aunque no lo conozcas.

**Canales: ¿por dónde entra el cliente?** La web y el portal de **autogestión** (*self-service*), la app del celular, el **centro de contacto** (*contact center*), con su central telefónica, su **IVR** (*Interactive Voice Response*, respuesta de voz interactiva) y su bandeja de WhatsApp, y las tiendas con la fuerza de ventas. Los canales muestran y capturan; no deciden precios ni guardan la historia del cliente.

**Negocio: ¿qué se vende y qué se cobra?** El **CRM** (*Customer Relationship Management*, gestión de la relación con el cliente), que conoce a cada cliente; el **catálogo** de productos, que dice qué se vende y a qué precio; el **pedido comercial**, que guarda lo que pidió cada cliente; la **mediación**, que cuenta el uso y le pone precio; la **facturación**; **pagos y cobranza**; y el **ERP** (*Enterprise Resource Planning*, planificación de recursos de la empresa), que lleva la contabilidad, las compras y la bodega.

**Integración: ¿cómo se hablan?** La pasarela de APIs, por donde los canales piden datos, y el bus de eventos, por donde los sistemas se avisan. Es la capa más delgada del dibujo y la que más decisiones de diseño concentra: le dedicamos la parte 3 del curso.

**Operación: ¿cómo se entrega y se repara?** La capa más poblada. El **GIS** (*Geographic Information System*, sistema de información geográfica) con el mapa de la planta; el **inventario de red**; la **factibilidad**, que contesta «¿se puede instalar aquí?»; el **IPAM** (*IP Address Management*, gestión de direcciones IP); el **gestor de órdenes** y el **orquestador**, que convierten un pedido en trabajo; el **FSM** (*Field Service Management*, gestión del servicio en campo), que agenda a los técnicos; el sistema de **tickets**; la **gestión de servicio**, que traduce una alarma en clientes afectados; el **NMS** (*Network Management System*, sistema de gestión de red), que vigila los equipos; el **gestor de OLT**; el **ACS** (*Auto Configuration Server*, servidor de autoconfiguración), que configura el equipo de la casa; y **RADIUS** (*Remote Authentication Dial-In User Service*, servicio de autenticación remota de usuarios), que autoriza la conexión de cada casa y le dice al BNG qué plan aplicar.

**Datos: ¿qué se aprende?** El lago de datos y BI e IA. Son copias con fecha: sirven para mirar hacia atrás y predecir, nunca para decidir qué tiene contratado un cliente ahora.

**Transversales: ¿qué lo protege y lo vigila todo?** Identidad y accesos, observabilidad y CMDB.

Debajo de la operación, el mapa dibuja con borde punteado la **red**: la **OLT** (*Optical Line Terminal*, terminal de línea óptica) de la central, la **ONT** (*Optical Network Terminal*, terminal de red óptica) de cada casa y el **BNG** (*Broadband Network Gateway*, puerta de enlace de banda ancha), que abre la sesión de Internet de cada cliente. No son sistemas en el sentido de este curso, sino los equipos que los sistemas configuran; cada uno tiene su propio curso.

> **Laboratorio interactivo: El mapa de Fibra Ejemplo, versión 1**
>
> Pasa el cursor (o toca, o recorre con la tecla Tab) cada sistema y mira su capa, su función en una frase y el curso que lo explica a fondo. Usa «Capas a la vista» para quedarte solo con lo que antes se llamaba BSS o solo con el OSS, y mira qué cajas desaparecen. Al tocar un sistema se dibujan sus conexiones.
>
> Se usa en la página: https://aaramirez.github.io/arquitectura-de-sistemas-telco/01-el-mapa-completo.html#01-lab-1

Ahora pon a prueba tu propio mapa mental. El siguiente laboratorio te da veinticuatro sistemas sueltos, algunos con nombres que todavía no viste explicados; usa las seis preguntas para ponerlos en su capa.

> **Laboratorio interactivo: ¿En qué capa va?**
>
> Toca un sistema y después la capa donde crees que va (o arrástralo con el mouse). Cuando termines, pulsa «Revisar»: el laboratorio te dice cuáles confundiste, por qué, y los marca en el mapa. «Mezclar» empieza de nuevo con otro orden.
>
> Sistemas sin ubicar (toca uno y después su capa):
>
> Se usa en la página: https://aaramirez.github.io/arquitectura-de-sistemas-telco/01-el-mapa-completo.html#01-lab-2

## Fibra Ejemplo y sus sistemas

Fibra Ejemplo es el operador ficticio que recorre todos los cursos de Telco de esta biblioteca. Tiene unos cien mil clientes de **FTTH** (*Fiber To The Home*, fibra hasta el hogar) en tres ciudades y ocho centrales. La que más usaremos es la **central Norte**, que atiende el barrio **Las Acacias**: 512 casas en 32 manzanas, colgadas de la tarjeta 5 de la `OLT-NORTE-1`, con sus sesiones abiertas en `BNG-NORTE-1` y `BNG-NORTE-2`. Vende tres planes, «Hogar 200», «Hogar 500» y «Hogar 1000», con televisión y telefonía opcional («+ Voz»).

La clienta que recorre los flujos del curso es **Carmen Díaz**, de la casa 214 de Las Acacias. Su alta empezó con el correo que dejó en la web para que le avisaran cuando hubiera fibra, se volvió el pedido comercial `PC-48213` y la orden de servicio `OS-77120`, y terminó con su ONT `EJMP0002D214` encendida en el puerto `0/5/3` y el plan «Hogar 500 + Voz». En los capítulos de flujos verás también su falla, su mudanza al barrio Los Pinos y su baja; el cambio de plan de **Elena Paredes**, de 200 a 500 megas; y el corte por mora de **Marcos Ibáñez**.

¿Cuántos sistemas hacen falta para que Carmen navegue y pague? En el mapa hay **treinta y una cajas** de sistemas. Puede parecer mucho para un operador mediano, y aquí hay una distinción que conviene hacer desde el principio: **una caja del mapa es una función, no necesariamente un producto**. Un operador pequeño puede resolver el CRM, la facturación y la cobranza con una sola plataforma de gestión para proveedores de Internet; otro tiene un producto distinto para cada una. Pero las funciones están siempre: alguien tiene que saber quién es Carmen, qué contrató, qué puerto ocupa, qué dirección IP tiene y cuánto debe. Por eso aun un operador chico tiene, contadas por función, veinte sistemas o más.

En Fibra Ejemplo, algunas cajas tienen nombre propio que ya conocerás de otros cursos: el centro de contacto lo opera **Contacto Uno**, una empresa tercerizada donde **Lucía** atiende la cola de Fibra Ejemplo; RADIUS son dos servidores, `radius-1` y `radius-2`; el gestor de OLT habla con las OLT de dos marcas; y el orquestador, junto al servicio de órdenes, es el único que le manda cambios a la red.

*Diagrama: **Qué sistema sabe qué de Carmen.** En el centro, Carmen Díaz, casa 214. A su alrededor, ocho cajas con el color de su capa y el dato que cada una guarda: el CRM, su nombre y su teléfono; el pedido, el plan «Hogar 500 + Voz» (`PC-48213`); la facturación, su saldo; el gestor de órdenes, la orden `OS-77120`; el inventario, el puerto `0/5/3` y la ONT `EJMP0002D214`; el IPAM, la dirección `100.64.12.142`; RADIUS, la cuenta `OLT-NORTE-1 xpon 0/5/3:5` con `PLAN-500`; el ACS, el Wi-Fi y la voz. Ninguna caja tiene a Carmen completa.* ([ver el diagrama](https://aaramirez.github.io/arquitectura-de-sistemas-telco/01-el-mapa-completo.html#01-diagrama-4))

## Producto, servicio y recurso: la línea entre negocio y operación

Hay una forma de ver por qué el negocio y la operación necesitan sistemas distintos: hablan de cosas distintas, aunque usen las mismas palabras. La industria distingue tres niveles, que el curso de OSS explica a fondo en su [capítulo 2, «Producto, servicio y recurso»](https://aaramirez.github.io/oss/02-producto-servicio-recurso.html):

- El **producto** (*product*) es lo que se vende y se cobra: «Hogar 500 + Voz», con su precio y su contrato. Vive en el catálogo y en el pedido.
- El **servicio** (*service*) es lo que el cliente recibe y la red tiene que cumplir: un acceso a Internet de 500/250 Mbps y una línea de voz, la `(02) 555-0148`. Es la promesa técnica, sin precio. Lo crea el gestor de órdenes.
- El **recurso** (*resource*) es lo que se gasta para cumplir el servicio: el puerto `0/5/3` de la `OLT-NORTE-1`, la ONT `EJMP0002D214`, la dirección `100.64.12.142`, la cuenta en RADIUS con la política `PLAN-500`, el perfil `acceso-500-250` en la OLT. Lo llevan el inventario, el IPAM y los sistemas de activación.

La línea entre negocio y operación pasa entre el producto y el servicio. Un cambio de precio no toca ningún recurso; el cambio de ONT de Carmen por una avería no toca su producto. Cuando un sistema mezcla los niveles (un catálogo que guarda puertos, un inventario que guarda precios), cada cambio empieza a romper cosas en el lado equivocado.

*Diagrama: **Producto, servicio y recurso de Carmen.** Tres franjas de arriba abajo. Arriba, en el color del negocio, el producto «Hogar 500 + Voz» con su pedido `PC-48213` y su dueño, el pedido comercial. En el medio, en azul, los dos servicios que promete: acceso a Internet de 500/250 Mbps y voz `(02) 555-0148`, creados por la orden `OS-77120`. Abajo, los recursos que los cumplen: puerto `0/5/3`, ONT `EJMP0002D214`, perfil `acceso-500-250`, dirección `100.64.12.142`, cuenta RADIUS con `PLAN-500` y la configuración de voz en la ONT, cada uno con el sistema que lo lleva. Una línea discontinua entre el producto y los servicios marca la frontera entre negocio y operación.* ([ver el diagrama](https://aaramirez.github.io/arquitectura-de-sistemas-telco/01-el-mapa-completo.html#01-diagrama-5))

## Cómo leer un mapa de sistemas

Un mapa de sistemas es un dibujo con reglas, como un plano de metro. Si conoces las reglas, lo lees sin que nadie te lo explique. Las de este curso son cinco, y valen para el mapa interactivo, para todas las figuras y para lo que dibujes tú:

1. **Una caja es un sistema**, con su nombre corto y el color de su capa. Siempre está en el mismo lugar del mapa.
2. **Una flecha continua es pedir**: una API. El que pide espera la respuesta, como una llamada telefónica. Si el otro no contesta, el que pide se entera en el momento.
3. **Una flecha discontinua es avisar**: un evento por el bus. El que avisa no espera; los que se suscribieron se enteran cuando pueden, como un mensaje en un grupo.
4. **Una flecha de puntos es un lote**: un archivo o un proceso programado que corre, por ejemplo, cada noche.
5. **El dato que cruza va escrito sobre la flecha.** Y el dueño de un dato se marca con una estrella (★); el que solo lo consulta, con un rombo (◇).

### El modelo C4 en una línea

Un solo mapa no sirve para todas las preguntas. Para un gerente basta saber que Fibra Ejemplo habla con un banco y con Contacto Uno; para un desarrollador hace falta ver qué base de datos usa el gestor de órdenes. El **modelo C4** (*C4 model*), propuesto por Simon Brown, ordena eso en cuatro niveles de zoom, como un mapa que se acerca: **contexto** (*context*: el sistema completo, sus usuarios y los sistemas externos), **contenedores** (*containers*: las aplicaciones y bases de datos que lo forman, que es el nivel del mapa de este curso), **componentes** (*components*: las piezas de cada aplicación) y **código** (*code*). Junto con los **ADR** (*Architecture Decision Records*, registros de decisiones de arquitectura), las notas cortas donde Silvana anota cada decisión y su porqué, C4 se estudia a fondo en el curso de [Ingeniería de software](https://aaramirez.github.io/desarrollo-de-aplicaciones/temario.html). Aquí nos alcanza con saber en qué nivel estamos.

*Diagrama: **Cómo se lee una figura de este curso, y en qué nivel de C4 está.** Arriba, la gramática del mapa: una caja de sistema con su color de capa; una flecha continua con el dato escrito encima («saldo de Carmen») que va de la app a la pasarela de APIs; una flecha discontinua («pago.recibido») que sale de pagos hacia el bus; una flecha de puntos («conciliación del día») que va de pagos al ERP; una caja de borde punteado para un equipo o una persona; y las marcas ★ dueño y ◇ consulta. Abajo, cuatro marcos encajados de mayor a menor, los cuatro niveles del C4: contexto (Fibra Ejemplo con el cliente, Contacto Uno, el banco y los proveedores), contenedores (los sistemas del mapa: aquí vive este curso), componentes (las piezas de un sistema) y código.* ([ver el diagrama](https://aaramirez.github.io/arquitectura-de-sistemas-telco/01-el-mapa-completo.html#01-diagrama-6))

*Diagrama: **Fibra Ejemplo en el nivel de contexto.** En el centro, una sola caja grande: «Sistemas de Fibra Ejemplo». A su alrededor, quien la usa o habla con ella: la clienta Carmen (pide, paga y reclama por la app, la web y WhatsApp), Lucía en Contacto Uno (atiende con la pantalla del agente), Jorge, el técnico de campo (recibe visitas y carga lo que instaló), el banco y la pasarela de pagos (avisan los pagos), los proveedores de equipos (venden ONT y reciben órdenes de compra) y el regulador y el fisco (reciben reportes e impuestos). Abajo, la red de la central Norte, que los sistemas configuran. Cada flecha lleva escrito lo que cruza.* ([ver el diagrama](https://aaramirez.github.io/arquitectura-de-sistemas-telco/01-el-mapa-completo.html#01-diagrama-7))

### Práctica (en el navegador): Dibuja el mapa de Fibra Ejemplo en Mermaid y en Structurizr

Vas a dibujar el mapa con dos lenguajes de diagramas como código, en el navegador, sin instalar nada ni registrarte: **Mermaid**, que convierte texto en diagramas, y el **DSL** (*Domain-Specific Language*, lenguaje de dominio específico) de **Structurizr**, hecho para el modelo C4.

1. Abre [mermaid.live](https://mermaid.live), borra el ejemplo del panel de código y pega este texto, que dibuja una parte del mapa con un `subgraph` por capa:

```
flowchart TB
  subgraph Canales
    app[App]
    contacto[Centro de contacto]
  end
  subgraph Negocio
    crm[CRM]
    catalogo[Catálogo]
    pedido[Pedido]
    facturacion[Facturación]
  end
  subgraph Integración
    apis[APIs]
    bus[(Bus de eventos)]
  end
  subgraph Operación
    ordenes[Órdenes]
    orquestador[Orquestador]
    acs[ACS]
    radius[RADIUS]
  end
  app -->|saldo de Carmen| apis
  apis --> facturacion
  contacto --> crm
  crm --> pedido
  pedido -.->|pedido.creado| bus
  bus -.-> ordenes
  ordenes --> orquestador
  orquestador --> radius
  orquestador --> acs
```

2. Agrega las capas que faltan (datos y transversales) y los sistemas del mapa de este capítulo que todavía no dibujaste. Mira cómo cambia el acomodo cada vez que agregas una flecha.
3. Abre [playground.structurizr.com](https://playground.structurizr.com), borra el ejemplo y pega este modelo, que tiene los dos primeros niveles del C4:

```
workspace "Fibra Ejemplo" {
  model {
    cliente = person "Cliente" "Carmen y los demás clientes"
    agente = person "Agente" "Lucía, en Contacto Uno"
    banco = softwareSystem "Banco y pasarela" "Avisa los pagos"
    fibra = softwareSystem "Sistemas de Fibra Ejemplo" {
      app = container "App"
      apis = container "Pasarela de APIs"
      crm = container "CRM"
      facturacion = container "Facturación"
      pagos = container "Pagos y cobranza"
    }
    cliente -> app "Pide su saldo y paga"
    agente -> crm "Atiende"
    app -> apis "Pide datos"
    apis -> facturacion "Saldo"
    apis -> crm "Datos de contacto"
    banco -> pagos "Aviso de pago"
    pagos -> facturacion "pago.recibido"
  }
  views {
    systemContext fibra "Contexto" {
      include *
      autolayout lr
    }
    container fibra "Contenedores" {
      include *
      autolayout lr
    }
  }
}
```

4. Pulsa el botón para dibujar (*Render*) y cambia entre las dos vistas, «Contexto» y «Contenedores», con el selector de diagramas.

**Qué observar:** en la vista de contexto, Fibra Ejemplo es una sola caja y las flechas internas desaparecen; al bajar a contenedores aparecen la app, la pasarela, el CRM, la facturación y pagos, y con ellos las flechas entre sistemas, que son las que importan en este curso. Fíjate también en lo que todavía no sabes dibujar: ¿la flecha de pagos a facturación es un pedido o un aviso? ¿Quién avisa al gestor de órdenes de un pedido nuevo? Los capítulos 4, 6 y 9 contestan esas preguntas. Si el área de dibujo de Structurizr cambia de nombre o de lugar, busca el botón que dibuja el texto; el modelo es el mismo.

## Quién usa cada sistema

Un mapa de sistemas también es un mapa de personas. Cada área de Fibra Ejemplo pasa el día en dos o tres cajas y casi nunca ve las demás, y por eso cada una tiene su propia respuesta a la pregunta de Fernando.

- **Ventas** trabaja en las pantallas de tienda y en el CRM, consulta el catálogo y la factibilidad, y crea pedidos. Andrés, el vendedor de tienda, nunca ve un puerto PON, pero su venta depende de que el inventario diga que hay uno libre.
- **Atención**, en Contacto Uno, vive en la pantalla del agente: un escritorio que junta el CRM, la facturación, el pedido y, para diagnosticar, el gestor de OLT y el ACS. Lucía consulta seis sistemas en cada llamada sin saber que son seis.
- **Finanzas y cobranza** trabajan en la facturación, en pagos y cobranza y en el ERP. De la cobranza sale la orden de suspensión que termina en el BNG.
- **Red y NOC** viven en el NMS, la gestión de servicio, los tickets, el gestor de OLT y el inventario.
- **Campo**: Jorge, el técnico, usa la app del FSM, que le dice adónde ir y le pide la serie de la ONT y la potencia que midió.
- **Sistemas y arquitectura**, donde trabaja Silvana, son los únicos que miran el mapa completo, y su trabajo es que las fronteras funcionen.

*Diagrama: **Quién usa qué.** Una matriz. En las filas, seis áreas: ventas, atención, finanzas y cobranza, red y NOC, campo, y sistemas. En las columnas, catorce sistemas agrupados por capa con su color: tiendas y centro de contacto (canales); CRM, catálogo, pedido, facturación, pagos y ERP (negocio); y factibilidad, órdenes, FSM, tickets, NMS y gestor de OLT (operación). Un punto lleno marca el sistema donde el área trabaja todo el día; un círculo vacío, el que solo consulta. La fila de sistemas tiene un punto en todas las columnas.* ([ver el diagrama](https://aaramirez.github.io/arquitectura-de-sistemas-telco/01-el-mapa-completo.html#01-diagrama-8))

La pregunta de Fernando tiene, entonces, una respuesta precisa. Cambiar la clave del Wi-Fi es una función del **ACS**, que es el dueño de la configuración de la ONT. La **app** es el canal donde Carmen lo pide y la **pasarela de APIs** es la puerta por donde pasa el pedido; el **CRM** puede registrar la interacción, pero no cambia nada; la **ONT** es el equipo donde la clave termina guardada, no el sistema que la decide. Esa forma de contestar, con el dueño y con los que solo consultan, es la que vas a practicar en todo el curso. Pruébalo con cualquier tarea que conozcas de tu trabajo.

> **Laboratorio interactivo: ¿Qué sistema lo hace?**
>
> Escribe una tarea como la dirías en tu área («cambiar la clave del wifi», «emitir la factura», «ver la potencia de la ONT», «saber si hay cobertura») y elige una de las coincidencias. El buscador te dice qué sistema es el dueño (★), cuáles solo consultan (◇) y en qué capítulo se explica, y lo marca en el mapa.
>
> Prueba también: «ver la potencia de la ONT», «emitir la factura», «saber si hay cobertura en una dirección», «registrar un prospecto», «cortar por mora».
>
> Se usa en la página: https://aaramirez.github.io/arquitectura-de-sistemas-telco/01-el-mapa-completo.html#01-lab-3

> **En la práctica.** Antes de pedir un cambio, un reporte o un dato, pregunta cuál es el sistema dueño. Una queja típica entre áreas es «el sistema no me deja», cuando en realidad se está intentando cambiar un dato en un sistema que solo lo consulta: el CRM no puede cambiar el plan de velocidad, la app no puede perdonar una deuda y el NMS no puede autorizar una ONT. Saber quién es el dueño te dice a quién pedírselo y en qué pantalla.

## Cómo está armado el curso

El curso sigue el mapa de arriba abajo y después lo recorre de punta a punta:

- **Parte 1, el mapa** (este capítulo y el siguiente): las seis capas y la pregunta que ordena el resto, **de quién es cada dato**.
- **Parte 2, una ficha por familia** (capítulos 3 a 8): canales y CRM; catálogo, pedido y dinero; inventario y factibilidad; órdenes y activación; vigilar, atender y reparar; datos y transversales. Cada sistema tiene una **ficha** con la misma forma: qué hace, qué no hace, de qué datos es dueño, con quién habla, quién lo usa, ejemplos del mercado y en qué curso se ve a fondo. Cada capítulo termina con su tabla «¿Qué sistema lo hace?».
- **Parte 3, cómo se hablan** (capítulos 9 a 11): APIs, eventos y buses; orquestación y sagas; los contratos del TM Forum.
- **Parte 4, los flujos de punta a punta** (capítulos 12 a 15): la zona nueva, el alta de Carmen del prospecto al cobro, la falla hasta la solución y el resto de la vida de un cliente.
- **Parte 5, las decisiones** (capítulos 16 a 20): los marcos de arquitectura, la gestión de servicios y el gobierno, la arquitectura empresarial, cómo migrar sin dejar de operar y el proyecto final.

El mapa interactivo **crece capítulo a capítulo**. En la versión 1, la de este capítulo, ves todo encendido de una vez. A partir del capítulo 3, el mapa empieza casi apagado: en la versión 2 solo se encienden los canales, el CRM y la pasarela de APIs; en la 3 se suma el dinero; en la 4, el inventario; en la 5, las órdenes y la activación, con los equipos de la red; en la 6, vigilar y reparar; en la 7, los datos y los transversales; y en la 8, el bus de eventos. Las cajas que todavía no se presentaron se ven como fantasmas punteados en su mismo lugar, para que nunca pierdas la orientación. Con el selector de versión del laboratorio «El mapa de Fibra Ejemplo, versión 1» puedes recorrer ahora las ocho versiones.

> **Un caso real.** Un operador FTTH de la región creció de veinte mil a ochenta mil clientes en cuatro años sumando sistemas a medida que los necesitaba: una plataforma de gestión para proveedores de Internet que hacía de CRM y de facturación, un gestor de OLT, un ACS, un sistema de tickets y varias planillas. Nadie tenía el dibujo completo. El primer trabajo de su nueva área de arquitectura no fue cambiar ningún sistema, sino dibujar el mapa, escribir en cada caja de qué datos era dueña y marcar cada flecha que se hacía a mano. Descubrieron que la mitad de los reclamos de facturación venían de dos de esas flechas manuales. El mapa no arregló nada por sí solo, pero dijo por dónde empezar.

Lo que te llevas de este capítulo es una forma de mirar: **un mapa por capas convierte veinte sistemas en seis preguntas**, por dónde entra el cliente, qué se vende, cómo se entrega, cómo se hablan, qué se aprende y qué lo protege. Cuando aparezca un sistema nuevo, en este curso o en tu trabajo, pregúntale cuál de las seis contesta, de qué datos es dueño y con quién habla. El siguiente capítulo toma la pregunta más importante de las tres: de quién es cada dato.

### Pruébate

- **¿Por qué no alcanza con separar los sistemas en BSS y OSS?**
  Respuesta: Porque quedan afuera los que unen a los dos (la pasarela de APIs y el bus de eventos), los que miran a los dos (el lago de datos y BI), los que protegen y vigilan a todos (identidad, observabilidad y CMDB), y porque los problemas más caros están en sistemas de frontera como el pedido o la cobranza.
- **¿Qué pregunta responde cada una de las seis capas?**
  Respuesta: Canales, por dónde entra el cliente; negocio, qué se vende y qué se cobra; integración, cómo se hablan; operación, cómo se entrega y se repara; datos, qué se aprende; transversales, qué lo protege y lo vigila todo.
- **En un mapa de este curso, ¿qué diferencia hay entre una flecha continua y una discontinua?**
  Respuesta: La continua es una API: el que pide espera la respuesta. La discontinua es un evento por el bus: el que avisa no espera y los suscritos se enteran cuando pueden.
- **«Hogar 500 + Voz», el puerto `0/5/3` y un acceso a Internet de 500/250 Mbps: ¿cuál es producto, cuál servicio y cuál recurso?**
  Respuesta: «Hogar 500 + Voz» es el producto (se vende y se cobra); el acceso de 500/250 Mbps es el servicio (lo que la red promete); el puerto `0/5/3` es un recurso (lo que se gasta para cumplirlo).
- **Cuando Carmen cambia la clave del Wi-Fi desde la app, ¿qué sistema es el dueño de esa función y cuáles solo participan?**
  Respuesta: El dueño es el ACS, que configura la ONT. La app es el canal donde lo pide y la pasarela de APIs, la puerta por donde pasa; el CRM, si acaso, registra la interacción.
- **¿Por qué un operador pequeño puede tener veinte sistemas aunque haya comprado pocos productos?**
  Respuesta: Porque una caja del mapa es una función, no un producto: una sola plataforma puede hacer de CRM, facturación y cobranza, pero las funciones (saber quién es el cliente, qué contrató, qué puerto ocupa, cuánto debe) están siempre.

### Para investigar

*Estas preguntas no se responden en el capítulo: búscalas por tu cuenta.*

1. ¿Qué es ODA (*Open Digital Architecture*) del TM Forum y en qué se diferencia del antiguo TAM?
   Pista: busca «TM Forum Open Digital Architecture components».
2. ¿Qué diferencia hay entre un lago de datos (*data lake*) y un almacén de datos (*data warehouse*)?
3. ¿Qué son el inicio de sesión único (SSO) y el protocolo OpenID Connect, y por qué casi todos los sistemas de una empresa los usan?
   Pista: busca «OpenID Connect explicado».
4. ¿Qué es la vista 4+1 de Kruchten y qué tiene en común con el modelo C4?
   Pista: busca «4+1 architectural view model».
5. ¿Por qué Mermaid y Structurizr se llaman herramientas de «diagramas como código» y qué ventaja tiene guardar un diagrama en un repositorio?
   Pista: busca «diagrams as code».

### Para saber más

- [OSS y BSS: el mapa de los sistemas de un telco, capítulo 33 de Cómo funciona un telco](https://aaramirez.github.io/telco/33-oss-y-bss.html) · lectura
- [Producto, servicio y recurso, capítulo 2 del curso OSS](https://aaramirez.github.io/oss/02-producto-servicio-recurso.html) · lectura
- [El modelo C4 (Simon Brown, inglés)](https://c4model.com) · referencia
- [Diagramas de flujo en Mermaid (inglés)](https://mermaid.js.org/syntax/flowchart.html) · referencia
- [El lenguaje DSL de Structurizr (inglés)](https://docs.structurizr.com/dsl) · referencia
