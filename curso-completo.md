# Arquitectura de los sistemas de un telco: qué hace cada uno y cómo se hablan

> El curso puerta de los sistemas de un operador: canales, negocio, operación, integración, datos y lo que lo cruza todo, con la función de cada sistema, los datos de los que es dueño, cómo se habla con los demás y los flujos de punta a punta, del prospecto al cobro y de la falla a la solución, con los marcos que la ordenan: TM Forum, TOGAF y ArchiMate, ITIL 4, COBIT y las normas ISO.

Autor: Alexander A. Ramírez M.. Licencia: CC BY-SA 4.0 (https://creativecommons.org/licenses/by-sa/4.0/deed.es). Sitio: https://aaramirez.github.io/arquitectura-de-sistemas-telco/

---

# Tabla de contenido

*Los 20 capítulos con sus secciones y sus laboratorios.*

> Versión en Markdown de la página, para leerla con un asistente de IA. Los laboratorios y diagramas interactivos están en https://aaramirez.github.io/arquitectura-de-sistemas-telco/temario.html.

## Parte 1 · El mapa

Todos los sistemas del operador en un solo dibujo, y la pregunta que ordena el resto del curso: de quién es cada dato.

### 01. El mapa completo: los sistemas de un telco en seis capas

Canales, negocio, operación, integración, datos y transversales: qué sistema vive en cada capa y por qué un operador pequeño ya tiene veinte.

- La analogía del aeropuerto: mostradores, aerolíneas, torre de control, equipaje y pantallas, cada uno con su trabajo y todos hablando
- Del capítulo 33 de «Cómo funciona un telco» a fondo: BSS y OSS, y por qué esa frontera sola no alcanza
- Las seis capas: canales, negocio, operación, integración, datos y transversales
- Fibra Ejemplo y sus sistemas: Las Acacias, la central Norte, los planes de 200 y 500 Mbps, la televisión, la voz y los veinte sistemas que los sostienen
- Producto, servicio y recurso: la línea entre negocio y operación (a fondo en OSS, cap. 2 «Producto, servicio y recurso: las tres capas que ordenan todo»)
- Cómo leer un mapa de sistemas: cajas, flechas, dueños de datos y el modelo C4 en una línea (C4 y ADR a fondo están en Ingeniería de software)
- Quién usa cada sistema: ventas, atención, finanzas, cobranza, red y campo
- Cómo está armado el curso: fichas, fuentes de verdad, integración, flujos y decisiones

**Laboratorios**

- El mapa de Fibra Ejemplo, versión 1: pasa el cursor por cada sistema y mira su capa, su función en una frase y el curso que lo explica a fondo
- ¿En qué capa va?: arrastra veinticuatro sistemas (la app, el catálogo, la mediación, el GIS, el ACS, el lago de datos, el directorio de usuarios…) a su capa y mira cuáles confundiste

**Prácticas**

- Dibuja el mapa de Fibra Ejemplo en Mermaid (`flowchart` con un `subgraph` por capa) y después en Structurizr DSL con los niveles de contexto y de contenedores del C4. Qué observar: qué flechas aparecen al bajar del contexto a los contenedores y cuáles todavía no sabes dibujar

**Lo que te llevas:** Un mapa por capas convierte veinte sistemas en seis preguntas: por dónde entra el cliente, qué se vende, cómo se entrega, cómo se hablan, qué se aprende y qué lo protege.

### 02. De quién es cada dato: fuente de verdad, datos maestros e identificadores

Cliente, dirección, producto, servicio, recurso, equipo, orden, factura, pago y sesión: el sistema dueño de cada uno y los identificadores que los unen.

- La analogía del registro civil: muchas oficinas piden tu documento de identidad, pero una sola lo emite
- Fuente de verdad, copia y caché: quién crea, quién lee y quién puede corregir
- Los diez datos del operador y su dueño: cliente, dirección, producto, servicio, recurso, equipo, orden, factura, pago y sesión
- Datos maestros: cliente, dirección normalizada, catálogo y equipo, y quién los gobierna
- Los identificadores que cruzan sistemas: número de cliente, cuenta, servicio, orden, serie de la ONT, puerto PON, usuario de la sesión y dirección IP
- La dirección como dato maestro: la misma casa escrita de cinco formas y el GIS como dueño
- Cuando dos sistemas se creen dueños: el perfil de velocidad en el BSS, en RADIUS y en la OLT a la vez
- Reconciliar: comparar sistemas y corregir sin borrar la historia (servicios activos sin factura, ONT sin cliente)
- Gobierno de datos con DAMA-DMBOK: dueños, custodios, calidad y linaje (el gobierno de datos a fondo está en Ingeniería de datos)

**Laboratorios**

- Matriz de dueños: para cada dato marca qué sistema lo crea, cuál lo lee y cuál lo corrige, y el mapa de Fibra Ejemplo dibuja las flechas que resultan
- El hilo de una clienta: sigue a una vecina de Las Acacias por sus identificadores, del número de cliente al puerto PON y a la sesión, sistema por sistema
- Reconciliación: cruza tres listados simulados (facturación, gestor de OLT y RADIUS) y clasifica cada diferencia como fuga de ingreso, recurso olvidado o error de carga

**Prácticas**

- Arma en SQLite tres tablas que imitan el CRM, la facturación y el gestor de OLT con identificadores cruzados, y escribe en Python las consultas que encuentran servicios activos sin factura y facturas sin servicio. Qué observar: qué identificador hace posible el cruce y qué pasa cuando un sistema guarda la dirección en lugar del número de servicio

**Lo que te llevas:** Cada dato tiene un solo dueño y un identificador estable; los demás sistemas guardan la referencia, no su propia versión.

## Parte 2 · Una ficha por familia

Cada familia de sistemas con su ficha: qué hace, qué no hace, de qué datos es dueña, con quién habla y a qué curso ir para el detalle.

### 03. Por dónde entra el cliente: canales, contact center y CRM

La web, la app, el call center, las tiendas y WhatsApp, y el CRM que los junta en una sola historia: qué hace cada uno, qué no y con quién habla.

- La analogía del hotel: recepción, teléfono, web y app, con una sola reserva detrás
- Ficha de los canales digitales: web, app y portal de autogestión, y el BFF (*Backend for Frontend*) que los alimenta
- Ficha del contact center: central, IVR, colas, CTI y bandeja de WhatsApp (a fondo en Cómo funciona un call center)
- Ficha de las tiendas y la fuerza de ventas: el mismo pedido desde otra pantalla
- Ficha del CRM: qué hace (cliente, prospectos, casos, interacciones), qué no hace (precios, saldos, red) y de qué datos es dueño (a fondo en CRM)
- La omnicanalidad como problema de arquitectura: una historia, muchos canales y quién guarda cada interacción
- Lo que un canal no debe hacer: reglas de negocio repetidas en la app, en la web y en el guion del call center
- Con quién habla cada uno: catálogo, pedido, facturación, gestor de OLT y ACS para armar la pantalla del agente

**Laboratorios**

- El mapa de Fibra Ejemplo, versión 2: enciende un canal y mira qué sistemas consulta para armar la pantalla del cliente
- «¿Cuánto debo?» por cuatro canales: haz la pregunta por la web, la app, WhatsApp y el call center, mira el camino de cada respuesta y qué se rompe cuando cada canal calcula la deuda por su cuenta

**Lo que te llevas:** Los canales muestran y capturan; las reglas y los datos viven detrás, en un solo lugar para todos.

### 04. Lo que se vende y lo que se cobra: catálogo, pedido, facturación y finanzas

El catálogo, el pedido comercial, la mediación, la facturación con prepago y postpago, los pagos, la cobranza y el ERP, cada uno con su frontera.

- La analogía del restaurante: el menú, la comanda, la cuenta, la caja y la contabilidad
- Ficha del catálogo de productos: ofertas, precios, paquetes y reglas, el dueño de «qué se vende»
- Ficha del pedido comercial: qué pidió el cliente, en qué estado está y cuándo pasa a la operación
- Ficha de la mediación y la tarificación: contar el uso de voz y datos y ponerle precio
- Ficha de la facturación: ciclos, prorrateos, prepago y postpago, saldo y crédito
- Ficha de pagos y cobranza: pasarelas, conciliación, mora y la orden de suspensión
- Ficha del ERP y las finanzas: contabilidad, compras, inventario de equipos e impuestos, y su frontera con la facturación (a fondo en ERP)
- El detalle de cada pieza está en BSS, del cap. 4 «El catálogo de productos» al cap. 10 «Cobranza y mora»

**Laboratorios**

- El mapa de Fibra Ejemplo, versión 3: vende un plan de 500 Mbps con televisión y mira qué sistema guarda la oferta, el pedido, el cargo, la factura, el pago y el asiento contable
- ¿Facturación o ERP?: clasifica quince tareas del dinero (emitir la factura, registrar el ingreso, comprar ONT, conciliar el banco, pagar al contratista…) según el sistema dueño

**Lo que te llevas:** El catálogo dice qué se vende, el pedido qué se pidió, la facturación qué se debe y el ERP qué pasó con el dinero; mezclarlos es perder la cuenta.

### 05. Saber qué hay y dónde: inventario, GIS, factibilidad y direcciones IP

El inventario físico y lógico, el mapa de la planta, la factibilidad y el IPAM con DHCP y DNS: los sistemas que responden «¿se puede?» y «¿con qué?».

- La analogía de la bodega con su plano: no se promete lo que no se sabe que existe
- Ficha del GIS de planta: postes, cables, cajas, splitters y fibras sobre el mapa (OZMap y similares como ejemplos)
- Ficha del inventario de red: OLT, tarjetas, puertos, ONT y servicios, físico y lógico
- Ficha de la factibilidad: la dirección, la caja más cercana, el puerto libre y la respuesta a ventas
- Ficha del IPAM, DHCP y DNS: pools, IP fija, VLAN y nombres (NetBox y phpIPAM como ejemplos)
- Reservar y confirmar: el puerto que se aparta al vender y se confirma al instalar
- Cuando el mapa no coincide con la calle: la deuda de documentación y la reconciliación con la red
- El detalle está en OSS, caps. 3 a 5, y la planta óptica en GPON

**Laboratorios**

- El mapa de Fibra Ejemplo, versión 4: consulta la factibilidad de cinco casas de Las Acacias y mira qué sistema responde cada pregunta
- La reserva que expira: vende dos veces el último puerto de una caja, con reserva y sin ella, y mira quién se queda sin instalación

**Prácticas**

- En la demostración pública de NetBox (demo.netbox.dev, con un usuario gratuito de prueba), carga la central Norte, la OLT, sus 8 puertos PON y un prefijo de direcciones desde el navegador, y consulta por su API REST con `curl` qué puerto y qué IP tiene un servicio. Qué observar: qué parte del inventario modela bien NetBox y qué parte (la planta óptica) necesita otro sistema

**Lo que te llevas:** Solo se vende lo que el inventario sabe que existe, y se reserva antes de prometerlo.

### 06. De la orden a la red: gestor de órdenes, orquestador y sistemas de activación

El gestor de órdenes, el orquestador, el gestor de OLT, el ACS, RADIUS y el BNG: quién traduce la venta en configuración y quién toca cada equipo.

- La analogía del director de orquesta: no toca ningún instrumento, pero le dice a cada músico qué tocar y cuándo
- Ficha del gestor de órdenes: del pedido comercial a la orden de servicio y sus tareas
- Ficha del orquestador: pasos, dependencias, reintentos y vuelta atrás (a fondo en OSS, cap. 7 «Orquestación: el director que coordina los sistemas»)
- Ficha del gestor de OLT: autorizar la ONT y aplicar el perfil (SmartOLT y los gestores de cada fabricante como ejemplos; a fondo en Gestores de OLT)
- Ficha del ACS: configurar el equipo de la casa, el Wi-Fi y el firmware (a fondo en Gestión remota de equipos)
- Ficha de RADIUS, AAA y el BNG: la sesión, el plan y el corte (a fondo en RADIUS y AAA, BNG y Automatizar el BNG)
- Quién toca qué: la regla de que el negocio solo le habla al orquestador
- Abstraer al fabricante: la misma orden para dos marcas de OLT

**Laboratorios**

- El mapa de Fibra Ejemplo, versión 5: lanza un alta y mira encenderse el gestor de órdenes, el orquestador y cada sistema de activación, con el dato que recibe cada uno
- Todo con todo frente a un orquestador: conecta los sistemas punto a punto, mira crecer las conexiones y después pon el orquestador en medio
- Apaga un sistema: deja caer el ACS a mitad del alta y mira qué queda hecho, qué queda pendiente y quién se entera

**Lo que te llevas:** El negocio pide servicios; el orquestador los traduce en pasos, y solo los sistemas de activación les hablan a los equipos.

### 07. Vigilar, atender y reparar: NMS, tickets, gestión de servicio y técnicos en campo

El NMS que vigila, los tickets que ordenan el trabajo, la gestión de servicio que ve la red con los ojos del cliente y el FSM que manda al técnico.

- La analogía del edificio: detectores de humo, conserjería y cuadrilla de mantenimiento
- Ficha del NMS: descubrir, vigilar, alarmar y medir (Zabbix y LibreNMS como ejemplos; a fondo en NMS)
- Ficha del sistema de tickets: incidentes de cliente y de red, niveles y SLA (Jira Service Management y GLPI como ejemplos)
- Ficha de la gestión de servicio: de la alarma del puerto PON a la lista de clientes afectados (OSS, cap. 10)
- Ficha del FSM: órdenes de trabajo, agenda, despacho y la app del técnico (a fondo en Gestión de servicio en campo)
- El gestor de OLT y el ACS como sensores: potencias, estados y diagnósticos que alimentan el ticket
- Ticket, orden de trabajo y orden de servicio: tres cosas distintas que se confunden

**Laboratorios**

- El mapa de Fibra Ejemplo, versión 6: corta la fibra de un puerto PON y mira cómo la alarma del NMS llega al ticket masivo, a la lista de afectados y al FSM
- ¿Ticket, orden de trabajo u orden de servicio?: clasifica doce situaciones y mira qué sistema abre cada una

**Lo que te llevas:** Vigilar, atender y reparar son tres sistemas con tres dueños; el identificador del servicio es lo que los une.

### 08. Lo que cruza todas las capas: datos, identidad, seguridad y observabilidad

El almacén y el lago de datos, BI e IA, y los sistemas transversales de identidad, seguridad y observabilidad: quién los usa y qué no deben hacer.

- La analogía de la ciudad: catastro y estadísticas, llaves y guardias, y cámaras en las avenidas
- Ficha del almacén y el lago de datos: copias para analizar, nunca fuente de verdad (a fondo en Ingeniería de datos)
- Ficha de BI e IA: tableros, predicción de mora y de abandono, y el asistente que consulta varios sistemas
- Datos operacionales frente a analíticos: por qué el tablero no debe consultar la base del CRM
- Ficha de identidad y accesos: el directorio, el inicio de sesión único y los roles de empleados, técnicos y clientes (Keycloak como ejemplo)
- Seguridad entre sistemas: credenciales de servicio, secretos, red de gestión y mínimo privilegio (a fondo en Seguridad informática y Protección de datos)
- Ficha de la observabilidad: registros, métricas y trazas que siguen una orden por todos los sistemas (a fondo en DevOps, cap. 9 «Observabilidad: logs, métricas y trazas»)
- El identificador de correlación: la etiqueta que viaja con cada pedido

**Laboratorios**

- El mapa de Fibra Ejemplo, versión 7: enciende la capa de datos y mira qué copia recibe el lago de cada sistema y con cuánto retraso
- Sigue la traza: un alta tardó 40 minutos; abre su traza por el identificador de correlación y encuentra el sistema que se demoró

**Prácticas**

- Corre tres servicios mínimos en Python (pedido, orquestador y activación) instrumentados con OpenTelemetry, que escriben sus trazas en la terminal, y lanza un alta. Qué observar: cómo el mismo identificador de traza une los tres servicios y qué se pierde cuando uno no lo propaga

**Lo que te llevas:** Los datos analíticos son copias con fecha; la identidad, la seguridad y la observabilidad se diseñan una vez para todos los sistemas.

## Parte 3 · Cómo se hablan

Las fronteras del mapa: pedir o avisar, coordinar sin transacciones y ponerse de acuerdo en un idioma y un contrato.

### 09. Cómo se hablan los sistemas: APIs, eventos y buses

Síncrono y asíncrono, pedir y avisar, punto a punto, ESB, iPaaS y bus de eventos: qué conviene en cada frontera del mapa.

- La analogía de la llamada y el mensaje de voz: esperar la respuesta o dejar el aviso
- Síncrono: la API que responde ahora (factibilidad, saldo, estado de la ONT)
- Asíncrono: el evento que avisa (pedido creado, servicio activado, pago recibido) y quien se suscribe
- Punto a punto, ESB, iPaaS y bus de eventos: cuatro formas de conectar y su costo cuando el mapa crece
- Archivos y procesos por lotes: lo que todavía mueve la mediación, los bancos y la contabilidad
- Contratos: OpenAPI para las APIs y esquemas para los eventos
- Qué va por API y qué por evento en Fibra Ejemplo: la tabla de decisiones
- La mecánica (REST, colas, Kafka y patrones de integración) está en Backend y APIs, caps. 12 a 21

**Laboratorios**

- El mapa de Fibra Ejemplo, versión 8: cambia cada flecha entre API y evento y mira qué sistema espera, cuál se entera tarde y qué pasa si el receptor se cae
- Crece el mapa: agrega sistemas uno por uno y compara el número de conexiones punto a punto con las de un bus

**Prácticas**

- Corre el bus de eventos mínimo del curso (un solo archivo de Python, sin instalar nada más), publica `pedido.creado` y suscribe tres consumidores: facturación, orquestador y CRM. Qué observar: que el emisor no sabe quién escucha y qué pasa con los eventos mientras un consumidor está apagado (Redpanda, RabbitMQ y Kafka hacen lo mismo a escala de producción)

**Lo que te llevas:** Se pregunta por API cuando hace falta la respuesta ya; se avisa por evento cuando a otros les importa lo que pasó.

### 10. Un pedido que cruza seis sistemas: orquestación, sagas y órdenes atascadas

Orquestación y coreografía, idempotencia, consistencia eventual, sagas con compensaciones y el *fallout*: diseñar para que una orden a medias no se pierda.

- La analogía de la mudanza: si el camión no llega, alguien tiene que cancelar el ascensor reservado
- Orquestación y coreografía: un director o sistemas que reaccionan a eventos, y cuándo conviene cada uno
- No hay transacción entre seis sistemas: la consistencia eventual y lo que ve el cliente mientras tanto
- Sagas y compensaciones: deshacer la ONT autorizada cuando falla RADIUS
- Idempotencia: reintentar sin crear dos servicios ni cobrar dos veces
- El *outbox*: guardar y avisar sin perder el evento
- *Fallout*: órdenes atascadas, la bandeja de excepciones y quién las resuelve
- La mecánica de sagas, *outbox* y receptor idempotente está en Backend y APIs, cap. 21 «Patrones de integración empresarial»

**Laboratorios**

- Alta con falla: ejecuta una saga sobre el mapa de Fibra Ejemplo, haz fallar un paso y mira la compensación, primero orquestada y después coreografiada
- Repetir sin duplicar: reenvía el mismo pedido tres veces, con clave de idempotencia y sin ella, y cuenta los servicios y los cargos que quedan
- La bandeja de *fallout*: diagnostica un lote de órdenes atascadas (paso, sistema y causa) y decide reintentar, compensar o escalar

**Prácticas**

- Escribe en Python, sobre el bus del capítulo anterior, una saga de alta con cuatro pasos y sus compensaciones, y apaga un consumidor a mitad de camino. Qué observar: en qué estado queda la orden, qué compensación corre y qué evento la deja visible en la bandeja de excepciones

**Lo que te llevas:** Entre sistemas no hay deshacer automático: cada paso necesita su compensación, cada mensaje su clave y cada orden atascada un dueño.

### 11. El idioma común: TM Forum, eTOM, SID, ODA, las Open APIs y los demás estándares del sector

El mapa de procesos, el diccionario de datos, la arquitectura por componentes y las interfaces con número, usados para dibujar y negociar la arquitectura de Fibra Ejemplo.

- Por qué un idioma común: comparar proveedores, integrar sin traductor y no reinventar el modelo
- eTOM: los procesos en niveles y las columnas de cumplimiento, aseguramiento y facturación puestas sobre el mapa
- SID: parte, cliente, producto, servicio y recurso, la base del modelo de datos del capítulo 2
- ODA (*Open Digital Architecture*): el operador armado por componentes con fronteras y APIs declaradas
- Las Open APIs más usadas: catálogo de productos (TMF620), pedido de productos (TMF622), pedido de servicios (TMF641), inventario de servicios (TMF638) y de recursos (TMF639), tickets (TMF621), factibilidad (TMF645) y direcciones (TMF673)
- Versionar contratos: cambios compatibles, versiones mayores, convivencia y retiro de una versión
- Los otros estándares del sector: MEF LSO para servicios entre operadores, ETSI NFV y ZSM para la red virtual y autónoma, 3GPP SA5 para la gestión móvil, el Broadband Forum (TR-069, TR-369, TR-101) y proyectos abiertos como ONAP
- Lo que los marcos no resuelven, y el modelo perfecto que nadie implementa
- El marco completo visto desde el negocio está en BSS, cap. 2 «El idioma común de la industria: TM Forum, eTOM, SID y Open APIs»

**Laboratorios**

- El mapa de Fibra Ejemplo en idioma TM Forum: cada sistema se vuelve un componente ODA y cada flecha muestra la Open API que la implementa
- Rompe el contrato: agrega, renombra y quita campos de un pedido TMF622 y mira qué consumidores siguen funcionando con cada cambio

**Prácticas**

- Descarga la especificación OpenAPI pública de TMF622, levanta un servidor simulado con Prism y envía un pedido de Fibra Ejemplo con `curl` o con Python. Qué observar: qué campos son obligatorios, cómo se representan el producto y el lugar de instalación, y qué errores devuelve el simulador cuando falta algo

**Lo que te llevas:** Hablar el idioma de la industria le da a cada frontera del mapa un nombre, un contrato y una versión.

## Parte 4 · Los flujos de punta a punta

Los procesos del operador como diagramas de secuencia: qué sistema le habla a cuál, qué dato cruza y dónde se rompe.

### 12. Construir una zona nueva: de la demanda al primer cliente

Cómo la demanda registrada en el CRM se vuelve un proyecto, una obra, un inventario y una zona liberada a ventas, y qué sistema actúa en cada paso.

- El recorrido del capítulo 39 de «Cómo funciona un telco», contado por sistemas
- La demanda: prospectos sin cobertura en el CRM y el tablero que elige Las Acacias (a fondo en CRM, cap. 5 «Demanda sin cobertura y nuevos despliegues»)
- El diseño en el GIS: rutas, cajas y splitters, y la lista de materiales que pasa al ERP
- La obra: compras, contratistas y órdenes de trabajo en el FSM
- Certificar y documentar: mediciones, planos de lo construido y el inventario que se vuelve vendible
- Dar de alta la zona: la OLT en el gestor, los pools en el IPAM, el NMS que la vigila y el catálogo que la ofrece
- Liberar a ventas: la factibilidad en verde y la campaña a los interesados
- Dónde se rompe: la obra sin documentar, la zona que nadie libera y los prospectos que nadie llama

**Laboratorios**

- El mapa de Fibra Ejemplo, flujo «zona nueva»: avanza de la demanda a la venta y mira qué sistema se enciende y qué dato le pasa al siguiente
- Arma el diagrama de secuencia: completa las flechas entre el CRM, el GIS, el ERP, el FSM, el gestor de OLT y el catálogo, y compáralo con la versión resuelta

**Lo que te llevas:** Una zona está lista para vender cuando todos los sistemas la conocen, no cuando la fibra llega al poste.

### 13. De prospecto a cobro: el alta de punta a punta

*Lead-to-cash* con *order-to-activate* adentro: el diagrama de secuencia completo del alta de una clienta de Las Acacias, del primer contacto al primer cobro.

- El recorrido en una página: prospecto, factibilidad, oferta, contrato, pedido, instalación, activación, factura y pago
- Del prospecto al pedido: canal, CRM, factibilidad, catálogo y evaluación de crédito
- Del pedido a la orden de servicio: descomponer el plan en servicios y recursos y reservar el puerto
- *Order-to-activate*: la cita y el técnico en el FSM, la ONT autorizada, el ACS que la configura y la sesión en RADIUS y el BNG
- Cerrar el alta: confirmar en el inventario, avisar al pedido y abrir la facturación con la fecha correcta
- Del alta al cobro: primer ciclo, prorrateo, factura, pago y conciliación
- La instalación sin tocar nada del capítulo 40 de «Cómo funciona un telco», vista desde la arquitectura
- Dónde se rompe: la orden que nunca vuelve al CRM, el servicio activo que no se factura y el cobro antes de instalar

**Laboratorios**

- El mapa de Fibra Ejemplo, flujo «alta»: sigue el pedido sistema por sistema, con el dato que cruza cada flecha y el estado del pedido en cada momento
- Diagrama de secuencia en vivo: deja caer un sistema (el FSM, el ACS o la facturación) y mira qué queda a medias y qué compensación hace falta
- ¿Desde cuándo se cobra?: mueve la fecha de activación y mira el prorrateo de la primera factura, y lo que cambia si el evento de activación llega tarde

**Prácticas**

- Simula el alta completo con mensajes en el bus local: un script por sistema (CRM, pedido, orquestador, FSM, activación, facturación y pagos) que consume y publica eventos, y genera el diagrama de secuencia en Mermaid a partir del registro. Qué observar: qué eventos dependen de otros y cuánto tiempo pasa el pedido esperando a una persona

**Lo que te llevas:** El alta termina cuando el cliente navega y la facturación lo sabe; cualquier punto intermedio es una orden que alguien tiene que vigilar.

### 14. De falla a solución: el reclamo y la alarma de punta a punta

*Trouble-to-resolve* por sus dos puertas, el cliente que llama y la red que avisa, con el diagnóstico por capas, el ticket, la visita y el cierre.

- Dos puertas: el reclamo del cliente y la alarma de la red, que tienen que encontrarse en el mismo ticket
- El diagnóstico por capas del capítulo 42 de «Cómo funciona un telco», contado por sistemas: gestor de OLT, RADIUS, ACS y NMS consultados en paralelo
- La pantalla del agente: un ticket que consulta cinco sistemas sin que el agente cambie de ventana
- Falla masiva: correlación por puerto PON, ticket padre, lista de afectados y aviso proactivo
- Resolver a distancia o enviar a campo: del ticket a la orden de trabajo del FSM
- Cerrar bien: el código de causa que vuelve al NMS, al CRM y a los indicadores
- ¿Se descuenta?: créditos por caída y el aviso a la facturación
- Dónde se rompe: tickets duplicados, visitas a casas que estaban dentro de una falla masiva y cierres sin causa

**Laboratorios**

- El mapa de Fibra Ejemplo, flujo «falla»: llama como cliente o corta un tramo de fibra y mira el recorrido hasta el cierre, sistema por sistema
- Consulta en paralelo: arma el diagnóstico con lo que responden la OLT, RADIUS y el ACS, y decide si se resuelve a distancia o se manda al técnico

**Lo que te llevas:** Una falla se resuelve más rápido cuando la alarma y el reclamo llegan al mismo ticket con el mismo identificador de servicio.

### 15. La vida del cliente después del alta: cambio de plan, corte, traslado y baja

Los flujos que más se repiten, con su diagrama de secuencia: subir de plan en caliente, cortar y reconectar por mora, mudarse y darse de baja recuperando el equipo.

- Cambio de plan de 200 a 500 Mbps: catálogo, pedido, orquestador, RADIUS con CoA y prorrateo, con la velocidad en un solo lugar
- Corte por mora: de la facturación a la cobranza, la orden de suspensión y el portal de pago
- Reconexión al pagar: pasarela, conciliación, evento de pago y CoA en segundos
- Dónde se corta, en la sesión o en la fibra, y qué sistemas toca cada opción (capítulo 44 de «Cómo funciona un telco»)
- Traslado: factibilidad en la casa nueva, liberar recursos en la vieja y una sola orden para el cliente
- Baja: retención en el CRM, fin de la facturación, recursos liberados y la ONT recuperada con el FSM y el ERP
- Lo que deja cada flujo en los datos: historial del cliente, inventario liberado y cuenta cerrada
- Dónde se rompe: el plan cambiado en el BSS y no en la red, la reconexión que no llega y el puerto que nunca se libera

**Laboratorios**

- El mapa de Fibra Ejemplo, flujos de la vida del cliente: elige cambio de plan, corte, reconexión, traslado o baja y mira la secuencia de sistemas de cada uno
- Pago a las once de la noche: sigue un pago desde la pasarela hasta la sesión y apaga un sistema a la vez para ver cuál deja al cliente sin servicio
- Puertos fantasma: después de cien bajas simuladas, compara el inventario con la OLT y encuentra los recursos que nadie liberó

**Lo que te llevas:** Cada cambio en la vida del cliente es una orden con su saga; los flujos que olvidan liberar recursos dejan deuda en el inventario.

## Parte 5 · Decidir y cambiar

Los marcos con que se ordena, se dibuja y se gobierna la arquitectura, cómo se decide, cómo se reemplaza un sistema sin apagar el operador y el diseño completo de Fibra Ejemplo.

### 16. Los marcos de arquitectura empresarial: TOGAF, ArchiMate, Zachman e ISO/IEC 42010

Cómo se ordena el trabajo de arquitectura con un método conocido, cómo se dibuja en una notación que todos leen y cómo se adaptan esos marcos a un operador.

- La analogía del plan urbano: un método para decidir, planos que todos leen y normas que no cambian con cada obra
- TOGAF y su ciclo ADM: visión, arquitectura de negocio, de datos, de aplicaciones y de tecnología, oportunidades, migración y gobierno
- El repositorio de arquitectura y los principios: qué se guarda, quién lo mantiene y cómo se usa para decidir
- ArchiMate: la notación de capas (negocio, aplicación, tecnología) y el mapa de Fibra Ejemplo dibujado con ella
- Zachman: la matriz de preguntas y perspectivas, y para qué sirve hoy
- ISO/IEC 42010: qué es una descripción de arquitectura, puntos de vista e interesados
- Otras notaciones del día a día: BPMN para procesos, C4 para software y UML para el detalle (C4 a fondo está en Ingeniería de software)
- TOGAF con TM Forum: el método general con el contenido del sector (eTOM, SID y ODA como arquitecturas de referencia)

**Laboratorios**

- Recorre el ciclo ADM con Fibra Ejemplo: elige una necesidad (vender en una zona nueva) y mira qué entrega cada fase y qué se decide en cada una
- Un sistema, cuatro vistas: mira el mismo cambio de plan en ArchiMate, en BPMN, en C4 y en un diagrama de secuencia, y descubre qué pregunta responde cada uno

**Prácticas**

- Dibuja en Archi (gratuito) el mapa de Fibra Ejemplo en ArchiMate con sus tres capas y exporta una vista para dirección y otra para sistemas. Qué observar: qué elementos sobran en cada vista y qué relación no sabías cómo dibujar

**Lo que te llevas:** Un marco da el método y una notación da el idioma; se toma lo que sirve al operador y se deja el resto.

### 17. Gestionar y gobernar la tecnología: ITIL 4, COBIT, ISO/IEC 20000, 27001, 22301 y NIST CSF

Los marcos que ordenan cómo se operan, se cambian, se protegen y se auditan los sistemas, y cómo se cruzan con los procesos del operador.

- Arquitectura y operación: diseñar el sistema es la mitad; la otra es operarlo, cambiarlo y auditarlo
- ITIL 4: el sistema de valor del servicio y las prácticas que tocan cada sistema (incidentes, problemas, cambios, configuración y catálogo de servicios)
- ITIL y eTOM: dos mapas que se cruzan en el aseguramiento, y cómo convive la mesa de ayuda interna con la atención al cliente
- La CMDB: el inventario de los sistemas y sus relaciones, distinto del inventario de la red
- COBIT: el gobierno de la tecnología, objetivos, responsables y controles
- Las normas ISO que piden los clientes y los reguladores: ISO/IEC 20000 (gestión de servicios), ISO/IEC 27001 (seguridad de la información) e ISO 22301 (continuidad del negocio)
- NIST CSF y la ciberseguridad como capas del mapa (la seguridad a fondo está en Seguridad informática)
- Certificarse sin burocracia: qué exige cada norma a la arquitectura y qué se puede automatizar

**Laboratorios**

- Un cambio en la red, tres marcos: sigue un cambio de firmware de ONT por ITIL (cambio), eTOM (aseguramiento) e ISO 27001 (control) y mira qué registro pide cada uno
- La CMDB de Fibra Ejemplo: apaga un servidor y mira qué sistemas, flujos y clientes quedan afectados según las relaciones registradas
- Mapa de controles: cruza los sistemas del mapa con los dominios de ISO 27001 y NIST CSF y descubre qué sistema no tiene dueño de seguridad

**Prácticas**

- Describe en un archivo YAML cinco sistemas de Fibra Ejemplo, sus servidores y sus dependencias, como lo haría una CMDB, y corre el script del curso que calcula qué sistemas, flujos y clientes afecta apagar un servidor. Qué observar: qué dependencias olvidaste registrar y cómo cambia el análisis de impacto cuando las agregas (i-doit y GLPI son CMDB de código abierto que hacen esto con interfaz y base de datos)

**Lo que te llevas:** Los marcos de gestión y las normas no reemplazan la arquitectura: le exigen dueños, registros y controles en cada sistema del mapa.

### 18. Arquitectura empresarial práctica: capacidades, decisiones y gobierno

El mapa de capacidades y el de aplicaciones, comprar, construir o usar SaaS, la suite de un proveedor frente a componentes, la deuda técnica y los registros de decisiones.

- Capacidades de negocio: lo que el operador tiene que saber hacer, sin importar qué sistema lo haga
- El mapa de aplicaciones: qué sistema cubre cada capacidad, dónde hay dos y dónde no hay ninguno
- Comprar, construir o SaaS: costo, control, diferenciación y salida
- La suite de un proveedor frente a componentes: integración incluida contra libertad de cambio
- Las plataformas de gestión de ISP todo en uno: cuándo bastan y cuándo se quedan chicas
- La deuda técnica de arquitectura: integraciones ocultas, datos duplicados y sistemas sin dueño
- Registros de decisiones (ADR): contexto, opciones, decisión y consecuencias, conectados con los principios y el repositorio de TOGAF (la técnica está en Ingeniería de software)
- Gobierno: quién aprueba un sistema nuevo, una integración o un cambio de contrato

**Laboratorios**

- Mapa de capacidades de Fibra Ejemplo: pinta cada capacidad según cuántos sistemas la cubren y descubre huecos y duplicados
- Comprar o construir: pondera costo, plazo, diferenciación y riesgo para cuatro sistemas y mira cómo cambia la decisión al mover los pesos

**Prácticas**

- Escribe tres ADR para Fibra Ejemplo en Markdown con la plantilla de Michael Nygard: dónde vive el perfil de velocidad, orquestador propio o de proveedor, y bus de eventos o integración punto a punto. Qué observar: qué consecuencias aparecen al escribir que no se veían en la conversación

**Lo que te llevas:** La arquitectura se gobierna con un mapa de capacidades y decisiones escritas, no con la lista de sistemas que se fueron comprando.

### 19. Cambiar un sistema sin apagar el operador: estrangulamiento, convivencia y migración de datos

Cómo reemplazar la facturación, el CRM o el orquestador mientras el operador sigue vendiendo, instalando y cobrando.

- La analogía del puente que se reemplaza con el tráfico pasando
- Todo de una vez, por segmentos o en convivencia: riesgos y plazos
- El patrón de estrangulamiento (*strangler fig*): una fachada que desvía de a poco hacia el sistema nuevo
- Convivencia: dos sistemas con el mismo dato por un tiempo y la regla que decide cuál manda
- Migrar datos: limpiar, mapear identificadores, cargar y conciliar
- Correr en paralelo y comparar: facturas, órdenes y sesiones
- El día del cambio y el plan de vuelta atrás
- El caso de la facturación está en BSS, cap. 13 «Migrar el BSS sin dejar de facturar»

**Laboratorios**

- Estrangula el sistema viejo: mueve flujo por flujo (consultas, altas, cambios de plan, bajas) a la fachada nueva y mira el riesgo y el tráfico de cada sistema
- Mapa de identificadores: migra mil clientes con identificadores viejos y nuevos y encuentra los registros que quedaron huérfanos

**Prácticas**

- Corre la fachada mínima del curso en Python delante de dos servicios mínimos, el viejo y el nuevo, y desvía primero las consultas y luego las altas cambiando una regla. Qué observar: qué hace falta para que el cliente no note el cambio y qué datos tienen que sincronizarse mientras conviven (en producción, ese papel lo cumple un proxy como nginx o Caddy)

**Lo que te llevas:** Se migra por flujos y con vuelta atrás, nunca de un golpe y a ciegas.

### 20. Proyecto final: la arquitectura completa de Fibra Ejemplo

Diseñar de punta a punta los sistemas de Fibra Ejemplo: mapa, fuentes de verdad, integraciones, flujos, decisiones y plan de evolución.

- El encargo: Fibra Ejemplo pasa de Las Acacias a tres barrios y suma televisión y voz para todos
- El mapa de capacidades y el de aplicaciones
- La matriz de fuentes de verdad y los identificadores
- Las integraciones: qué va por API, qué por evento y qué por lotes
- Los diagramas de secuencia del alta, la falla, el cambio de plan, el corte y la baja
- Las decisiones (ADR) y los riesgos
- El plan de evolución: qué se compra, qué se construye y en qué orden
- Cómo revisar una arquitectura: preguntas para el comité y para el proveedor

**Laboratorios**

- El mapa de Fibra Ejemplo, versión final: arma tu propia arquitectura y somete cada flujo a fallas (un sistema caído, un evento perdido, un dato en dos lugares) para ver dónde resiste y dónde no

**Prácticas**

- Entrega la arquitectura como repositorio: diagramas C4 en Structurizr DSL, secuencias en Mermaid, la matriz de fuentes de verdad en una tabla y los ADR en Markdown. Qué observar: si una persona de otra área puede responder con tus documentos «qué sistema es dueño de este dato» y «qué pasa si este sistema se cae»

**Lo que te llevas:** Una arquitectura está bien hecha cuando cualquiera puede seguir un flujo, encontrar al dueño de un dato y predecir qué pasa si un sistema se cae.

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

---

# De quién es cada dato: fuente de verdad, datos maestros e identificadores

*El mismo cliente aparece en diez sistemas, y cada uno guarda un pedazo. Este capítulo dice qué sistema es el dueño de cada dato, qué identificadores los unen y qué pasa cuando dos sistemas se creen dueños de lo mismo.*

> Versión en Markdown de la página, para leerla con un asistente de IA. Los laboratorios y diagramas interactivos están en https://aaramirez.github.io/arquitectura-de-sistemas-telco/02-fuente-de-verdad.html.

Un martes por la mañana, **Fernando** recibe dos reportes que no cuadran. El de facturación dice que Fibra Ejemplo cobra 12.480 servicios en la central Norte. El del gestor de OLT dice que hay 12.530 ONT encendidas en esa misma central. Cincuenta casas de diferencia. «¿Cuál está bien?», le pregunta a **Silvana Ocampo**.

«Los dos», contesta ella, «y ninguno. Cada sistema cuenta lo suyo. La pregunta correcta es otra: ¿de quién es cada dato, y con qué identificador los unimos?». Esa respuesta es el tema de este capítulo. Al final del capítulo 1 viste que ningún sistema tiene a Carmen completa: el CRM sabe su nombre; el pedido, su plan; el inventario, su puerto; RADIUS, su sesión. Aquí verás quién manda en cada pedazo, cómo se unen y cómo se encuentran las cincuenta casas que no cuadran.

*Diagrama: **Un dueño y muchos lectores.** A la izquierda, la analogía: el registro civil, la única oficina que emite el documento de identidad (marcado con ★), y cuatro oficinas que solo lo piden y anotan el número (banco, hospital, escuela y notaría, marcadas con ◇). A la derecha, lo mismo en Fibra Ejemplo: el CRM emite el número de cliente `48214` de Carmen (★) y la facturación, el pedido, el centro de contacto y los tickets guardan ese número, no su propia versión de Carmen (◇). Debajo de cada lado, la regla: quien emite, corrige; los demás guardan la referencia.* ([ver el diagrama](https://aaramirez.github.io/arquitectura-de-sistemas-telco/02-fuente-de-verdad.html#02-diagrama-1))

## La analogía del registro civil

> **Imagínalo así.** Tu documento de identidad lo emite una sola oficina: el registro civil. El banco, el hospital, la escuela de tus hijos y la notaría te lo piden, anotan el número y te atienden. Ninguno emite su propio documento. Si te cambias el apellido, vas al registro civil, y el banco se entera la próxima vez que le muestres el documento. Imagina el caos si cada oficina emitiera el suyo: tendrías cinco documentos con cinco números, el hospital no encontraría tu historia y el banco no sabría si eres la misma persona que abrió la cuenta.

En un operador pasa exactamente eso cuando cada sistema guarda su propia versión de un dato. El CRM tiene a «Carmen Díaz»; la facturación, a «C. Díaz»; el gestor de OLT, a «casa 214». Si nadie decidió cuál manda, cada área corrige en su pantalla y las versiones se separan cada día un poco más. La solución es la del registro civil: **cada dato tiene un solo dueño que lo emite y lo corrige, y los demás guardan su número**.

## Fuente de verdad, copia y caché

Tres palabras que conviene distinguir, porque se confunden en todas las reuniones:

- La **fuente de verdad** (*source of truth*) es el sistema dueño de un dato. Es el único que lo **crea** y el único que lo puede **corregir**. Si dos sistemas dicen cosas distintas, vale lo que dice el dueño, sin discusión.
- Una **copia** (*copy*) es el mismo dato guardado en otro sistema para usarlo sin preguntar cada vez: la facturación guarda el nombre de Carmen para imprimirlo en la factura. Una copia es legítima si se actualiza desde el dueño y **nunca se corrige en el lugar**. Si el nombre está mal en la factura, se corrige en el CRM y la copia se refresca.
- Una **caché** (*cache*) es una copia de vida corta, pensada para responder rápido: la pasarela de APIs puede recordar el saldo de Carmen durante un minuto para no preguntarle a la facturación cada vez que la app se abre. Se tira y se vuelve a pedir; nadie la corrige.

La regla práctica tiene tres verbos. Para cada dato pregunta **quién lo crea, quién lo lee y quién lo puede corregir**. Lo sano es que crear y corregir estén en el mismo sistema, y que leer esté en todos los que lo necesiten. Cuando el que corrige es distinto del que crea, aparece un segundo dueño escondido, y con él las diferencias.

*Diagrama: **Fuente de verdad, copia y caché, del nombre y el saldo de Carmen.** Tres columnas. En la primera, la fuente de verdad: el CRM con el nombre de Carmen (★), que lo crea, lo corrige y avisa cuando cambia. En la segunda, una copia: la facturación guarda el nombre para imprimirlo; se refresca con el aviso del CRM (flecha discontinua «cliente.modificado») y nunca se corrige en el lugar (el lápiz tachado: si está mal, se corrige en el CRM). En la tercera, una caché: la pasarela de APIs recuerda el saldo de la facturación por 60 segundos y después lo vuelve a pedir (flecha continua «saldo»). Debajo, una fila por columna con los tres verbos: crea, lee, corrige; solo la fuente de verdad tiene los tres.* ([ver el diagrama](https://aaramirez.github.io/arquitectura-de-sistemas-telco/02-fuente-de-verdad.html#02-diagrama-2))

## Los diez datos del operador y su dueño

Fibra Ejemplo tiene miles de datos, pero casi todos cuelgan de diez. Para cada uno, el mapa tiene un dueño. Los nombres son los del catálogo de sistemas del curso, y no se contradicen entre capítulos.

| Dato | Ejemplo de Carmen | ★ Dueño | ◇ Lo consultan |
|---|---|---|---|
| Cliente | Carmen Díaz, cliente `48214` | CRM | Facturación, pedido, centro de contacto |
| Dirección | Casa 214, manzana 14, Las Acacias | GIS | CRM, factibilidad, FSM |
| Producto | «Hogar 500 + Voz» | Catálogo (la oferta) y pedido (lo contratado, `PC-48213`) | Facturación, CRM |
| Servicio | Acceso de 500/250 Mbps y voz | Inventario (servicios instalados) | Gestión de servicio, tickets, órdenes |
| Recurso | Puerto `0/5/3` de la `OLT-NORTE-1` | Inventario | Gestor de OLT, factibilidad, tickets |
| Equipo | ONT `EJMP0002D214` | Inventario (qué ONT está en qué casa) | Gestor de OLT, ACS, ERP |
| Orden | `OS-77120` | Gestor de órdenes | Pedido, FSM, orquestador |
| Factura | La factura del mes | Facturación | CRM, pagos, ERP |
| Pago | El pago de la primera factura | Pagos y cobranza | Facturación, ERP, CRM |
| Sesión | `100.64.12.142` en `BNG-NORTE-1` | RADIUS | Tickets, IPAM, mediación |

Tres filas merecen una aclaración. El **producto** tiene dos dueños de dos datos distintos, no del mismo: el catálogo es dueño de qué se vende («Hogar 500 + Voz» y su precio) y el pedido, de qué contrató cada cliente. El **equipo** también se reparte: el inventario de red sabe qué ONT está en qué casa; el ERP, cuántas quedan en la bodega; y el ACS, cómo está configurada. Son tres datos sobre el mismo aparato, cada uno con su dueño. Y la **sesión** es de RADIUS, que la autoriza y registra su uso; el IPAM es dueño de los **pools** (*pools*, rangos de direcciones) de donde sale la dirección, no de la sesión.

*Diagrama: **La matriz de dueños de Fibra Ejemplo.** Diez filas, una por dato: cliente, dirección, producto, servicio, recurso, equipo, orden, factura, pago y sesión. Columnas con los sistemas que los tocan, agrupados por capa con su color: CRM, catálogo, pedido, facturación y pagos (negocio); GIS, inventario, órdenes, gestor de OLT, ACS, RADIUS e IPAM (operación); y ERP. En cada cruce, una estrella (★) para el dueño o un rombo (◇) para el que solo consulta. Cada fila tiene exactamente un dueño, salvo producto, que separa la oferta (catálogo) de lo contratado (pedido). La columna del inventario concentra tres estrellas: servicio, recurso y equipo.* ([ver el diagrama](https://aaramirez.github.io/arquitectura-de-sistemas-telco/02-fuente-de-verdad.html#02-diagrama-3))

Pruébalo tú: marca, para cada dato, qué sistema lo crea, cuál lo lee y cuál lo corrige, y mira qué flechas dibuja el mapa.

> **Laboratorio interactivo: Matriz de dueños**
>
> Elige un dato y marca qué sistema lo crea, cuál lo lee y cuál lo corrige. El mapa dibuja las flechas que resultan: una del que crea al que lee y, si el que corrige es otro, una flecha roja de un segundo escritor. Pulsa «Ver la respuesta del curso» para comparar con la matriz de dueños.
>
> Dato:
>
> Se usa en la página: https://aaramirez.github.io/arquitectura-de-sistemas-telco/02-fuente-de-verdad.html#02-lab-1

## Datos maestros: quién los gobierna

Algunos datos se usan en todas partes y cambian poco: el cliente, la dirección, el catálogo y el equipo. Se llaman **datos maestros** (*master data*), para distinguirlos de los **datos transaccionales** (*transactional data*), que nacen y mueren con cada operación: una orden, un pago, una sesión.

Los datos maestros piden más cuidado por una razón sencilla: un error se multiplica. Un pago mal cargado afecta una factura; una dirección mal escrita afecta la factibilidad, la visita del técnico, la factura impresa y el reporte al regulador. Por eso cada dato maestro tiene, además de un sistema dueño, **un área que lo gobierna**: decide cómo se escribe, quién puede cambiarlo y cómo se revisa.

- **Cliente**: lo gobierna atención al cliente, en el CRM. Define qué documento de identidad se pide, cómo se detecta un cliente duplicado y quién puede fusionar dos fichas.
- **Dirección normalizada**: la gobierna ingeniería de planta, en el GIS. Define el formato de cada dirección y la identifica con un código único.
- **Catálogo**: lo gobierna producto y marketing. Nadie crea un plan en la facturación o en la app: se crea en el catálogo y los demás lo reciben.
- **Equipo**: lo gobiernan logística (en el ERP, mientras está en la bodega) y operaciones (en el inventario, desde que se instala). El número de serie es el mismo en los dos.

El trabajo de mantener los datos maestros limpios y en un solo lugar tiene nombre: **gestión de datos maestros**, o **MDM** (*Master Data Management*). En un operador grande puede ser un producto aparte; en Fibra Ejemplo es una regla del mapa y un área responsable por cada dato.

## Los identificadores que cruzan sistemas

Si cada sistema guarda solo su pedazo, alguien tiene que poder unirlos. Eso lo hacen los **identificadores** (*identifiers*): números o códigos que un sistema emite y los demás guardan como referencia. Un buen identificador tiene tres propiedades: es **único** (no hay dos iguales), **estable** (no cambia aunque cambie todo lo demás) y **no significa nada** que pueda cambiar (el nombre o la dirección no sirven, porque cambian).

Estos son los de Carmen, de punta a punta:

1. **Número de cliente** `48214`: lo emite el CRM. Lo guardan la facturación, el pedido y los tickets.
2. **Cuenta de facturación** `CF-48214`: la emite la facturación. Un cliente puede tener varias cuentas (su casa y su negocio).
3. **Pedido comercial** `PC-48213`: lo emite el pedido y une al cliente con lo que contrató.
4. **Orden de servicio** `OS-77120`: la emite el gestor de órdenes y une el pedido con el trabajo técnico.
5. **Identificador de servicio** `SRV-48214-01`: lo emite el inventario cuando el servicio se instala. Es el más importante para cruzar negocio y operación, porque lo guardan la facturación (qué se cobra) y el gestor de OLT (qué está encendido).
6. **Número de serie de la ONT** `EJMP0002D214`: viene de fábrica. Lo guardan el ERP, el inventario, el gestor de OLT y el ACS.
7. **Puerto PON** `0/5/3/5`: marco 0, ranura 5, puerto 3, ONT 5 de la `OLT-NORTE-1`. Lo asigna el inventario.
8. **Usuario de la sesión**: en Fibra Ejemplo, la casa se autentica por su línea, `OLT-NORTE-1 xpon 0/5/3:5`, el identificador de circuito que el BNG le pasa a RADIUS.
9. **Dirección IP** `100.64.12.142`: sale del pool de Las Acacias del IPAM y la entrega RADIUS en cada sesión.

Fíjate en cómo se encadenan: cada identificador une dos o tres sistemas, y la cadena completa une la ficha de Carmen en el CRM con la sesión abierta en `BNG-NORTE-1`. Si un eslabón se rompe (un sistema que guardó la dirección en lugar del identificador de servicio, por ejemplo), la cadena se corta y nadie puede responder «¿esta ONT encendida es de quién?».

*Diagrama: **El hilo de Carmen, de su número de cliente a su sesión.** De izquierda a derecha, nueve sistemas con el color de su capa: CRM, facturación, pedido, gestor de órdenes, inventario, gestor de OLT, RADIUS, IPAM y el BNG. Entre cada par, una flecha con el identificador que los une escrito encima: `48214`, `CF-48214`, `PC-48213`, `OS-77120`, `SRV-48214-01`, `EJMP0002D214` y `0/5/3/5`, la línea `0/5/3:5` y la dirección `100.64.12.142`. Debajo de cada sistema, quién emite el identificador (★). Una tijera sobre la flecha entre el inventario y el gestor de OLT muestra qué pasa si el gestor guarda la dirección en lugar del identificador de servicio: de ahí en adelante, la sesión ya no se puede unir con la factura.* ([ver el diagrama](https://aaramirez.github.io/arquitectura-de-sistemas-telco/02-fuente-de-verdad.html#02-diagrama-4))

> **Laboratorio interactivo: El hilo de una clienta**
>
> Sigue a Carmen Díaz, de la casa 214 de Las Acacias, por sus identificadores, sistema por sistema: avanza con «Siguiente» y mira en el mapa qué sistema guarda cada número y de quién lo recibió. Después activa «El gestor de OLT guardó la dirección» y mira dónde se corta el hilo.
>
> Se usa en la página: https://aaramirez.github.io/arquitectura-de-sistemas-telco/02-fuente-de-verdad.html#02-lab-2

## La dirección como dato maestro

De los diez datos, la dirección es la más traicionera, porque parece fácil. Mira cómo puede aparecer la casa de Carmen en cinco sistemas de un operador que no la gobierna:

- En el CRM: «Casa 214, manzana 14, Las Acacias».
- En la orden del técnico: «Acacias Mz 14 Cs 214».
- En la facturación: «Urb. Las Acacias, casa N° 214».
- En el gestor de OLT, escrita a mano en la descripción de la ONT: «acacias 214».
- En la planilla de la cuadrilla: «Las Acacias, frente al parque, casa esquinera».

Para una persona son la misma casa. Para un programa son cinco textos distintos, y una consulta que intente unirlos no encuentra ninguno. Por eso la dirección tiene un dueño: el **GIS**, que guarda las **direcciones normalizadas** (*normalized addresses*), escritas siempre con el mismo formato y, sobre todo, identificadas con un **código de dirección** único y estable. Ese código está colgado del mismo mapa donde están las cajas NAP y los postes, así que el GIS sabe, además, que la casa 214 cuelga de la caja `NAP-ACA-14`.

Los demás sistemas guardan el código, no el texto. Cuando ventas registra a un prospecto, el CRM no deja escribir la dirección a mano: la busca en el GIS y guarda su código. Si la calle cambia de nombre, se corrige una vez en el GIS y todos los sistemas la muestran bien al día siguiente.

*Diagrama: **La misma casa escrita de cinco formas.** A la izquierda, «antes»: cinco tarjetas con la casa de Carmen escrita como la guarda cada sistema (CRM, órdenes, facturación, gestor de OLT y una planilla), unidas por líneas rojas con un signo de pregunta: una consulta no puede saber que son la misma casa. A la derecha, «después»: el GIS en el centro con la dirección normalizada, su código y la caja `NAP-ACA-14` (★), y los cinco sistemas alrededor guardando solo el código (◇), con flechas continuas que lo consultan.* ([ver el diagrama](https://aaramirez.github.io/arquitectura-de-sistemas-telco/02-fuente-de-verdad.html#02-diagrama-5))

## Cuando dos sistemas se creen dueños

El problema más caro de un operador no es un dato sin dueño, sino un dato con dos. El ejemplo clásico es el **perfil de velocidad**: cuántos megas le corresponden a una casa. En muchos operadores aparece en tres lugares a la vez:

- En el **BSS**, como el plan contratado: «Hogar 500».
- En **RADIUS**, como la política que se le entrega al BNG en cada sesión: `PLAN-500`.
- En la **OLT**, como el perfil de tráfico de la ONT: `acceso-500-250`.

Si los tres se escriben por separado, tarde o temprano dejan de coincidir. Alguien sube el plan en el BSS y se olvida de RADIUS: el cliente paga 500 y navega a 200, y llama enojado. O alguien sube RADIUS a mano para resolver un reclamo y nunca cambia el plan: el cliente navega a 500 y paga 200, y nadie llama. El segundo caso es peor, porque es silencioso: es una **fuga de ingreso** (*revenue leakage*), dinero que el operador debería cobrar y no cobra.

La solución no es borrar el dato de dos lugares: RADIUS y la OLT **necesitan** tener el perfil, porque son los que lo aplican. La solución es que haya **un solo dueño y dos copias derivadas**. El dueño es el pedido, que sabe qué contrató Elena; el catálogo dice qué significa técnicamente cada producto («Hogar 500» lleva `PLAN-500` en el BNG y `acceso-500-250` en la OLT); y el orquestador es el único que escribe en RADIUS y en la OLT, siempre a partir de una orden. Nadie cambia RADIUS a mano. Cuando Elena sube de 200 a 500 megas con la orden `OS-80455`, el cambio entra por el pedido y baja solo; el capítulo 15 sigue ese flujo paso a paso.

*Diagrama: **El perfil de velocidad: tres dueños o uno.** Dos paneles. Arriba, «antes»: el BSS, RADIUS y la OLT, cada uno con su propio valor de la velocidad de Elena y una persona distinta que lo cambia a mano (ventas, atención y red). Los valores no coinciden: «Hogar 200» en el BSS, `PLAN-500` en RADIUS y `acceso-200-100` en la OLT, y una etiqueta roja dice «paga 200, navega 500». Abajo, «después»: el pedido (★) con «Hogar 500»; una flecha a la orden `OS-80455`; el orquestador, que consulta en el catálogo la traducción técnica y escribe `PLAN-500` en RADIUS y `acceso-500-250` en la OLT. RADIUS y la OLT tienen copias derivadas (◇) y ninguna persona las toca.* ([ver el diagrama](https://aaramirez.github.io/arquitectura-de-sistemas-telco/02-fuente-de-verdad.html#02-diagrama-6))

## Reconciliar: comparar y corregir sin borrar la historia

Aun con dueños claros, los sistemas se separan: un alta a mano un sábado de madrugada, un proceso que falló a la mitad, una baja que no llegó a la facturación. Por eso todo operador necesita **reconciliar** (*reconcile*): comparar periódicamente lo que dicen dos o más sistemas sobre lo mismo y tratar cada diferencia.

La reconciliación se hace siempre igual: se sacan los listados de cada sistema, se cruzan **por identificador** (nunca por nombre ni por dirección) y cada diferencia cae en una de tres clases:

- **Fuga de ingreso**: el servicio funciona y no se cobra, o se cobra menos de lo que se entrega. Una ONT encendida con su cuenta en RADIUS y sin factura; un cliente con `PLAN-500` en RADIUS y «Hogar 200» en la facturación.
- **Recurso olvidado**: un recurso ocupado que ya no tiene servicio. Una cuenta de RADIUS de un cliente que se fue hace meses; una ONT que sigue autorizada y ocupa un lugar en el puerto.
- **Error de carga**: un dato mal cargado en uno de los sistemas. Una ONT encendida que no coincide con ninguna orden porque la orden se cargó con otra serie; una baja que llegó a la red y no a la facturación.

Y una regla de oro: **se corrige en el dueño y sin borrar la historia**. Si la facturación le cobró a un cliente que ya no tenía servicio, no se borra la factura: se emite una **nota de crédito** (*credit note*) que la compensa y queda registrado por qué. Si una ONT estaba autorizada sin cliente, no se borra en silencio: se abre un ticket, se corrige el inventario y el ticket guarda la causa. Así, cuando un auditor pregunte dentro de un año por qué cambió un número, la respuesta existe.

*Diagrama: **Cómo se reconcilia, paso a paso.** Participantes arriba: la facturación, el gestor de OLT, RADIUS, el proceso de reconciliación, el sistema de tickets y el dueño de cada dato. El tiempo corre hacia abajo. ① a ③: cada noche, los tres sistemas entregan su listado en un lote (flechas de puntos) con `id_servicio`, serie, línea, plan y estado. ④: la reconciliación los cruza por `id_servicio`. ⑤: por cada diferencia abre un ticket con su clase (fuga, recurso olvidado o error de carga). ⑥: el ticket llega al dueño del dato, que corrige en su sistema. ⑦: la corrección deja registro (una nota de crédito, una baja con su causa) y la próxima noche la diferencia ya no aparece.* ([ver el diagrama](https://aaramirez.github.io/arquitectura-de-sistemas-telco/02-fuente-de-verdad.html#02-diagrama-7))

Ahora te toca a ti. El siguiente laboratorio cruza tres listados de Las Acacias como lo haría el proceso de reconciliación de Fibra Ejemplo.

> **Laboratorio interactivo: Reconciliación**
>
> Mira los tres listados simulados (facturación, gestor de OLT y RADIUS) cruzados por identificador de servicio. Para cada fila con diferencias, elige si es una fuga de ingreso, un recurso olvidado o un error de carga, y pulsa «Revisar» para ver si acertaste y qué haría el dueño del dato para corregirla.
>
> Tres listados de una noche en Las Acacias, cruzados por identificador de servicio. «—» quiere decir que ese sistema no tiene la fila. Las filas grises cuadran en los tres sistemas.
>
> Se usa en la página: https://aaramirez.github.io/arquitectura-de-sistemas-telco/02-fuente-de-verdad.html#02-lab-3

### Práctica (en la terminal): Cruza tres sistemas en SQLite

Vas a armar tres tablas que imitan el CRM, la facturación y el gestor de OLT de Fibra Ejemplo, con identificadores cruzados, y a correr las consultas que encuentran servicios activos sin factura y facturas sin servicio. Solo necesitas **Python** 3.8 o más nuevo: la base de datos **SQLite**, un motor de base de datos que vive en un solo archivo, ya viene incluida. Descarga el código de las prácticas del curso, [arquitectura-ejemplo.zip](https://aaramirez.github.io/arquitectura-de-sistemas-telco/arquitectura-ejemplo.zip), descomprímelo y abre una terminal en la carpeta `cap02`.

```
# Windows
python crear_base.py
python cruces.py

# macOS y Linux
python3 crear_base.py
python3 cruces.py
```

1. Abre `crear_base.py` y mira las tres listas: `CRM`, `FACTURACION` y `GESTOR_OLT`. Fíjate en qué columna de cada tabla apunta a otra.
2. Corre los dos programas y lee las cuatro secciones de la salida.
3. Abre `cruces.py` y mira la consulta 1: une el gestor de OLT con la facturación con `LEFT JOIN … ON f.id_servicio = g.id_servicio` y se queda con las filas que no encontraron pareja.
4. En `crear_base.py`, cambia el `id_servicio` de la ONT de Ana (la fila `EJMP0001A052`) de `None` a `"SRV-48052-01"`, vuelve a crear la base y corre los cruces otra vez.

**Qué observar:** el cruce funciona porque la facturación y el gestor de OLT guardan el mismo identificador de servicio: así aparecen la casa 221, que navega sin factura (fuga de ingreso), y Nora Vidal, de la casa 203, a quien se le cobra un servicio que la red ya dio de baja. Ana Torres también aparece como «factura sin servicio», aunque navega todos los días: su ONT se dio de alta a mano y el gestor guardó la dirección («Acacias mz 4 cs 52») en lugar del identificador, y la consulta 4 muestra que unir por dirección no funciona, porque el CRM la escribió de otra forma. Cuando corriges su fila, desaparece el falso positivo. La ONT de la casa 231 sigue sin pareja: es el error de carga de la orden con la serie equivocada.

## Gobierno de datos con DAMA-DMBOK

Todo lo anterior (dueños, datos maestros, identificadores, reconciliación) tiene un marco de referencia: el **DAMA-DMBOK** (*Data Management Body of Knowledge*, cuerpo de conocimiento de la gestión de datos), que publica DAMA International, la asociación de profesionales de datos. Ordena la gestión de datos en áreas de conocimiento, y en el centro pone el **gobierno de datos** (*data governance*): las decisiones sobre quién manda en cada dato y cómo se cuida. Para este curso alcanzan cuatro ideas:

- **Dueño del dato** (*data owner*): el área de negocio que decide sobre un dato y responde por él. El dueño de la dirección es ingeniería de planta, no el equipo que administra el servidor del GIS.
- **Custodio** (*data steward*): quien cuida el dato en el día a día: revisa la calidad, atiende los pedidos de corrección y aplica las reglas. En Fibra Ejemplo, el analista de planta que corrige las direcciones mal cargadas.
- **Calidad** (*data quality*): reglas medibles sobre el dato: completo (toda ONT activa tiene `id_servicio`), único (no hay dos clientes con el mismo documento), válido (la dirección existe en el GIS) y consistente (el plan de la facturación coincide con el de RADIUS). La reconciliación es la forma de medir la consistencia.
- **Linaje** (*data lineage*): de dónde viene un dato y por qué sistemas pasó. El linaje de la velocidad de Elena va del catálogo al pedido, del pedido a la orden y de la orden a RADIUS y la OLT.

El sistema dueño de un dato y el área dueña del dato no son lo mismo, y conviene no confundirlos: el GIS es la fuente de verdad de la dirección, pero quien decide cómo se escribe una dirección es ingeniería de planta. El gobierno de datos a fondo, con la calidad, el linaje y sus herramientas, está en el [capítulo 12 de Ingeniería de datos](https://aaramirez.github.io/ingenieria-de-datos/12-calidad-linaje-y-gobierno.html).

## ¿Qué sistema lo hace?

Las funciones del catálogo del curso que tocan los datos de este capítulo, con su dueño y quién solo consulta:

| Función | ★ Dueño | ◇ Consultan |
|---|---|---|
| Cambiar el teléfono o el correo del cliente | CRM | Facturación, centro de contacto |
| Saber qué número de cliente tiene una persona | CRM | Facturación, centro de contacto, pedido |
| Corregir la dirección de una casa | GIS | CRM, factibilidad, FSM |
| Saber el número de serie de la ONT de un cliente | Inventario | Gestor de OLT, ACS, tickets |
| Saber en qué puerto PON está un cliente | Inventario | Gestor de OLT, tickets, gestión de servicio |
| Ver qué IP tiene ahora la sesión de un cliente | RADIUS | Tickets, IPAM |
| Encontrar servicios activos que no se facturan | BI | Facturación, inventario, RADIUS |
| Encontrar ONT encendidas sin cliente | BI | Gestor de OLT, inventario, CRM |

Las dos últimas son reconciliaciones: el dueño de la función es BI, que cruza copias de los tres sistemas en el lago de datos, pero la corrección se hace siempre en el dueño de cada dato. Puedes buscar estas y otras funciones con el buscador del capítulo 1.

> **Un caso real.** Un operador FTTH de la región corrió su primera reconciliación entre la facturación, el gestor de OLT y RADIUS después de varios años de crecer rápido. Encontró tres grupos de diferencias: servicios encendidos sin factura (casi todos altas hechas a mano durante una migración), cuentas de RADIUS de clientes que se habían ido y facturas de clientes dados de baja en la red. Lo más difícil no fue corregir, sino cruzar: una parte de las ONT se había cargado con la dirección en lugar del identificador de servicio, y hubo que revisarlas una por una. Desde entonces, el gestor de OLT no deja autorizar una ONT sin una orden, y la reconciliación corre todas las noches.

Lo que te llevas de este capítulo es una regla corta: **cada dato tiene un solo dueño y un identificador estable; los demás sistemas guardan la referencia, no su propia versión.** Las cincuenta casas de diferencia de Fernando no se discuten: se cruzan por identificador de servicio, se clasifican y se corrigen en el dueño de cada dato. Con esa regla, los capítulos que siguen presentan cada familia de sistemas con su ficha, empezando por donde entra el cliente.

### Pruébate

- **¿Qué diferencia hay entre la fuente de verdad, una copia y una caché?**
  Respuesta: La fuente de verdad es el sistema dueño: crea y corrige el dato. Una copia es el mismo dato guardado en otro sistema, que se refresca desde el dueño y nunca se corrige en el lugar. Una caché es una copia de vida corta para responder rápido, que se tira y se vuelve a pedir.
- **¿Qué sistema es el dueño de la dirección de una casa en Fibra Ejemplo y por qué los demás guardan un código y no el texto?**
  Respuesta: El GIS. Porque la misma casa se puede escribir de muchas formas y una consulta no sabe que son la misma; el código es único y estable, y si la dirección cambia se corrige una sola vez en el GIS.
- **¿Por qué el identificador de servicio es el más importante para cruzar el negocio y la operación?**
  Respuesta: Porque lo guardan a la vez la facturación (qué se cobra) y el gestor de OLT o el inventario (qué está encendido), así que con él se encuentran los servicios activos sin factura y las facturas sin servicio.
- **El perfil de velocidad está en el BSS, en RADIUS y en la OLT. ¿Cómo se evita que deje de coincidir?**
  Respuesta: Con un solo dueño (el pedido, con el catálogo como traductor) y copias derivadas en RADIUS y la OLT que solo escribe el orquestador a partir de una orden; nadie las cambia a mano.
- **Una cuenta de RADIUS de un cliente que se fue hace seis meses, ¿qué clase de diferencia es?**
  Respuesta: Un recurso olvidado: un recurso ocupado sin servicio detrás.
- **Si se le cobró a un cliente que ya no tenía servicio, ¿se borra la factura?**
  Respuesta: No. Se corrige en el dueño (la facturación) con una nota de crédito que la compensa y deja registrada la causa: se corrige sin borrar la historia.

### Para investigar

*Estas preguntas no se responden en el capítulo: búscalas por tu cuenta.*

1. ¿Qué es un identificador universal único (UUID) y por qué muchos sistemas lo prefieren a un número que crece de uno en uno?
   Pista: busca «UUID versión 4 y versión 7».
2. ¿Qué es una clave foránea (*foreign key*) en una base de datos relacional y qué protege?
   Pista: busca «SQL FOREIGN KEY integridad referencial».
3. ¿Qué diferencia hay entre `INNER JOIN` y `LEFT JOIN`, y por qué la reconciliación usa el segundo?
4. ¿Cómo funciona la deduplicación de clientes con coincidencia aproximada (*fuzzy matching*)?
   Pista: busca «distancia de Levenshtein deduplicación».
5. ¿Qué es la captura de cambios de datos (CDC) y cómo ayuda a mantener una copia al día?
   Pista: busca «Change Data Capture».

### Para saber más

- [DAMA-DMBOK: el cuerpo de conocimiento de la gestión de datos (DAMA International, inglés)](https://www.dama.org/cpages/body-of-knowledge) · referencia
- [Calidad, linaje y gobierno, capítulo 12 de Ingeniería de datos](https://aaramirez.github.io/ingenieria-de-datos/12-calidad-linaje-y-gobierno.html) · lectura
- [El módulo sqlite3 de Python (inglés)](https://docs.python.org/3/library/sqlite3.html) · referencia
- [Gestión de datos maestros (Wikipedia, inglés)](https://en.wikipedia.org/wiki/Master_data_management) · lectura

---

# Por dónde entra el cliente: canales, contact center y CRM

*Carmen escribe por WhatsApp, llama, abre la app y pasa por la tienda, y espera que todos sepan lo mismo de ella. Este capítulo presenta la ficha de cada canal y del CRM, y muestra por qué los canales deben mostrar y capturar, pero nunca decidir.*

> Versión en Markdown de la página, para leerla con un asistente de IA. Los laboratorios y diagramas interactivos están en https://aaramirez.github.io/arquitectura-de-sistemas-telco/03-canales-y-crm.html.

Un jueves por la tarde, Carmen Díaz abre la app de Fibra Ejemplo para ver cuánto debe: la app dice US$ 52,00. Le parece raro, porque esa mañana pagó una parte en el banco, así que escribe por WhatsApp. El asistente le contesta US$ 29,00. Llama al 0800 y **Lucía**, en Contacto Uno, le dice que debe US$ 32,00. Esa noche entra al portal web y ve US$ 44,00. Cuatro canales, cuatro respuestas, y ninguna es la correcta.

**Fernando** recibe la queja el lunes, con la captura de las cuatro pantallas. **Silvana Ocampo** no necesita mirar el código para adivinar el problema: cada canal calcula la deuda por su cuenta. Este capítulo abre la primera familia del mapa, la de los **canales** (*channels*), los sistemas por donde entra el cliente, junto con el **CRM**, que junta lo que pasa en todos ellos. Cada sistema tiene su ficha con la misma forma, y al final verás por qué la respuesta de Carmen tiene que salir de un solo lugar.

*Diagrama: **Un hotel, una reserva.** Arriba, cuatro maneras de llegar al mismo hotel: la recepción, el teléfono, la página web y la app. Las cuatro flechas bajan a una sola caja, «la reserva», guardada en el sistema del hotel. Abajo, lo mismo en Fibra Ejemplo: la tienda, el centro de contacto, la web y la app bajan, por la pasarela de APIs, al CRM (la historia de Carmen) y a la facturación (su saldo). A la derecha, la regla: los mostradores cambian; la reserva es una sola.* ([ver el diagrama](https://aaramirez.github.io/arquitectura-de-sistemas-telco/03-canales-y-crm.html#03-diagrama-1))

## La analogía del hotel

> **Imagínalo así.** Reservas una habitación de hotel por la app. Al día siguiente llamas para pedir una cuna, y la telefonista ve tu reserva. Cuando llegas, la recepcionista ya sabe que pediste la cuna y te cobra lo mismo que viste en la app. La recepción, el teléfono, la web y la app son cuatro mostradores distintos, atendidos por personas o programas distintos, pero detrás hay **una sola reserva**. Imagina que cada mostrador tuviera su propia libreta: la telefonista no vería lo que pediste en la app y la recepcionista te cobraría otra tarifa.

Un operador tiene los mismos cuatro mostradores, y el mismo riesgo. Los canales son las caras del operador: cada uno tiene su diseño, su tecnología y su equipo. Detrás de ellos tiene que haber una sola reserva: un solo cliente en el CRM, un solo saldo en la facturación, un solo plan en el pedido. Las fichas de este capítulo dicen qué hace cada mostrador y, sobre todo, qué no debe hacer.

## Ficha de los canales digitales: web, app y autogestión

Fibra Ejemplo tiene dos canales digitales. La **web** es la página pública, con los planes y la consulta de cobertura, y el **portal de autogestión** (*self-service portal*), donde el cliente entra con su usuario a ver su cuenta, pagar y pedir cambios. La **app** de clientes hace lo mismo en el celular y agrega lo que solo un celular sabe hacer: avisar con una notificación que hay una falla en la zona.

**Web y portal de autogestión**

- **Qué hace:** muestra planes, cobertura y precios; deja ver y pagar la factura; recibe pedidos y reclamos.
- **Qué no hace:** no calcula la deuda ni el precio (los pide a la facturación y al catálogo); no guarda clientes (el dueño es el CRM).
- **★ Dueña de:** el contenido publicado de la página.
- **Con quién habla:** la pasarela de APIs y el sistema de identidad.
- **Quién la usa:** clientes y prospectos.
- **Ejemplos del mercado:** Drupal, WordPress, Liferay.
- **A fondo en:** el curso [Aplicaciones web](https://aaramirez.github.io/aplicaciones-web/temario.html).

**App de clientes**

- **Qué hace:** muestra el saldo y la factura; cambia la clave del Wi-Fi a través del ACS; avisa de fallas en la zona.
- **Qué no hace:** no tiene reglas de negocio propias (repetirlas en la app es el error clásico); no habla directo con la red.
- **★ Dueña de:** las preferencias de avisos del celular.
- **Con quién habla:** la pasarela de APIs y el sistema de identidad.
- **Quién la usa:** clientes.
- **Ejemplos del mercado:** Flutter y React Native para construirla; Firebase Cloud Messaging para los avisos.
- **A fondo en:** el curso [Aplicaciones móviles](https://aaramirez.github.io/aplicaciones-moviles/temario.html).

Fíjate en la columna «con quién habla»: los dos hablan **solo** con la pasarela de APIs y con identidad. Ni la web ni la app conocen la dirección de la facturación, del CRM o del ACS. Todo lo piden a la **pasarela de APIs** (*API gateway*), la puerta única de la capa de integración, que autentica al cliente, limita cuántos pedidos puede hacer por minuto y los reparte entre los sistemas de atrás.

### El BFF: una puerta a la medida de cada pantalla

La pantalla de inicio de la app de Carmen muestra cuatro cosas: su nombre, su saldo, su plan y el estado de su Wi-Fi. Son datos de cuatro dueños distintos: el CRM, la facturación, el pedido y el ACS. Si la app tuviera que hacer cuatro pedidos, uno a cada sistema, sería lenta en una conexión móvil, gastaría batería y, peor, tendría que saber qué sistema es dueño de qué.

La solución es un **BFF** (*Backend for Frontend*, servidor a la medida de una interfaz): una pieza de la pasarela que conoce cada pantalla. La app hace **un solo pedido**, «pantalla de inicio de Carmen», y el BFF hace los cuatro por detrás, en paralelo, junta las respuestas y le devuelve a la app exactamente lo que va a dibujar. La web tiene su propio BFF, con su propia pantalla, y el centro de contacto, el suyo. Lo importante es lo que el BFF **no** hace: no calcula el saldo, no decide si Carmen puede subir de plan, no guarda nada. Solo pide, junta y entrega. Por eso, en el catálogo de funciones del curso, «armar la pantalla de inicio de la app» es del BFF, pero «mostrar el saldo» es de la facturación.

*Diagrama: **Los canales digitales y su BFF, en el nivel de contenedores.** Arriba, Carmen con su celular y su computadora. Debajo, la app y la web en el color de los canales. Cada una hace un solo pedido a su BFF, dentro de la pasarela de APIs (violeta): «pantalla de inicio» y «Mi cuenta». La pasarela consulta primero a identidad («¿quién es?») y después reparte en paralelo: al CRM, «nombre y teléfono»; a la facturación, «saldo»; al pedido, «plan contratado»; al catálogo, «planes para su casa»; y al ACS, «estado del Wi-Fi». Todas las flechas son continuas: pedir y esperar. Ninguna flecha va de la app o la web directo a un sistema del negocio o de la operación.* ([ver el diagrama](https://aaramirez.github.io/arquitectura-de-sistemas-telco/03-canales-y-crm.html#03-diagrama-2))

## Ficha del contact center

El **centro de contacto** (*contact center*) es el canal de las conversaciones: llamadas, chats y mensajes. En Fibra Ejemplo lo opera **Contacto Uno**, una empresa tercerizada que atiende a varios clientes corporativos desde sus propios sitios; la cola de Fibra Ejemplo responde en el 0800-555-0100. Por dentro tiene varias piezas que el curso [Cómo funciona un call center](https://aaramirez.github.io/call-center/temario.html) explica una por una; aquí basta con saber qué hace cada una:

- La **central telefónica** (*PBX*, *Private Branch Exchange*), que recibe las llamadas por **troncales SIP** (*SIP trunks*, líneas telefónicas que viajan por Internet con el protocolo SIP).
- El **IVR** (*Interactive Voice Response*, respuesta de voz interactiva), el menú de «marque 1 para…», que identifica al cliente y lo pone en la cola correcta.
- El **ACD** (*Automatic Call Distributor*, distribuidor automático de llamadas), que reparte las llamadas y los chats en **colas** (*queues*) entre los agentes libres.
- La **CTI** (*Computer Telephony Integration*, integración de la telefonía con la computadora), que cuando entra la llamada abre sola en la pantalla del agente la ficha del cliente que llama. El [capítulo 6 de ese curso](https://aaramirez.github.io/call-center/06-cti-y-ficha-del-cliente.html) muestra cómo.
- La **bandeja de WhatsApp**, que recibe los mensajes por la API de WhatsApp Business y los pone en las mismas colas que las llamadas.

**Centro de contacto**

- **Qué hace:** recibe llamadas y mensajes y los reparte en colas; le muestra al agente la pantalla del cliente; graba y mide cada atención.
- **Qué no hace:** no guarda la historia del cliente (la registra en el CRM); no diagnostica la red (consulta por las APIs).
- **★ Dueño de:** las grabaciones y los registros de llamadas; las colas, los tiempos de espera y las **tipificaciones** (*call dispositions*, la clasificación del motivo de cada contacto).
- **Con quién habla:** el CRM, la pasarela de APIs, el sistema de tickets e identidad.
- **Quién lo usa:** los agentes de Contacto Uno, como Lucía, y sus supervisores, como Mónica.
- **Ejemplos del mercado:** Asterisk, Genesys Cloud, Amazon Connect.
- **A fondo en:** el curso [Cómo funciona un call center](https://aaramirez.github.io/call-center/temario.html).

*Diagrama: **El centro de contacto por dentro y sus fronteras.** De izquierda a derecha: Carmen llama al 0800 o escribe por WhatsApp. La llamada entra por la troncal SIP a la central y pasa al IVR, que pide el número de cliente; el mensaje entra a la bandeja de WhatsApp. Las dos llegan al ACD, que las pone en la cola de Fibra Ejemplo y elige a Lucía. En ese momento la CTI le pide al CRM la ficha de Carmen (flecha continua «cliente 48214») y la abre en la pantalla de Lucía, que se arma con la pasarela de APIs (saldo, plan, estado de la ONT y del Wi-Fi). Al colgar, el centro de contacto guarda la grabación y la tipificación (★) y registra la interacción en el CRM. Todo lo que queda a la izquierda de la línea punteada es de Contacto Uno; lo de la derecha, de Fibra Ejemplo.* ([ver el diagrama](https://aaramirez.github.io/arquitectura-de-sistemas-telco/03-canales-y-crm.html#03-diagrama-3))

## Ficha de las tiendas y la fuerza de ventas

La tienda del centro y los vendedores que recorren Las Acacias puerta a puerta son el tercer canal. Andrés, el vendedor de tienda, usa una pantalla distinta de la que usa Carmen en la app, pero hace exactamente lo mismo que la web: consulta cobertura, ofrece planes, crea el pedido. Por eso la regla es la misma: **el mismo pedido desde otro mostrador**.

**Tiendas y fuerza de ventas**

- **Qué hace:** registra prospectos y ventas; consulta cobertura y ofertas; lleva las metas de cada vendedor.
- **Qué no hace:** no tiene precios propios (usa el catálogo); no guarda el pedido (lo crea en el pedido comercial).
- **★ Dueña de:** las metas y comisiones de cada vendedor.
- **Con quién habla:** el CRM, la pasarela de APIs e identidad.
- **Quién la usa:** vendedores de tienda, como Andrés, y vendedores puerta a puerta.
- **Ejemplos del mercado:** Salesforce Sales Cloud, Microsoft Dynamics 365 Sales, el punto de venta de Odoo.
- **A fondo en:** el curso [CRM](https://aaramirez.github.io/sistemas-crm/temario.html).

Lo único que es de verdad de las tiendas son las metas y las comisiones: cuánto vendió Andrés este mes y cuánto le toca. Todo lo demás lo piden o lo crean en otro sistema. Un vendedor que «tiene su propia lista de precios en una planilla» es una tienda con un segundo catálogo, y es la forma más rápida de vender un plan a un precio que la facturación no reconoce.

*Diagrama: **La ficha de las tiendas.** A la izquierda, la caja de las tiendas en el color de los canales, con su frase: el mismo pedido desde otro mostrador. Alrededor, los sistemas con los que habla: el CRM, la pasarela de APIs e identidad, y detrás de la pasarela, el catálogo, la factibilidad y el pedido. A la derecha, las siete partes de la ficha: qué hace (registra prospectos y ventas, consulta cobertura y ofertas, lleva las metas), qué no hace (no tiene precios propios, no guarda el pedido), ★ dueña de (metas y comisiones), con quién habla, quién la usa (vendedores de tienda y puerta a puerta), ejemplos del mercado y a fondo en.* ([ver el diagrama](https://aaramirez.github.io/arquitectura-de-sistemas-telco/03-canales-y-crm.html#03-diagrama-4))

## Ficha del CRM

Detrás de los cuatro mostradores está el **CRM** (*Customer Relationship Management*, gestión de la relación con el cliente), el sistema que **conoce a cada cliente**. Es la «reserva» de la analogía del hotel: quién es Carmen, cómo contactarla, qué casos abrió, qué conversaciones tuvo con el operador por cualquier canal. Y es, con el catálogo y el pedido, el sistema que más se confunde con lo que no es.

**CRM**

- **Qué hace:** registra prospectos y clientes; guarda los **casos** (*cases*, cada pedido o reclamo que hay que resolver) y las **interacciones** (*interactions*, cada contacto por cualquier canal); arma la **vista 360** del cliente, la pantalla que junta todo lo que se sabe de él.
- **Qué no hace:** no fija precios ni calcula saldos; no configura la red ni guarda puertos.
- **★ Dueño de:** el cliente y sus datos de contacto; los prospectos y la demanda sin cobertura; los casos y las interacciones.
- **Con quién habla:** el centro de contacto, las tiendas, la pasarela de APIs, el catálogo, el pedido, la facturación, la factibilidad, los tickets y el bus de eventos.
- **Quién lo usa:** ventas, atención, cobranza y marketing.
- **Ejemplos del mercado:** Salesforce, Microsoft Dynamics 365, Odoo CRM, SuiteCRM.
- **A fondo en:** el curso [CRM: el sistema que conoce a cada cliente](https://aaramirez.github.io/sistemas-crm/temario.html).

La vista 360 merece una advertencia. Que el CRM **muestre** el saldo de Carmen no lo hace dueño del saldo: lo pide a la facturación en el momento, como hace el BFF. Muchos CRM del mercado permiten guardar campos propios, y la tentación de copiar ahí el plan, el saldo o la serie de la ONT «para tenerlos a mano» es enorme. Cada campo copiado es una segunda versión que alguien va a corregir en el lugar equivocado. El capítulo 2 ya dio la regla: el CRM guarda la referencia (el número de cuenta, el identificador de servicio), no su propia versión.

Una pieza del CRM sí es suya y suele olvidarse: la **demanda sin cobertura**. Cuando alguien de Los Robles, un barrio sin red, pregunta por fibra, la factibilidad dice que no, pero el CRM guarda el prospecto con su dirección. Esa lista es la que, sumada, convence a Fernando de construir una zona nueva; el capítulo 12 sigue ese camino.

*Diagrama: **La ficha del CRM.** A la izquierda, la caja del CRM en el color del negocio con su frase: conoce a cada cliente. Alrededor, los sistemas con los que habla: centro de contacto y tiendas (canales); catálogo, pedido y facturación (negocio); APIs y bus de eventos (integración); factibilidad y tickets (operación). La línea al bus es discontinua: el CRM se entera por eventos de lo que pasa en los pedidos. A la derecha, las siete partes de la ficha: qué hace, qué no hace, ★ dueño de (cliente y datos de contacto, prospectos y casos), con quién habla, quién lo usa, ejemplos del mercado y a fondo en.* ([ver el diagrama](https://aaramirez.github.io/arquitectura-de-sistemas-telco/03-canales-y-crm.html#03-diagrama-5))

Ahora enciende cada canal en el mapa y mira a quién le pide cada uno lo que muestra.

> **Laboratorio interactivo: El mapa de Fibra Ejemplo, versión 2**
>
> Elige un canal (web, app, centro de contacto o tiendas) y mira en el mapa a qué sistemas consulta para armar la pantalla del cliente, con el dato escrito sobre cada flecha. Las cajas que todavía no se presentaron se ven como fantasmas: son los dueños de los datos que verás en los capítulos siguientes.
>
> Se usa en la página: https://aaramirez.github.io/arquitectura-de-sistemas-telco/03-canales-y-crm.html#03-lab-1

## La omnicanalidad como problema de arquitectura

Carmen no piensa en canales. Escribe por WhatsApp a la mañana, llama a la tarde y abre la app a la noche, y espera que el operador recuerde todo. A eso se le llama **omnicanalidad** (*omnichannel*): que el cliente pueda empezar una conversación en un canal y seguirla en otro sin repetir nada. Es distinta de la **multicanalidad** (*multichannel*), que es tener muchos canales, cada uno con su propia memoria.

La omnicanalidad suele venderse como un problema de experiencia del cliente, pero es, antes que nada, un **problema de arquitectura**: ¿dónde se guarda cada interacción, y quién puede leerla? Si la conversación de WhatsApp queda en la bandeja de Contacto Uno, la llamada en la grabadora y el pedido de la app en la base de la app, nadie tiene la historia completa. Lucía le va a volver a preguntar a Carmen lo mismo que ya contó por WhatsApp.

La respuesta de Fibra Ejemplo es la del capítulo 2, aplicada a las interacciones: **el CRM es el dueño de las interacciones y de los casos**. Cada canal registra cada contacto en el CRM, con su canal, su hora, su motivo y un enlace a lo que es suyo (la grabación sigue siendo del centro de contacto; el CRM guarda la referencia). Así, cuando Carmen llama, la CTI abre su ficha y Lucía ve la conversación de WhatsApp de la mañana. El [capítulo 10 de Cómo funciona un call center](https://aaramirez.github.io/call-center/10-omnicanalidad.html) explica cómo lo resuelve la plataforma del centro de contacto; aquí importa la frontera: la plataforma reparte las conversaciones, el CRM las recuerda.

*Diagrama: **Un día de Carmen, una sola historia.** Una línea de tiempo de izquierda a derecha, con cuatro momentos: 9:10, escribe por WhatsApp («¿cuánto debo?»); 15:30, llama al 0800 y la atiende Lucía; 21:00, abre la app y ve su saldo; al día siguiente, pasa por la tienda. Debajo de cada momento, una flecha baja a la misma franja: la historia de Carmen en el CRM, donde aparece una interacción por cada contacto, con su canal, su hora y su motivo. La grabación de la llamada y el chat de WhatsApp quedan en el centro de contacto (★), y el CRM guarda solo su referencia (◇). Arriba, en gris, el mismo día sin CRM compartido: cuatro libretas separadas que no se ven entre sí.* ([ver el diagrama](https://aaramirez.github.io/arquitectura-de-sistemas-telco/03-canales-y-crm.html#03-diagrama-6))

## Lo que un canal no debe hacer

Volvamos a las cuatro respuestas de Carmen. ¿Qué pasó en cada canal?

- La **app** mostraba el monto de la última factura, US$ 52,00, porque alguien programó «saldo = última factura». No restaba pagos ni créditos.
- El asistente de **WhatsApp** tenía su propia tabla de precios, con el precio viejo del plan (US$ 49,00), y le restaba el pago de la mañana: US$ 29,00.
- El guion de **Lucía** decía «saldo = facturas menos pagos», con los datos de una copia en el CRM que se refrescaba cada hora: veía el pago, pero no la nota de crédito de US$ 8,00 que la facturación le había dado a Carmen por una falla. US$ 32,00.
- El portal **web** usaba una copia de la facturación que se cargaba cada noche: veía la nota de crédito, pero no el pago de la mañana. US$ 44,00.

La respuesta correcta, la que tenía la facturación, era US$ 24,00: la factura de US$ 52,00, menos la nota de crédito de US$ 8,00, menos el pago de US$ 20,00. Cada canal había hecho algo razonable por su cuenta, y por eso cada uno estaba mal.

Es el error más común de la capa de canales: **repetir una regla de negocio en cada canal**. La regla de cómo se calcula la deuda, si un cliente puede subir de plan, qué planes se venden en una dirección o cuánto cuesta la reconexión vive en un solo sistema dueño (la facturación, el catálogo, el pedido). Si se copia en la app, en la web, en el bot y en el guion del centro de contacto, hay cuatro versiones que cambian en momentos distintos. El día que cambia el precio, uno de los cuatro se olvida.

La regla de arquitectura es corta: **los canales muestran y capturan; las reglas y los datos viven detrás, en un solo lugar para todos**. Un canal puede decidir cómo se ve algo (el color, el orden, el texto del botón); no puede decidir cuánto vale. Y si un canal necesita rapidez, usa la caché de la pasarela por unos segundos, nunca una copia propia que se carga cada noche.

*Diagrama: **«¿Cuánto debo?»: cuatro reglas o una.** Dos paneles. A la izquierda, «antes»: cuatro canales (app, WhatsApp, centro de contacto y web), cada uno con su propia regla y su propia fuente (la última factura, una tabla de precios vieja, una copia horaria en el CRM, una copia nocturna), y cuatro respuestas distintas en rojo: 52, 29, 32 y 44 dólares. A la derecha, «después»: los cuatro canales piden por la pasarela de APIs a la facturación (★), que aplica la única regla (factura de 52, menos crédito de 8, menos pago de 20) y devuelve 24 dólares a los cuatro, en verde. Una nota en la pasarela: caché de 60 segundos.* ([ver el diagrama](https://aaramirez.github.io/arquitectura-de-sistemas-telco/03-canales-y-crm.html#03-diagrama-7))

> **Laboratorio interactivo: «¿Cuánto debo?» por cuatro canales**
>
> Haz la pregunta de Carmen por la web, la app, WhatsApp y el centro de contacto, y mira el camino de cada respuesta. Con «Cada canal calcula por su cuenta», cada uno usa su propia regla y su propia copia; con «Todos preguntan a la facturación», pasan por la pasarela de APIs. Después pulsa «Carmen paga los US$ 24,00» y mira qué canales se enteran.
>
> Se usa en la página: https://aaramirez.github.io/arquitectura-de-sistemas-telco/03-canales-y-crm.html#03-lab-2

## Con quién habla cada uno: la pantalla del agente

La pantalla de Lucía es el mejor ejemplo de todo el capítulo junto. Cuando entra la llamada de Carmen, en unos dos segundos tiene que mostrar quién es, qué contrató, cuánto debe, si su ONT está en línea y con qué potencia, y si su Wi-Fi funciona. Son datos de seis dueños: el CRM, el pedido, la facturación, el gestor de OLT y el ACS, más el catálogo si Carmen quiere cambiar de plan.

El camino es el del BFF, con una pieza más al principio:

1. La central recibe la llamada y el IVR identifica a Carmen por su número de cliente.
2. La CTI le pide al CRM la ficha de Carmen y la abre en la pantalla de Lucía.
3. La pantalla le pide al BFF del centro de contacto, en la pasarela de APIs, el resto: «cliente 48214, pantalla del agente».
4. El BFF pide en paralelo el plan al pedido, el saldo a la facturación, el estado y la potencia de la ONT al gestor de OLT y el estado del Wi-Fi al ACS.
5. Junta las respuestas y las devuelve a la pantalla de Lucía.

Si Carmen pide subir de plan, la pantalla vuelve a pasar por la pasarela para preguntarle al catálogo qué planes puede contratar en su casa, y el pedido de cambio lo crea el pedido comercial, no la pantalla. La pantalla del agente no tiene una sola regla de negocio: es una ventana con seis vidrios, cada uno a un dueño distinto.

*Diagrama: **Cómo se arma la pantalla de Lucía.** Participantes arriba: el centro de contacto (central, IVR y CTI), el CRM, la pasarela de APIs, el pedido, la facturación, el gestor de OLT y el ACS. El tiempo corre hacia abajo. ① Entra la llamada de Carmen. ② El IVR la identifica: cliente 48214. ③ La CTI pide la ficha al CRM y ④ la recibe. ⑤ La pantalla pide al BFF «pantalla del agente, 48214». ⑥ a ⑨: el BFF pide en paralelo el plan, el saldo, el estado y la potencia de la ONT y el estado del Wi-Fi. ⑩ El BFF devuelve todo junto. A la derecha, las fases: identificar, ficha y pantalla, con la cantidad de mensajes de cada una.* ([ver el diagrama](https://aaramirez.github.io/arquitectura-de-sistemas-telco/03-canales-y-crm.html#03-diagrama-8))

## ¿Qué sistema lo hace?

Las funciones de la capa de canales y del CRM, del catálogo común del curso:

| Función | ★ Dueño | ◇ Consultan |
|---|---|---|
| Registrar un prospecto | CRM | Centro de contacto, tiendas, web |
| Ver la historia de llamadas y casos de un cliente | CRM | Centro de contacto |
| Ver los datos de contacto del cliente | CRM | Centro de contacto, facturación, FSM |
| Registrar una queja formal | CRM | Centro de contacto, tickets |
| Saber por qué canal llegó un cliente | CRM | Lago de datos |
| Atender por WhatsApp | Centro de contacto | CRM |
| Poner a un cliente en la cola correcta del IVR | Centro de contacto | CRM, tickets |
| Grabar una llamada | Centro de contacto | — |
| Calcular cuántos agentes hacen falta por hora | Centro de contacto | Lago de datos |
| Iniciar sesión en la app o en el portal | Identidad | App, web |
| Armar la pantalla de inicio de la app | APIs (BFF) | Facturación, CRM, ACS |
| Mostrar el saldo en la app y en la web | Facturación | APIs, app, web |
| Cambiar la clave del Wi-Fi desde la app | ACS | App, APIs |
| Registrar una venta en la tienda | Pedido | Tiendas, CRM, catálogo |
| Ver las metas de venta de cada vendedor | Tiendas | CRM |
| Publicar la página de planes y precios | Web | Catálogo |
| Recibir avisos en el celular | App | CRM, gestión de servicio |

Mira la columna del dueño: de diecisiete funciones que el cliente o el agente hacen «en un canal», solo seis son de verdad de un canal (atender, encolar, grabar, dimensionar, las metas y publicar la página), y una séptima, recibir avisos, lo es solo en parte: la app es dueña de las preferencias del celular, pero el aviso de una falla lo decide la gestión de servicio. El resto es del CRM, de la facturación, del ACS, del pedido o de identidad, aunque se vea en la pantalla de un canal.

### Práctica (en el navegador): Mira cómo describe al cliente una API estándar del TM Forum

El TM Forum publica las **Open APIs**, contratos de API estándar para los sistemas de un operador. La del CRM es la **TMF629 Customer Management**. Vas a leer su contrato, escrito en **OpenAPI** (el formato estándar para describir una API), directamente en el navegador, sin instalar nada.

1. Abre el [repositorio de la TMF629 en GitHub](https://github.com/tmforum-apis/TMF629_CustomerManagement) y haz clic en el archivo `TMF629-Customer_Management-v5.0.1.oas.yaml`.
2. Pulsa el botón *Raw* para ver el texto completo y busca (Ctrl+F, o Cmd+F en Mac) `/customer:`. Mira qué operaciones ofrece: listar, crear, leer, modificar y borrar clientes.
3. Busca `contactMedium` y después `account:` y `paymentMethod`. Fíjate en qué tipo usa cada uno: `ContactMedium`, `AccountRef` y `PaymentMethodRef`.
4. Busca `listener/customerCreateEvent`: es el aviso que manda el CRM cuando se crea un cliente.
5. Si quieres verlo dibujado, abre [editor.swagger.io](https://editor.swagger.io), borra el ejemplo y pega el texto completo del archivo.

**Qué observar:** el cliente de la TMF629 guarda **dentro** sus medios de contacto (teléfonos, correos, direcciones de contacto), porque el CRM es su dueño; en cambio, la cuenta y el medio de pago aparecen como **referencias** (`AccountRef`, `PaymentMethodRef`: un identificador y un enlace), porque sus dueños son la facturación y pagos. Es la regla del capítulo 2 escrita en un estándar internacional. Los eventos (`customerCreateEvent`, `customerStateChangeEvent`) son la forma en que los demás sistemas se enteran de un cliente nuevo sin preguntar; el capítulo 9 los usa en el bus. El archivo es largo: no hace falta leerlo entero, basta con encontrar esas palabras.

> **Un caso real.** Un operador FTTH de la región lanzó su app de autogestión en pocos meses y, para que fuera rápida, la conectó a una copia de la base de facturación que se cargaba cada noche. Durante el primer ciclo de cobranza, la app siguió mostrando deuda a los clientes que habían pagado esa mañana, y el centro de contacto recibió cientos de llamadas de clientes que querían saber si su pago había llegado. La corrección no fue mejorar la copia, sino eliminarla: la app pasó a pedir el saldo a la facturación por la pasarela de APIs, con una caché de pocos segundos. Las llamadas por «ya pagué y sigue apareciendo la deuda» casi desaparecieron.

Lo que te llevas de este capítulo es la frontera de toda la capa de canales: **los canales muestran y capturan; las reglas y los datos viven detrás, en un solo lugar para todos**. La web, la app, el centro de contacto y las tiendas son mostradores; el CRM recuerda a cada cliente y cada conversación; y lo demás (el precio, el saldo, el plan, el Wi-Fi) se pide a su dueño por la pasarela de APIs. El siguiente capítulo presenta a esos dueños del lado del dinero: el catálogo, el pedido, la facturación, los pagos y el ERP.

### Pruébate

- **¿Por qué la web y la app de Fibra Ejemplo hablan solo con la pasarela de APIs y con identidad?**
  Respuesta: Para no tener que conocer la dirección ni las reglas de cada sistema de atrás, y para que ningún canal pueda saltarse la autenticación ni las reglas del dueño de cada dato.
- **¿Qué hace un BFF y qué no hace?**
  Respuesta: Junta en un solo pedido lo que necesita una pantalla: pide a varios sistemas en paralelo y devuelve la respuesta armada. No calcula saldos ni decide reglas de negocio, ni guarda datos.
- **¿De qué datos es dueño el centro de contacto y de cuáles no?**
  Respuesta: Es dueño de las grabaciones, los registros de llamadas, las colas, los tiempos de espera y las tipificaciones. No es dueño de la historia del cliente (la guarda el CRM) ni de ningún dato de la red.
- **El CRM muestra el saldo de Carmen en la vista 360. ¿Es dueño del saldo?**
  Respuesta: No. Lo pide a la facturación en el momento; si lo copiara en un campo propio, tendría una segunda versión que tarde o temprano no coincidiría.
- **¿Por qué la omnicanalidad es un problema de arquitectura y no solo de experiencia?**
  Respuesta: Porque exige decidir dónde se guarda cada interacción y quién puede leerla: si cada canal guarda su propia historia, nadie tiene la completa. En Fibra Ejemplo, el dueño de las interacciones es el CRM.
- **En el caso de las cuatro respuestas de Carmen, ¿cuál era el error de arquitectura?**
  Respuesta: Que cada canal calculaba la deuda con su propia regla y su propia copia de los datos. La regla debe vivir solo en la facturación, y los canales deben pedirle el saldo.

### Para investigar

*Estas preguntas no se responden en el capítulo: búscalas por tu cuenta.*

1. ¿Qué son OAuth 2.0 y OpenID Connect, y por qué la app no debería guardar la contraseña del cliente?
   Pista: busca «OAuth 2.0 authorization code PKCE app móvil».
2. ¿Cómo limita una pasarela de APIs la cantidad de pedidos por minuto (*rate limiting*) y por qué lo hace?
   Pista: busca «token bucket rate limiting».
3. ¿Qué es SIP y en qué se diferencia una troncal SIP de una línea telefónica tradicional?
   Pista: busca «SIP trunking explicado».
4. ¿Qué es GraphQL y por qué algunos equipos lo usan en lugar de un BFF por pantalla?
   Pista: busca «GraphQL vs Backend for Frontend».
5. ¿Qué condiciones pone Meta para que una empresa use la API de WhatsApp Business?
   Pista: busca «WhatsApp Business Platform plantillas de mensaje ventana de 24 horas».

### Para saber más

- [Atención al cliente, capítulo 35 de Cómo funciona un telco](https://aaramirez.github.io/telco/35-atencion-al-cliente.html) · lectura
- [Omnicanalidad, capítulo 10 de Cómo funciona un call center](https://aaramirez.github.io/call-center/10-omnicanalidad.html) · lectura
- [El patrón Backend for Frontend (Sam Newman, inglés)](https://samnewman.io/patterns/architectural/bff/) · lectura
- [TMF629 Customer Management, la Open API del TM Forum (inglés)](https://github.com/tmforum-apis/TMF629_CustomerManagement) · referencia

---

# Lo que se vende y lo que se cobra: catálogo, pedido, facturación y finanzas

*Entre el plan que Carmen elige y el asiento que registra el contador hay seis sistemas, cada uno con una frontera clara. Este capítulo presenta la ficha del catálogo, el pedido, la mediación, la facturación, los pagos y el ERP, y muestra qué se rompe cuando se mezclan.*

> Versión en Markdown de la página, para leerla con un asistente de IA. Los laboratorios y diagramas interactivos están en https://aaramirez.github.io/arquitectura-de-sistemas-telco/04-catalogo-pedido-y-dinero.html.

Es fin de mes en Fibra Ejemplo y el área de finanzas no cierra. La facturación dice que en noviembre se facturaron ingresos por un monto; el ERP, donde se lleva la contabilidad, registra otro. La diferencia no es grande, pero **Fernando** quiere saber de dónde sale antes de firmar el cierre. **Silvana Ocampo** sigue el rastro y encuentra tres causas, una en cada frontera: un plan promocional que alguien creó directamente en la facturación y que el catálogo no conocía; un lote de pagos de un banco que llegó al ERP pero no a pagos y cobranza; y unos cargos por llamadas que la mediación tarificó dos veces.

Ninguno de los tres sistemas estaba «mal». Cada uno hizo algo que le correspondía a otro. Este capítulo presenta la familia del dinero: el **catálogo**, que dice qué se vende; el **pedido**, que guarda qué pidió cada cliente; la **mediación**, que cuenta el uso; la **facturación**, que calcula qué se debe; **pagos y cobranza**, que recibe el dinero y persigue la mora; y el **ERP**, que registra qué pasó con el dinero en la empresa. En el mapa son siete cajas de la capa de negocio, junto al CRM del capítulo 3.

*Diagrama: **Del restaurante al operador.** Arriba, cinco momentos de una cena en fila, de izquierda a derecha: el menú, la comanda, la cuenta, la caja y la contabilidad del restaurante. Abajo, debajo de cada uno, el sistema de Fibra Ejemplo que cumple el mismo papel, con el color del negocio: catálogo («qué se vende»), pedido («qué se pidió»), facturación («qué se debe»), pagos y cobranza («qué se cobró») y ERP («qué pasó con el dinero»). Entre la comanda y la cuenta, una caja más pequeña: la mediación, que en el restaurante sería contar las copas que se sirvieron. Flechas de izquierda a derecha unen los cinco sistemas con el dato que cruza: oferta, pedido, cargos, factura, pago y asiento.* ([ver el diagrama](https://aaramirez.github.io/arquitectura-de-sistemas-telco/04-catalogo-pedido-y-dinero.html#04-diagrama-1))

## La analogía del restaurante

> **Imagínalo así.** En un restaurante, el **menú** dice qué se puede pedir y a qué precio; lo escribe el dueño y no lo cambia el mozo. La **comanda** dice qué pidió la mesa 7: dos platos del día y una botella de agua. La **cuenta** suma lo que se sirvió, con los descuentos y la propina. La **caja** recibe el pago, en efectivo o con tarjeta, y al cerrar el día cuadra lo cobrado con lo que dice el banco. Y la **contabilidad** registra los ingresos del mes, las compras de verduras, los sueldos y los impuestos. Si el mozo inventa un precio que no está en el menú, la cuenta no cuadra; si la caja cobra una mesa que no comió, alguien reclama; si el contador anota ventas que la caja no recibió, el balance miente.

Fibra Ejemplo tiene los mismos cinco momentos, y cada uno tiene su sistema dueño. El menú es el catálogo; la comanda, el pedido comercial; la cuenta, la facturación; la caja, pagos y cobranza; la contabilidad, el ERP. Y hay un sexto, que en un restaurante casi no se ve: la **mediación**, que cuenta lo que se consumió cuando el precio depende del uso, como los minutos de la línea de voz. La regla del capítulo cabe en una línea: **el catálogo dice qué se vende, el pedido qué se pidió, la facturación qué se debe y el ERP qué pasó con el dinero**.

## Ficha del catálogo de productos

El **catálogo de productos** (*product catalog*) es el dueño de «qué se vende». Ahí viven los planes de Fibra Ejemplo, «Hogar 200», «Hogar 500» y «Hogar 1000», los adicionales («+ Voz», la televisión) y los paquetes que los combinan. Cada cosa que se puede vender se llama una **oferta de producto** (*product offering*): «Hogar 500 + Voz» es una oferta, con su precio, sus condiciones y las zonas donde se puede vender.

Detrás de cada oferta hay dos descripciones que conviene distinguir. La comercial, que es la que ve el cliente: nombre, precio mensual, permanencia, promoción. Y la técnica, que es la que necesita la operación: qué **servicios** lleva la oferta y con qué parámetros. «Hogar 500» lleva un acceso de 500/250 Mbps, que en la red se traduce en la política `PLAN-500` del BNG y el perfil `acceso-500-250` de la OLT. El capítulo 2 ya mostró por qué esa traducción vive aquí: si cada sistema la guardara por su cuenta, el perfil de velocidad tendría tres dueños.

**Catálogo de productos**

- **Qué hace:** define ofertas, precios y paquetes; dice qué se puede vender en cada zona; describe qué servicios técnicos lleva cada plan.
- **Qué no hace:** no sabe quién compró qué (eso es del pedido); no cobra (la facturación aplica sus precios).
- **★ Dueño de:** las ofertas y los precios; las reglas de **elegibilidad** (*eligibility*, quién puede comprar qué y dónde) y los paquetes.
- **Con quién habla:** el CRM, el pedido, la facturación, la pasarela de APIs y la factibilidad.
- **Quién lo usa:** producto y marketing, que lo administran; ventas, que lo consulta.
- **Ejemplos del mercado:** los módulos de catálogo de las suites BSS (Amdocs, Ericsson, Netcracker) y el módulo de productos de Odoo.
- **A fondo en:** el curso [BSS](https://aaramirez.github.io/bss/temario.html), capítulo 4, «El catálogo».

La regla de oro del catálogo es que **un plan nuevo se crea solo aquí**. La promoción del caso del principio, creada directamente en la facturación, cobraba bien, pero la web no la mostraba, la app no la reconocía como plan válido para un cambio y el orquestador no sabía qué perfil técnico aplicarle. En el catálogo de funciones del curso, «definir un plan nuevo y su precio» tiene un dueño, el catálogo, y tres sistemas que solo lo consultan: el pedido, la facturación y el CRM.

*Diagrama: **Qué hay dentro de una oferta del catálogo.** En el centro, la oferta «Hogar 500 + Voz» (★ catálogo). A la izquierda, su cara comercial: precio mensual de ejemplo de US$ 52,00 (Hogar 500 a US$ 45,00 más Voz a US$ 7,00), sin permanencia, vendible en zonas con cobertura de fibra. A la derecha, su cara técnica: dos especificaciones de servicio, el acceso a Internet de 500/250 Mbps (que la red traduce en `PLAN-500` en el BNG y `acceso-500-250` en la OLT) y la línea de voz (perfil `hogar-500-voz` en el ACS). Abajo, quién lee cada cara: el CRM, la web y el pedido leen la comercial (◇); la facturación lee el precio (◇); el orquestador lee la técnica (◇).* ([ver el diagrama](https://aaramirez.github.io/arquitectura-de-sistemas-telco/04-catalogo-pedido-y-dinero.html#04-diagrama-2))

## Ficha del pedido comercial

El **pedido comercial** (*product order*) es la comanda: guarda lo que pidió cada cliente, en qué estado está y cuándo pasa a la operación. El de Carmen es el `PC-48213`: «Hogar 500 + Voz» para la casa 214. Cuando el pedido se completa, deja algo más que un registro histórico: el **producto contratado** (*product inventory*), la lista de lo que cada cliente tiene hoy. Es ahí donde la facturación, el CRM y RADIUS miran qué plan tiene Carmen.

El pedido es un sistema de frontera, el primero que encuentras en el mapa. Nace en el negocio y termina en la operación. Su trabajo no es configurar la red, sino **decidir que algo hay que hacer** y avisarle al gestor de órdenes, que lo convierte en la orden de servicio `OS-77120`. Mientras la operación trabaja, el pedido espera y va cambiando de estado: confirmado, en curso, completado. Si la operación falla, el pedido no queda «a medias» en silencio: pasa a un estado de error que alguien atiende.

**Pedido comercial**

- **Qué hace:** registra altas, cambios de plan, traslados y bajas; lleva el estado de cada pedido; guarda los productos contratados.
- **Qué no hace:** no configura nada en la red (le pasa la orden al gestor de órdenes); no emite facturas.
- **★ Dueño de:** los pedidos comerciales; los productos contratados por cada cliente.
- **Con quién habla:** el CRM, el catálogo, el gestor de órdenes, la facturación, la pasarela de APIs y el bus de eventos.
- **Quién lo usa:** ventas, atención y el back office comercial.
- **Ejemplos del mercado:** los módulos de pedidos de las suites BSS y el módulo de ventas de Odoo.
- **A fondo en:** el curso [BSS](https://aaramirez.github.io/bss/temario.html), capítulo 5, «El pedido».

*Diagrama: **La vida del pedido `PC-48213`.** Una fila de estados de izquierda a derecha, en el color del negocio: borrador, confirmado, en curso y completado. Debajo de cada flecha, lo que provoca el cambio: el contrato firmado (de borrador a confirmado); el evento `pedido.creado` que escucha el gestor de órdenes y la orden `OS-77120` (de confirmado a en curso); el evento `servicio.activado` que vuelve de la operación (de en curso a completado). Del estado «en curso» salen dos caminos más, hacia abajo: fallido (si la orden no se pudo cumplir, con una persona que lo atiende) y cancelado (si el cliente se arrepiente antes de la visita). Al llegar a completado, dos flechas discontinuas salen hacia la facturación («abrir la facturación desde el día de activación») y hacia el CRM («historia actualizada»), y el plan queda como producto contratado (★).* ([ver el diagrama](https://aaramirez.github.io/arquitectura-de-sistemas-telco/04-catalogo-pedido-y-dinero.html#04-diagrama-3))

## Ficha de la mediación y la tarificación

Casi todo lo que vende Fibra Ejemplo tiene precio fijo: «Hogar 500» cuesta lo mismo navegues mucho o poco. Pero hay excepciones: las llamadas de la línea de voz a celulares o al exterior, que se cobran por minuto, y, en otros operadores, los datos móviles o los servicios por consumo. Para todo eso hace falta contar el uso y ponerle precio. Eso hace la **mediación** (*mediation*) junto con la **tarificación** (*rating*).

La mediación recoge los registros de uso que generan los equipos de la red: los **CDR** (*Call Detail Records*, registros de detalle de llamada) de la plataforma de voz, y los registros de **contabilidad** (*accounting*) que RADIUS guarda de cada sesión de Internet, con su inicio, su fin y cuántos datos pasaron. Los limpia (quita duplicados, descarta los incompletos, une los que llegaron partidos), los relaciona con el cliente correcto y la tarificación les pone precio con las tarifas del catálogo. Lo que sale es un registro tarificado, listo para que la facturación lo sume en la próxima factura.

**Mediación y tarificación**

- **Qué hace:** recoge registros de uso de la red; quita duplicados y errores; le pone precio a cada uso.
- **Qué no hace:** no emite la factura; no decide el precio (lo toma del catálogo).
- **★ Dueña de:** los registros de uso (CDR) tarificados.
- **Con quién habla:** RADIUS, la facturación y el lago de datos.
- **Quién la usa:** facturación y **aseguramiento de ingresos** (*revenue assurance*), el área que vigila que todo lo que se usa se cobre.
- **Ejemplos del mercado:** CGRateS y los módulos de mediación de las suites BSS.
- **A fondo en:** el curso [BSS](https://aaramirez.github.io/bss/temario.html), capítulo 6, «Mediación y tarificación».

El tercer error del caso del principio estaba aquí: un archivo de CDR de un día llegó dos veces y la mediación lo procesó dos veces. La limpieza de duplicados existe justamente para eso, y es la razón de que la mediación sea un sistema y no una planilla: cada registro tiene un identificador único, y la mediación recuerda cuáles ya procesó.

*Diagrama: **El camino del uso hasta la factura.** De izquierda a derecha. A la izquierda, dos fuentes en el color de la operación: la plataforma de voz, que entrega archivos de CDR (flecha de puntos, lote), y RADIUS, que entrega los registros de contabilidad de cada sesión (flecha de puntos). En el centro, la mediación en cuatro pasos encadenados: recoger, limpiar (con un registro duplicado tachado en rojo), relacionar con el cliente y tarificar con las tarifas que pide al catálogo (flecha continua). A la derecha, la facturación recibe los registros tarificados (flecha de puntos, una vez por día) y el lago de datos recibe una copia para el análisis. Debajo, una llamada de ejemplo de la línea `(02) 555-0148` de Carmen: 12 minutos a un celular, tarificados a US$ 0,05 el minuto, US$ 0,60 en su factura.* ([ver el diagrama](https://aaramirez.github.io/arquitectura-de-sistemas-telco/04-catalogo-pedido-y-dinero.html#04-diagrama-4))

## Ficha de la facturación

La **facturación** (*billing*) es la cuenta del restaurante: calcula lo que debe cada cliente y emite la factura. Es el dueño de la **cuenta de facturación** (`CF-48214` en el caso de Carmen), del **saldo** y de cada factura, cargo y crédito. Cuatro ideas explican casi todo lo que hace.

**El ciclo.** En el modelo de **postpago** (*postpaid*), el cliente usa el servicio y paga después. La facturación agrupa a los clientes en **ciclos de facturación** (*billing cycles*): una fecha de corte mensual en la que suma los cargos fijos del mes que empieza, el uso tarificado del mes que terminó, los créditos y los descuentos, y emite la factura con su fecha de vencimiento. Repartir a los clientes en varios ciclos evita que todas las facturas salgan el mismo día.

**El prorrateo.** Si el servicio empieza, cambia o termina a mitad de ciclo, la facturación cobra solo los días que corresponden. A eso se le llama **prorrateo** (*proration*). Carmen se activó el 5 de diciembre y su ciclo cierra el 8: su primera factura cobra solo los 3 días que faltaban para el cierre, más el mes siguiente por adelantado, y esa fecha la toma del pedido, no la inventa. Elena subió de «Hogar 200» a «Hogar 500» con la orden `OS-80455`: su factura siguiente acredita los días de 200 que no usó y cobra los días de 500.

**Prepago y postpago.** En el modelo de **prepago** (*prepaid*), el cliente paga antes y consume un saldo. Es común en telefonía móvil y en algunos operadores de fibra que venden «días de Internet». La facturación lleva el saldo y lo descuenta; cuando el saldo se acaba, en lugar de una factura vencida hay un servicio que se suspende hasta la próxima **recarga** (*top-up*). En los servicios por consumo en tiempo real, como los datos móviles, el saldo se controla segundo a segundo con un **sistema de cobro en línea** (*Online Charging System*, OCS); en la fibra con planes de precio fijo, alcanza con mirar el saldo una vez por día.

**El crédito.** Antes de vender a un cliente nuevo en postpago se evalúa su **crédito** (*credit check*): si tiene deudas anteriores, qué garantía pedir o si conviene ofrecerle prepago. La evaluación la hace el CRM, que consulta un buró externo y le pide a la facturación la historia de pagos de esa persona: la facturación no decide, pero es la dueña de esa historia. Y durante la vida del cliente la facturación lleva su saldo a favor y en contra: las notas de crédito, como la de US$ 8,00 que recibió Carmen por una falla en el capítulo 3, se registran aquí y en ningún otro lugar.

**Facturación**

- **Qué hace:** abre y cierra la facturación de cada servicio; calcula cargos y prorrateos; emite facturas y lleva el saldo.
- **Qué no hace:** no cobra ni concilia (eso es de pagos); no lleva la contabilidad (le pasa los totales al ERP).
- **★ Dueña de:** la cuenta de facturación y el saldo; las facturas, los cargos y los créditos.
- **Con quién habla:** el pedido, el catálogo, la mediación, pagos y cobranza, el ERP, el CRM, la pasarela de APIs y el bus de eventos.
- **Quién la usa:** finanzas, atención y cobranza.
- **Ejemplos del mercado:** la facturación de Odoo, Kill Bill, Zuora.
- **A fondo en:** el curso [BSS](https://aaramirez.github.io/bss/temario.html), capítulos 7, «La facturación», y 8, «Prepago y postpago».

*Diagrama: **Un ciclo de postpago con prorrateo, y el prepago al lado.** Arriba, una línea de tiempo de un ciclo de 30 días de Elena. El día 1 empieza el ciclo con «Hogar 200» a US$ 30,00; el día 15 entra la orden `OS-80455` y el plan pasa a «Hogar 500» a US$ 45,00. Dos barras debajo de la línea: los días 1 a 14 en el color de 200 y los días 15 a 30 en el color de 500. A la derecha, la cuenta de la factura siguiente: crédito por los 16 días de 200 que no usó (−US$ 16,00) y cargo por 16 días de 500 (+US$ 24,00): una diferencia de US$ 8,00. Abajo, el prepago: una barra de saldo que baja día a día desde una recarga, llega a cero y se suspende el servicio hasta la siguiente recarga; a la derecha, la diferencia en una frase: en postpago se usa y después se paga; en prepago se paga y después se usa.* ([ver el diagrama](https://aaramirez.github.io/arquitectura-de-sistemas-telco/04-catalogo-pedido-y-dinero.html#04-diagrama-5))

### Práctica (en la terminal): Calcula el prorrateo de Elena y mira de dónde sale cada número

Vas a calcular, con un programa corto en **Python**, el ajuste que aparece en la factura de Elena cuando sube de «Hogar 200» a «Hogar 500» a mitad de ciclo, y a marcar qué sistema es dueño de cada dato que usa el cálculo. Copia el programa en un archivo `prorrateo.py`; los precios son de ejemplo.

```
# prorrateo.py: el ajuste del cambio de plan de Elena (precios de ejemplo)
from decimal import Decimal, ROUND_HALF_UP

DATOS = {
    "precio_hogar_200": (Decimal("30.00"), "catálogo"),
    "precio_hogar_500": (Decimal("45.00"), "catálogo"),
    "dias_del_ciclo":   (30,               "facturación"),
    "dia_del_cambio":   (15,               "pedido (fecha de la orden OS-80455)"),
}

def valor(clave):
    return DATOS[clave][0]

dias = valor("dias_del_ciclo")
restantes = dias - valor("dia_del_cambio") + 1          # del día 15 al 30, incluidos
dos = lambda x: x.quantize(Decimal("0.01"), ROUND_HALF_UP)

credito = dos(valor("precio_hogar_200") * restantes / dias)
cargo = dos(valor("precio_hogar_500") * restantes / dias)

for clave, (v, duenio) in DATOS.items():
    print(f"{clave:18} = {v!s:>6}   dueño: {duenio}")
print(f"\nDías con el plan nuevo: {restantes} de {dias}")
print(f"Crédito por Hogar 200 no usado: -{credito}")
print(f"Cargo por Hogar 500:            +{cargo}")
print(f"Ajuste en la próxima factura:   +{cargo - credito}")
```

```
# Windows
python prorrateo.py

# macOS y Linux
python3 prorrateo.py
```

1. Corre el programa y lee el ajuste: un crédito por los días de 200 que Elena no usó y un cargo por los días de 500.
2. Cambia `dia_del_cambio` a 2 y a 29 y vuelve a correrlo. Mira cómo cambia el ajuste.
3. Ahora imagina que la fecha del cambio no viniera del pedido, sino del día en que la persona de facturación cargó el cambio a mano, tres días después. Cambia `dia_del_cambio` a 18 y compara.

**Qué observar:** el cálculo usa datos de tres dueños distintos: los precios del catálogo, el largo del ciclo de la facturación y la fecha del cambio, que viene del pedido. La facturación no inventa ninguno; solo aplica la regla. Con el cambio el día 15, el ajuste es de US$ 8,00. Si la fecha se carga a mano tres días tarde, Elena navega tres días a 500 pagando 200: una pequeña fuga de ingreso que, multiplicada por miles de cambios de plan al mes, se vuelve grande. Por eso, en el mapa, la fecha la avisa el pedido con un evento y la facturación no la escribe. El programa usa `Decimal` y no números con coma flotante, porque el dinero no se calcula con aproximaciones.

## Ficha de pagos y cobranza

**Pagos y cobranza** es la caja del restaurante, con una tarea más: perseguir a quien no paga. Recibe el dinero por todos los caminos (la **pasarela de pagos** (*payment gateway*) de la web y la app, los bancos, los agentes de cobro y el pago por teléfono a Lucía), lo **concilia** con lo que dice el banco y lleva la **mora** (*delinquency*), el estado de los clientes con facturas vencidas.

**La conciliación.** Cada pago que entra por la pasarela o por un banco tiene que cuadrar con el movimiento que aparece en la cuenta bancaria de Fibra Ejemplo. Conciliar (*reconcile*) es cruzar, todos los días, lo que pagos registró con lo que el banco dice que llegó, y tratar cada diferencia: un pago que el banco tiene y pagos no (el segundo error del caso del principio), un pago registrado que el banco rechazó, un pago duplicado. Es la misma idea de la reconciliación del capítulo 2, aplicada al dinero.

**La mora y la orden de suspensión.** Cuando una factura vence sin pago, cobranza no corta la red: sigue una secuencia de **gestiones de cobranza** (*dunning*), que en Fibra Ejemplo son un aviso por mensaje, una campaña de llamadas preventivas desde Contacto Uno y, vencido el plazo, la **orden de suspensión**. Esa orden es una frontera más: pagos y cobranza pide la suspensión al gestor de órdenes, el orquestador cambia el perfil de la cuenta en RADIUS y el BNG deja a Marcos Ibáñez, de la casa 37, con 1 Mbps y el portal de pago, con la orden `OS-80470`, el día 3 a las 00:05. Cuando Marcos paga, pagos avisa con el evento `pago.recibido` y sale la orden de reconexión `OS-80471`. El capítulo 15 sigue el corte y la reconexión paso a paso.

**Pagos y cobranza**

- **Qué hace:** recibe pagos de la web, la app, los bancos y los agentes; concilia lo cobrado con el banco; lleva la mora y pide suspender o reconectar.
- **Qué no hace:** no calcula la deuda (la toma de la facturación); no corta la red (pide la orden de suspensión).
- **★ Dueño de:** los pagos y las conciliaciones; el estado de mora y las gestiones de cobranza.
- **Con quién habla:** la facturación, el ERP, el gestor de órdenes, el centro de contacto, la pasarela de APIs y el bus de eventos.
- **Quién lo usa:** cobranza, tesorería y atención.
- **Ejemplos del mercado:** Stripe, Mercado Pago, Adyen, como pasarelas.
- **A fondo en:** el curso [BSS](https://aaramirez.github.io/bss/temario.html), capítulos 9, «Pagos y conciliación», y 10, «Cobranza».

*Diagrama: **Del pago a la conciliación, y de la mora a la suspensión.** Dos franjas. Arriba, el pago: Carmen paga en la app; la app pide por la pasarela de APIs y pagos cobra en la pasarela de pagos (flechas continuas); pagos avisa `pago.recibido` (flecha discontinua) y la facturación deja el saldo en cero; por la noche, el banco entrega su extracto (flecha de puntos) y pagos concilia; la conciliación del día pasa al ERP como asiento (flecha de puntos). Abajo, la mora de Marcos sobre una línea de tiempo: la factura vence; aviso por mensaje; campaña de llamadas desde Contacto Uno; el día 3, a las 00:05, la orden de suspensión que pagos pide al gestor de órdenes (`OS-80470`) y que termina en RADIUS y el BNG con 1 Mbps y el portal de pago. Una flecha de regreso, al pagar: `pago.recibido` y la reconexión `OS-80471`.* ([ver el diagrama](https://aaramirez.github.io/arquitectura-de-sistemas-telco/04-catalogo-pedido-y-dinero.html#04-diagrama-6))

## Ficha del ERP y las finanzas

El **ERP** (*Enterprise Resource Planning*, planificación de recursos de la empresa) es la contabilidad del restaurante y algo más: lleva la empresa entera. Registra los **asientos contables** (*journal entries*) en el **libro mayor** (*general ledger*), compra ONT, cables y servicios a los proveedores, lleva el stock de equipos en la bodega, paga a los contratistas de las cuadrillas y calcula los impuestos.

La frontera con la facturación es la que más se confunde, porque las dos hablan de facturas y de dinero. La diferencia está en de quién es cada factura y en el nivel de detalle:

- La **facturación** emite las facturas **a los clientes**, una por una: la de Carmen, la de Elena, las cien mil del mes. Sabe qué plan tiene cada uno y cuánto debe.
- El **ERP** registra los **totales**: los ingresos del mes por tipo de servicio, las **cuentas por cobrar** (*accounts receivable*) en conjunto, el dinero que entró al banco. Y lleva las facturas **de los proveedores**: la compra de un lote de ONT, el pago al contratista que instaló en Las Acacias.

El ERP no necesita saber que Carmen tiene «Hogar 500 + Voz»; necesita saber cuánto se facturó en total por Internet y por voz, y cuánto se cobró. Por eso la facturación y pagos le pasan resúmenes (un lote diario o mensual) y no cada factura. Y el ERP no sabe qué ONT está en qué casa: sabe cuántas compró y cuántas quedan en la bodega. Cuando Jorge instala la ONT `EJMP0002D214` en la casa 214, sale de la bodega del ERP y entra en el inventario de red, que la sigue desde ahí.

**ERP y finanzas**

- **Qué hace:** registra asientos contables; compra ONT, cables y servicios; lleva el stock de equipos en la bodega.
- **Qué no hace:** no emite las facturas de los clientes; no sabe qué ONT está en qué casa (eso es del inventario de red).
- **★ Dueño de:** la contabilidad (los asientos); las compras y los proveedores; el stock de equipos en la bodega.
- **Con quién habla:** la facturación, pagos y cobranza, el FSM, el GIS y el inventario.
- **Quién lo usa:** finanzas, compras y logística.
- **Ejemplos del mercado:** SAP S/4HANA, Odoo, Oracle NetSuite, ERPNext.
- **A fondo en:** el curso [ERP: el sistema que lleva la empresa](https://aaramirez.github.io/sistemas-erp/temario.html).

*Diagrama: **La frontera entre la facturación y el ERP.** Dos columnas. A la izquierda, la facturación (★ facturas a clientes): cien mil facturas individuales apiladas, una con el nombre de Carmen y «Hogar 500 + Voz». A la derecha, el ERP (★ asientos, compras y bodega): un libro mayor con pocas líneas (ingresos del mes por Internet, por voz y por televisión; cuentas por cobrar; banco) y, debajo, una factura de un proveedor por un lote de ONT y una de un contratista por instalaciones. En el medio, dos flechas de puntos de izquierda a derecha: «totales del mes» desde la facturación y «conciliación del día» desde pagos. Abajo, la otra frontera del ERP: una ONT sale de la bodega (★ ERP) y entra en el inventario de red cuando el técnico la instala (★ inventario).* ([ver el diagrama](https://aaramirez.github.io/arquitectura-de-sistemas-telco/04-catalogo-pedido-y-dinero.html#04-diagrama-7))

## El detalle está en el curso de BSS

Cada ficha de este capítulo es la puerta de un capítulo del curso [BSS: los sistemas del negocio del operador](https://aaramirez.github.io/bss/temario.html): el capítulo 4, «El catálogo»; el 5, «El pedido»; el 6, «Mediación y tarificación»; el 7, «La facturación»; el 8, «Prepago y postpago»; el 9, «Pagos y conciliación»; y el 10, «Cobranza». Allí están los modelos de datos, los ciclos completos, las reglas de prorrateo, los procesos de mora y las Open APIs del TM Forum de cada sistema: la TMF620 del catálogo, la TMF622 del pedido, la TMF678 de la factura y la TMF676 de los pagos. Lo que importa aquí es la frontera de cada uno y cómo se pasan el trabajo. El [capítulo 34 de «Cómo funciona un telco»](https://aaramirez.github.io/telco/34-bss.html) cuenta el mismo recorrido para quien empieza desde cero.

Juntas, las seis fichas forman una cadena que se puede seguir con un solo cliente. Pruébala con la versión 3 del mapa.

*Diagrama: **El dinero de Carmen, de punta a punta.** Participantes arriba: Carmen, la web, el catálogo, el pedido, la facturación, pagos y cobranza y el ERP. El tiempo corre hacia abajo. ① La web, por la pasarela de APIs, pide al catálogo las ofertas para la casa 214 y ② recibe «Hogar 500 + Voz, US$ 52,00». ③ Cuando Carmen pulsa «Contratar», la web crea el pedido `PC-48213`. ④ Al activarse el servicio, el pedido avisa a la facturación con un evento: «facturar desde el día de activación». ⑤ La facturación emite la primera factura con prorrateo (lote del ciclo). ⑥ El día del vencimiento, la facturación pasa a pagos el débito automático y pagos cobra la tarjeta de Carmen. ⑦ Pagos avisa `pago.recibido` y la facturación deja el saldo en cero. ⑧ Por la noche, pagos pasa la conciliación al ERP y ⑨ al cierre del mes la facturación pasa los totales: el ERP registra el ingreso. A la derecha, las fases: vender, facturar, cobrar y contabilizar.* ([ver el diagrama](https://aaramirez.github.io/arquitectura-de-sistemas-telco/04-catalogo-pedido-y-dinero.html#04-diagrama-8))

> **Laboratorio interactivo: El mapa de Fibra Ejemplo, versión 3**
>
> Elige qué vender en la casa 214 (Hogar 500, Hogar 500 + Voz u Hogar 500 + TV) y avanza paso a paso: mira en el mapa qué sistema guarda la oferta, el pedido, el cargo, el uso, la factura, el pago y el asiento contable, y qué dato cruza cada flecha.
>
> Precios de ejemplo. Los sistemas fuera de la capa de negocio se ven como fantasmas: se presentan en los capítulos siguientes.
>
> Se usa en la página: https://aaramirez.github.io/arquitectura-de-sistemas-telco/04-catalogo-pedido-y-dinero.html#04-lab-1

Para terminar de fijar las fronteras, clasifica las tareas del dinero según su dueño. La mayoría de las confusiones aparecen entre la facturación, pagos y el ERP.

> **Laboratorio interactivo: ¿Facturación o ERP?**
>
> Toca una tarea del dinero y después el sistema que crees que es su dueño: la facturación, pagos y cobranza, el ERP o la mediación. Al pulsar «Revisar», el laboratorio te dice cuáles acertaste, por qué, y marca en el mapa el dueño y los que solo consultan.
>
> Tareas sin clasificar (toca una y después su dueño):
>
> Se usa en la página: https://aaramirez.github.io/arquitectura-de-sistemas-telco/04-catalogo-pedido-y-dinero.html#04-lab-2

## ¿Qué sistema lo hace?

Las funciones de la familia del dinero, del catálogo común del curso:

| Función | ★ Dueño | ◇ Consultan |
|---|---|---|
| Definir un plan nuevo y su precio | Catálogo | Pedido, facturación, CRM |
| Saber qué planes se pueden vender en una dirección | Catálogo | Factibilidad, CRM, web |
| Armar un paquete con televisión y voz | Catálogo | Pedido |
| Registrar el pedido de un cliente | Pedido | CRM, gestor de órdenes |
| Saber en qué estado está un pedido | Pedido | CRM, centro de contacto, app |
| Saber qué plan tiene contratado un cliente | Pedido | Facturación, CRM, RADIUS |
| Contar los minutos de llamadas de la línea de voz | Mediación | Facturación |
| Ponerle precio al consumo | Mediación | Catálogo, facturación |
| Emitir la factura | Facturación | ERP, CRM |
| Calcular el prorrateo de un cambio de plan | Facturación | Pedido |
| Recargar saldo en prepago | Facturación | Pagos, app |
| Aplicar un descuento o crédito a una factura | Facturación | CRM, tickets |
| Evaluar el crédito de un cliente nuevo | CRM | Facturación, pedido |
| Recibir un pago por la pasarela | Pagos y cobranza | Facturación, web, app |
| Conciliar los pagos con el banco | Pagos y cobranza | ERP |
| Generar la orden de suspensión por mora | Pagos y cobranza | Gestor de órdenes, facturación |
| Llamar a los clientes con facturas vencidas | Pagos y cobranza | Centro de contacto, CRM |
| Registrar el ingreso en la contabilidad | ERP | Facturación |
| Comprar un lote de ONT | ERP | Inventario |
| Pagar a un contratista | ERP | FSM |
| Calcular y declarar los impuestos | ERP | Facturación |
| Saber cuántas ONT hay en bodega | ERP | FSM, inventario |

Fíjate en dos filas que suelen sorprender. «Conciliar los pagos con el banco» es de pagos y cobranza, no del ERP: el ERP recibe la conciliación ya hecha. Y «llamar a los clientes con facturas vencidas» es de cobranza, aunque las llamadas las haga Contacto Uno: el centro de contacto pone la voz, la lista y las reglas son de cobranza.

> **En la práctica.** Cuando un número de dinero no cuadra, pregunta primero en qué frontera se perdió. Si el precio está mal, mira el catálogo; si el plan del cliente está mal, el pedido; si la factura está mal pero el plan está bien, la facturación; si el cliente pagó y sigue con deuda, pagos y cobranza; si el cierre del mes no coincide con la facturación, el lote que pasa los totales al ERP. Corregir en el sistema equivocado (por ejemplo, ajustar el saldo en el CRM o un ingreso a mano en el ERP) hace desaparecer el síntoma y deja la causa viva para el mes siguiente.

> **Un caso real.** Un operador FTTH de la región lanzaba sus promociones creándolas directamente en la facturación, porque era lo más rápido. Con los años, la facturación llegó a tener más de cien «planes» que el catálogo no conocía, muchos con el mismo nombre comercial y precios distintos. Cada cambio de plan exigía que una persona eligiera a mano cuál aplicar, y los reclamos por cobros incorrectos eran la primera causa de llamadas al centro de contacto en la semana de facturación. La corrección llevó meses: cada promoción pasó a ser una oferta del catálogo con su fecha de fin, y la facturación dejó de aceptar planes que no vinieran de un pedido.

Lo que te llevas de este capítulo es la cadena del dinero y sus fronteras: **el catálogo dice qué se vende, el pedido qué se pidió, la facturación qué se debe y el ERP qué pasó con el dinero; mezclarlos es perder la cuenta.** La mediación cuenta el uso entre el pedido y la factura, y pagos y cobranza cuida la caja y, cuando hace falta, pide a la operación que suspenda. Con esto, la capa de negocio del mapa está completa. El siguiente capítulo baja a la operación: el inventario y la factibilidad, que dicen si la casa de Carmen se puede conectar.

### Pruébate

- **¿Qué diferencia hay entre el catálogo y el pedido?**
  Respuesta: El catálogo es dueño de qué se vende (ofertas, precios, paquetes y reglas); el pedido es dueño de qué pidió cada cliente y de los productos que tiene contratados.
- **¿Por qué la traducción técnica de un plan («Hogar 500» lleva `PLAN-500` y `acceso-500-250`) vive en el catálogo?**
  Respuesta: Porque así hay una sola traducción para todos: el orquestador la lee de ahí y nadie guarda su propia versión del perfil de velocidad.
- **¿Qué hace la mediación con un archivo de CDR que llega dos veces?**
  Respuesta: Lo reconoce por el identificador de cada registro y no lo procesa de nuevo: quitar duplicados es parte de su trabajo, para no cobrar dos veces el mismo uso.
- **¿Qué diferencia hay entre prepago y postpago?**
  Respuesta: En postpago el cliente usa y después paga una factura del ciclo; en prepago paga antes y consume un saldo, y cuando el saldo se acaba el servicio se suspende hasta la recarga.
- **¿Quién corta el servicio de un cliente en mora?**
  Respuesta: Nadie en el negocio: pagos y cobranza pide la orden de suspensión al gestor de órdenes, y el orquestador cambia el perfil en RADIUS, que se lo aplica al BNG.
- **¿Por qué el ERP recibe totales y no cada factura de cliente?**
  Respuesta: Porque su trabajo es la contabilidad de la empresa (ingresos por tipo, cuentas por cobrar, banco), no el detalle de cada cliente, que es de la facturación.

### Para investigar

*Estas preguntas no se responden en el capítulo: búscalas por tu cuenta.*

1. ¿Qué es la norma internacional de contabilidad NIIF 15 y por qué cambia el momento en que un operador registra el ingreso de un paquete?
   Pista: busca «NIIF 15 ingresos telecomunicaciones».
2. ¿Qué es la facturación electrónica y qué papel tiene la autoridad tributaria de tu país en cada factura?
   Pista: busca «factura electrónica» junto con el nombre de la autoridad tributaria de tu país.
3. ¿Qué es el estándar PCI DSS y por qué los operadores prefieren que los datos de la tarjeta los guarde la pasarela de pagos?
   Pista: busca «PCI DSS tokenización».
4. ¿Qué es Diameter y cómo lo usa un sistema de cobro en línea (OCS) para controlar el saldo de un celular?
   Pista: busca «Diameter Gy credit control».
5. ¿Qué es el redondeo «del banquero» (*half-even*) y por qué algunos sistemas de facturación lo prefieren al redondeo de toda la vida?
   Pista: busca «round half to even».

### Para saber más

- [BSS: del producto a la factura, capítulo 34 de Cómo funciona un telco](https://aaramirez.github.io/telco/34-bss.html) · lectura
- [Corte y reconexión, capítulo 44 de Cómo funciona un telco](https://aaramirez.github.io/telco/44-corte-y-reconexion.html) · lectura
- [TMF620 Product Catalog, la Open API del TM Forum (inglés)](https://github.com/tmforum-apis/TMF620_ProductCatalog) · referencia
- [TMF678 Customer Bill, la Open API del TM Forum (inglés)](https://github.com/tmforum-apis/TMF678_CustomerBill) · referencia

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

---

# Cómo se hablan los sistemas: APIs, eventos y buses

*Los sistemas de Fibra Ejemplo se hablan de dos maneras: preguntan y esperan la respuesta, o avisan lo que pasó y siguen con lo suyo. Este capítulo enseña a distinguirlas, muestra las cuatro formas de conectar un mapa que crece y termina con la tabla que dice qué va por API, qué va por evento y qué todavía viaja en un archivo de noche.*

> Versión en Markdown de la página, para leerla con un asistente de IA. Los laboratorios y diagramas interactivos están en https://aaramirez.github.io/arquitectura-de-sistemas-telco/09-apis-eventos-y-buses.html.

Un martes a las once de la mañana, la facturación de **Fibra Ejemplo** se quedó sin responder durante veinte minutos por una actualización que salió mal. Lo que pasó en esos veinte minutos sorprendió a todos. La app de los clientes se colgó en la pantalla de inicio: cada vez que alguien la abría, la app le preguntaba a la facturación cuánto debía y se quedaba esperando. Contacto Uno, el centro de contacto, no podía decirle a nadie su saldo. Pero las altas siguieron como si nada: Jorge instaló dos casas en Las Acacias, el gestor de órdenes las activó, y cuando la facturación volvió, se enteró de las dos y abrió sus cuentas con la fecha correcta.

**Fernando**, el gerente de tecnología, le pidió a **Silvana Ocampo**, la arquitecta de sistemas, que le explicara por qué la misma caída rompió unas cosas y no otras. Silvana dibujó dos flechas en la pizarra, una continua y una discontinua. «La app le *pregunta* a la facturación y necesita la respuesta ya: si la facturación no está, la app no puede seguir. El gestor de órdenes, en cambio, le *avisa* a la facturación que un servicio quedó activo, y el aviso espera en el bus hasta que alguien lo lea. Son dos formas de hablarse, y cada frontera del mapa tiene que elegir una».

Este capítulo es sobre esa elección. Los capítulos 3 a 8 presentaron cada sistema con su ficha; aquí se mira el espacio entre las cajas.

## La analogía de la llamada y el mensaje de voz

> **Imagínalo así.** Necesitas saber si tu hermana puede recoger a los niños hoy. La llamas: suena, contesta, le preguntas, te responde y cuelgas. Mientras dura la llamada no haces otra cosa, y si no contesta, te quedas sin respuesta y tienes que decidir qué hacer. Otro día solo quieres contarle a la familia que conseguiste trabajo. Dejas un mensaje en el grupo y sigues con tu día. No sabes quién lo leyó ni cuándo; tu primo lo verá a la noche, cuando prenda el teléfono, y el mensaje lo estará esperando.

La llamada es una conversación **síncrona** (*synchronous*): los dos están presentes a la vez, uno pregunta y el otro responde, y el que pregunta espera. El mensaje es **asíncrono** (*asynchronous*): el que avisa no espera, y cada destinatario lo recibe cuando puede. Ninguna de las dos es mejor: sirven para cosas distintas. Llamas cuando necesitas la respuesta para seguir; dejas un mensaje cuando a otros les importa lo que pasó.

En el mapa de Fibra Ejemplo, la llamada es una **API** y el mensaje es un **evento**. Desde el capítulo 1 se dibujan distinto: la flecha continua es pedir y esperar; la discontinua es avisar por el bus.

## Síncrono: la API que responde ahora

Una **API** (*Application Programming Interface*, interfaz de programación de aplicaciones) es la puerta por la que un sistema les ofrece a otros lo que sabe o lo que hace: «pregúntame el saldo de una cuenta», «pídeme que reserve un puerto». La mayoría de las APIs entre sistemas modernos viajan sobre **HTTP** (*Hypertext Transfer Protocol*, protocolo de transferencia de hipertexto), el mismo de la web, y siguen el estilo **REST** (*Representational State Transfer*, transferencia de estado representacional): cada cosa tiene una dirección (`/cuentas/48214/saldo`) y se le aplican unas pocas operaciones (`GET` para leer, `POST` para crear, `PATCH` para cambiar). La respuesta trae un código: `200` si salió bien, `404` si no existe, `503` si el sistema no está disponible.

En Fibra Ejemplo hay tres preguntas que siempre van por API, porque quien pregunta no puede seguir sin la respuesta:

- **La factibilidad.** Lucía, en Contacto Uno, tiene a una vecina en la línea: «¿llega la fibra a mi casa?». El CRM le pregunta a factibilidad y la respuesta tiene que llegar mientras la clienta espera.
- **El saldo.** Carmen abre la app y quiere ver cuánto debe. La app le pregunta a la pasarela de APIs, la pasarela a la facturación, y la respuesta vuelve a la pantalla en unas décimas de segundo.
- **El estado de la ONT.** Un agente que atiende un reclamo le pregunta al gestor de OLT si la ONT de la casa está en línea y con qué potencia.

*Diagrama: **Una pregunta síncrona: «¿cuánto debo?».** Cuatro participantes: Carmen, la app, la pasarela de APIs y la facturación; el tiempo corre hacia abajo. Arriba, el caso normal: la pregunta baja de la app a la facturación (① a ③) y la respuesta sube (④ y ⑤); mientras tanto, la app espera (la barra sobre su línea de vida). Abajo, la facturación caída: la pasarela pregunta, nadie contesta, y a los 3 segundos devuelve un error `504` que la app convierte en «no pudimos consultar tu saldo». A la derecha, una barra por fase.* ([ver el diagrama](https://aaramirez.github.io/arquitectura-de-sistemas-telco/09-apis-eventos-y-buses.html#09-diagrama-1))

La figura muestra la virtud y el costo de una API. La virtud: la respuesta es la verdad del momento, sacada del dueño del dato (la facturación es la ★ del saldo, como se vio en el capítulo 4). El costo: **quien pregunta depende de que el otro esté**. Si la facturación no responde, la app no tiene a quién más preguntarle. Por eso toda API se usa con un **tiempo de espera** (*timeout*): cuánto se espera antes de rendirse. Sin él, la app se quedaría colgada para siempre, que es lo que pasó aquel martes con una versión vieja de la app que no lo tenía bien puesto.

Hay un segundo costo, más escondido: **las esperas se suman**. Si la app pregunta a la pasarela, la pasarela a la facturación y la facturación al catálogo para saber el precio del plan, el tiempo que espera Carmen es la suma de las tres esperas, y la probabilidad de que algo falle es la suma de las tres probabilidades. Una cadena de cinco APIs síncronas es tan frágil como su eslabón más lento. La regla práctica de Silvana: una API debe responder con lo que su sistema sabe, sin llamar a su vez a otros tres.

## Asíncrono: el evento que avisa

Un **evento** (*event*) es un aviso de algo que ya pasó: «se creó el pedido PC-48213», «el servicio de la orden OS-77120 quedó activo», «se recibió el pago de la cuenta 48214». Se escribe en pasado, porque no pide nada: cuenta un hecho. El sistema que lo emite no sabe ni le importa quién lo va a leer.

Los eventos viajan por un **bus de eventos** (*event bus*), el sistema de la capa de integración que los recibe y los reparte. Las palabras que hay que conocer son pocas:

- Cada clase de aviso va en un **tema** (*topic*): `pedido.creado`, `servicio.activado`, `pago.recibido`.
- El que avisa **publica** (*publish*) en el tema. Los interesados **se suscriben** (*subscribe*). Al patrón completo se le dice **publicar y suscribirse** (*publish/subscribe*, o *pub/sub*).
- En los buses modernos, cada tema es un registro que solo crece: cada aviso queda guardado con su número de **posición** (*offset*), y nadie lo borra al leerlo.
- Cada sistema que escucha lo hace con su **grupo de consumidores** (*consumer group*). El bus recuerda, por cada grupo, hasta qué posición leyó. Por eso, si el CRM se apaga un rato, al volver recibe lo que se publicó mientras tanto.

*Diagrama: **Un evento y sus suscriptores.** A la izquierda, el pedido publica `pedido.creado` y se olvida. En el medio, el bus guarda el tema como un registro de avisos numerados del 1 al 5, y debajo, la posición de cada grupo: órdenes, facturación y el lago de datos van en el 5; el CRM, que estuvo apagado, va en el 3 y tiene 2 avisos esperándolo. A la derecha, los cuatro suscriptores reciben el mismo aviso y cada uno hace algo distinto: el gestor de órdenes crea la orden de servicio, la facturación prepara la cuenta, el lago guarda una copia y el CRM se entera al volver.* ([ver el diagrama](https://aaramirez.github.io/arquitectura-de-sistemas-telco/09-apis-eventos-y-buses.html#09-diagrama-2))

El evento cambia la pregunta de quién depende de quién. Con una API, el que pregunta depende del que responde. Con un evento, **el que avisa no depende de nadie**: publica y sigue. Y los que escuchan dependen del bus, no del emisor: si el pedido se apaga después de publicar, los avisos ya están guardados. Esa es la razón por la que aquel martes las altas siguieron: el gestor de órdenes publicó `servicio.activado`, el aviso esperó en el bus y la facturación lo leyó al volver, con la fecha original adentro.

A cambio, el evento tiene dos costos. El primero: **el que avisa no sabe si alguien hizo algo**. Si la facturación tiene un error y descarta el aviso, el gestor de órdenes no se entera. El segundo: **los demás se enteran un poco después**, segundos o minutos, y durante ese rato el mapa no está de acuerdo consigo mismo; el capítulo siguiente le pone nombre a eso, la consistencia eventual. Para el primer costo, los buses tienen dos herramientas. Un aviso se marca como leído (se **confirma**) solo *después* de procesarlo; si el consumidor se cae a la mitad, lo vuelve a recibir. Eso se llama entrega **al menos una vez** (*at-least-once*), y obliga a que cada consumidor reconozca un aviso repetido, por eso cada uno lleva un identificador único. Y si procesar un aviso falla una y otra vez, se aparta a una **cola de mensajes muertos** (*dead letter queue*) para que una persona lo mire, en lugar de trabar a todos los que vienen detrás.

*Diagrama: **API o evento, en seis preguntas.** Quién empieza (el que necesita algo, o el que hizo algo); si espera la respuesta; si sabe quién recibe; qué pasa si el receptor se cae (error inmediato, o el aviso espera en el bus); cuándo conviene; y ejemplos de Fibra Ejemplo. Arriba, cada columna con su flecha: continua para la API, discontinua para el evento.* ([ver el diagrama](https://aaramirez.github.io/arquitectura-de-sistemas-telco/09-apis-eventos-y-buses.html#09-diagrama-3))

En el mercado, los buses de eventos más conocidos son **Apache Kafka** y **Redpanda**, que guardan cada tema como un registro con posiciones, y **RabbitMQ**, que nació como un repartidor de colas y hoy también guarda registros. Los tres son de código abierto. En la práctica que sigue usas uno mínimo, escrito en un solo archivo de Python para este curso, que hace lo mismo en pequeño.

### Práctica (en la terminal): Publica `pedido.creado` y suscribe tres sistemas

Vas a correr el bus de eventos mínimo del curso, un solo archivo de Python que guarda los temas en una base SQLite, publicar el pedido de Carmen y escucharlo con tres consumidores: la facturación, el gestor de órdenes y el CRM. Después apagas el CRM, publicas otros dos pedidos y lo vuelves a encender. Necesitas Python 3.8 o más nuevo; no hay nada más que instalar.

```
# Windows (PowerShell)
Invoke-WebRequest -Uri https://aaramirez.github.io/arquitectura-de-sistemas-telco/arquitectura-ejemplo.zip -OutFile arquitectura-ejemplo.zip
Expand-Archive arquitectura-ejemplo.zip -DestinationPath .
cd arquitectura-ejemplo/cap09
python demo.py

# macOS y Linux
curl -LO https://aaramirez.github.io/arquitectura-de-sistemas-telco/arquitectura-ejemplo.zip
unzip arquitectura-ejemplo.zip
cd arquitectura-ejemplo/cap09
python3 demo.py
```

1. `demo.py` enciende los tres consumidores como procesos separados, publica el alta de Carmen (`PC-48213`), apaga el CRM de golpe, publica dos pedidos más y lo vuelve a encender. Lee la salida de arriba abajo.
2. Hazlo ahora a mano. Abre tres terminales en la carpeta `cap09` y en cada una corre un consumidor: `python consumidor.py facturacion`, `python consumidor.py ordenes` y `python consumidor.py crm` (en macOS y Linux, `python3`).
3. En una cuarta terminal, publica con `python publicar_pedido.py` y mira cómo reaccionan los tres.
4. Apaga el CRM con Ctrl+C, publica `python publicar_pedido.py casa219` y `python publicar_pedido.py elena`, y mira el estado del bus con `python ../bus/bus.py estado`. Vuelve a encender el CRM.

**Qué observar:** `publicar_pedido.py` termina enseguida: no espera a nadie y no sabe quién escucha. Los tres consumidores reciben el mismo aviso y cada uno hace algo distinto. Con el CRM apagado, `estado` muestra que su grupo va atrasado (2 pendientes) mientras los otros están al día; al volver, el CRM recibe los dos avisos en orden y dice cuántos segundos esperaron en el bus. Kafka, Redpanda y RabbitMQ hacen lo mismo a escala de producción, con los temas repartidos en varios servidores y copiados para no perderlos.

## Punto a punto, ESB, iPaaS y bus de eventos: cuatro formas de conectar

Hasta aquí, dos formas de hablar. Ahora, cuatro formas de tender los cables entre los sistemas, que no son excluyentes: un operador real suele tener un poco de cada una.

**Punto a punto** (*point-to-point*). Cada sistema se conecta directamente con los que necesita: el CRM con la facturación, la facturación con el ERP, el pedido con el gestor de órdenes. Es lo natural al empezar, cuando hay cuatro sistemas, y no necesita nada en el medio. El problema aparece al crecer: con *n* sistemas que se hablan todos con todos hay *n* × (*n* − 1) ÷ 2 conexiones posibles. Con 6 son 15; con 20, 190. Cada conexión tiene su formato, sus pruebas y alguien que la mantiene, y cambiar un sistema obliga a tocar todas las que llegan a él. A eso se le dice el «código espagueti» de la integración.

**ESB** (*Enterprise Service Bus*, bus de servicios empresarial). Un sistema central al que se conectan todos, que **enruta** (decide a quién va cada mensaje), **traduce** formatos y aplica **reglas** («si el pedido es de una pyme, mandarlo también a ventas corporativas»). Fue la respuesta de los años 2000 al espagueti. Resolvió el número de conexiones, pero creó otro problema: la lógica de negocio se fue acumulando en el centro, en manos de un solo equipo, y cada cambio de cualquier área terminaba en su cola de trabajo. Ejemplos del mercado: MuleSoft, WSO2 y Apache Camel como biblioteca de enrutamiento.

**iPaaS** (*Integration Platform as a Service*, plataforma de integración como servicio). La versión en la nube de la misma idea: conectores ya hechos para los sistemas más comunes (un CRM en la nube, un ERP, una pasarela de pagos) y flujos que se arman de forma visual, sin programar. Sirve mucho cuando varios sistemas son a su vez servicios en la nube. Se paga por uso, y tiene el mismo riesgo que el ESB si se llena de reglas. Ejemplos: Boomi, Workato y el propio MuleSoft en su versión en la nube.

**Bus de eventos.** Los sistemas publican lo que pasó y se suscriben a lo que les importa. Cada uno se conecta una sola vez, al bus; nadie conoce a nadie, y el bus no tiene reglas de negocio: reparte. Las reglas se quedan en los sistemas, que es donde están sus dueños. Es la opción que eligió Fibra Ejemplo para los avisos entre sistemas, y por eso el bus aparece en la versión 8 del mapa. Para las preguntas que necesitan respuesta ya, usa además la pasarela de APIs, que no traduce ni enruta reglas: autentica, limita y arma las pantallas de los canales.

*Diagrama: **Cuatro formas de conectar los mismos seis sistemas.** Arriba a la izquierda, punto a punto: quince conexiones posibles, cada una con su formato. Arriba a la derecha, el ESB: seis conexiones, pero el centro enruta, traduce y guarda reglas. Abajo a la izquierda, la iPaaS: una plataforma en la nube con conectores y flujos visuales. Abajo a la derecha, el bus de eventos: cada sistema publica y se suscribe con flechas discontinuas, nadie conoce a nadie y las reglas se quedan en cada sistema.* ([ver el diagrama](https://aaramirez.github.io/arquitectura-de-sistemas-telco/09-apis-eventos-y-buses.html#09-diagrama-4))

Mira cómo crece la diferencia a medida que el mapa suma sistemas.

> **Laboratorio interactivo: Crece el mapa**
>
> Agrega sistemas uno por uno y compara las conexiones punto a punto con las de un bus. La línea cálida es lo que cuesta sumar el último sistema. Baja el porcentaje de pares que de verdad se hablan, para imitar un mapa real, y mira si el bus sigue ganando.
>
> El porcentaje imita la realidad: no todos los sistemas necesitan hablar con todos. Aun así, punto a punto crece mucho más rápido que el bus.
>
> Se usa en la página: https://aaramirez.github.io/arquitectura-de-sistemas-telco/09-apis-eventos-y-buses.html#09-lab-2

## Archivos y procesos por lotes: lo que todavía viaja de noche

Ni API ni evento: una parte importante del dinero de un operador todavía se mueve en **archivos** que se dejan en una carpeta a una hora fija y que otro sistema procesa de una vez. A eso se le dice **proceso por lotes** (*batch*). En el mapa del curso se dibuja con una flecha de puntos.

Tres lotes son clásicos en un telco:

- **El banco.** Muchos bancos entregan los pagos del día en un archivo, por **SFTP** (*SSH File Transfer Protocol*, protocolo de transferencia de archivos seguro), y no por una API. Pagos y cobranza lo lee de noche, lo concilia con las facturas y avisa con un evento `pago.recibido` por cada pago encontrado.
- **La mediación.** La central de voz deja los **CDR** (*Call Detail Records*, registros detallados de llamadas) de la línea `(02) 555-0148` de Carmen y de todas las demás; la mediación los limpia, les pone precio y los pasa a la facturación en un lote al final del día.
- **La contabilidad.** Al cierre del día, pagos y cobranza pasa al ERP un solo asiento con la conciliación, no un mensaje por cada pago.

*Diagrama: **La noche de los lotes en Fibra Ejemplo.** Una línea de tiempo de las 21:00 a las 06:00. A las 22:00, el banco deja el archivo de pagos; a las 23:30, la mediación pasa el uso del día con precio a la facturación; a las 00:05, la facturación pasa la cartera vencida a pagos y cobranza; a la 01:00, la conciliación va al ERP; a las 02:00, los sistemas copian sus datos al lago; a las 05:00, cobranza arma la lista de llamadas preventivas para Contacto Uno. Todas las flechas son de puntos.* ([ver el diagrama](https://aaramirez.github.io/arquitectura-de-sistemas-telco/09-apis-eventos-y-buses.html#09-diagrama-5))

El lote no es un atraso que haya que eliminar a toda costa. Es barato, fácil de auditar (el archivo queda guardado) y adecuado cuando el negocio funciona por día: la contabilidad cierra por día y la factura sale por ciclo. Lo que hay que saber es su precio: **lo que viaja en un lote llega tarde, todo junto, y falla todo junto**. Si el archivo del banco llega incompleto, cien clientes que pagaron siguen apareciendo como deudores hasta la noche siguiente. Por eso, cuando un dato del lote dispara algo urgente, como reconectar a Marcos cuando paga, conviene que ese pago llegue por API o por evento, aunque el resto siga en el archivo.

## Contratos: OpenAPI para las APIs y esquemas para los eventos

Dos sistemas solo pueden hablarse si se ponen de acuerdo en qué se dicen: qué campos, de qué tipo, cuáles son obligatorios, qué errores pueden volver. Ese acuerdo escrito es un **contrato** (*contract*), y es tan importante como el código.

Para las APIs, el estándar de hecho es **OpenAPI** (antes llamado Swagger): un archivo en **YAML** o **JSON** (*JavaScript Object Notation*, notación de objetos de JavaScript), dos formatos de texto con llaves y sangrías, que describe cada ruta, cada operación, cada parámetro y cada respuesta posible. Con ese archivo, quien va a usar la API sabe exactamente qué mandar sin preguntarle a nadie, y existen herramientas que generan documentación, pruebas y servidores simulados a partir de él; el capítulo 11 usa una.

Para los eventos, el contrato es el **esquema** (*schema*) del mensaje: qué campos trae `pedido.creado`, en qué versión. Se escribe con **JSON Schema**, un estándar para describir la forma de un JSON, y a veces se documenta el conjunto de temas con **AsyncAPI**, que es a los eventos lo que OpenAPI es a las APIs. Algunos operadores envuelven todos sus eventos en un formato común, **CloudEvents**, que fija los campos de cualquier evento (quién lo emitió, cuándo, de qué tipo) para que el bus y las herramientas de observabilidad los entiendan a todos.

*Diagrama: **Dos contratos lado a lado.** A la izquierda, el de una API en OpenAPI: la ruta `/cuentas/{cuenta}/saldo`, el parámetro obligatorio y las tres respuestas posibles (`200`, `404` y `503`). Lo publica su dueño, la facturación, y los canales lo leen antes de programar. A la derecha, el de un evento: `pedido.creado` versión 1 con sus seis campos, su tipo y si son obligatorios. Lo publica el emisor, el pedido, y cada consumidor sabe qué puede esperar.* ([ver el diagrama](https://aaramirez.github.io/arquitectura-de-sistemas-telco/09-apis-eventos-y-buses.html#09-diagrama-6))

La pregunta de arquitectura no es qué formato usar, sino **quién es dueño del contrato**. La regla de Fibra Ejemplo sigue a la del capítulo 2: el contrato de una API lo escribe el sistema que la ofrece, y el de un evento, el que lo publica. Los demás lo leen y se adaptan; no le piden al dueño un campo «para mí». Cambiar un contrato sin romper a los que lo usan tiene sus reglas, y se ven en el capítulo 11.

## Qué va por API y qué por evento en Fibra Ejemplo

Con todo lo anterior, Silvana escribió para Fernando la tabla de decisiones de las fronteras más importantes del mapa. La pregunta que ordena cada fila es siempre la misma: **¿el que habla necesita la respuesta para seguir, o solo cuenta algo que ya pasó?**

| Frontera | Cómo | Por qué |
|---|---|---|
| CRM → factibilidad: «¿hay cobertura en la casa 214?» | API | La clienta espera en la línea |
| App → pasarela → facturación: «¿cuánto debo?» | API | La pantalla necesita el saldo ya |
| CRM → pedido: crear `PC-48213` | API | El CRM necesita el número de pedido para dárselo a Carmen |
| Pedido → gestor de órdenes: `pedido.creado` | Evento | El pedido no necesita esperar a la operación; mañana puede escuchar otro |
| Orquestador → gestor de OLT, RADIUS y ACS | API | Cada paso necesita saber si el anterior funcionó |
| Gestor de órdenes → pedido, facturación y CRM: `servicio.activado` | Evento | A varios les importa, y ninguno debe frenar la activación |
| Pagos → facturación y órdenes: `pago.recibido` | Evento | La facturación baja el saldo y órdenes reconecta, cada uno a su ritmo |
| Banco → pagos: archivo del día | Lote | El banco lo entrega así; se concilia de noche |
| Mediación → facturación: uso del día | Lote | La factura sale por ciclo; no hace falta antes |
| Todos → lago de datos: copias | Evento o lote | El análisis tolera horas de retraso |

*Diagrama: **Las fronteras de Fibra Ejemplo, cada una con su tipo.** Un mapa simplificado por capas. Continuas, las APIs: la app pide el saldo por la pasarela, el CRM pregunta la cobertura y el orquestador les pide a los tres sistemas de activación. Discontinuas, los eventos que cruzan el bus: `pedido.creado`, `servicio.activado` y `pago.recibido`. De puntos, los lotes: el archivo del banco, la conciliación al ERP y el uso del día de la mediación.* ([ver el diagrama](https://aaramirez.github.io/arquitectura-de-sistemas-telco/09-apis-eventos-y-buses.html#09-diagrama-7))

Dos errores comunes se ven en esta tabla. El primero es **usar una API donde va un evento**: si el gestor de órdenes llamara por API a la facturación para avisarle de cada alta, aquel martes las activaciones se habrían frenado, o peor, se habrían hecho sin que la facturación se enterara nunca. El segundo es el contrario, **usar un evento donde hace falta una respuesta**: si el CRM publicara «quiero saber si hay cobertura» y esperara un evento de vuelta, Lucía tendría a la clienta esperando sin saber cuánto. Pruébalo sobre el mapa.

> **Laboratorio interactivo: El mapa de Fibra Ejemplo, versión 8**
>
> Elige un flujo (el alta de Carmen, el cambio de plan de Elena o el corte de Marcos) y avánzalo paso a paso. En cada paso, cambia la flecha actual entre API y evento con el botón de tipo. Después apaga un sistema (la facturación, el CRM, el ACS o el bus) y mira qué paso espera, cuál se entera tarde y dónde se corta el flujo. Las cifras de abajo cuentan cuántos pasos van por cada vía.
>
> Avanza el flujo con «Siguiente». En cada paso, el botón de tipo cambia la flecha actual entre API (continua) y evento (discontinua). Con «Apagar un sistema» ves qué espera y qué se corta.
>
> Se usa en la página: https://aaramirez.github.io/arquitectura-de-sistemas-telco/09-apis-eventos-y-buses.html#09-lab-1

## La mecánica está en Backend y APIs

Este capítulo eligió *qué* conviene en cada frontera. El *cómo* (diseñar una API REST, escribir su contrato OpenAPI, versionarla, protegerla, montar colas y temas, y los patrones de integración que los combinan) es materia del curso [Backend y APIs](https://aaramirez.github.io/backend/temario.html), capítulos 12 a 21. Del lado de los sistemas de red, dos cursos muestran APIs reales de Fibra Ejemplo por dentro: la del gestor de OLT, con órdenes que tardan y avisan al terminar ([Gestores de OLT, capítulo 12](https://aaramirez.github.io/gestores-de-olt/12-la-api-del-gestor.html)), y el servicio de órdenes que recibe los cortes del BSS y manda los CoA ([Automatizar el BNG, capítulo 8](https://aaramirez.github.io/automatizacion-del-bng/08-el-servicio-de-ordenes.html)).

> **Un caso real.** Un operador FTTH de la región conectó su portal de clientes directamente a la base de datos de su plataforma de facturación para mostrar el saldo. Funcionó mientras tuvo pocos miles de clientes. Cuando una campaña llevó a miles de personas a consultar el portal el mismo día del vencimiento, las consultas del portal frenaron la facturación, y la corrida del ciclo, que usaba la misma base, terminó con horas de atraso. La solución tuvo dos partes: el portal pasó a consultar el saldo por una API de la facturación, con un límite de consultas por segundo en la pasarela, y los cambios de saldo empezaron a publicarse como eventos, para que el portal guardara una copia propia y no le preguntara a la facturación cada vez. La lección: una pregunta síncrona es una dependencia, y una dependencia se diseña.

> **En la práctica.** Si trabajas en atención o en ventas y una pantalla «se queda cargando», casi siempre hay detrás una API esperando a un sistema que no responde: vale la pena reportar qué dato faltaba (el saldo, la cobertura, el estado de la ONT), porque eso dice qué sistema está mal. Si trabajas en finanzas, pregunta qué datos te llegan por lote y a qué hora: un pago hecho a las 23:00 puede no aparecer hasta el día siguiente, y no es un error. Si trabajas en sistemas, antes de conectar dos sistemas haz la pregunta de la tabla: ¿el que habla necesita la respuesta para seguir? Si la respuesta es no, publica un evento.

## ¿Qué sistema lo hace?

Las funciones de este capítulo, del catálogo común del curso. La estrella (★) es el dueño y el rombo (◇), quien participa o consulta.

| Función | ★ Dueño | ◇ Consultan |
|---|---|---|
| Avisar que un pedido se creó | Bus de eventos | Pedido, órdenes, facturación, CRM |
| Avisar que un pago se recibió | Bus de eventos | Pagos, facturación, órdenes |
| Guardar los avisos mientras un sistema está apagado | Bus de eventos | — |
| Publicar una API para los canales | Pasarela de APIs | Web, app |
| Limitar cuántas consultas hace un canal | Pasarela de APIs | — |
| Recibir el archivo de pagos del banco | Pagos y cobranza | ERP |

El bus es dueño del *aviso*, no del dato que lleva adentro: el pedido sigue siendo del sistema de pedidos y el pago, de pagos y cobranza.

Lo que te llevas de este capítulo es una pregunta para cada flecha del mapa: **se pregunta por API cuando hace falta la respuesta ya; se avisa por evento cuando a otros les importa lo que pasó**, y lo que puede esperar a la noche viaja en un lote. El capítulo siguiente toma el caso más difícil: un alta que cruza seis sistemas, donde un paso puede fallar cuando los anteriores ya están hechos.

### Pruébate

- **¿Por qué aquel martes la app se colgó pero las altas siguieron?**
  Respuesta: Porque la app le pregunta el saldo a la facturación por una API síncrona y necesita la respuesta para seguir; el gestor de órdenes, en cambio, le avisa a la facturación con un evento que espera en el bus hasta que ella vuelva.
- **¿Qué es un grupo de consumidores y para qué sirve la posición que el bus guarda de cada uno?**
  Respuesta: Es el nombre con que un sistema escucha un tema. El bus guarda, por grupo, hasta qué aviso confirmó; así cada sistema lee a su ritmo y, si se apaga, al volver sigue desde donde quedó.
- **Con 12 sistemas que se hablan todos con todos, ¿cuántas conexiones punto a punto hay y cuántas con un bus?**
  Respuesta: 12 × 11 ÷ 2 = 66 punto a punto, frente a 12 con un bus.
- **¿Qué diferencia hay entre un ESB y un bus de eventos?**
  Respuesta: El ESB enruta, traduce y guarda reglas de negocio en el centro; el bus de eventos solo reparte avisos, y las reglas se quedan en cada sistema.
- **El CRM necesita saber si hay cobertura antes de ofrecer un plan. ¿API o evento? ¿Por qué?**
  Respuesta: API, porque necesita la respuesta para seguir la conversación con la clienta.
- **¿Por qué cada aviso del bus lleva un identificador único?**
  Respuesta: Porque la entrega es «al menos una vez»: si un consumidor se cae antes de confirmar, recibe el aviso otra vez, y con el identificador reconoce que ya lo procesó.

### Para investigar

*Estas preguntas no se responden en el capítulo: búscalas por tu cuenta.*

1. ¿Qué es la «latencia de cola» (*tail latency*) o percentil 99, y por qué una cadena de APIs síncronas empeora con cada eslabón?
   Pista: busca «tail latency at scale».
2. ¿Cómo reparte Kafka un tema en particiones y qué pasa con el orden de los mensajes entre particiones distintas?
   Pista: busca «Kafka partitions ordering guarantees».
3. ¿Qué es un *webhook* y en qué se parece y se diferencia de un evento publicado en un bus?
4. ¿Qué es el patrón «circuito abierto» (*circuit breaker*) y cómo protege a quien llama a una API que no responde?
   Pista: busca «circuit breaker pattern».
5. ¿Por qué tantos bancos todavía entregan los pagos en archivos de texto de ancho fijo, y qué es la norma ISO 20022?
   Pista: busca «ISO 20022 pagos».

### Para saber más

- [Backend y APIs: el curso que explica la mecánica de REST, colas y patrones de integración](https://aaramirez.github.io/backend/temario.html) · lectura
- [Qué significa «dirigido por eventos» (Martin Fowler, inglés)](https://martinfowler.com/articles/201701-event-driven.html) · lectura
- [Especificación OpenAPI (inglés)](https://spec.openapis.org/oas/latest.html) · norma
- [Documentación de AsyncAPI (inglés)](https://www.asyncapi.com/docs) · referencia
- [Patrones de integración empresarial (Hohpe y Woolf, inglés)](https://www.enterpriseintegrationpatterns.com/) · referencia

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

---

# El idioma común: TM Forum, eTOM, SID, ODA, las Open APIs y los demás estándares del sector

*Cada proveedor llama distinto al cliente, al pedido y al servicio, y cada integración termina con un traductor hecho a mano. Este capítulo presenta el idioma común que la industria construyó para eso: un mapa de procesos, un diccionario de datos, una arquitectura por componentes y unas APIs con número, puestos sobre el mapa de Fibra Ejemplo, y las reglas para cambiar un contrato sin romper a nadie.*

> Versión en Markdown de la página, para leerla con un asistente de IA. Los laboratorios y diagramas interactivos están en https://aaramirez.github.io/arquitectura-de-sistemas-telco/11-tm-forum-y-contratos.html.

**Fibra Ejemplo** quiere cambiar su sistema de facturación. Tres proveedores presentan sus ofertas, y **Fernando**, el gerente de tecnología, le pide a **Silvana Ocampo** que las compare. A la media hora, Silvana está frustrada. Uno llama «abonado» a lo que el CRM llama «cliente»; otro distingue «suscriptor» de «titular»; el tercero tiene una «cuenta» que es a veces el cliente y a veces la cuenta de facturación. Las tres prometen «integración completa con el CRM y el gestor de órdenes», pero ninguna dice cómo.

Silvana vuelve a la reunión con una propuesta: «Pidamos que cada uno nos responda en el mismo idioma. Que nos digan qué procesos del eTOM cubren, qué entidades del SID manejan, qué componente de ODA son y qué Open APIs del TM Forum implementan, con su versión. Así comparamos manzanas con manzanas, y la integración la escribimos una vez».

El capítulo 9 dijo que cada frontera del mapa necesita un contrato. Este capítulo presenta los contratos que ya escribió la industria.

## Por qué un idioma común

El **TM Forum** (*TeleManagement Forum*) es una asociación sin fines de lucro de operadores de telecomunicaciones y de sus proveedores de sistemas, fundada en 1988. Su trabajo principal es escribir, entre todos, los modelos de referencia de cómo funciona un operador por dentro: qué procesos tiene, qué datos maneja, en qué componentes se divide y cómo se hablan esos componentes. Sus documentos más conocidos tienen nombres propios que vale la pena reconocer: **eTOM**, **SID**, **ODA** y las **Open APIs**.

Un idioma común resuelve tres problemas concretos:

- **Comparar proveedores.** Si todos describen su producto con el mismo mapa, se ve qué cubre cada uno y qué queda afuera.
- **Integrar sin traductor.** Si dos sistemas hablan la misma API, se conectan con menos código a medida. Sin modelo común, cada par de sistemas necesita su traductor; con cuatro sistemas son seis traductores, con diez son cuarenta y cinco, la misma cuenta del capítulo 9.
- **No reinventar el modelo.** El TM Forum ya pensó cómo se relacionan un cliente, una cuenta, un producto, un servicio y un recurso, con la experiencia de cientos de operadores. Empezar desde ahí ahorra años de errores.

*Diagrama: **Antes y después de un idioma común.** A la izquierda, cuatro sistemas llaman distinto a la misma persona (cliente, abonado, suscriptor, titular) y entre cada par hace falta un traductor: con cuatro ya son seis. A la derecha, los cuatro hablan con el vocabulario del SID y las Open APIs (TMF629 para el cliente, TMF622 para el pedido, TMF641 para la orden de servicio, TMF678 para la factura), y cada uno traduce una sola vez, a su modelo interno.* ([ver el diagrama](https://aaramirez.github.io/arquitectura-de-sistemas-telco/11-tm-forum-y-contratos.html#11-diagrama-1))

## eTOM: los procesos en niveles

El **eTOM** (*enhanced Telecom Operations Map*, mapa mejorado de operaciones de telecomunicaciones), hoy llamado también *Business Process Framework*, es el mapa de **procesos** de un operador: todo lo que hace la empresa, de la estrategia a la reparación, ordenado en niveles que se abren como carpetas. En el nivel más alto hay tres grandes áreas: **estrategia, infraestructura y producto** (planear y diseñar), **operaciones** (atender a los clientes de hoy) y **gestión de la empresa** (finanzas, personas, riesgo).

Las operaciones se cruzan de dos maneras, y ese cruce es lo más útil del eTOM:

- **En columnas, por el tipo de trabajo:** **cumplimiento** (*fulfillment*: vender y activar), **aseguramiento** (*assurance*: vigilar y reparar) y **facturación** (*billing*: cobrar). Se las conoce juntas por sus iniciales en inglés, **FAB**.
- **En filas, por de qué se ocupa:** el cliente, el servicio, el recurso y los socios o proveedores.

Cada casilla es un grupo de procesos, y cada sistema del mapa de Fibra Ejemplo cae en una o en varias.

*Diagrama: **El eTOM con los sistemas de Fibra Ejemplo encima.** A la izquierda, estrategia, infraestructura y producto, con el catálogo, el GIS para diseñar la red y BI. En el centro, las operaciones con sus tres columnas (cumplimiento, aseguramiento y facturación) y sus cuatro filas (cliente, servicio, recurso y socios). En cumplimiento: CRM y pedido; órdenes y orquestador; inventario, IPAM, ACS, gestor de OLT y RADIUS; FSM con los contratistas. En aseguramiento: tickets y el centro de contacto; gestión de servicio; NMS; Contacto Uno. En facturación: facturación y pagos; mediación; el uso que cuenta RADIUS; los pagos a terceros en el ERP. Abajo, la gestión de la empresa, con el ERP, identidad y la CMDB. Cada chip lleva el color de su capa en el mapa del curso.* ([ver el diagrama](https://aaramirez.github.io/arquitectura-de-sistemas-telco/11-tm-forum-y-contratos.html#11-diagrama-2))

Lo que muestra la figura es que **las capas del mapa del curso y las columnas del eTOM son dos cortes distintos del mismo operador**. El mapa ordena por *qué tipo de sistema* es; el eTOM, por *qué proceso* sirve. El alta de Carmen recorre toda la columna de cumplimiento de arriba abajo; su falla, la de aseguramiento; su factura, la de facturación. Los flujos de punta a punta de la Parte 4 del curso son, en el idioma del eTOM, recorridos verticales por esas columnas.

## SID: el diccionario de datos

El **SID** (*Shared Information/Data Model*, modelo compartido de información y datos), también llamado *Information Framework*, es el diccionario de **datos**: define las entidades del operador, sus atributos y cómo se relacionan, organizadas en dominios. Sus entidades principales son exactamente las que el capítulo 2 usó para preguntar de quién es cada dato:

- La **parte** (*Party*): una persona o una organización, con independencia de qué papel juega. Carmen Díaz es una parte.
- El **cliente** (*Customer*): el papel que juega una parte cuando contrata; tiene cuentas de facturación.
- El **producto** (*Product*): lo que se vende, que sale de una **oferta** del catálogo (*ProductOffering*). Hogar 500 + Voz.
- El **servicio** (*Service*): lo que la red promete. El SID distingue el que ve el cliente (*CustomerFacingService*, CFS) del que necesita la red por dentro (*ResourceFacingService*, RFS).
- El **recurso** (*Resource*): lo que se gasta para cumplirlo: un puerto, una ONT, una dirección IP.
- El **lugar** (*Place*): la dirección donde se instala.

*Diagrama: **Las entidades del SID con los datos de Carmen.** Arriba, la parte: Carmen Díaz, una persona, que juega el papel de cliente. De izquierda a derecha: el cliente 48214 con su cuenta de facturación, que contrata; el producto Hogar 500 + Voz, que sale de una oferta del catálogo y se realiza con; los servicios `acceso-500-250` y `hogar-500-voz`, que usan; los recursos: el puerto `0/5/3`, la ONT `EJMP0002D214` y la IP `100.64.12.142`. Abajo, el lugar, Las Acacias casa 214, al que apuntan el producto y los recursos.* ([ver el diagrama](https://aaramirez.github.io/arquitectura-de-sistemas-telco/11-tm-forum-y-contratos.html#11-diagrama-3))

La separación entre parte y cliente parece un detalle y evita un error clásico. Si Carmen además es la dueña de la Farmacia Las Acacias, cliente pyme de Fibra Ejemplo, es **una sola parte con dos papeles**, y su teléfono o su correo se cambian en un solo lugar. Sin esa separación, el CRM termina con dos Carmen Díaz que nadie sabe si son la misma persona. Nadie implementa el SID completo, que tiene miles de entidades; se usa como referencia para no olvidar relaciones y para nombrar las cosas igual que los demás.

## ODA: el operador armado por componentes

**ODA** (*Open Digital Architecture*, arquitectura digital abierta) es la propuesta más reciente del TM Forum y reemplaza a un mapa anterior de aplicaciones llamado TAM. Describe al operador como un conjunto de **componentes**: piezas de software con una frontera clara, que declaran qué Open APIs ofrecen, cuáles usan y qué eventos publican. Si un componente se cambia por el de otro proveedor que declara las mismas APIs, el resto no debería notarlo.

Los componentes se agrupan en bloques funcionales: la **interacción** con el cliente (los canales), la **gestión de partes** (quién es quién), el **comercio** (catálogo, pedido, facturación, pagos), la **producción** (todo lo que entrega y repara el servicio), la **inteligencia** (datos y análisis) y una franja de **desacople e integración** por donde se hablan todos. Debajo, una plataforma común, el **Canvas** de ODA, ofrece lo que comparten todos los componentes: identidad, observabilidad, despliegue.

*Diagrama: **Los sistemas de Fibra Ejemplo en los bloques de ODA.** Arriba, la interacción con los cuatro canales. Debajo, la franja de desacople e integración con la pasarela de APIs y el bus de eventos (TMF688). En el medio, cuatro bloques: gestión de partes con el CRM; comercio con el catálogo, el pedido, la mediación, la facturación y los pagos; producción con trece sistemas, de órdenes a RADIUS; inteligencia con el lago y BI. Abajo, la plataforma común con identidad y observabilidad; fuera de ODA quedan el ERP y la CMDB.* ([ver el diagrama](https://aaramirez.github.io/arquitectura-de-sistemas-telco/11-tm-forum-y-contratos.html#11-diagrama-4))

La figura y el mapa del curso cuentan lo mismo con otras palabras, y eso es lo valioso: Silvana puede llevar el mapa de Fibra Ejemplo a una reunión con un proveedor internacional y decir «este es nuestro componente de *Product Order Management*, implementa TMF622 v4 y publica sus eventos en TMF688», y el proveedor entiende sin una sola pregunta. Pruébalo sobre el mapa: cada sistema tiene anotado su componente de ODA y cada flecha del alta, la Open API que la implementa.

> **Laboratorio interactivo: El mapa de Fibra Ejemplo en idioma TM Forum**
>
> Avanza el alta de Carmen paso a paso: sobre cada flecha aparece la Open API que la implementa (TMF645, TMF622, TMF641…), y abajo, su nombre y si es una API o un evento. Toca o enfoca un sistema para ver qué componente de ODA es. Cambia al dato que cruza para comparar, y prueba también el cambio de plan, el corte y la falla.
>
> Avanza el flujo paso a paso y mira la Open API de cada flecha. Toca o enfoca un sistema para ver qué componente de ODA es.
>
> Se usa en la página: https://aaramirez.github.io/arquitectura-de-sistemas-telco/11-tm-forum-y-contratos.html#11-lab-1

## Las Open APIs más usadas

Las **Open APIs** del TM Forum son más de cincuenta especificaciones de APIs REST, publicadas como archivos OpenAPI, cada una identificada con un número `TMF` y una versión. Son la parte del TM Forum que más se usa en la práctica, porque se programa contra ellas. Estas son las que aparecen en el mapa de Fibra Ejemplo:

| API | Para qué | Dónde en Fibra Ejemplo |
|---|---|---|
| **TMF620** Product Catalog | consultar ofertas, precios y reglas | CRM, app y web le preguntan al catálogo |
| **TMF622** Product Ordering | crear y seguir un pedido de productos | el CRM crea `PC-48213` |
| **TMF641** Service Ordering | crear y seguir una orden de servicio | el gestor de órdenes crea `OS-77120` |
| **TMF638** Service Inventory | consultar los servicios instalados | gestión de servicio, tickets |
| **TMF639** Resource Inventory | consultar y reservar recursos | factibilidad y orquestador con el inventario |
| **TMF621** Trouble Ticket | abrir y seguir un ticket | CRM y centro de contacto con tickets |
| **TMF645** Service Qualification | preguntar si un servicio es posible en un lugar | el CRM pregunta la factibilidad |
| **TMF673** Geographic Address | validar y buscar direcciones | el GIS normaliza la casa 214 |

Junto a ellas, tres más cruzan todo el mapa: **TMF688** define cómo se publican y reciben los eventos, **TMF702** cómo se pide la activación de un recurso (la OLT, RADIUS y el ACS) y **TMF697** cómo se pide una orden de trabajo al FSM.

*Diagrama: **El alta de Carmen con la Open API de cada flecha.** Nueve participantes, de la pasarela de APIs, por donde pide la web, a la activación. En orden: TMF645 para la factibilidad, TMF639 para reservar el puerto, TMF620 para las ofertas, TMF622 para crear el pedido `PC-48213`, un evento TMF688 `pedido.creado`, TMF641 para la orden `OS-77120`, TMF697 para la visita, TMF639 para confirmar el puerto, TMF702 para activar la OLT, RADIUS y el ACS, y otro evento TMF688 `servicio.activado`. Abajo, cada número con su nombre.* ([ver el diagrama](https://aaramirez.github.io/arquitectura-de-sistemas-telco/11-tm-forum-y-contratos.html#11-diagrama-5))

Una Open API es un contrato de *forma*, no de *contenido*. TMF622 dice que un pedido tiene líneas (`productOrderItem`), que cada línea tiene una acción (`add`, `modify`, `delete` o `noChange`) y que la oferta se nombra por referencia, pero no dice qué ofertas existen ni qué características tiene Hogar 500: eso lo define cada operador en su catálogo. Dos sistemas que implementan TMF622 se entienden en la forma; en el contenido, todavía tienen que ponerse de acuerdo.

### Práctica (en la terminal): Envía un pedido de Fibra Ejemplo a un servidor TMF622 simulado

Vas a descargar la especificación OpenAPI pública de TMF622 desde el repositorio del TM Forum en GitHub, levantar con **Prism**, un simulador de código abierto, un servidor falso que la conoce, y enviarle el pedido de Carmen y cuatro pedidos rotos. Necesitas **Node.js** (18 o más nuevo, que trae el comando `npx`), Python 3.8 o más nuevo y el [código del curso](https://aaramirez.github.io/arquitectura-de-sistemas-telco/arquitectura-ejemplo.zip); no hace falta instalar nada más. Usa dos terminales en la carpeta `arquitectura-ejemplo/cap11`.

```
# Windows (PowerShell)
cd arquitectura-ejemplo/cap11
curl.exe -L -o TMF622-ProductOrder-v4.0.0.swagger.json https://raw.githubusercontent.com/tmforum-apis/TMF622_ProductOrder/main/TMF622-ProductOrder-v4.0.0.swagger.json
npx -y @stoplight/prism-cli@5.14.2 mock TMF622-ProductOrder-v4.0.0.swagger.json
python enviar_pedido.py
curl.exe -i -X POST http://127.0.0.1:4010/productOrder -H "Content-Type: application/json" -d "@pedido-carmen.json"

# macOS y Linux
cd arquitectura-ejemplo/cap11
curl -L -o TMF622-ProductOrder-v4.0.0.swagger.json https://raw.githubusercontent.com/tmforum-apis/TMF622_ProductOrder/main/TMF622-ProductOrder-v4.0.0.swagger.json
npx -y @stoplight/prism-cli@5.14.2 mock TMF622-ProductOrder-v4.0.0.swagger.json
python3 enviar_pedido.py
curl -i -X POST http://127.0.0.1:4010/productOrder -H "Content-Type: application/json" -d @pedido-carmen.json
```

1. En la primera terminal, descarga la especificación y levanta Prism (las dos primeras líneas después de `cd`). La primera vez, `npx` descarga Prism y puede tardar uno o dos minutos. Espera a que diga `Prism is listening on http://127.0.0.1:4010` y déjalo corriendo.
2. Abre `pedido-carmen.json` en un editor y busca el cliente (`relatedParty`), las dos líneas (`productOrderItem`), la oferta de cada una (`productOffering`) y el lugar de instalación (`place`).
3. En la segunda terminal, corre `enviar_pedido.py`: manda el pedido bueno y cuatro rotos (sin líneas, con una acción que no existe, una línea sin `id` y una oferta sin `id`).
4. Manda el pedido a mano con `curl` y mira la respuesta completa. Al terminar, detén Prism con Ctrl+C.

**Qué observar:** el pedido completo recibe `201 Created` y una respuesta inventada con la forma del contrato (Prism no guarda nada). Lo obligatorio en TMF622 v4 es poco: al menos una línea, y en cada una un `id` y una `action`; la oferta va por referencia, con su `id`, sin copiar el catálogo, y el lugar de instalación es una referencia a una dirección (que es de otra API, TMF673). Cada pedido roto recibe `400`, y Prism dice en la cabecera `sl-violations` qué campo no cumple el contrato y por qué. Prism a veces avisa también problemas de su propia respuesta inventada: esos dicen `response` y no son tuyos.

## Versionar contratos: cambios compatibles, versiones mayores, convivencia y retiro

Un contrato publicado tiene usuarios que no conoces del todo. Cambiarlo es delicado, y la regla que usa casi toda la industria distingue dos tipos de cambio:

- **Compatibles** (*backward compatible*): agregar un campo opcional, agregar una operación nueva, dar más detalle en un mensaje de error. Los que usan la versión anterior siguen funcionando sin tocar nada. Van en una **versión menor**: de la 4.0 a la 4.1.
- **Incompatibles** (*breaking changes*): renombrar o quitar un campo, volver obligatorio uno que era opcional, cambiar el tipo o el significado de un campo, mover un dato a otra estructura. Alguien se rompe. Van en una **versión mayor**: de la 4 a la 5.

A esa forma de numerar se le dice **versionado semántico** (*semantic versioning*). El TM Forum la usa en sus Open APIs: la versión 5 de TMF622, publicada en 2023, cambió la forma de nombrar al cliente dentro del pedido. En la v4, `relatedParty` trae el `id` y el `role` directamente; en la v5, el `id` va dentro de un objeto nuevo, `partyOrPartyRole`. Un sistema que lee la v4 no encuentra el cliente en un pedido v5.

*Diagrama: **Cómo se versiona un contrato.** Arriba a la izquierda, los cambios compatibles (versión menor); arriba a la derecha, los incompatibles (versión mayor), con el ejemplo de `relatedParty` en TMF622 v4 y v5. Abajo, una línea de tiempo: la v4 sigue publicada cuando se publica la v5; durante la convivencia, la app, las tiendas y el CRM se mudan uno por uno; la v4 se anuncia como obsoleta y se retira cuando ya nadie la usa.* ([ver el diagrama](https://aaramirez.github.io/arquitectura-de-sistemas-telco/11-tm-forum-y-contratos.html#11-diagrama-6))

Un cambio mayor nunca se hace «en el lugar». Se publica la versión nueva **al lado** de la vieja (por ejemplo, en `/v5/productOrder` junto a `/v4/productOrder`), se da un plazo de **convivencia** en el que cada consumidor se muda cuando puede, se anuncia la vieja como **obsoleta** (*deprecated*) con una fecha, se mide quién la sigue usando en la pasarela de APIs y se **retira** cuando ya no la usa nadie. Del otro lado, cada consumidor puede ayudar siendo un **lector tolerante** (*tolerant reader*): leer solo los campos que necesita e ignorar los que no conoce. Un consumidor estricto, que rechaza cualquier campo nuevo, convierte en incompatible hasta el cambio más inocente.

> **Laboratorio interactivo: Rompe el contrato**
>
> Sobre el pedido de Carmen en formato TMF622, marca cambios: agregar un campo opcional, renombrar `productOffering`, quitar el lugar, mandar `quantity` como texto, usar una acción nueva o volver obligatoria la cuenta de facturación. Mira qué sistemas siguen funcionando (el gestor de órdenes, una facturación estricta, un CRM tolerante y una app vieja que manda pedidos) y qué versión le corresponde al cambio.
>
> El pedido de Carmen, simplificado, en el formato de TMF622. Marca uno o varios cambios al contrato y mira qué sistemas siguen funcionando.
>
> Se usa en la página: https://aaramirez.github.io/arquitectura-de-sistemas-telco/11-tm-forum-y-contratos.html#11-lab-2

## Los otros estándares del sector

El TM Forum ordena el negocio y la operación, pero no es el único. Según de qué parte del operador se trate, mandan otros:

- **MEF LSO** (*Lifecycle Service Orchestration*, orquestación del ciclo de vida del servicio), del foro MEF: APIs para que dos operadores se coticen, se pidan y sigan servicios entre sí. Su punto de referencia **Sonata** es el que usaría Fibra Ejemplo si comprara o vendiera acceso mayorista a otro operador.
- **ETSI NFV** (*Network Functions Virtualisation*, virtualización de funciones de red), del instituto europeo de normas ETSI: cómo se describen y se orquestan funciones de red que corren como software en servidores comunes, con su arquitectura de gestión y orquestación, **MANO** (*Management and Orchestration*).
- **ETSI ZSM** (*Zero-touch network and Service Management*, gestión de red y servicios sin intervención): el marco para automatizar la operación de punta a punta, la idea de la red autónoma.
- **3GPP SA5**, el grupo del 3GPP que define la gestión, la orquestación y la tarificación de las redes móviles.
- **Broadband Forum**: las normas de la banda ancha fija. Sus TR-069 y TR-369 son los protocolos del ACS con el equipo de la casa (a fondo en el curso [Gestión remota de equipos](https://aaramirez.github.io/gestion-remota-de-equipos/temario.html)), y su TR-101 describe la agregación de banda ancha sobre Ethernet hacia el BNG.
- **Proyectos abiertos** como **ONAP** (*Open Network Automation Platform*), de la Linux Foundation, que implementa en código abierto la orquestación de servicios y de funciones de red.

*Diagrama: **Dónde se usa cada estándar.** Tres franjas: arriba, negocio y operación, con el TM Forum; en el medio, orquestación y automatización, con ONAP y ETSI ZSM; abajo, la red, con el Broadband Forum (TR-069, TR-369 y TR-101), ETSI NFV y 3GPP SA5. A la derecha, entre operadores, MEF LSO con Sonata hacia otro operador. Cada caja dice quién publica el estándar.* ([ver el diagrama](https://aaramirez.github.io/arquitectura-de-sistemas-telco/11-tm-forum-y-contratos.html#11-diagrama-7))

Un operador de fibra del tamaño de Fibra Ejemplo usa sobre todo dos: el TM Forum para sus sistemas de negocio y operación, y el Broadband Forum para su red de acceso. Los demás se vuelven importantes cuando la empresa crece hacia el móvil, virtualiza su red o empieza a vender acceso a otros operadores.

## Lo que los marcos no resuelven

Los marcos del TM Forum son un idioma, no un sistema listo para usar. Silvana tiene tres advertencias para quien se entusiasma:

- **El modelo perfecto que nadie implementa.** El SID completo tiene miles de entidades y el eTOM, cientos de procesos. Un operador que intenta implementarlos «tal cual» se pasa años modelando y nunca entrega nada. Se usan como referencia para nombrar y para no olvidar, y se adopta solo lo que hace falta.
- **Conforme no es compatible.** Dos productos que dicen implementar TMF622 pueden no entenderse: uno usa la v4 y otro la v5, uno trata la cuenta de facturación como obligatoria, los dos tienen extensiones propias. El TM Forum tiene pruebas de conformidad para sus APIs, y vale la pena pedir el resultado; aun así, la integración se prueba con datos reales.
- **El idioma no decide por ti.** Ningún marco dice si el perfil de velocidad vive en RADIUS o en la OLT, si el alta se orquesta o se coreografía, ni quién atiende la bandeja de excepciones. Esas son decisiones de arquitectura de cada operador, y son el tema de la Parte 5 del curso.

## El marco completo visto desde el negocio

Este capítulo usó el TM Forum para dibujar y negociar la arquitectura. La visión desde el negocio (cómo se usa el eTOM para ordenar las áreas, el catálogo y el pedido en detalle, y las Open APIs de la facturación y los pagos) está en el curso [BSS](https://aaramirez.github.io/bss/temario.html), capítulo 2, «El idioma común de la industria: TM Forum, eTOM, SID y Open APIs». La separación entre producto, servicio y recurso, que el SID formaliza, está a fondo en [OSS, capítulo 2](https://aaramirez.github.io/oss/02-producto-servicio-recurso.html), y la API de un sistema de red real con las Open APIs como referencia, en [Gestores de OLT, capítulo 12](https://aaramirez.github.io/gestores-de-olt/12-la-api-del-gestor.html).

> **Un caso real.** Un operador FTTH de la región licitó un sistema nuevo de pedidos y pidió en las bases que «cumpliera con TM Forum». Ganó el proveedor que más logos de conformidad mostraba. En la integración apareció la sorpresa: el sistema implementaba una versión de TMF622 distinta de la que usaba el portal de autogestión, y guardaba el lugar de instalación en una extensión propia. La segunda licitación, años después, fue distinta: las bases nombraban cada Open API con su número y su versión, pedían el resultado de las pruebas de conformidad y exigían una prueba de integración con un pedido real del operador antes de adjudicar. Tardaron un mes más en elegir y meses menos en integrar.

> **En la práctica.** Si participas en la compra de un sistema, pide que el proveedor responda en el idioma común: qué procesos del eTOM cubre, qué componente de ODA es y qué Open APIs implementa, con número y versión. Si trabajas en sistemas y vas a diseñar una API nueva, revisa primero si existe una Open API para eso: aunque no la implementes completa, usar sus nombres y su forma te ahorra discusiones. Y si trabajas en otra área, reconocer «TMF622» o «eTOM» en una presentación te dice de qué parte del operador se está hablando.

## ¿Qué sistema lo hace?

Las funciones de este capítulo, del catálogo común del curso.

| Función | ★ Dueño | ◇ Consultan |
|---|---|---|
| Publicar el contrato de una API | Pasarela de APIs | — |
| Cambiar un contrato sin romper a los consumidores | Pasarela de APIs | Bus de eventos |

La pasarela publica y controla los contratos de las APIs, pero quien los escribe y los versiona es el sistema dueño de cada API, como se vio en el capítulo 9.

Lo que te llevas de este capítulo es que **hablar el idioma de la industria le da a cada frontera del mapa un nombre, un contrato y una versión**: el eTOM dice qué proceso sirve cada sistema, el SID cómo se llaman sus datos, ODA qué componente es y las Open APIs con qué contrato se habla. Con eso, comparar proveedores, integrar y cambiar un contrato dejan de ser discusiones de vocabulario. La Parte 4 del curso usa todo lo anterior para seguir los flujos de punta a punta, empezando por cómo nace una zona nueva.

### Pruébate

- **¿Qué describe cada uno: eTOM, SID, ODA y las Open APIs?**
  Respuesta: El eTOM, los procesos; el SID, los datos y sus relaciones; ODA, los componentes de software y sus fronteras; las Open APIs, los contratos con que se hablan esos componentes.
- **¿Qué significan las columnas F, A y B del eTOM?**
  Respuesta: Cumplimiento (*fulfillment*: vender y activar), aseguramiento (*assurance*: vigilar y reparar) y facturación (*billing*: cobrar).
- **¿Por qué el SID separa la parte del cliente?**
  Respuesta: Porque una misma persona u organización puede jugar varios papeles (clienta residencial, dueña de una pyme, contacto de otra cuenta); separándolos, sus datos personales viven en un solo lugar.
- **¿Qué Open API usa el CRM para preguntar si hay cobertura y cuál para crear el pedido?**
  Respuesta: TMF645 (Service Qualification) para la factibilidad y TMF622 (Product Ordering) para el pedido.
- **Quieres agregar a TMF622 un campo opcional con el canal de venta. ¿Qué tipo de versión le corresponde y por qué?**
  Respuesta: Una versión menor, porque es un cambio compatible: los consumidores que no conocen el campo siguen funcionando.
- **¿Qué es un lector tolerante y por qué ayuda a versionar?**
  Respuesta: Un consumidor que lee solo los campos que necesita e ignora los desconocidos; con él, los cambios compatibles no lo rompen.

### Para investigar

*Estas preguntas no se responden en el capítulo: búscalas por tu cuenta.*

1. ¿Cómo está hecho por dentro el Canvas de ODA y qué tiene que ver con Kubernetes?
   Pista: busca «TM Forum ODA Canvas Kubernetes».
2. ¿Qué son las pruebas de conformidad de las Open APIs del TM Forum (CTK) y qué certifica un sello de conformidad?
   Pista: busca «TM Forum Open API conformance certification CTK».
3. ¿Qué diferencia hay entre los puntos de referencia Sonata, Cantata y Legato de MEF LSO?
   Pista: busca «MEF LSO reference points».
4. ¿Qué es un VNF y qué cambia, para la orquestación, cuando una función de red pasa a ser un contenedor (CNF)?
   Pista: busca «VNF vs CNF ETSI NFV».
5. ¿Por qué la v5 de las Open APIs del TM Forum usa `@type` en casi todos los objetos y qué es el polimorfismo en un esquema OpenAPI?
   Pista: busca «OpenAPI discriminator oneOf polymorphism».

### Para saber más

- [TM Forum en Wikipedia (inglés)](https://en.wikipedia.org/wiki/TM_Forum) · lectura
- [El eTOM o Business Process Framework en Wikipedia (inglés)](https://en.wikipedia.org/wiki/Business_Process_Framework_(eTOM)) · lectura
- [Las Open APIs del TM Forum en GitHub, con TMF622 (inglés)](https://github.com/tmforum-apis/TMF622_ProductOrder) · norma
- [Prism, el simulador de APIs de Stoplight (inglés)](https://github.com/stoplightio/prism) · herramienta
- [Versionado semántico 2.0.0](https://semver.org/lang/es/) · referencia

---

# Construir una zona nueva: de la demanda al primer cliente

*La fibra puede colgar de los postes durante semanas sin que nadie la venda. Este capítulo sigue a Las Acacias por los sistemas de Fibra Ejemplo, de los prospectos sin cobertura en el CRM a la factibilidad en verde, y muestra qué dato pasa de uno a otro y dónde se queda trabado.*

> Versión en Markdown de la página, para leerla con un asistente de IA. Los laboratorios y diagramas interactivos están en https://aaramirez.github.io/arquitectura-de-sistemas-telco/12-construir-una-zona-nueva.html.

Un lunes por la mañana, Fernando, el gerente de tecnología de Fibra Ejemplo, le hace a Silvana Ocampo una pregunta que parece fácil: «La obra de Las Acacias terminó el viernes. ¿Desde cuándo podemos vender?». Silvana, la arquitecta que dibuja el mapa de sistemas, no responde con una fecha. Responde con una lista: «Cuando el GIS tenga lo que de verdad se construyó, el inventario conozca las 32 cajas, el gestor de OLT tenga configurada la tarjeta 5, el BNG tenga el pool de direcciones, el NMS esté vigilando y el catálogo ofrezca los planes en ese barrio. Hoy tenemos tres de seis».

Ese es el tema del capítulo. Construir una zona nueva no termina con la fibra en el poste: termina cuando **todos los sistemas la conocen**. Aquí recorres ese camino por la Parte 4 del curso, la de los flujos de punta a punta. En la Parte 2 viste cada sistema con su ficha y en la Parte 3, cómo se hablan. Ahora los pones a trabajar juntos, con el mapa de Fibra Ejemplo encendiéndose paso a paso.

## El recorrido del capítulo 39 de «Cómo funciona un telco», contado por sistemas

El capítulo [Construir la red](https://aaramirez.github.io/telco/39-construir-la-red.html) de «Cómo funciona un telco» cuenta la construcción de una zona desde el negocio: elegir dónde construir por demanda, competencia y costo por casa pasada; diseñar rutas, cajas y divisiones; pedir permisos; elegir entre obra aérea o subterránea; contratar cuadrillas; certificar con mediciones y documentar lo construido. Si no lo leíste, basta con esta idea: **una zona pasa por estudio, diseño, obra, certificación, documentación y liberación a ventas**, y cada etapa la hace un área distinta.

Este capítulo cuenta lo mismo con otra pregunta: **¿qué sistema actúa en cada etapa y qué dato le pasa al siguiente?** La respuesta tiene seis grupos de sistemas, de casi todas las capas del mapa:

- **La demanda**, en la capa de negocio y la de datos: el **CRM** (*Customer Relationship Management*, gestión de la relación con el cliente), donde quedan los prospectos sin cobertura; el **lago de datos** (*data lake*), que guarda la copia histórica, y el **BI** (*Business Intelligence*, inteligencia de negocio), el tablero que muestra la demanda por barrio.
- **El diseño**, en el **GIS** (*Geographic Information System*, sistema de información geográfica), el mapa digital de la planta.
- **Las compras y la obra**, en el **ERP** (*Enterprise Resource Planning*, planificación de recursos de la empresa), que lleva compras, bodega y pagos a contratistas, y en el **FSM** (*Field Service Management*, gestión del servicio en campo), que organiza el trabajo de las cuadrillas.
- **El inventario**, que convierte el plano en recursos que se pueden asignar: cajas, splitters y puertos.
- **El alta técnica**, en el gestor de OLT, el **IPAM** (*IP Address Management*, gestión de direcciones IP) y el **NMS** (*Network Management System*, sistema de gestión de red).
- **La venta**, en el catálogo, la factibilidad y otra vez el CRM, que cierra el círculo llamando a los que esperaban.

> **Imagínalo así.** Piensa en una empresa de autobuses que abre una ruta nueva. Pavimentar la calle no alcanza. Las paradas tienen que aparecer en el mapa de la app, la tarifa en la máquina de boletos, el recorrido en el sistema de despacho, los buses en el tablero de la central que los vigila y la ruta en la página donde la gente consulta cómo llegar. Si falta una de esas cosas, el bus pasa por la calle nueva pero nadie lo toma. Una zona de fibra es igual: la planta en la calle es la calle pavimentada, y cada sistema es una de esas pantallas.

*Diagrama: **El flujo «zona nueva» completo, como diagrama de secuencia.** Arriba, los dieciséis participantes, con el color de su capa (negocio en óxido, datos en verde, operación en azul, equipos de red en gris, técnico con borde de puntos). El tiempo corre hacia abajo. Cada flecha lleva el número del paso y el dato que cruza: la continua es una pregunta o una orden (API), la discontinua es un aviso por el bus (evento) y la de puntos es un lote, el archivo nocturno. A la derecha, las cuatro fases: la demanda (pasos 1 a 3), el diseño y la obra (4 a 8), el alta técnica (9 a 13) y la liberación (14 a 16). Fíjate en que el primer paso y el último salen del CRM: la zona empieza y termina en la gente que pidió fibra.* ([ver el diagrama](https://aaramirez.github.io/arquitectura-de-sistemas-telco/12-construir-una-zona-nueva.html#12-diagrama-1))

El diagrama de secuencia tiene todo, pero es largo. Sobre el mapa de Fibra Ejemplo, el mismo recorrido se ve como un camino que baja por las capas y vuelve a subir.

*Diagrama: **La zona nueva sobre el mapa de Fibra Ejemplo.** Las seis capas con las posiciones de siempre. Están encendidos los sistemas que participan en el flujo y atenuados los que no. Las flechas numeradas siguen los dieciséis pasos: el recorrido arranca en el CRM (negocio), baja al lago y al BI (datos), sube al GIS y al ERP, recorre la operación (FSM, inventario, gestor de OLT, IPAM, NMS), toca los equipos de la red (OLT-NORTE-1 y los BNG) y vuelve por el catálogo y la factibilidad al CRM y al centro de contacto. Los canales digitales, la integración y las transversales no aparecen: construir una zona casi no pasa por ellos.* ([ver el diagrama](https://aaramirez.github.io/arquitectura-de-sistemas-telco/12-construir-una-zona-nueva.html#12-diagrama-2))

Recórrelo tú, paso a paso. Fíjate en qué sistemas se encienden juntos y cuáles quedan mirando.

> **Laboratorio interactivo: El mapa de Fibra Ejemplo, flujo «zona nueva»**
>
> Avanza de la demanda a la venta con «Siguiente» y mira qué sistema se enciende y qué dato le pasa al siguiente. Usa «Apagar un sistema» para ver qué pasa si el inventario o el gestor de OLT no están: qué pasos se cortan y dónde se queda trabada la zona.
>
> Se usa en la página: https://aaramirez.github.io/arquitectura-de-sistemas-telco/12-construir-una-zona-nueva.html#12-lab-1

## La demanda: prospectos sin cobertura en el CRM y el tablero que elige Las Acacias

Todo empieza con gente que pide algo que todavía no hay. Una vecina de Las Acacias escribe por WhatsApp a Contacto Uno, el centro de contacto tercerizado de Fibra Ejemplo, y pregunta si hay fibra en su casa. La factibilidad responde que no: el barrio no tiene red. Lucía, la agente, no cierra la conversación con un «lo siento». Registra en el CRM un **prospecto** (*lead*, cliente potencial) con su dirección normalizada y una marca: **sin cobertura**.

Ese registro parece poca cosa, pero es la materia prima de la decisión más cara del operador. Una zona como Las Acacias cuesta la troncal, el armario, la distribución, las cajas y la mano de obra antes de cobrar una sola factura. Por eso la pregunta «¿dónde construimos?» se responde con datos, y los datos salen de tres lugares:

1. **El CRM**, dueño de los prospectos. Sabe quién pidió, cuándo y en qué dirección. Lo importante es la **dirección normalizada**: si cada agente escribe la casa a su manera, el tablero no puede contar cuántos pedidos hay por manzana. El capítulo [De quién es cada dato](https://aaramirez.github.io/arquitectura-de-sistemas-telco/02-fuente-de-verdad.html) explica por qué la dirección es un dato maestro y el GIS su dueño.
2. **El lago de datos**, que recibe cada noche, en un **lote** (*batch*, un archivo con todos los cambios del día), la copia de los prospectos sin cobertura. El lago no decide nada: guarda la historia para que se pueda analizar sin cargar al CRM.
3. **El BI**, que cruza esa demanda con lo que sabe el GIS (cuántas casas tiene cada barrio y a qué distancia está la central más cercana) y con datos de mercado (competencia, nivel socioeconómico). El tablero ordena los barrios por retorno esperado.

En el tablero de Fibra Ejemplo, Las Acacias aparece arriba: 512 casas, a unos 3 km de la central Norte, con muchos prospectos registrados y ningún competidor con fibra. Dirección lo elige, y ese es el paso 3 del flujo: una **decisión humana** que el BI informa, no un mensaje automático. En el diagrama es una flecha continua del BI al GIS porque es una orden: «diseñen Las Acacias».

Fíjate en el tipo de flecha de los pasos 1 y 2: **lotes**, no eventos. Nadie necesita saber en el segundo que alguien más pidió fibra en Las Acacias; basta con saberlo cada mañana. Es una decisión de integración que el capítulo [APIs, eventos y buses](https://aaramirez.github.io/arquitectura-de-sistemas-telco/09-apis-eventos-y-buses.html) discute a fondo: un evento cuesta más infraestructura que un lote y solo se justifica cuando alguien tiene que reaccionar enseguida.

El CRM guarda además a esos prospectos **en espera**, con su consentimiento para que los contacten cuando haya red. Esa lista es la que se usa al final del flujo, en el paso 16. El curso de CRM la trata en su capítulo «Demanda sin cobertura y nuevos despliegues» ([temario de CRM](https://aaramirez.github.io/sistemas-crm/temario.html)).

## El diseño en el GIS: rutas, cajas y splitters, y la lista de materiales que pasa al ERP

Con la zona elegida, ingeniería abre el GIS y dibuja la red sobre el plano del barrio. En Fibra Ejemplo el diseño de Las Acacias queda así: una troncal de unos 3 km desde la central Norte hasta el armario `ARM-ACA-01`, en la entrada del barrio; unos 1,4 km de cables de distribución por las calles; una caja `NAP-ACA-NN` por manzana, 32 en total, y una cascada de **splitters** (divisores ópticos) 1:8 × 1:8: ocho en el armario, uno por puerto PON, y dos en cada caja, uno por cada mitad de la manzana. Cada puerto PON de la `OLT-NORTE-1` atiende así 64 casas y cuatro manzanas. El detalle de por qué esa cascada y esas pérdidas (10,5 + 10,5 = 21,0 dB) está en el curso de GPON; aquí importa qué hace el GIS con el dibujo.

El GIS no es un programa de dibujo. Cada línea es un **objeto** con atributos: un cable tiene su número de hilos y su longitud; una caja, sus puertos y su posición; un splitter, su relación y la caja donde vive. Por eso del diseño sale, casi sin trabajo manual, una **lista de materiales** (*bill of materials*, BOM): metros de cable por tipo, un armario, 32 cajas, 72 splitters 1:8 (8 del armario más 64 de las cajas), herrajes, conectores y empalmes.

Esa lista es el paso 4 del flujo, del GIS al ERP. Es una flecha continua porque el ERP necesita responder: ¿hay stock en bodega? ¿Qué falta comprar? ¿A qué proveedor? El ERP es el dueño de las compras, de la bodega y del costo de la obra; el GIS es el dueño del diseño. Ninguno copia el trabajo del otro: el ERP no guarda la ruta del cable, y el GIS no sabe cuánto costó el armario.

*Diagrama: **Del diseño a la lista de materiales y a la obra.** A la izquierda, lo que dibuja el GIS en Las Acacias: la troncal, el armario `ARM-ACA-01`, la distribución, las 32 cajas NAP y los splitters 1:8, cada uno como un objeto con atributos. En el medio, la lista de materiales que resulta, renglón por renglón. A la derecha, lo que hace el ERP con cada renglón: reservar lo que hay en bodega, emitir órdenes de compra por lo que falta y, al final, la orden de servicio al contratista. Debajo, la regla de propiedad: el GIS es dueño de dónde va cada cosa (★ diseño) y el ERP, de cuánto cuesta y dónde está guardada (★ compras y bodega).* ([ver el diagrama](https://aaramirez.github.io/arquitectura-de-sistemas-telco/12-construir-una-zona-nueva.html#12-diagrama-3))

Un detalle que ahorra muchos problemas: el diseño se guarda en el GIS con estado **proyectado** (*planned*). Todavía no existe en la calle, así que el inventario no lo ve como vendible. Si la factibilidad leyera el diseño proyectado como si fuera red construida, respondería «sí, hay fibra» a casas que van a esperar meses.

## La obra: compras, contratistas y órdenes de trabajo en el FSM

Con los materiales comprados, compras contrata la obra. En Fibra Ejemplo lo hace un contratista, y eso cambia qué sistema lleva cada cosa:

- **El ERP** lleva el contrato, las órdenes de compra, la salida de materiales de la bodega hacia el contratista y, al final, el pago contra avance certificado.
- **El FSM** lleva el trabajo en la calle: las **órdenes de trabajo** (*work orders*) por tramo (troncal, armario, distribución por calle, cajas por manzana), el avance diario y lo que las cuadrillas cargan desde su app: fotos, mediciones y ubicaciones.

El paso 5 del flujo, del ERP al FSM, es «obra contratada»: el FSM recibe el alcance y crea las órdenes de trabajo. El paso 6 es el despacho al técnico (en una obra, al contratista y sus cuadrillas), y el paso 7 es lo que vuelve: **mediciones y planos de lo construido**.

En la práctica, el FSM de una obra se parece poco al de las instalaciones. Una instalación dura dos horas y tiene un cliente esperando; una obra dura semanas, se divide en tramos y la controla un supervisor que aprueba cada avance antes de que el ERP pague. El curso de [gestión de servicio en campo](https://aaramirez.github.io/gestion-de-servicio-en-campo/temario.html) trata las dos.

El error típico de esta etapa es de integración, no de obra: el contratista reporta avances en una planilla que llega por correo, alguien la copia a mano en el ERP para pagar, y el FSM nunca se entera. La obra existe para finanzas pero no para operación, y cuando hay que documentar lo construido nadie sabe qué tramo quedó distinto del diseño.

## Certificar y documentar: mediciones, planos de lo construido y el inventario que se vuelve vendible

Antes de recibir la obra, Fibra Ejemplo la **certifica**: mide la potencia que llega a cada caja y revisa cada fibra con un **OTDR** (*Optical Time-Domain Reflectometer*, reflectómetro óptico en el dominio del tiempo), el instrumento que manda pulsos de luz por la fibra y escucha los ecos para encontrar empalmes con pérdida de más. Si un tramo no pasa, la obra vuelve al contratista y el ERP no paga ese tramo.

Después se **documenta**. Lo construido casi nunca es idéntico a lo diseñado: un poste estaba podrido y la ruta cambió, una caja se movió media cuadra. El plano final, el **as-built** («tal como se construyó»), es el paso 8: del FSM al GIS. El GIS cambia el estado de cada objeto de **proyectado** a **construido** y corrige lo que se movió.

Recién entonces llega el paso 9, el que convierte la planta en algo vendible: **del GIS al inventario**. El inventario de red no guarda cables ni postes; guarda **recursos asignables**: cada caja con sus puertos libres u ocupados, cada splitter con el puerto PON que lo alimenta y cada puerto PON con su capacidad. Ahí la casa 214, por ejemplo, queda asociada al puerto 6 de la `NAP-ACA-14`, que cuelga del puerto `0/5/3` de la `OLT-NORTE-1`. Sin esa cadena, cuando Carmen Díaz pida fibra en el capítulo siguiente, la factibilidad no podrá contestar.

*Diagrama: **Los estados de una zona y quién cambia cada uno.** Una línea de izquierda a derecha con los ocho estados de Las Acacias: con demanda, elegida, diseñada (proyectada en el GIS), en obra, construida y certificada, documentada (as-built en el GIS), con recursos en el inventario y alta técnica, y liberada a ventas. Debajo de cada flecha, el sistema que hace el cambio y el dato que lo dispara, con el color de su capa. Arriba, en gris, lo que un cliente que pregunta «¿hay fibra en mi casa?» recibe en cada estado: «no» hasta el último, aunque la fibra ya esté en el poste desde el cuarto.* ([ver el diagrama](https://aaramirez.github.io/arquitectura-de-sistemas-telco/12-construir-una-zona-nueva.html#12-diagrama-4))

## Dar de alta la zona: la OLT en el gestor, los pools en el IPAM, el NMS que la vigila y el catálogo que la ofrece

Con el inventario cargado, la zona existe para los sistemas de planta, pero la red todavía no está lista para conectar a nadie. Faltan cuatro altas técnicas, los pasos 10 a 14 del flujo:

1. **La OLT en el gestor de OLT** (pasos 10 y 11). El inventario le pasa al gestor de OLT la tarjeta 5 de la `OLT-NORTE-1` con sus ocho puertos GPON, y el gestor los configura en el equipo: los perfiles de línea, las VLAN del barrio (100 para Internet, 30 para voz, 50 para gestión y 40 para la televisión) y la plantilla con que va a autorizar cada ONT nueva. El curso de [Gestores de OLT](https://aaramirez.github.io/gestores-de-olt/temario.html) muestra ese trabajo por dentro.
2. **Las direcciones en el IPAM y el BNG** (paso 12). El IPAM, dueño de las direcciones, asigna al barrio el pool `100.64.12.0/22`, unas mil direcciones para las 512 casas con holgura para crecer, y lo deja configurado en el `BNG-NORTE-1` y su respaldo, el `BNG-NORTE-2`. Sin ese pool, la ONT de la primera clienta se conectaría y no recibiría dirección.
3. **La vigilancia en el NMS** (paso 13). El NMS empieza a vigilar la tarjeta 5 y sus puertos: alarmas, potencias y disponibilidad. Una zona que se vende sin estar vigilada es una zona donde la primera falla la descubre el cliente.
4. **La oferta en el catálogo** (paso 14). El catálogo agrega Las Acacias a la cobertura comercial de los planes Hogar 200, Hogar 500 y Hogar 1000, con y sin voz, y le pasa esa regla a la factibilidad. El catálogo decide qué se vende en una zona; la red decide si se puede entregar.

*Diagrama: **¿Quién tiene que conocer Las Acacias?** Una matriz con los nueve datos de la zona en las filas (demanda por dirección, diseño de la planta, materiales y costo, órdenes de obra, cajas y puertos asignables, puertos PON configurados, pool de direcciones, vigilancia y planes ofrecidos) y los sistemas en las columnas, con el color de su capa. La estrella (★) marca al dueño de cada dato, el único que lo crea y lo corrige; el rombo (◇), a los que lo consultan. Cada fila tiene una sola estrella. La columna de la factibilidad no tiene ninguna: no es dueña de nada, consulta cuatro datos y responde con ellos.* ([ver el diagrama](https://aaramirez.github.io/arquitectura-de-sistemas-telco/12-construir-una-zona-nueva.html#12-diagrama-5))

Fíjate en el orden. No se puede configurar la tarjeta antes de que el inventario la tenga, ni ofrecer los planes antes de que la red esté lista. Pero los pasos 12 y 13 no dependen uno del otro: el IPAM puede preparar el pool mientras el gestor configura la OLT. En la práctica, una zona bien llevada tiene una **lista de verificación** con las altas técnicas y un dueño por renglón, y la zona no se libera hasta que todas están en verde.

### Práctica (en el navegador): Dibuja el flujo «zona nueva» en Mermaid

Escribe tú mismo el diagrama de secuencia de este capítulo con Mermaid, un lenguaje de texto que se convierte en diagrama. Solo necesitas el navegador.

1. Abre [mermaid.live](https://mermaid.live), borra el ejemplo del editor de la izquierda y pega este texto:

```
sequenceDiagram
    participant CRM
    participant Lago as Lago de datos
    participant BI as BI e IA
    participant GIS
    participant ERP
    participant FSM
    participant Tec as Técnico
    participant Inv as Inventario
    participant GO as Gestor de OLT
    participant OLT as OLT-NORTE-1
    participant IPAM
    participant BNG as BNG-NORTE-1/2
    participant NMS
    participant Cat as Catálogo
    participant Fac as Factibilidad
    participant CC as Centro de contacto
    CRM--)Lago: 1. prospectos sin cobertura (lote)
    Lago--)BI: 2. demanda por barrio (lote)
    BI->>GIS: 3. zona elegida: Las Acacias (512 casas)
    GIS->>ERP: 4. lista de materiales
    ERP->>FSM: 5. obra contratada
    FSM->>Tec: 6. construir troncal, armario y cajas
    Tec->>FSM: 7. mediciones y planos de lo construido
    FSM->>GIS: 8. planta como construida
    GIS->>Inv: 9. cajas, splitters y puertos vendibles
    Inv->>GO: 10. tarjeta 5: 8 puertos GPON
    GO->>OLT: 11. configurar los 8 puertos
    IPAM->>BNG: 12. pool 100.64.12.0/22
    NMS->>OLT: 13. vigilar la tarjeta 5
    Cat->>Fac: 14. planes en Las Acacias
    Fac-->>CRM: 15. zona liberada (evento)
    CRM--)CC: 16. campaña a los interesados (lote)
```

2. Compara el dibujo con la figura del flujo completo de este capítulo.
3. Mueve la línea `participant IPAM` justo debajo de `participant GO as Gestor de OLT` y mira cómo cambian las flechas.
4. Agrega, después del paso 9, una nota con `Note over GIS,Inv: la zona ya es vendible para el inventario` y un paso nuevo que falte, por ejemplo la carga del pool en el inventario lógico.

**Qué observar:** Mermaid dibuja `->>` como línea continua y `--)` o `-->>` como línea punteada, igual que las API y los eventos del curso, pero no distingue un lote de un evento: por eso el texto de las flechas 1, 2 y 16 lo dice entre paréntesis. Fíjate también en que el orden de los `participant` cambia el largo de las flechas sin cambiar el flujo: un buen diagrama pone juntos a los sistemas que más se hablan.

## Liberar a ventas: la factibilidad en verde y la campaña a los interesados

El paso 15 es el que Fernando estaba esperando: la factibilidad publica en el bus el evento **zona liberada**, y desde ese momento cualquier consulta de una dirección de Las Acacias responde «sí». La factibilidad no es dueña de ningún dato de la zona. Lo que hace es **combinar** cuatro respuestas: el GIS dice qué caja atiende esa dirección, el inventario dice si la caja tiene un puerto libre, el gestor de OLT y el NMS dicen que el puerto PON está en servicio, y el catálogo dice qué planes se venden ahí. Si las cuatro dicen que sí, la casa es **conectable**.

Esa palabra importa. «Cómo funciona un telco» separa tres números que en las reuniones se confunden:

- **Casas pasadas** (*homes passed*): la red pasa por la cuadra. Las Acacias tiene 512 desde que termina la obra.
- **Casas conectables** (*serviceable homes*): además hay un puerto libre a distancia de acometida, la potencia certificada está en rango y la dirección está en los sistemas. Solo estas se pueden vender.
- **Casas conectadas** (*homes connected*): ya tienen un cliente con servicio activo. En Las Acacias, la meta es el 40 % el primer año, unas 205.

*Diagrama: **Pasadas, conectables y conectadas: el mismo barrio contado por tres sistemas.** Tres barras horizontales con las 512 casas de Las Acacias. La primera, las casas pasadas, la cuenta el GIS cuando la planta está construida. La segunda, las conectables, la responde la factibilidad combinando el GIS, el inventario, el gestor de OLT y el catálogo, y solo se llena cuando la zona está liberada. La tercera, las conectadas, la saben el inventario (recursos asignados) y la facturación (servicios que se cobran): 205 al cabo del primer año. Debajo de cada barra, el área que mira ese número y la pregunta que responde.* ([ver el diagrama](https://aaramirez.github.io/arquitectura-de-sistemas-telco/12-construir-una-zona-nueva.html#12-diagrama-6))

El paso 16 cierra el círculo. El CRM toma a los prospectos que esperaban (los mismos que en el paso 1 se registraron sin cobertura) y los pasa en un lote a Contacto Uno para una campaña: «ya hay fibra en su casa». Es la venta más barata que tiene un operador: el cliente ya la pidió. Si el CRM no guardó esos prospectos con su dirección normalizada y su permiso de contacto, esa venta se pierde.

## Dónde se rompe: la obra sin documentar, la zona que nadie libera y los prospectos que nadie llama

Un flujo de punta a punta se entiende de verdad cuando se mira dónde se corta. La zona nueva tiene tres cortes clásicos, y los tres pasan en una frontera entre sistemas, no dentro de uno.

**La obra sin documentar.** El contratista terminó, el ERP pagó, pero el as-built nunca llegó al GIS (se corta el paso 8). La red existe en la calle y no en los sistemas: el inventario no tiene cajas, la factibilidad dice «no» y los vendedores ven a los vecinos con la fibra en el poste. Meses después, cuando alguien carga el plano a las apuradas, lo hace a partir del diseño y no de lo construido, y aparecen cajas que no están donde dice el mapa. Lo que evita este corte es una regla de integración: **el ERP no paga el último tramo de la obra hasta que el FSM confirma que el GIS recibió el as-built**.

**La zona que nadie libera.** Todas las altas técnicas están hechas, pero nadie dispara la liberación (se corta el paso 15). Pasa cuando la liberación es una tarea manual que depende de que alguien revise una planilla. La zona queda semanas en un limbo caro: la inversión está hecha y no genera ingresos. Lo que la evita es convertir la lista de verificación en un estado del sistema: la factibilidad libera sola cuando todos los renglones están en verde, y avisa si uno lleva días en rojo.

**Los prospectos que nadie llama.** La zona se liberó, pero el CRM nunca recibió el aviso, o lo recibió y nadie armó la campaña (se corta el paso 16). Los que pidieron fibra hace seis meses se enteran por un volante del competidor. Lo que lo evita es que el evento «zona liberada» tenga un suscriptor con dueño: alguien de ventas que responde por esa lista.

*Diagrama: **Tres cortes en la zona nueva, antes y después.** Tres filas, una por corte. A la izquierda, el corte: el paso que no ocurre marcado con una cruz sobre el flujo (el as-built que no llega al GIS, el evento de zona liberada que nadie dispara y el lote de campaña que no sale del CRM) y lo que ve cada área: finanzas ve la obra pagada, ventas ve la factibilidad en rojo, el cliente ve la fibra en el poste. A la derecha, la regla que lo evita, sobre la misma frontera: el pago atado al as-built, la liberación automática con su lista de verificación y el suscriptor con dueño.* ([ver el diagrama](https://aaramirez.github.io/arquitectura-de-sistemas-telco/12-construir-una-zona-nueva.html#12-diagrama-7))

Ahora arma tú el diagrama. Tienes los datos que cruzan cada flecha; falta saber quién se los pasa a quién.

> **Laboratorio interactivo: Arma el diagrama de secuencia**
>
> Para cada paso de la zona nueva, elige qué sistema envía el dato y cuál lo recibe, entre el CRM, el GIS, el ERP, el FSM, el inventario, el gestor de OLT, el catálogo y los demás. Tu diagrama se dibuja a la izquierda. Aprieta «Comparar» para ver la versión resuelta del flujo y cuántas flechas acertaste.
>
> Los pasos 2, 12 y 13 ya están puestos. Completa los demás: en cada fila, quién envía el dato y quién lo recibe.
>
> Se usa en la página: https://aaramirez.github.io/arquitectura-de-sistemas-telco/12-construir-una-zona-nueva.html#12-lab-2

> **Un caso real.** Un operador FTTH de la región que crecía barrio por barrio tenía siempre el mismo síntoma: entre el fin de la obra y la primera venta pasaban varias semanas. Cuando dibujó el flujo por sistemas, encontró que la obra se daba por terminada en el sistema de compras, pero la carga de lo construido en el mapa dependía de una sola persona que la hacía cuando podía. Movió la carga del as-built a la app de las cuadrillas, ató el último pago al contratista a esa carga y puso un tablero con el estado de cada zona. El tiempo entre obra y venta bajó a días, y lo primero que se vendió fue la lista de prospectos en espera.

> **En la práctica.** Si trabajas en ventas, la pregunta útil no es «¿cuándo termina la obra?» sino «¿cuándo se libera la zona?»: son fechas distintas. Si trabajas en finanzas, una obra pagada sin as-built en el GIS es un activo que todavía no puede generar ingresos. Si trabajas en sistemas, cada renglón de la lista de verificación de una zona es una integración: si hoy es una planilla, ahí hay un flujo para automatizar. Y si trabajas en atención, registrar bien al prospecto sin cobertura, con su dirección normalizada, es lo que hace que meses después alguien lo llame.

## ¿Qué sistema lo hace?

Las funciones de este capítulo, del catálogo común del curso. La estrella (★) es el dueño y el rombo (◇), quien consulta.

| Función | ★ Dueño | ◇ Consultan |
|---|---|---|
| Registrar demanda sin cobertura | CRM | Factibilidad, BI e IA |
| Elegir el próximo barrio a construir | BI e IA | CRM, lago de datos, GIS |
| Diseñar la red de un barrio | GIS | ERP |
| Comprar los materiales de la obra | ERP | GIS |
| Controlar la obra del contratista | FSM | ERP, GIS |
| Liberar una zona a ventas | Factibilidad | Catálogo, CRM, inventario |

### Pruébate

- **La obra de Las Acacias terminó y el contratista ya cobró. ¿Por qué la factibilidad todavía responde «no» a una casa del barrio?**
  Respuesta: Porque la factibilidad no mira la calle sino los sistemas: hasta que el as-built llega al GIS, el inventario no tiene las cajas y los puertos, el gestor de OLT no configuró la tarjeta y el catálogo no ofrece los planes, la casa no es conectable.
- **¿Por qué los pasos del CRM al lago y del lago al BI son lotes y no eventos?**
  Respuesta: Porque nadie tiene que reaccionar en el segundo a un prospecto nuevo sin cobertura: la decisión de construir se toma con la demanda acumulada, y para eso basta un archivo nocturno, más barato que un evento.
- **¿Quién es dueño del diseño de la red y quién del costo de la obra?**
  Respuesta: El GIS es dueño del diseño (dónde va cada cable, caja y splitter); el ERP, de las compras, la bodega y el costo. Ninguno copia el dato del otro.
- **¿Qué diferencia hay entre una casa pasada y una conectable?**
  Respuesta: La pasada tiene la red en la cuadra; la conectable, además, tiene un puerto libre a distancia de acometida, potencia certificada y la dirección en los sistemas. Solo la conectable se puede vender.
- **¿Qué dos altas técnicas de la zona pueden hacerse al mismo tiempo, y cuál tiene que esperar a las demás?**
  Respuesta: El pool de direcciones en el IPAM y el BNG y la vigilancia en el NMS no dependen uno del otro. La oferta en el catálogo y la liberación esperan a que la red esté lista.
- **¿Qué regla evita la obra sin documentar?**
  Respuesta: Atar el último pago al contratista (en el ERP) a la confirmación de que el as-built llegó al GIS (por el FSM).

### Para investigar

*Estas preguntas no se responden en el capítulo: búscalas por tu cuenta.*

1. ¿Qué es la normalización de direcciones y qué estándares usan los servicios postales para escribir una dirección de una sola forma?
   Pista: busca «normalización de direcciones postales» y «UPU S42».
2. ¿Qué formatos de archivo usan los GIS para intercambiar planta (como GeoJSON o shapefile) y qué guarda cada uno?
   Pista: busca «GeoJSON [RFC 7946](https://www.rfc-editor.org/rfc/rfc7946)».
3. ¿Qué es un reflectómetro óptico (OTDR) por dentro y cómo calcula a qué distancia está un empalme?
   Pista: busca «OTDR retrodispersión de Rayleigh».
4. ¿Cómo se calcula el costo por casa pasada y qué indicadores usa un operador para decidir si un barrio es rentable?
   Pista: busca «cost per home passed FTTH Council».
5. ¿Qué diferencia hay entre un almacén de datos (*data warehouse*) y un lago de datos (*data lake*)?
   Pista: busca «data warehouse vs data lake».

### Para saber más

- [Construir la red, capítulo 39 de Cómo funciona un telco](https://aaramirez.github.io/telco/39-construir-la-red.html) · lectura
- [Factibilidad, reserva y asignación de recursos, del curso de OSS](https://aaramirez.github.io/oss/05-factibilidad-y-asignacion.html) · lectura
- [Inventario físico, del curso de OSS](https://aaramirez.github.io/oss/03-inventario-fisico.html) · lectura
- [Diagramas de secuencia en Mermaid (inglés)](https://mermaid.js.org/syntax/sequenceDiagram.html) · referencia
- [El modelo C4 para diagramas de arquitectura (inglés)](https://c4model.com) · referencia

Lo que te llevas de este capítulo cabe en una frase: **una zona está lista para vender cuando todos los sistemas la conocen, no cuando la fibra llega al poste.**

---

# De prospecto a cobro: el alta de punta a punta

*Carmen Díaz contrata por la web un miércoles a la noche, navega el viernes y su primera factura se cobra sola dos semanas después. Entre esos momentos hay treinta y tres mensajes entre veinticuatro sistemas, personas y equipos. Este capítulo los sigue uno por uno, con el estado del pedido en cada paso, y muestra dónde se queda a medias un alta.*

> Versión en Markdown de la página, para leerla con un asistente de IA. Los laboratorios y diagramas interactivos están en https://aaramirez.github.io/arquitectura-de-sistemas-telco/13-de-prospecto-a-cobro.html.

A mediados de noviembre, Carmen Díaz dejó su correo en la web de Fibra Ejemplo: «Avísame cuando pueda contratar». El miércoles 3 de diciembre a la noche vuelve a la web desde su casa, la 214 de Las Acacias. Escribe su dirección, elige «Hogar 500 + Voz» (US$52 al mes, US$39 los tres primeros con la promoción web de diciembre), escribe el código que le llega al celular y a las 20:04 pulsa «Contratar». El viernes a las 10:40 llega Jorge, el técnico; a las 10:58 cierra la instalación y a las 11:05 Carmen navega. El lunes 8 le llega su primera factura, y el martes 23 se cobra sola, con el débito automático de su tarjeta.

Para Fibra Ejemplo fueron treinta y tres mensajes entre veinticuatro sistemas, personas y equipos, y un pedido que pasó por catorce estados. Ese recorrido tiene dos nombres en la industria. El más largo es ***lead-to-cash*** (del prospecto al cobro): todo, del primer contacto al dinero en la cuenta. Adentro tiene otro, ***order-to-activate*** (del pedido a la activación): la parte técnica, del pedido firmado al servicio funcionando. Los dos son procesos de punta a punta del mapa de procesos del TM Forum.

Fernando, el gerente de tecnología, le pidió a Silvana Ocampo una sola página que explique el alta a finanzas, a atención y a red. Este capítulo es esa página, desplegada.

## El recorrido en una página: prospecto, factibilidad, oferta, contrato, pedido, instalación, activación, factura y pago

> **Imagínalo así.** Piensa en comprar un mueble a medida. La tienda anota tus datos, mide si cabe en tu casa, te muestra modelos y precios, firmas, el taller lo fabrica, un transportista te lo lleva y lo arma, y a fin de mes te llega la cuota de la tarjeta. Cada etapa la hace alguien distinto, y la tienda tiene que saber en qué etapa está tu pedido cuando llamas.

El alta de Carmen tiene nueve etapas, y cada una tiene un sistema que la lleva:

1. **Prospecto**: la **web** recibe el correo de Carmen y el **CRM** (*Customer Relationship Management*, gestión de la relación con el cliente) la registra.
2. **Factibilidad**: la **factibilidad** pregunta al **GIS** (*Geographic Information System*, el mapa de la planta) qué caja atiende la casa y al **inventario** si hay un puerto libre.
3. **Oferta**: el **catálogo** dice qué se vende en esa dirección y con qué promoción.
4. **Contrato y pedido**: el CRM valida a Carmen con el sistema de **identidad** y llega el **pedido comercial** `PC-48213`.
5. **Orden**: el **gestor de órdenes** crea la orden de servicio `OS-77120` y el **orquestador** reserva los recursos.
6. **Instalación**: el **FSM** (*Field Service Management*, gestión del servicio en campo) agenda la visita y Jorge instala.
7. **Activación**: el gestor de OLT, RADIUS y el ACS configuran la red, y el BNG abre la sesión.
8. **Factura**: la **facturación** abre la cuenta y emite la primera factura con prorrateo.
9. **Pago**: **pagos y cobranza** cobra el débito automático y lo concilia con el ERP.

*Diagrama: **El alta de Carmen en una página.** Nueve columnas de izquierda a derecha, una por etapa: prospecto, factibilidad, oferta, contrato y pedido, orden, instalación, activación, factura y pago. Debajo de cada etapa, los sistemas que actúan en ella con el color de su capa, y el estado en que queda el pedido. Arriba, la línea de tiempo del calendario: mediados de noviembre (el correo en la web), miércoles 3 a las 20:04 (el contrato), viernes 5 a las 10:58 (la instalación), viernes 5 a las 11:05 (el servicio activo), lunes 8 (la factura) y martes 23 (el débito). Las tres esperas largas, la cita, el cierre del ciclo y el vencimiento, están marcadas en gris: ningún sistema puede acortarlas.* ([ver el diagrama](https://aaramirez.github.io/arquitectura-de-sistemas-telco/13-de-prospecto-a-cobro.html#13-diagrama-1))

Recórrelo en el mapa. Mira, además del dato de cada flecha, el estado del pedido: es lo que ve Lucía, en Contacto Uno, si Carmen llama a preguntar. Y llama: el jueves 4, para confirmar la visita, y Lucía le lee en su pantalla «instalación agendada, viernes de 9 a 12».

> **Laboratorio interactivo: El mapa de Fibra Ejemplo, flujo «alta»**
>
> Sigue el pedido de Carmen sistema por sistema con «Siguiente» o «Reproducir». En cada paso mira el dato que cruza la flecha, si es una pregunta (API), un aviso (evento) o un lote, y el estado del pedido en ese momento. Cambia una flecha entre API y evento con el botón de tipo y piensa qué cambiaría.
>
> Se usa en la página: https://aaramirez.github.io/arquitectura-de-sistemas-telco/13-de-prospecto-a-cobro.html#13-lab-1

## Del prospecto al pedido: la web, el CRM, la factibilidad, el catálogo y la validación

Los primeros once pasos ocurren en dos momentos: un formulario en noviembre y unos minutos la noche del 3 de diciembre. Casi todos son **preguntas que esperan respuesta**: flechas continuas, API.

En noviembre, Carmen deja su correo en la web (paso 1). La web no le habla directo a ningún sistema: todo lo que piden los canales pasa por la **pasarela de APIs**, la puerta única del capítulo [Por dónde entra el cliente](https://aaramirez.github.io/arquitectura-de-sistemas-telco/03-canales-y-crm.html) (paso 2), que lo lleva al CRM. Carmen queda registrada como **prospecto** (*lead*) (paso 3).

El 3 de diciembre, Carmen escribe su dirección (paso 4) y la pasarela pregunta a la factibilidad si hay cobertura en la dirección normalizada de la casa 214 (paso 5). La factibilidad no es dueña de nada: le pregunta al GIS qué caja atiende esa casa, la `NAP-ACA-14` (paso 6), y al inventario si esa caja tiene un puerto libre. El inventario confirma el puerto 6, que llega al puerto PON `0/5/3`, y lo **reserva** por unas horas (paso 7). Así, si Andrés vende en la tienda, en ese mismo minuto, la casa 219 de la misma manzana, no le prometen el mismo puerto.

Con la factibilidad en verde, la pasarela pide al catálogo las ofertas para esa dirección (paso 8): Hogar 200, 500 y 1000, con o sin voz, y la promoción web de diciembre. Carmen elige Hogar 500 + Voz y llena sus datos: documento, correo y celular (paso 9). El CRM busca si ya la conoce: el diseño es que encuentre el prospecto de noviembre por el correo y lo convierta en la clienta 48214, con la cuenta de facturación `CF-48214`, en lugar de abrir una ficha nueva. Ese reconocimiento depende de que el correo coincida letra por letra; el curso de BSS cuenta en [El CRM](https://aaramirez.github.io/bss/03-crm.html) qué pasó con Carmen cuando no coincidió. Después viene la **validación de identidad**: el CRM pide al sistema de identidad que mande un código al celular de Carmen, ella lo escribe y queda creado su usuario de la web y la app (paso 10).

El CRM también hace una **evaluación de crédito** (*credit check*): consulta un buró externo, que no está en el mapa, y le pide a la facturación la historia de pagos de Carmen, vacía para una clienta nueva. Por eso no es un paso aparte. Carmen sale en riesgo bajo.

A las 20:04 Carmen acepta el contrato y pulsa «Contratar», y la pasarela crea el pedido comercial `PC-48213` (paso 11), que queda aceptado a las 20:05. Desde aquí el dueño del alta es el pedido, no el CRM: el CRM sigue mostrando a Carmen y su historia, pero quien sabe en qué estado está lo que compró es el pedido.

*Diagrama: **El alta de Carmen, primera parte: del prospecto a los recursos (pasos 1 a 15).** Participantes: la clienta, la web, la pasarela de APIs, el CRM, identidad, la factibilidad, el GIS, el inventario, el catálogo, el pedido, el gestor de órdenes, el orquestador y el IPAM. A la derecha, cuatro fases: prospecto (1 a 3, en noviembre), factibilidad (4 a 7, con la reserva del puerto 6 de `NAP-ACA-14`), oferta, validación y pedido (8 a 11, con `PC-48213` a las 20:04) y orden y recursos (12 a 15: `pedido.creado`, la orden `OS-77120`, el puerto `0/5/3` y la IP `100.64.12.142`). La única flecha discontinua es la 12: el pedido avisa por el bus, no llama a nadie.* ([ver el diagrama](https://aaramirez.github.io/arquitectura-de-sistemas-telco/13-de-prospecto-a-cobro.html#13-diagrama-2))

## Del pedido a la orden de servicio: descomponer el plan en servicios y recursos y reservar el puerto

El paso 12 es el primer **evento** del alta: el pedido publica `pedido.creado` y el gestor de órdenes, que está suscrito, lo recibe. El pedido no sabe quién lo escucha, y no le importa. El capítulo [APIs, eventos y buses](https://aaramirez.github.io/arquitectura-de-sistemas-telco/09-apis-eventos-y-buses.html) explica por qué esa frontera es un evento.

El gestor de órdenes hace la traducción más importante del alta: del **producto** que compró Carmen a los **servicios** que hay que entregar y a los **recursos** que esos servicios usan. Es la línea entre negocio y operación que el curso de OSS explica en [Producto, servicio y recurso](https://aaramirez.github.io/oss/02-producto-servicio-recurso.html).

*Diagrama: **Hogar 500 + Voz, descompuesto.** Tres niveles de arriba abajo. Arriba, el producto, del catálogo: «Hogar 500 + Voz», con su precio. En el medio, los dos servicios de la orden `OS-77120`: el acceso `acceso-500-250` (Internet de 500/250 Mbps) y el perfil de la casa `hogar-500-voz` (Wi-Fi y telefonía). Abajo, los recursos que el orquestador reserva o asigna, cada uno con su sistema dueño: el puerto 6 de `NAP-ACA-14` y la posición ONT 5 del puerto `0/5/3` (inventario), la IP `100.64.12.142` (IPAM), la cuenta `OLT-NORTE-1 xpon 0/5/3:5` con `PLAN-500` (RADIUS), la ONT `EJMP0002D214` (gestor de OLT y ACS) y la línea `(02) 555-0148`. A la derecha de cada recurso, su compensación: lo que hay que hacer para deshacerlo si el alta falla.* ([ver el diagrama](https://aaramirez.github.io/arquitectura-de-sistemas-telco/13-de-prospecto-a-cobro.html#13-diagrama-3))

El gestor de órdenes crea la orden de servicio `OS-77120` con sus dos servicios y le pasa la parte técnica al orquestador (paso 13). El orquestador confirma con el inventario la reserva del puerto `0/5/3` y la posición de la ONT 5 (paso 14), y le pide al **IPAM** (*IP Address Management*, gestión de direcciones IP) que anote la dirección de la línea, `100.64.12.142`, del pool de Las Acacias (paso 15).

Fíjate en la columna de la derecha de la figura: cada recurso tiene su **compensación**. Si el alta falla más adelante, el orquestador tiene que deshacer lo que ya hizo, en orden inverso: liberar la IP, liberar el puerto. Esa lista de pasos con su deshacer es una **saga**, la idea del capítulo [Orquestación y sagas](https://aaramirez.github.io/arquitectura-de-sistemas-telco/10-orquestacion-y-sagas.html).

## *Order-to-activate*: la cita y el técnico en el FSM, la ONT autorizada, el ACS que la configura y la sesión en RADIUS y el BNG

Con los recursos apartados, el gestor de órdenes le pide al FSM la visita (paso 16). El FSM es dueño de la agenda: encuentra la primera ventana libre, el viernes 5 de 9:00 a 12:00, y se la asigna a Jorge, que la recibe en la app (paso 17). Aquí el alta se detiene un día y medio, y ningún sistema puede acortar esa espera: depende de una persona y de un calendario.

El viernes, Jorge llega a las 10:40, instala la ONT y a las 10:58 cierra la visita en la app con lo que el resto necesita saber: la serie `EJMP0002D214`, la potencia de −21,4 dBm (dentro del rango de una ONT clase B+, de −8 a −27 dBm) y las fotos (paso 18). El FSM avisa con un evento que la visita terminó (paso 19).

Entonces arranca la activación, en el orden que fija la orden: **primero la OLT; después, a la vez, RADIUS y el ACS; al final, la verificación**.

1. El orquestador le pide al gestor de OLT que autorice la ONT `EJMP0002D214` en la posición `0/5/3/5` con el perfil `acceso-500-250` (paso 20), y el gestor configura la `OLT-NORTE-1` (paso 21). Sin la OLT no hay luz útil, así que lo demás espera.
2. A la vez, el orquestador crea en **RADIUS** (*Remote Authentication Dial-In User Service*, el servidor que autentica y autoriza cada línea) la cuenta `OLT-NORTE-1 xpon 0/5/3:5` con `PLAN-500` (paso 22) y le pide al **ACS** (*Auto Configuration Server*, servidor de autoconfiguración) el perfil `hogar-500-voz` (paso 23), que el ACS aplica a la ONT de Carmen: el Wi-Fi y la línea `(02) 555-0148` (paso 24).
3. La ONT se conecta. El **BNG** (*Broadband Network Gateway*, la puerta de banda ancha) le pregunta a RADIUS si esa línea puede entrar y con qué plan, y RADIUS responde `PLAN-500` con la IP `100.64.12.142` (paso 25). La sesión está abierta.

*Diagrama: **El alta de Carmen, segunda parte: de la cita a la sesión (pasos 16 a 25).** Participantes: el gestor de órdenes, el FSM, el técnico, el orquestador, el gestor de OLT, la OLT-NORTE-1, RADIUS, el ACS, la ONT y el BNG. A la derecha, las fases: cita y visita (16 a 19, con la serie `EJMP0002D214` y −21,4 dBm que carga Jorge y el evento de visita terminada), primero la OLT (20 y 21), después RADIUS y el ACS (22 a 24) y la sesión (25: el BNG pregunta a RADIUS y recibe `PLAN-500` y la IP). Entre el paso 17 y el 18 pasa un día y medio: la espera de la cita.* ([ver el diagrama](https://aaramirez.github.io/arquitectura-de-sistemas-telco/13-de-prospecto-a-cobro.html#13-diagrama-4))

El capítulo [Una instalación sin tocar nada](https://aaramirez.github.io/telco/40-una-instalacion-sin-tocar-nada.html) de «Cómo funciona un telco» cuenta esta misma parte desde la red: la OLT que reconoce la ONT, la ONT que encuentra al ACS, la sesión que se abre. Aquí importa la arquitectura que lo hace posible.

Ahora prueba qué pasa cuando un sistema no está.

> **Laboratorio interactivo: Diagrama de secuencia en vivo**
>
> Elige qué sistema se cae durante el alta (el FSM, el ACS o la facturación) y mira el diagrama de secuencia de los 33 pasos: qué pasos ocurren, cuál se corta, cuáles quedan en cola esperando que el sistema vuelva y cuáles no llegan a ocurrir. La lectura dice en qué estado queda el pedido y qué compensaciones hacen falta para deshacer lo que ya se hizo.
>
> Se usa en la página: https://aaramirez.github.io/arquitectura-de-sistemas-telco/13-de-prospecto-a-cobro.html#13-lab-2

## Cerrar el alta: confirmar en el inventario, avisar al pedido y abrir la facturación con la fecha correcta

La sesión abierta no cierra el alta: falta que todos los que tienen que saberlo **lo sepan**, y esa parte es toda de eventos.

El orquestador verifica que la sesión está arriba y da la orden por cumplida (paso 26); en el inventario, los recursos pasan de reservados a asignados. El gestor de órdenes publica `servicio.activado` (paso 27) y el pedido lo escucha. Son las 11:05. El pedido hace dos cosas, también con eventos: abre la facturación con **la fecha de activación** (paso 28) y le avisa al CRM que el pedido `PC-48213` está completado (paso 29), para que la historia de Carmen lo muestre.

*Diagrama: **Los catorce estados del pedido de Carmen.** Una línea con los estados en el orden en que los recorre, del flujo de Fibra Ejemplo: prospecto, factible, oferta aceptada, pedido registrado, pedido en curso, instalación agendada, instalando, activando, verificando, activo, pedido completado, facturación abierta, facturado y cobrado. Cada estado tiene el color del sistema que lo cambia (el CRM, la factibilidad, el pedido, el FSM, el orquestador, la facturación y pagos) y, debajo, el número del paso que lo dispara. Una llave marca los estados de *order-to-activate*, de pedido registrado a activo, dentro del arco más largo de *lead-to-cash*.* ([ver el diagrama](https://aaramirez.github.io/arquitectura-de-sistemas-telco/13-de-prospecto-a-cobro.html#13-diagrama-5))

Fíjate en el orden de los dos últimos eventos y en el dato que lleva el 28: no «el pedido se completó», sino «Hogar 500 + Voz desde el día de activación». La facturación necesita la fecha en que el servicio empezó a funcionar, no la del contrato ni la del pedido. Si factura desde el contrato, cobra a Carmen dos días de un servicio que no tenía; si factura desde el día en que le llega el evento y el evento llegó tarde, regala días.

*Diagrama: **El alta de Carmen, tercera parte: del cierre al cobro (pasos 26 a 33).** Participantes: el orquestador, el gestor de órdenes, el pedido, la facturación, el CRM, la clienta, pagos y cobranza y el ERP. A la derecha, dos fases. Cerrar (26 a 29): cuatro eventos en cadena, la orden verificada, `servicio.activado`, la facturación abierta desde el día de activación y el pedido completado en el CRM. Cobrar (30 a 33): el lote del ciclo que emite la primera factura, `FAC-0104821`, el lote de débitos automáticos del vencimiento, el evento `pago.recibido` a la facturación y el lote nocturno de conciliación al ERP.* ([ver el diagrama](https://aaramirez.github.io/arquitectura-de-sistemas-telco/13-de-prospecto-a-cobro.html#13-diagrama-6))

## Del alta al cobro: primer ciclo, prorrateo, factura, pago y conciliación

La facturación de Fibra Ejemplo trabaja por **ciclos** (*billing cycles*), con cortes los días 1, 8, 15 y 22; la factura vence quince días después. Carmen está en el ciclo del 8, y su servicio quedó activo el viernes 5. Su primera factura, la `FAC-0104821` del lunes 8 de diciembre, cobra dos cosas: los 3 días del 5 al 7, de un ciclo de 30, que es el **prorrateo** (*proration*: US$5,20 de los US$52 del mes), y el período del 8 de diciembre al 7 de enero, por adelantado (US$52,00). Con la promoción web del 25 % (−US$14,30) y la instalación, que se cobra y se bonifica (US$40,00 y −US$40,00), el total es US$42,90, con el impuesto incluido. La factura sale en un lote (paso 30), junto con las de todo el ciclo: no hay un evento por factura, porque nadie necesita reaccionar a cada una en el segundo.

Carmen eligió el **débito automático** con su tarjeta. El martes 23, día del vencimiento, la facturación pasa a pagos el lote de los débitos del día (paso 31). Pagos cobra con la pasarela de pagos y publica `pago.recibido` (paso 32), y la facturación deja el saldo en cero. La noche siguiente, pagos pasa al **ERP** (*Enterprise Resource Planning*, planificación de recursos de la empresa) la **conciliación** (paso 33): compara lo cobrado con lo que el banco dice que entró y lo registra como asiento contable. Ahí termina *lead-to-cash*, el 24: el dinero está en la cuenta y en los libros.

*Diagrama: **¿Desde cuándo se cobra?** Una línea de tiempo del 1 de diciembre al 10 de enero. Marcas: miércoles 3 (contrato), viernes 5 (activación), lunes 8 (cierre del ciclo y primera factura) y martes 23 (vencimiento y débito). Una barra cubre del 5 al 7: los 3 días que se prorratean; otra, del 8 de diciembre al 7 de enero: el mes que se cobra por adelantado. Debajo, tres alternativas en gris con su efecto: facturar desde el contrato (2 días cobrados de más), facturar desde la llegada de un evento que se atrasó 2 días (2 días regalados) y un evento que llega después del cierre del 8 (la factura del 8 sale sin Carmen y todo se cobra el 8 de enero, con una explicación).* ([ver el diagrama](https://aaramirez.github.io/arquitectura-de-sistemas-telco/13-de-prospecto-a-cobro.html#13-diagrama-7))

> **Laboratorio interactivo: ¿Desde cuándo se cobra?**
>
> Mueve el día de activación de Carmen en diciembre y cuántos días se atrasa el evento de activación en llegar a la facturación. Mira en qué cierre sale la primera factura (el 8 de diciembre o el 8 de enero), cuántos días prorratea, cuántos se regalan y qué pasa cuando el evento llega después del cierre del 8.
>
> Se usa en la página: https://aaramirez.github.io/arquitectura-de-sistemas-telco/13-de-prospecto-a-cobro.html#13-lab-3

## La instalación sin tocar nada del capítulo 40 de «Cómo funciona un telco», vista desde la arquitectura

El capítulo 40 de «Cómo funciona un telco» cuenta una instalación en la que el técnico conecta la fibra, la luz se pone verde y la casa queda configurada sola, sin que nadie escriba un comando. Eso se llama **aprovisionamiento sin tocar** (*zero-touch provisioning*), y desde la arquitectura descansa en tres decisiones:

- **Todo se prepara antes de la visita.** La orden ya sabe en qué puerto va la ONT, qué IP tendrá, qué plan y qué perfil de la casa (pasos 13 a 15). Cuando Jorge llega, el orquestador solo espera la serie.
- **La serie es el único dato que trae el técnico.** El paso 18 enlaza el mundo físico con el lógico: «esta ONT, en esta casa». Con ella, el gestor de OLT la autoriza y el ACS la reconoce cuando llama por primera vez. Si Jorge escribe mal la serie, todo lo demás falla; por eso la app del FSM la lee con la cámara y el gestor de OLT la compara con la que ve en el puerto.
- **Cada sistema hace su parte y avisa.** Nadie espera en el teléfono a que otro termine: el FSM avisa que la visita terminó, el orquestador, que la orden se cumplió, y el gestor de órdenes, que el servicio está activo. El curso [Gestores de OLT](https://aaramirez.github.io/gestores-de-olt/13-acs-radius-y-bng.html) muestra el alta entre el gestor, el ACS, RADIUS y el BNG desde adentro.

### Práctica (en la terminal): Simula el alta completa con mensajes en el bus local

Ocho programas, uno por sistema (CRM, pedido, orquestador, FSM, activación, facturación, pagos y Carmen), se hablan por el bus de eventos mínimo del curso. Cada uno escucha unos temas y publica otros, y al final un noveno programa lee el registro del bus y dibuja el diagrama de secuencia en Mermaid. Solo necesitas Python 3.8 o más nuevo; no hay nada que instalar.

1. Descarga el [código del curso](https://aaramirez.github.io/arquitectura-de-sistemas-telco/arquitectura-ejemplo.zip), descomprímelo y abre una terminal en la carpeta `cap13`.
2. Corre el alta completa y después la misma con el FSM apagado:

```
# Windows
python demo.py
python demo.py --sin fsm

# macOS y Linux
python3 demo.py
python3 demo.py --sin fsm
```

3. Copia el contenido del archivo `alta.mmd` que dejó la primera corrida en [mermaid.live](https://mermaid.live) y mira el diagrama.
4. Lee el `README.md` de la carpeta y repite el alta a mano, con una terminal por sistema: cierra el FSM antes de empezar, mira con `python ../bus/bus.py estado` que `visita.solicitada` queda pendiente y vuelve a abrirlo.

**Qué observar:** cada sistema solo conoce los temas que escucha y los que publica; el orden del alta sale de esas dependencias (no hay activación sin `visita.terminada`, ni factura sin `pedido.completado`). El resumen del final muestra que el pedido pasa casi todo el tiempo esperando: un día y medio a una persona (la cita) y casi dieciocho días al calendario (el cierre del ciclo y el vencimiento), contra unos minutos de sistemas trabajando. Con el FSM apagado, el alta no se pierde: queda guardada en el bus como un mensaje que nadie leyó, y sigue cuando el FSM vuelve.

## Dónde se rompe: la orden que nunca vuelve al CRM, el servicio activo que no se factura y el cobro antes de instalar

**La orden que nunca vuelve al CRM.** Carmen navega desde el viernes, pero el CRM sigue diciendo «instalación agendada». Se perdió el paso 29 (o el 27, y con él todo el cierre). Días después Carmen llama por otra cosa y Lucía le ofrece reagendar la visita. Lo evita que el CRM no guarde una copia del estado del pedido sino que lo consulte, o que se suscriba a `pedido.completado` con un bus que guarda los mensajes hasta que llegue.

**El servicio activo que no se factura.** La red funciona y nadie cobra: el evento de activación nunca llegó a la facturación (paso 28). Es la **fuga de ingresos** (*revenue leakage*) más común, y nadie se queja. Lo evita una reconciliación periódica entre los servicios activos del inventario y las cuentas abiertas de la facturación, la idea del capítulo [De quién es cada dato](https://aaramirez.github.io/arquitectura-de-sistemas-telco/02-fuente-de-verdad.html).

**El cobro antes de instalar.** El contrario: la facturación abre la cuenta con la fecha del pedido (paso 11) en lugar de la de activación, o la visita se cae y nadie cancela la cuenta. Carmen recibe una factura por un servicio que nunca tuvo, y llama enojada. Lo evita que la facturación solo se abra con el evento del servicio activo, con su fecha, y que la compensación de una orden cancelada incluya avisar a la facturación.

*Diagrama: **Tres cortes en el alta, antes y después.** Primera fila: la orden que nunca vuelve al CRM; el evento del pedido completado no llega y el CRM sigue mostrando la instalación agendada; la regla es que el CRM escuche el evento con un bus que lo guarda, o que consulte el estado al pedido. Segunda fila: el servicio activo que no se factura; el evento del pedido a la facturación se pierde y la red funciona sin cobro; la regla es una reconciliación entre los servicios activos y las cuentas abiertas. Tercera fila: el cobro antes de instalar; la facturación abre la cuenta con la fecha del pedido; la regla es abrirla solo con el evento de servicio activo, con su fecha.* ([ver el diagrama](https://aaramirez.github.io/arquitectura-de-sistemas-telco/13-de-prospecto-a-cobro.html#13-diagrama-8))

> **Un caso real.** Un operador FTTH de la región revisó por primera vez cuántas altas del trimestre estaban activas en la red y no tenían cuenta en la facturación. Encontró un porcentaje pequeño, pero sostenido mes a mes: servicios que navegaban sin pagar desde el primer día. La causa estaba en el cierre del alta: la activación avisaba al sistema de pedidos con una llamada directa que, si fallaba, no se reintentaba. Pasó ese aviso a un evento guardado en una cola, agregó una conciliación semanal entre la red y la facturación, y empezó a medir el tiempo entre la activación y la apertura de la cuenta. La fuga desapareció.

> **En la práctica.** Si trabajas en atención, el estado del pedido que ves en la pantalla es lo que le dices al cliente: si no coincide con lo que pasa en su casa, ahí hay un evento que no llegó. Si trabajas en finanzas, la fecha que abre la facturación no es la del contrato sino la de activación, y un servicio activo sin cuenta es dinero que no entra. Si trabajas en campo, la serie que cargas en la app enlaza todo: un dígito mal escrito frena el alta. Y si trabajas en sistemas, cada estado del pedido debería tener un dueño y un tiempo máximo: el pedido que lleva tres días en «activando» es una orden que alguien tiene que mirar.

## ¿Qué sistema lo hace?

Las funciones de este capítulo, del catálogo común del curso. La estrella (★) es el dueño y el rombo (◇), quien consulta.

| Función | ★ Dueño | ◇ Consultan |
|---|---|---|
| Evaluar el crédito de un cliente nuevo | CRM | Facturación, pedido |
| Firmar el contrato del cliente | CRM | Pedido |
| Avisar que el servicio quedó activo | Órdenes | Pedido, CRM, facturación |
| Abrir la facturación desde el día de activación | Facturación | Pedido |

### Pruébate

- **¿Qué diferencia hay entre *lead-to-cash* y *order-to-activate*?**
  Respuesta: *Lead-to-cash* va del primer contacto al dinero en la cuenta; *order-to-activate* es la parte técnica que va adentro, del pedido firmado al servicio funcionando.
- **¿Por qué la factibilidad reserva el puerto en el paso 7, antes de que Carmen pulse «Contratar»?**
  Respuesta: Para que otra venta en la misma caja, en ese mismo momento, no prometa el mismo puerto. Si la venta se cae, la reserva se libera (es su compensación).
- **¿Por qué el paso 12, del pedido al gestor de órdenes, es un evento y no una llamada?**
  Respuesta: Porque el pedido no necesita saber quién lo escucha ni esperar una respuesta: avisa que se creó y los suscriptores (hoy el gestor de órdenes, mañana otro) reaccionan.
- **¿En qué orden se activa la red y por qué?**
  Respuesta: Primero la OLT, porque sin ella la ONT no tiene servicio; después, a la vez, RADIUS y el ACS, que no dependen uno del otro; al final, la verificación con la sesión abierta.
- **Carmen se activó el 5 de diciembre y su ciclo cierra el día 8. ¿Qué cobra su primera factura?**
  Respuesta: Los 3 días del 5 al 7, de un ciclo de 30 (US$5,20), y el período del 8 de diciembre al 7 de enero por adelantado (US$52,00), antes de la promoción.
- **¿Qué pasa si el evento de activación no llega a la facturación?**
  Respuesta: El servicio funciona y nadie lo cobra: una fuga de ingresos. La encuentra una reconciliación entre los servicios activos y las cuentas abiertas.

### Para investigar

*Estas preguntas no se responden en el capítulo: búscalas por tu cuenta.*

1. ¿Qué es el eTOM del TM Forum y cómo divide *lead-to-cash* en procesos más chicos?
   Pista: busca «eTOM lead to cash end-to-end process».
2. ¿Qué es un buró de crédito y qué datos consulta un operador antes de vender un plan postpago?
   Pista: busca «buró de crédito telecomunicaciones» en el sitio del regulador de tu país.
3. ¿Qué es la entrega «exactamente una vez» (*exactly-once*) en un bus de eventos y por qué es tan difícil de lograr?
   Pista: busca «exactly-once semantics Kafka».
4. ¿Qué es la fuga de ingresos (*revenue assurance*) como disciplina y qué controles típicos usan los operadores?
   Pista: busca «revenue assurance telecom controls».

### Para saber más

- [Una instalación sin tocar nada, capítulo 40 de Cómo funciona un telco](https://aaramirez.github.io/telco/40-una-instalacion-sin-tocar-nada.html) · lectura
- [La orden de servicio: del pedido comercial a las tareas técnicas, del curso de OSS](https://aaramirez.github.io/oss/06-orden-de-servicio.html) · lectura
- [Activación: hablarle a la OLT, al ACS y al RADIUS, del curso de OSS](https://aaramirez.github.io/oss/08-activacion.html) · lectura
- [Con el ACS y el BNG: el alta completa entre sistemas, del curso de Gestores de OLT](https://aaramirez.github.io/gestores-de-olt/13-acs-radius-y-bng.html) · lectura
- [Diagramas de secuencia en Mermaid (inglés)](https://mermaid.js.org/syntax/sequenceDiagram.html) · referencia

Lo que te llevas de este capítulo cabe en una frase: **el alta termina cuando el cliente navega y la facturación lo sabe; cualquier punto intermedio es una orden que alguien tiene que vigilar.**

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

---

# La vida del cliente después del alta: cambio de plan, corte, traslado y baja

*El alta pasa una vez; lo que viene después pasa todos los días. Este capítulo sigue cinco flujos por los sistemas de Fibra Ejemplo (subir de plan, cortar por mora, reconectar, mudarse y darse de baja) y muestra qué sistema toca cada uno y qué deja olvidado cuando se corta a la mitad.*

> Versión en Markdown de la página, para leerla con un asistente de IA. Los laboratorios y diagramas interactivos están en https://aaramirez.github.io/arquitectura-de-sistemas-telco/15-la-vida-del-cliente.html.

Un operador da de alta a un cliente una sola vez, pero después lo atiende durante años. Elena Paredes, la primera clienta de Las Acacias, sube de 200 a 500 megas desde la app. Marcos Ibáñez, de la casa 37, se atrasa con una factura, queda suspendido un día 3 a las 00:05 y paga a las 10:12. Carmen Díaz se muda al barrio Los Pinos un año después de su alta y, más tarde, se da de baja.

Fernando, el gerente de tecnología de Fibra Ejemplo, le pidió a Silvana Ocampo un informe con una sola pregunta: «¿Por qué tenemos cajas llenas en el mapa que están medio vacías en la calle?». Silvana no empezó por el inventario. Empezó dibujando estos cinco flujos, porque la respuesta estaba en ellos: cada cambio en la vida del cliente es una **orden** con varios pasos en varios sistemas, y cuando un paso se pierde, lo que queda a medias no se ve hasta meses después.

En el capítulo [Orquestación y sagas](https://aaramirez.github.io/arquitectura-de-sistemas-telco/10-orquestacion-y-sagas.html) viste la idea de **saga** (*saga*): una operación larga que toca varios sistemas, en la que cada paso tiene su **compensación** (*compensation*), la acción que lo deshace si algo falla más adelante. Aquí la ves en los cinco flujos más comunes.

> **Imagínalo así.** Piensa en un hotel. Cambiar al huésped a una habitación más grande, suspenderle la tarjeta del minibar porque no pagó, mudarlo a otro hotel de la cadena o cerrarle la cuenta al irse: cada cosa toca la recepción, la caja, las llaves, la limpieza y el inventario de habitaciones. Si al mudarlo nadie avisa a limpieza que la habitación vieja quedó libre, el sistema la sigue mostrando ocupada y el hotel rechaza reservas teniendo camas vacías. Esa habitación es un «puerto fantasma».

Antes de entrar en cada flujo, recórrelos en el mapa.

> **Laboratorio interactivo: El mapa de Fibra Ejemplo, flujos de la vida del cliente**
>
> Elige un flujo (cambio de plan, corte, reconexión, traslado o baja) y avanza paso a paso. Mira qué sistemas se encienden en cada uno, qué dato cruza cada flecha y en qué estado queda el pedido. Compara cuántos sistemas toca un cambio de plan y cuántos toca una baja.
>
> Se usa en la página: https://aaramirez.github.io/arquitectura-de-sistemas-telco/15-la-vida-del-cliente.html#15-lab-1

## Cambio de plan de 200 a 500 Mbps: catálogo, pedido, orquestador, RADIUS con CoA y prorrateo, con la velocidad en un solo lugar

Elena abre la app y toca «Subir a Hogar 500». Lo que pasa después son catorce pasos:

1. La app no le habla a ningún sistema de negocio: le habla a la **pasarela de APIs** (*API gateway*), la puerta única de los canales (pasos 1 y 2).
2. La pasarela le pregunta al **catálogo** si Hogar 500 se vende para la cuenta de Elena y a qué precio (paso 3), y crea en el **pedido comercial** un pedido de cambio de `PLAN-200` a `PLAN-500` (paso 4).
3. El pedido avisa con un evento, `pedido.creado` (paso 5), y el **gestor de órdenes** crea la orden de servicio `OS-80455` y se la pasa al **orquestador** (paso 6).
4. Primero la OLT: el orquestador le pide al **gestor de OLT** que pase la ONT `0/5/3/1` de Elena al perfil `acceso-500-250` (paso 7). El gestor compara la plantilla de 200 con la de 500, ve que en la OLT solo cambia el techo de subida de Internet en la PON y le manda ese único cambio a la `OLT-NORTE-1` (paso 8), sin borrar ni volver a crear la ONT. El curso [Gestores de OLT](https://aaramirez.github.io/gestores-de-olt/temario.html) cuenta ese cambio en su capítulo de plantillas de planes.
5. Después, el orquestador cambia la cuenta de la línea en **RADIUS** (*Remote Authentication Dial-In User Service*, el servidor que autentica y autoriza cada línea) a `PLAN-500` (paso 9), y se manda al **BNG** (*Broadband Network Gateway*, la puerta de banda ancha) un **CoA** (*Change of Authorization*, cambio de autorización), el mensaje de la [RFC 5176](https://www.rfc-editor.org/rfc/rfc5176) que cambia una sesión abierta sin cortarla (paso 10). En Fibra Ejemplo, como cuenta el curso [Automatizar el BNG](https://aaramirez.github.io/automatizacion-del-bng/02-el-recorrido-de-una-orden.html), el único que manda CoA es el servicio de órdenes; en el mapa ese paso se dibuja de RADIUS al BNG. La orden solo está cumplida cuando la OLT y RADIUS confirmaron.
6. El cierre son cuatro eventos: la orden se cumplió (11), el servicio se modificó (12), la facturación prorratea (13) y el CRM guarda el cambio en la historia de Elena (14).

*Diagrama: **El cambio de plan de Elena como diagrama de secuencia.** Participantes: la clienta, la app, la pasarela de APIs, el catálogo, el pedido, el gestor de órdenes, el orquestador, el gestor de OLT, la `OLT-NORTE-1`, RADIUS, el BNG, la facturación y el CRM. El tiempo corre hacia abajo. Los pasos 1 a 4 son el negocio: pedir, consultar la oferta y crear el pedido de cambio. Los pasos 5 y 6 son la orden: el evento `pedido.creado` y la orden `OS-80455` al orquestador. Los pasos 7 a 10 son la red: primero la ONT `0/5/3/1` pasa al perfil `acceso-500-250` y el gestor sube el techo de subida en la OLT; después la cuenta de la línea `0/5/3:1` pasa a `PLAN-500` y el CoA lo aplica a la sesión abierta. Los pasos 11 a 14 son el cierre, todos con flechas discontinuas: orden completa, servicio modificado, prorrateo en la facturación e historia en el CRM.* ([ver el diagrama](https://aaramirez.github.io/arquitectura-de-sistemas-telco/15-la-vida-del-cliente.html#15-diagrama-1))

La frase clave del temario es «con la velocidad en un solo lugar». La velocidad de la sesión de Elena la decide la política del BNG, y el BNG la recibe de RADIUS: ese es el único lugar que la limita. La OLT también tiene un perfil por plan (`acceso-500-250`), pero hace otro trabajo: reserva el techo de subida en el puerto PON para que los 250 megas de subida quepan. Por eso el cambio toca dos equipos, y los dos valores salen del mismo plan del catálogo, en la misma orden. Lo que no debe pasar es que cada sistema tenga su propio número escrito a mano: si además hubiera un límite en el ACS y otro en la app, cualquiera podría quedar atrás y dejar a Elena con 500 megas en un equipo y 200 en otro. El curso de OSS lo explica en [El ciclo de vida del servicio](https://aaramirez.github.io/oss/11-ciclo-de-vida-del-servicio.html).

Falta el dinero. Elena pidió el cambio a mitad del ciclo de facturación, y la factura siguiente tiene que cobrar los días con Hogar 200 al precio de Hogar 200 y los días con Hogar 500 al precio de Hogar 500. Ese cálculo es el **prorrateo** (*proration*), y su dueño es la facturación. Pero la facturación necesita una fecha: **la del paso 12**, cuando el servicio de verdad cambió, no la del paso 4, cuando Elena lo pidió. Si el CoA o el cambio en la OLT fallan y la orden queda a medias, Elena no debería pagar 500 por un servicio que sigue en 200. Por eso el evento que dispara el prorrateo sale del pedido cuando la orden se cumplió, no cuando se creó.

## Corte por mora: de la facturación a la cobranza, la orden de suspensión y el portal de pago

Marcos Ibáñez no pagó su factura. El flujo de corte no empieza con una persona: empieza con un **lote** (*batch*), el archivo que la facturación genera cada noche con la cartera vencida (paso 1).

1. **Pagos y cobranza** recibe la cartera vencida. Su dueño es la cobranza: decide en qué etapa de mora está cada cliente y qué toca hacer. Primero, avisar: le pasa a Contacto Uno la lista de cobranza preventiva (paso 2), y Lucía o un mensaje automático llaman a Marcos.
2. Vencido el plazo, cobranza pide suspender la línea `0/5/0:27` al gestor de órdenes (paso 3), que crea la `OS-80470` y se la pasa al orquestador (paso 4).
3. El orquestador cambia el perfil de la cuenta de Marcos (cliente 48037) en RADIUS a suspensión (paso 5), y el CoA deja a Marcos, a las 00:05, con 1 Mbps y un **portal cautivo** (*captive portal*), la página a la que lo lleva cualquier navegación (paso 6).
4. El cierre avisa a tres: el gestor de órdenes (paso 7), el CRM, para que atención vea la suspensión (paso 8), y la facturación, que lo sabe para el próximo ciclo (paso 9).
5. A la mañana, Marcos abre una página y cae en el portal de pago (paso 10).

*Diagrama: **El corte por mora de Marcos como diagrama de secuencia.** Participantes: la facturación, pagos y cobranza, el centro de contacto, el gestor de órdenes, el orquestador, RADIUS, el BNG, el CRM, el cliente y la web. Arriba, dos lotes nocturnos (flechas de puntos): la cartera vencida y la lista de cobranza preventiva. En el medio, la orden: cobranza pide suspender la línea `0/5/0:27`, se crea la `OS-80470`, el perfil de la cuenta 48037 pasa a suspensión y el CoA aplica 1 Mbps y el portal a las 00:05. Abajo, el cierre con eventos al gestor de órdenes, al CRM y a la facturación, y Marcos que cae en el portal de pago.* ([ver el diagrama](https://aaramirez.github.io/arquitectura-de-sistemas-telco/15-la-vida-del-cliente.html#15-diagrama-2))

Fíjate en quién decide qué. La facturación es dueña de la deuda; la cobranza, de la decisión de suspender; el gestor de órdenes, de la orden; RADIUS, del perfil de la cuenta, y el BNG, de aplicarlo. Ninguno hace el trabajo de otro. Si la facturación mandara el CoA directamente, saltándose la orden, nadie sabría que Marcos está suspendido ni por qué, y la reconexión tendría que adivinar qué deshacer.

## Reconexión al pagar: pasarela, conciliación, evento de pago y CoA en segundos

A las 10:12 Marcos paga con tarjeta en el portal. La reconexión es el corte al revés, con una diferencia importante: ahora el que espera es el cliente, y cada segundo cuenta.

*Diagrama: **La reconexión de Marcos como diagrama de secuencia.** Participantes: el cliente, la web, la pasarela de APIs, pagos y cobranza, la facturación, el gestor de órdenes, el orquestador, RADIUS, el BNG, el CRM y el ERP. Marcos paga en el portal (1); la web le habla a la pasarela (2) y pagos registra el cobro aprobado (3). De pagos salen dos eventos a la vez: `pago.recibido` a la facturación, que baja el saldo (4), y «levantar la suspensión» al gestor de órdenes (5). Se crea la `OS-80471` (6), la cuenta vuelve al perfil de su plan (7) y el CoA devuelve el plan a las 10:12 (8). Cierran la orden (9) y la historia en el CRM (10). Por la noche, un lote de conciliación pasa al ERP (11).* ([ver el diagrama](https://aaramirez.github.io/arquitectura-de-sistemas-telco/15-la-vida-del-cliente.html#15-diagrama-3))

Tres decisiones de arquitectura hacen que esto tarde segundos y no horas:

- **El pago se registra en línea**, no en el lote nocturno. La pasarela de pagos responde «aprobado» en el momento y pagos publica el evento enseguida (pasos 3 a 5). Si la reconexión esperara a que el banco mande el archivo de la noche, Marcos pasaría el día cortado aunque ya pagó.
- **Dos eventos independientes.** La facturación y el gestor de órdenes se enteran a la vez, por separado (pasos 4 y 5). La reconexión no espera a que la facturación recalcule el saldo.
- **La conciliación va después.** Comparar lo que dice pagos con lo que dice el banco (la **conciliación**, *reconciliation*) se hace por la noche y llega al ERP como asiento contable (paso 11). Si un pago no concilia, se gestiona como excepción; no se le hace esperar a todos los clientes que pagaron bien.

El capítulo [Corte y reconexión](https://aaramirez.github.io/telco/44-corte-y-reconexion.html) de «Cómo funciona un telco» cuenta el ciclo de cobro desde el negocio: postpago y prepago, etapas de mora, promesas de pago y cargos por reconexión.

Ahora ponlo a prueba. Marcos paga a las once de la noche, cuando nadie está mirando.

> **Laboratorio interactivo: Pago a las once de la noche**
>
> Sigue el pago de Marcos desde la pasarela hasta la sesión. Apaga un sistema a la vez (pagos, el bus de eventos, el gestor de órdenes, el orquestador, RADIUS, la facturación, el CRM o el ERP) y mira qué pasos se cortan, cuáles quedan en cola y si Marcos vuelve a navegar esa noche o se queda sin servicio aunque pagó.
>
> Son las 23:00. Marcos paga su factura vencida en el portal. Apaga un sistema (o ninguno) y mira qué pasa con su servicio esta noche.
>
> Se usa en la página: https://aaramirez.github.io/arquitectura-de-sistemas-telco/15-la-vida-del-cliente.html#15-lab-2

## Dónde se corta, en la sesión o en la fibra, y qué sistemas toca cada opción

El flujo de corte de Fibra Ejemplo suspende **en la sesión**: RADIUS y el BNG. Hay otra opción, cortar **en la fibra**: el orquestador le pide al gestor de OLT que deshabilite la ONT. El capítulo 44 de «Cómo funciona un telco» compara las dos desde el cliente; aquí importa qué sistemas toca cada una.

*Diagrama: **Cortar en la sesión o en la fibra.** Dos columnas con la misma cadena arriba: cobranza, gestor de órdenes y orquestador. A la izquierda, en la sesión: el orquestador cambia el perfil en RADIUS y RADIUS manda un CoA al BNG; la ONT sigue encendida, el ACS sigue viéndola, el NMS no dispara ninguna alarma y el cliente ve el portal de pago; la vuelta tarda segundos. A la derecha, en la fibra: el orquestador pide al gestor de OLT que deshabilite la ONT y la OLT la apaga; la casa queda a oscuras sin aviso, el ACS pierde el equipo, el NMS la ve como caída y la vuelta tarda minutos, porque la ONT tiene que registrarse otra vez y abrir una sesión nueva. Abajo, para qué sirve cada una: la sesión para la mora; la fibra para la baja definitiva, el fraude o un BNG que no acepta CoA.* ([ver el diagrama](https://aaramirez.github.io/arquitectura-de-sistemas-telco/15-la-vida-del-cliente.html#15-diagrama-4))

La diferencia que más le importa a la arquitectura no es la del cliente sino la de los sistemas que **se enteran sin que nadie les avise**. Un corte en la fibra apaga la ONT, y eso lo ven el NMS (que la cuenta como caída), el ACS (que deja de oírla) y la gestión de servicio (que puede abrir un ticket por una falla que no existe). Hay que enseñarle a cada uno que esa ONT apagada es una suspensión, no una avería. Un corte en la sesión no toca la ONT: los demás sistemas siguen viendo un equipo sano.

## Traslado: factibilidad en la casa nueva, liberar recursos en la vieja y una sola orden para el cliente

Un año después de su alta, Carmen se muda a Los Pinos, un barrio de la central Sur. Para ella es un trámite: «me mudo, quiero seguir con mi plan». Para los sistemas, un traslado es un alta en una dirección y una baja en otra, con la misma clienta, la misma cuenta y, si se puede, la misma ONT.

Los diecisiete pasos del flujo se ordenan en cuatro tramos:

1. **¿Se puede?** Lucía abre el caso en el CRM (pasos 1 y 2), el CRM pregunta a la factibilidad por la casa nueva (3), el GIS ubica la caja `NAP-PIN-06` (4) y el inventario aparta el puerto 3, que llega a la ONT `0/2/4/9` de la `OLT-SUR-1` (5).
2. **Una sola orden.** El CRM crea un solo pedido de traslado (6); el pedido avisa (7) y el gestor de órdenes arma la `OS-88210`, una sola orden con dos visitas: retirar en Las Acacias e instalar en Los Pinos (8).
3. **La red.** El orquestador recibe la parte técnica (9) y la hace en los dos barrios: autoriza la ONT en la `OLT-SUR-1` y la borra de la `OLT-NORTE-1` (10), pide una IP del pool `PINOS-CGN` y devuelve la `100.64.12.142` (11), mueve la cuenta de RADIUS a la línea nueva (12) y le pide al ACS la misma configuración de Wi-Fi y voz (13).
4. **Liberar y cerrar.** El paso que más se olvida: liberar en el inventario el puerto `0/5/3/5` y el puerto 6 de la `NAP-ACA-14` (14). Después, los avisos: servicio modificado (15), la facturación sigue con la misma cuenta (16) y el CRM registra la mudanza (17).

*Diagrama: **El traslado de Carmen a Los Pinos como diagrama de secuencia.** Participantes: la clienta, el centro de contacto, el CRM, la factibilidad, el GIS, el inventario, el pedido, el gestor de órdenes, el FSM, el orquestador, el gestor de OLT, el IPAM, RADIUS, el ACS y la facturación. A la derecha, cuatro fases: ¿se puede? (pasos 1 a 5, con la reserva del puerto 3 de `NAP-PIN-06`), una sola orden (6 a 8, la `OS-88210` con dos visitas), la red en dos barrios (9 a 13: autorizar en la OLT-SUR-1 y borrar en la OLT-NORTE-1, cambiar de pool, mover la cuenta y conservar el Wi-Fi) y liberar y cerrar (14 a 17). El paso 14, liberar el puerto viejo en el inventario, es el que más se olvida.* ([ver el diagrama](https://aaramirez.github.io/arquitectura-de-sistemas-telco/15-la-vida-del-cliente.html#15-diagrama-5))

El curso de OSS discute el orden: **activar primero y liberar después**. Carmen no queda sin servicio por culpa del operador, y si algo falla en Los Pinos todavía tiene lo de antes. El costo es tener por unas horas dos juegos de recursos ocupados. El riesgo, que la orden se corte después de activar y antes de liberar: Carmen navega feliz en Los Pinos y el puerto 6 de la `NAP-ACA-14` queda ocupado por nadie.

## Baja: retención en el CRM, fin de la facturación, recursos liberados y la ONT recuperada con el FSM y el ERP

Más tarde, ya en Los Pinos, Carmen llama para darse de baja. Es el flujo más largo después del alta, porque toca más sistemas que ningún otro: hay que deshacer todo lo que el alta hizo.

1. **Retener.** El CRM es dueño de la relación: antes de crear la baja, propone una **oferta de retención** (*retention offer*). Carmen la rechaza (pasos 1 y 2).
2. **La orden.** El CRM crea el pedido de baja (3), el pedido avisa (4) y el gestor de órdenes pasa la `OS-91802` al orquestador (5).
3. **Desactivar y liberar.** El orquestador borra la cuenta de RADIUS (6) y el BNG cierra la sesión con un **Disconnect** (el otro mensaje de la [RFC 5176](https://www.rfc-editor.org/rfc/rfc5176), que corta la sesión) (7); desautoriza la ONT en la `OLT-SUR-1` (8); devuelve la IP al pool (9) y libera en el inventario el puerto 3 de la `NAP-PIN-06` (10).
4. **Recuperar el equipo.** El gestor de órdenes pide al FSM el retiro de la ONT `EJMP0002D214` (11); el técnico la recoge (12) y el FSM avisa al ERP, que la suma al stock de la bodega (13).
5. **Cerrar.** La facturación emite la última factura con prorrateo (14) y el CRM cierra la cuenta: **cerrada, no borrada** (15).

*Diagrama: **La baja de Carmen como diagrama de secuencia.** Participantes: la clienta, el centro de contacto, el CRM, el pedido, el gestor de órdenes, el orquestador, RADIUS, el BNG, el gestor de OLT, el IPAM, el inventario, el FSM, el técnico, el ERP y la facturación. A la derecha, cinco fases: retener (1 y 2), la orden (3 a 5), desactivar y liberar (6 a 10: cuenta, sesión, ONT, IP y puerto), recuperar el equipo (11 a 13: el retiro de la ONT `EJMP0002D214` y su vuelta a la bodega en el ERP) y cerrar (14 y 15: la última factura y la cuenta cerrada en el CRM).* ([ver el diagrama](https://aaramirez.github.io/arquitectura-de-sistemas-telco/15-la-vida-del-cliente.html#15-diagrama-6))

Mira dos flechas que parecen menores. La 10, liberar el puerto en el inventario, es la que evita el puerto fantasma: sin ella, la caja de Los Pinos sigue mostrando un puerto ocupado. La 13, la ONT de vuelta en el ERP, es la que evita el equipo perdido: una ONT que nadie recupera es dinero en la casa de alguien que ya no es cliente. El orden también importa: la facturación cierra con la fecha de la desactivación, no con la del pedido.

## Lo que deja cada flujo en los datos: historial del cliente, inventario liberado y cuenta cerrada

Cada flujo termina con tres preguntas que se pueden revisar en los datos:

- **¿Lo sabe la historia del cliente?** El CRM recibe un evento al final de cada flujo: «subió a Hogar 500», «suspendido por mora», «reconectado», «traslado completado», «cuenta cerrada». Nada se borra: la historia de Carmen guarda el alta, la falla del latiguillo, la mudanza y la baja.
- **¿Quedó bien el inventario?** El cambio de plan no toca recursos físicos (la ONT y el puerto son los mismos; solo cambia su perfil); el corte y la reconexión tampoco. El traslado asigna en un barrio y libera en otro; la baja libera todo. El servicio no se borra: pasa a un estado terminado y conserva qué recursos usó y cuándo se liberaron.
- **¿Lo sabe la facturación?** Con la fecha correcta: la del cambio de verdad, no la del pedido.

*Diagrama: **Lo que deja cada flujo.** Una matriz con los cinco flujos en las filas (cambio de plan, corte, reconexión, traslado y baja) y cinco destinos en las columnas: la historia en el CRM, los recursos en el inventario, la red (RADIUS, gestor de OLT, IPAM), la facturación y el ERP. Cada celda dice qué cambia: por ejemplo, el cambio de plan escribe «subió a Hogar 500» en el CRM, no toca el inventario, cambia el perfil de la ONT en el gestor de OLT y el de la cuenta en RADIUS, y prorratea en la facturación; la baja cierra la cuenta en el CRM, libera puerto e IP, borra la cuenta y desautoriza la ONT, emite la última factura y devuelve la ONT al stock del ERP. Las celdas vacías son «no toca». Las del inventario en el traslado y la baja están resaltadas: son las que dejan deuda si se olvidan.* ([ver el diagrama](https://aaramirez.github.io/arquitectura-de-sistemas-telco/15-la-vida-del-cliente.html#15-diagrama-7))

### Práctica (en la terminal): Encuentra los puertos fantasma con SQLite

Un programa crea dos tablas que imitan el inventario y la OLT de Las Acacias después de cien bajas, en algunas de las cuales se perdió un paso, y las cruza con SQL para encontrar las diferencias. Solo necesitas Python 3.8 o más nuevo, que trae SQLite. El archivo `fantasmas.py` está en la carpeta `cap15` del [código del curso](https://aaramirez.github.io/arquitectura-de-sistemas-telco/arquitectura-ejemplo.zip): descarga el zip, descomprímelo y entra en esa carpeta.

```
# Windows
python fantasmas.py
python fantasmas.py --fallas 20

# macOS y Linux
python3 fantasmas.py
python3 fantasmas.py --fallas 20
```

1. Corre el programa con los valores de siempre y anota cuántos puertos fantasma y cuántas ONT huérfanas encuentra.
2. Ábrelo con un editor y busca las dos consultas `SELECT`: una es un `LEFT JOIN` del inventario contra la OLT y la otra, al revés.
3. Córrelo con `--fallas 20` (una de cada cinco bajas pierde un paso) y compara.

**Qué observar:** el puerto fantasma aparece cuando la baja desautorizó la ONT en la OLT pero no liberó el puerto en el inventario: la caja figura llena y la factibilidad rechaza ventas donde hay lugar. La ONT huérfana es el caso contrario: el inventario liberó, pero la OLT sigue teniendo una ONT autorizada que nadie paga. El cruce es posible porque las dos tablas comparten el mismo identificador de posición (`0/5/3/5`); si una guardara la dirección de la casa, habría que adivinar.

## Dónde se rompe: el plan cambiado en el BSS y no en la red, la reconexión que no llega y el puerto que nunca se libera

**El plan cambiado en el BSS y no en la red.** Elena ya paga Hogar 500, pero navega a 200. El pedido se completó, pero el CoA no llegó al BNG o volvió con un rechazo. El curso Automatizar el BNG cuenta este caso exacto: un viernes a las 20:30, el CoA de la `OS-80455` recibe un **NAK** (*negative acknowledgement*, rechazo) y el servicio de órdenes lo resuelve cortando la sesión con un Disconnect para que la nueva abra con el plan correcto. Lo que evita el problema es la regla del paso 12: el pedido no se completa, ni se prorratea, hasta que la orden confirma que la red cambió.

**La reconexión que no llega.** Marcos pagó y sigue con el portal. El pago quedó en pagos, pero el evento al gestor de órdenes se perdió, o la orden se creó y el CoA falló. La pregunta para ordenar el diagnóstico es la del curso de BNG: ¿el pago llegó? ¿Salió la orden? ¿La cuenta dice «activo»? ¿El CoA volvió con ACK? La primera respuesta que sea «no» dice dónde está el corte. Lo evita un bus que guarda los eventos hasta que el suscriptor vuelve (en el laboratorio lo ves como «en cola») y una reconciliación que compare cada noche quién pagó con quién sigue suspendido.

**El puerto que nunca se libera.** La baja o el traslado se cortaron después de desactivar y antes de liberar. Nadie se queja: el cliente ya no está y la red funciona. El problema aparece meses después, cuando un vecino pide fibra y la factibilidad dice que la caja está llena. Es **deuda de inventario**, y crece en silencio con cada baja mal cerrada. Lo evita que la orden no se pueda cerrar sin el paso de liberar y que una reconciliación periódica compare el inventario con la OLT.

*Diagrama: **Tres cortes en la vida del cliente, antes y después.** Primera fila: el plan cambiado en el negocio y no en la red; el CoA de RADIUS al BNG vuelve con un rechazo y Elena paga 500 navegando a 200; la regla es que el pedido no se completa sin la confirmación de la red. Segunda fila: la reconexión que no llega; el evento de pagos al gestor de órdenes se pierde y Marcos sigue cortado aunque pagó; la regla es un bus que guarda el evento y una reconciliación nocturna de pagos contra suspensiones. Tercera fila: el puerto que nunca se libera; el paso del orquestador al inventario no ocurre y la caja figura llena; la regla es que la orden no se cierra sin liberar, más una reconciliación del inventario contra la OLT.* ([ver el diagrama](https://aaramirez.github.io/arquitectura-de-sistemas-telco/15-la-vida-del-cliente.html#15-diagrama-8))

Simula el problema a escala. Cien bajas, algunas mal cerradas, y un inventario que ya no coincide con la red.

> **Laboratorio interactivo: Puertos fantasma**
>
> Mueve cuántas bajas pierden el paso de liberar el puerto en el inventario y cuántas pierden el de desautorizar la ONT, y aprieta «Simular 100 bajas». Mira las 512 posiciones de Las Acacias: el inventario y la OLT ya no coinciden. Aprieta «Reconciliar» para encontrar los puertos fantasma y las ONT huérfanas, y lee qué cuesta cada uno.
>
> Se usa en la página: https://aaramirez.github.io/arquitectura-de-sistemas-telco/15-la-vida-del-cliente.html#15-lab-3

> **Un caso real.** Un operador FTTH de la región tenía zonas donde ventas rechazaba clientes por falta de puertos, mientras el equipo de campo juraba que las cajas tenían lugar. Cuando cruzó por primera vez el inventario con lo que de verdad estaba autorizado en sus OLT, encontró que una parte de los puertos «ocupados» eran de clientes dados de baja hacía meses, sin liberar. La causa estaba en el flujo de baja: el paso de liberar era manual y dependía de que alguien cerrara una tarea al final del día. Lo convirtió en un paso más de la orden, que no se cerraba sin él, y puso una reconciliación semanal. La capacidad recuperada equivalió a una parte de la obra que tenía planeada.

> **En la práctica.** Si trabajas en ventas y la factibilidad te dice «sin puertos» en una zona donde sabes que hubo bajas, pregunta: quizás son puertos fantasma. Si trabajas en atención, «pagué y sigo cortado» no es una falla de red: es una orden que no llegó, y el orden de las preguntas está en este capítulo. Si trabajas en finanzas, las bajas con ONT sin recuperar son equipos que se pagaron y no vuelven. Y si trabajas en sistemas, cada flujo de este capítulo debería tener un estado final verificable: plan en la red igual al del pedido, cliente que pagó igual a cliente activo, inventario igual a OLT.

## ¿Qué sistema lo hace?

Las funciones de este capítulo, del catálogo común del curso. La estrella (★) es el dueño y el rombo (◇), quien consulta.

| Función | ★ Dueño | ◇ Consultan |
|---|---|---|
| Cambiar de plan de 200 a 500 megas | Pedido | Catálogo, órdenes, RADIUS, facturación |
| Calcular el prorrateo de un cambio de plan | Facturación | Pedido |
| Reconectar al cliente que pagó | Órdenes | Pagos y cobranza, RADIUS, BNG |
| Trasladar el servicio a otra casa | Pedido | Factibilidad, órdenes, inventario |
| Retener a un cliente que pide la baja | CRM | Catálogo, facturación |
| Liberar el puerto y la IP de una baja | Inventario | Orquestador, IPAM |
| Recuperar la ONT de una baja | FSM | ERP, inventario |
| Cerrar la cuenta al final de la baja | Facturación | CRM, pagos y cobranza |

### Pruébate

- **¿Desde qué fecha se prorratea el cambio de plan de Elena, y por qué?**
  Respuesta: Desde que la orden confirma que el servicio cambió en la red (el paso de servicio modificado), no desde que Elena lo pidió: si el CoA falla, no debe pagar 500 por un servicio en 200.
- **¿Por qué cobranza no le manda el CoA directamente al BNG?**
  Respuesta: Porque cada sistema hace lo suyo: cobranza decide suspender, el gestor de órdenes crea la orden, RADIUS guarda el perfil y el BNG lo aplica. Saltarse la orden deja la suspensión sin registro y la reconexión sin saber qué deshacer.
- **¿Por qué la reconexión de Marcos tarda segundos y no horas?**
  Respuesta: Porque el pago se registra en línea y publica dos eventos independientes (a la facturación y al gestor de órdenes); la conciliación con el banco se hace después, por la noche.
- **Si se corta en la fibra en lugar de en la sesión, ¿qué sistemas se enteran sin que nadie les avise?**
  Respuesta: El NMS, que ve la ONT caída; el ACS, que deja de oírla, y la gestión de servicio, que podría abrir un ticket por una falla que no existe.
- **En un traslado, ¿qué queda pendiente si la orden se corta justo después de activar en Los Pinos?**
  Respuesta: Liberar en Las Acacias: la ONT registrada en la OLT-NORTE-1 (si no se borró), la cuenta vieja y, sobre todo, el puerto 6 de la NAP-ACA-14 ocupado por nadie: un puerto fantasma.
- **¿Por qué la baja cierra la cuenta en el CRM en lugar de borrarla?**
  Respuesta: Porque la historia del cliente sirve después: reclamos, deudas, una recontratación o una auditoría. Cerrada conserva todo; borrada, se pierde.

### Para investigar

*Estas preguntas no se responden en el capítulo: búscalas por tu cuenta.*

1. ¿Qué códigos de error define la [RFC 5176](https://www.rfc-editor.org/rfc/rfc5176) para un CoA-NAK y qué significa cada uno?
   Pista: busca «[RFC 5176](https://www.rfc-editor.org/rfc/rfc5176) Error-Cause values».
2. ¿Qué es la conciliación bancaria y qué formatos de archivo usan los bancos para enviar los movimientos del día?
   Pista: busca «conciliación bancaria» y «ISO 20022 camt.053».
3. ¿Qué es el patrón «bandeja de salida» (*transactional outbox*) y cómo evita que un evento se pierda entre la base de datos y el bus?
   Pista: busca «transactional outbox pattern».
4. ¿Qué dice la regulación de tu país sobre cuántos días de aviso hay que dar antes de suspender un servicio por falta de pago?
   Pista: busca en el sitio del regulador de telecomunicaciones «suspensión por falta de pago».
5. ¿Qué diferencia hay entre un `LEFT JOIN` y un `FULL OUTER JOIN` en SQL, y cuál sirve para encontrar diferencias en los dos sentidos a la vez?
   Pista: busca «SQL full outer join find differences».

### Para saber más

- [Corte y reconexión, capítulo 44 de Cómo funciona un telco](https://aaramirez.github.io/telco/44-corte-y-reconexion.html) · lectura
- [Cambio de plan, capítulo 43 de Cómo funciona un telco](https://aaramirez.github.io/telco/43-cambio-de-plan.html) · lectura
- [El ciclo de vida del servicio: cambios, mudanzas, migraciones y bajas, del curso de OSS](https://aaramirez.github.io/oss/11-ciclo-de-vida-del-servicio.html) · lectura
- [Cambiar en caliente: CoA, corte, portal de pago y reconexión, del curso de BNG](https://aaramirez.github.io/bng/06-cambiar-en-caliente.html) · lectura
- [RFC 5176: autorización dinámica en RADIUS (inglés)](https://www.rfc-editor.org/rfc/rfc5176) · norma

Lo que te llevas de este capítulo cabe en una frase: **cada cambio en la vida del cliente es una orden con su saga; los flujos que olvidan liberar recursos dejan deuda en el inventario.**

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

---

# Arquitectura empresarial práctica: capacidades, decisiones y gobierno

*Fernando tiene sobre la mesa tres propuestas de proveedores, una planilla con cuarenta sistemas y la sospecha de que algunos hacen lo mismo. Silvana le propone cambiar la pregunta: antes de hablar de sistemas, qué tiene que saber hacer Fibra Ejemplo. Con esa lista, el mapa de capacidades y unas cuantas decisiones escritas, la arquitectura deja de ser la suma de lo que se fue comprando.*

> Versión en Markdown de la página, para leerla con un asistente de IA. Los laboratorios y diagramas interactivos están en https://aaramirez.github.io/arquitectura-de-sistemas-telco/18-arquitectura-empresarial.html.

Fibra Ejemplo creció como crecen casi todos los operadores: primero un sistema que hacía un poco de todo, después un CRM porque ventas lo pidió, después un orquestador porque las altas a mano no daban abasto, después una planilla que copia pagos a las órdenes porque «era urgente». Cada decisión tuvo sentido en su momento. El resultado, visto desde arriba, es un mapa con huecos, con datos repetidos y con alguna integración que nadie sabe quién mantiene.

Este capítulo es la caja de herramientas de Silvana para ordenar eso sin detener la operación: el **mapa de capacidades** para saber qué tiene que hacer el operador, el **mapa de aplicaciones** para ver qué sistema lo hace, los criterios para **comprar, construir o contratar**, la **deuda técnica** de arquitectura y los **registros de decisiones**, con el **gobierno** que decide quién aprueba qué. Es la parte práctica del método del capítulo 16.

## Capacidades de negocio: qué tiene que saber hacer el operador

> **Imagínalo así.** Piensa en un restaurante. Tiene que saber **comprar insumos**, **cocinar**, **atender mesas**, **cobrar** y **mantener la cocina limpia**. Eso es igual con un chef o con otro, con una cocina a gas o eléctrica, con caja registradora o con cobro por el celular. Las personas, los aparatos y los métodos cambian; lo que el restaurante tiene que saber hacer cambia muy poco. Si mañana decide vender por aplicación, aparece una capacidad nueva («entregar a domicilio») y recién entonces se pregunta con qué la hará.

Una **capacidad de negocio** (*business capability*) es justamente eso: algo que la empresa tiene que saber hacer para cumplir su propósito, descrito **sin decir cómo ni con qué**. «Facturar» es una capacidad; «el módulo de facturación del proveedor X» no. Se escriben con verbos de negocio, se ordenan en dos o tres niveles y se dibujan en un **mapa de capacidades** (*capability map*), una sola página que casi no cambia de un año a otro.

La gran ventaja del mapa de capacidades es que **todos lo entienden**: ventas, finanzas y red reconocen «consultar factibilidad» o «cobrar y conciliar» sin saber qué es un IPAM. Y es estable: los sistemas se reemplazan, las capacidades quedan. Por eso es la base para decidir inversiones, comparar proveedores y medir huecos.

*Diagrama: **El mapa de capacidades de Fibra Ejemplo.** Siete columnas, una por capacidad de primer nivel: vender, entregar, cobrar, atender y asegurar, gestionar la empresa, aprender, y proteger y operar la tecnología. Debajo de cada una, sus capacidades de segundo nivel en cajas: por ejemplo, en vender, gestionar prospectos y clientes, consultar factibilidad, definir ofertas y precios, tomar pedidos y atender por los canales; en entregar, gestionar la planta, inventariar recursos, asignar direcciones IP, gestionar órdenes, activar servicios e instalar en campo. Ninguna caja nombra un sistema: el mapa dice qué, no con qué.* ([ver el diagrama](https://aaramirez.github.io/arquitectura-de-sistemas-telco/18-arquitectura-empresarial.html#18-diagrama-1))

## El mapa de aplicaciones: qué sistema cubre cada capacidad

El paso siguiente es poner los sistemas encima. Para cada capacidad se pregunta **qué sistema del mapa la cubre** y se pinta según la respuesta. El resultado es un **mapa de calor** (*heat map*) que muestra tres situaciones:

- **Ningún sistema**: un **hueco**. La capacidad se hace a mano, en planillas, o no se hace. En Fibra Ejemplo, gestionar los riesgos y el cumplimiento, llevar la arquitectura misma y la continuidad del negocio no tienen sistema: viven en documentos sueltos.
- **Un sistema**: lo sano. Hay un dueño claro.
- **Dos o más sistemas**: hay que mirar de cerca, porque puede ser una de dos cosas muy distintas. Puede estar **repartido**: cada sistema hace una parte con una frontera clara, como activar un servicio, donde el gestor de OLT configura la OLT, el ACS la ONT y RADIUS la sesión. O puede estar **duplicado**: dos sistemas hacen lo mismo y nadie decidió cuál manda, como el perfil de velocidad, que aparece en el catálogo, en el pedido y en RADIUS con nombres distintos.

*Diagrama: **El mapa de aplicaciones de Fibra Ejemplo, coloreado por cobertura.** Las mismas capacidades de la figura anterior, ahora con el nombre de los sistemas que las cubren debajo de cada una y un color según cuántos son: verde, un sistema; azul, dos o más con la tarea repartida; rojo con un signo de advertencia, dos o más que se pisan (el perfil de velocidad en catálogo, pedido y RADIUS; las interacciones con el cliente en el CRM y en el centro de contacto); y rojo vacío, ningún sistema (riesgos y cumplimiento, la arquitectura, la continuidad). A la derecha, la leyenda y el recuento: treinta y tres capacidades, tres huecos y dos duplicados.* ([ver el diagrama](https://aaramirez.github.io/arquitectura-de-sistemas-telco/18-arquitectura-empresarial.html#18-diagrama-2))

El mapa de aplicaciones responde preguntas que la lista de sistemas no responde: si se retira tal sistema, ¿qué capacidades quedan sin cubrir? Si compramos esta suite, ¿qué capacidades cubre que ya teníamos cubiertas? ¿Dónde invertir primero?

> **Laboratorio interactivo: Mapa de capacidades de Fibra Ejemplo**
>
> Cada capacidad se pinta según cuántos sistemas la cubren. Toca una para ver en el mapa qué sistemas la cubren y si la tarea está repartida o duplicada. Después retira un sistema y mira qué capacidades se quedan sin cubrir.
>
> Toca una capacidad para ver en el mapa qué sistemas la cubren. Las capacidades y los sistemas son los del mapa de aplicaciones del capítulo (figura «El mapa de aplicaciones de Fibra Ejemplo»).
>
> Se usa en la página: https://aaramirez.github.io/arquitectura-de-sistemas-telco/18-arquitectura-empresarial.html#18-lab-1

## Comprar, construir o SaaS

Cada caja del mapa se puede conseguir de tres maneras:

- **Comprar** un producto (con licencia, instalado en los servidores propios o en una nube contratada) y configurarlo.
- **Construir**: desarrollarlo con un equipo propio o contratado, muchas veces sobre piezas de código abierto (FreeRADIUS, GenieACS, NetBox, un motor de procesos como Camunda o Temporal).
- Contratar un **SaaS** (*Software as a Service*, software como servicio): el proveedor lo opera en su nube y se paga una suscripción por uso.

No hay una respuesta buena para todo. Hay cuatro criterios que conviene poner en la mesa siempre, porque cada opción gana en unos y pierde en otros:

- **Costo**: no solo el precio, sino el **costo total de propiedad** (*total cost of ownership*, TCO) a cinco años: licencias o suscripción, infraestructura, personas, soporte y actualizaciones.
- **Plazo**: cuánto tarda en estar en servicio. Un SaaS puede estar listo en semanas; construir lleva meses.
- **Diferenciación y control**: ¿esta capacidad distingue a Fibra Ejemplo de la competencia? Lo que diferencia conviene controlarlo; lo que todos hacen igual (la contabilidad, el correo) conviene comprarlo.
- **Riesgo y salida**: qué pasa si el proveedor sube el precio, cierra o deja de evolucionar, y cuánto cuesta irse (sacar los datos, reemplazar las integraciones). Es el riesgo de quedar **atado al proveedor** (*vendor lock-in*).

*Diagrama: **Dónde cae cada sistema de Fibra Ejemplo.** Un plano con dos ejes: hacia la derecha, cuánto diferencia la capacidad al operador; hacia arriba, cuán particular es el proceso de un telco. Abajo a la izquierda, lo común y genérico: ERP, correo e identidad, que se compran o se contratan como SaaS. Arriba a la izquierda, lo propio del sector pero igual en todos los operadores: facturación, mediación, CRM y FSM, que se compran a especialistas. A la derecha, lo que distingue a Fibra Ejemplo: la app de clientes, el orquestador y el gestor de OLT, donde construir sobre piezas abiertas gana control. En el medio, RADIUS y el ACS, donde el código abierto (FreeRADIUS, GenieACS) hace que construir cueste poco. Cada caja lleva su color de capa.* ([ver el diagrama](https://aaramirez.github.io/arquitectura-de-sistemas-telco/18-arquitectura-empresarial.html#18-diagrama-3))

La matriz de la figura es una guía, no una ley. El gestor de OLT es el mejor ejemplo: muchos operadores lo compran (SmartOLT o el del fabricante, ejemplos del mercado) y les va bien; Fibra Ejemplo decidió construirlo, como cuenta el curso [Gestores de OLT](https://aaramirez.github.io/gestores-de-olt/temario.html), porque tiene OLT de dos marcas y quería controlar la automatización. La misma capacidad, dos respuestas razonables según los pesos que le dé cada operador.

> **Laboratorio interactivo: Comprar o construir**
>
> Cuatro sistemas de Fibra Ejemplo (CRM, facturación, orquestador y gestor de OLT) y tres opciones para cada uno. Mueve los pesos del costo, el plazo, la diferenciación y el riesgo y mira cómo cambia la opción ganadora de cada sistema.
>
> Cada opción tiene una nota de 1 a 5 en cada criterio (más es mejor: más barato, más rápido, más control, menos riesgo). Las notas son un ejemplo razonado para Fibra Ejemplo, no una medición; lo que importa es ver cómo los pesos cambian la decisión.
>
> Se usa en la página: https://aaramirez.github.io/arquitectura-de-sistemas-telco/18-arquitectura-empresarial.html#18-lab-2

## La suite de un proveedor frente a componentes

Al comprar aparece una segunda decisión: ¿una **suite** de un solo proveedor que trae CRM, catálogo, pedido y facturación integrados, o **componentes** de proveedores distintos (lo que en inglés se llama *best of breed*, el mejor de cada clase) que se integran por APIs y por el bus?

**La suite** trae la integración resuelta: los datos de cliente, producto y factura ya están conectados, hay un solo contrato, un solo soporte y un solo plan de versiones. A cambio, el operador queda atado a ese proveedor en varias capacidades a la vez, y si un módulo es flojo (por ejemplo, el CRM) no lo puede cambiar sin tocar todo lo demás.

**Los componentes** permiten elegir lo mejor para cada capacidad y cambiar una pieza sin tocar las otras. A cambio, la integración es trabajo propio: contratos, bus de eventos, orquestación, pruebas entre sistemas y un equipo que mantenga todo eso. Los capítulos 9 a 11 son, en el fondo, el costo de esta libertad.

*Diagrama: **Suite o componentes, el mismo pedazo del mapa.** A la izquierda, una suite: un solo bloque de un proveedor cubre CRM, catálogo, pedido y facturación, con la integración por dentro y una sola puerta hacia el resto del mapa. A la derecha, componentes: cuatro cajas de proveedores distintos, cada una con su contrato publicado, unidas por la pasarela de APIs y el bus de eventos. Debajo de cada lado, lo que gana y lo que paga: la suite gana integración incluida, un contrato y un soporte, y paga atadura y módulos flojos que no se pueden cambiar; los componentes ganan libertad de cambio y lo mejor de cada clase, y pagan la integración, que queda a cargo del operador.* ([ver el diagrama](https://aaramirez.github.io/arquitectura-de-sistemas-telco/18-arquitectura-empresarial.html#18-diagrama-4))

Las Open APIs de TM Forum (capítulo 11) achican la diferencia: si la suite expone TMF620, TMF622 y TMF638, reemplazar un módulo deja de ser imposible. Por eso una buena práctica al comprar una suite es **exigir que sus módulos hablen entre sí por las mismas APIs que publica hacia afuera**, y no por atajos internos.

## Las plataformas de gestión de ISP todo en uno

Para operadores chicos existe una tercera vía: las **plataformas de gestión de ISP** (*Internet Service Provider*, proveedor de servicios de Internet) todo en uno. Productos como Splynx, Sonar o UISP (ejemplos del mercado) combinan, en distinta medida, clientes, planes, facturación, cobros, un servidor RADIUS o la integración con uno, tickets, un portal para el cliente y algo de gestión de la red. Un operador de pocos miles de clientes puede funcionar con una sola de ellas y un par de sistemas al lado.

**Cuándo bastan:** un solo tipo de servicio (Internet residencial), pocas marcas de equipos, procesos simples, un equipo de sistemas chico. La plataforma es, en la práctica, una suite pequeña con la red incluida.

**Cuándo se quedan chicas:** cuando el operador suma televisión y voz con su propio aprovisionamiento, varias centrales con miles de clientes cada una, clientes empresariales con acuerdos de servicio, varias marcas de OLT, un centro de contacto tercerizado que necesita APIs, o reguladores que piden informes que la plataforma no sabe generar. Ahí empieza a aparecer la deuda: planillas al costado, integraciones con la base de datos de la plataforma y procesos que se hacen afuera.

*Diagrama: **Qué cubre una plataforma de ISP todo en uno y dónde se queda chica.** El mapa de Fibra Ejemplo en pequeño, con un marco que encierra lo que suele cubrir una plataforma todo en uno: la web y la app del cliente, el CRM básico, el catálogo de planes, la facturación y los pagos, los tickets y RADIUS. Fuera del marco quedan el orquestador, el gestor de OLT de varias marcas, el FSM, el GIS de planta, el NMS, el lago de datos y el bus. Abajo, una barra que crece con los clientes: con unos pocos miles, la plataforma basta; con decenas de miles, televisión, voz y pymes, se queda chica; con cien mil clientes en ocho centrales, como Fibra Ejemplo, el mapa completo se justifica.* ([ver el diagrama](https://aaramirez.github.io/arquitectura-de-sistemas-telco/18-arquitectura-empresarial.html#18-diagrama-5))

La salida ordenada de una plataforma todo en uno sigue el patrón del capítulo 19: no se reemplaza de golpe, sino que se van sacando capacidades una por una (primero la activación, después la facturación) detrás de una fachada.

## La deuda técnica de arquitectura

La **deuda técnica** (*technical debt*) es el costo futuro de un atajo de hoy: algo que funciona, pero que cada vez cuesta más mantener, cambiar o explicar. En el código se ve como funciones enredadas; en la arquitectura se ve en el mapa, y casi siempre toma una de estas formas:

- **Integraciones ocultas**: un lote nocturno, una planilla o un script que conecta dos sistemas por fuera de la pasarela y del bus, y que nadie dibujó. El lote de cobranza `LOTE-COB-1129` que cortó a Raquel Montes un lunes a las 8:02, aunque había pagado a las 7:40, es una de ellas: leía los pagos con horas de atraso (lo cuenta el curso [Automatizar el BNG](https://aaramirez.github.io/automatizacion-del-bng/temario.html)).
- **Accesos por fuera del flujo**: alguien que cambia la red directo, sin orden, como el CoA mandado a mano desde un portátil que suspendió a Óscar Villalba en lugar de a su vecino.
- **Datos duplicados**: el mismo dato en dos o tres sistemas sin una regla de quién manda. El perfil de velocidad es el ejemplo de este curso.
- **Copias que se volvieron fuente**: la web que muestra el saldo desde la copia nocturna del lago de datos, y no desde la facturación.
- **Sistemas sin dueño**: la mediación sin dueño de seguridad del capítulo 17, o un servidor que «siempre estuvo ahí».

*Diagrama: **La deuda técnica de Fibra Ejemplo, marcada sobre el mapa.** El mapa por capas en pequeño con cinco banderas rojas numeradas. ① Una integración oculta: el lote de cobranza entre pagos y órdenes, por fuera del bus. ② Un acceso por fuera del flujo: un CoA a mano desde un portátil directo a RADIUS y al BNG, sin pasar por órdenes ni por el orquestador. ③ Un dato duplicado: el perfil de velocidad en catálogo, pedido y RADIUS. ④ Una copia que se volvió fuente: la web que lee el saldo del lago de datos. ⑤ Un sistema sin dueño: la mediación. Al costado, para cada bandera, cómo se paga: publicar el pago como evento en el bus, que todo CoA salga de una orden, escribir quién es dueño del perfil, leer el saldo por la pasarela de APIs y nombrar un dueño.* ([ver el diagrama](https://aaramirez.github.io/arquitectura-de-sistemas-telco/18-arquitectura-empresarial.html#18-diagrama-6))

La deuda de arquitectura no se paga toda de una vez. Se **hace visible** (marcarla en el mapa, como en la figura), se **prioriza** por riesgo (el lote de cobranza corta clientes que pagaron: va primero) y se paga de a poco, **aprovechando cada proyecto** que toca esa parte del mapa. Y, sobre todo, se deja de crear: para eso sirven los registros de decisiones y el gobierno de las próximas secciones.

## Registros de decisiones: el ADR

Las decisiones de arquitectura se toman en reuniones, y las reuniones se olvidan. Dos años después, alguien pregunta por qué el perfil de velocidad vive en RADIUS y no en el catálogo, y nadie lo recuerda. El **ADR** (*Architecture Decision Record*, registro de decisión de arquitectura) resuelve eso con un documento corto, uno por decisión, guardado junto al código o en el repositorio de arquitectura.

La plantilla más usada la propuso Michael Nygard en 2011, en su artículo [«Documenting Architecture Decisions»](https://www.cognitect.com/blog/2011/11/15/documenting-architecture-decisions). Tiene cinco partes:

- **Título**: un número y una frase corta que nombra la decisión.
- **Estado**: propuesta, aceptada, obsoleta o reemplazada (con el número del ADR que la reemplaza).
- **Contexto**: las fuerzas en juego, contadas con neutralidad: qué pasa, qué restricciones hay, qué opciones se miraron.
- **Decisión**: lo que se decidió, en voz activa: «Haremos…».
- **Consecuencias**: lo que pasa después de decidir, lo bueno y lo malo. Esta es la parte que más enseña.

Los ADR se conectan con el capítulo 16: viven en el **registro de gobierno** del repositorio de arquitectura y **citan los principios** que aplican («por el principio *un dato, un dueño*…»). Un ADR nunca se borra ni se edita para cambiar la decisión: si cambia, se escribe uno nuevo que **reemplaza** al anterior, y así queda la historia. Cómo se escriben y se revisan como parte del trabajo de un equipo de software está en [Ingeniería de software](https://aaramirez.github.io/desarrollo-de-aplicaciones/temario.html).

### Práctica (en la terminal): Tres ADR para Fibra Ejemplo

Vas a escribir tres registros de decisión en Markdown con la plantilla de Michael Nygard, en una carpeta `adr`. Solo necesitas un editor de texto (el Bloc de notas, TextEdit o Visual Studio Code) y, si quieres verlos con formato, cualquier visor de Markdown. Crea la carpeta y los tres archivos vacíos:

```
# Windows (PowerShell)
mkdir adr
cd adr
New-Item 0001-donde-vive-el-perfil-de-velocidad.md
New-Item 0002-orquestador-propio-o-de-proveedor.md
New-Item 0003-bus-de-eventos-o-punto-a-punto.md

# macOS y Linux
mkdir adr
cd adr
touch 0001-donde-vive-el-perfil-de-velocidad.md
touch 0002-orquestador-propio-o-de-proveedor.md
touch 0003-bus-de-eventos-o-punto-a-punto.md
```

Usa esta plantilla en cada archivo. El primero trae el contexto empezado como ejemplo:

```
# 1. El perfil de velocidad vive en ...

## Estado

Propuesta

## Contexto

El plan «Hogar 500» aparece en cuatro lugares: el catálogo lo vende como
oferta, el pedido lo guarda como producto contratado, RADIUS le entrega al BNG
la política PLAN-500 y la OLT tiene el perfil acceso-500-250 de la ONT. Cuando
Elena subió de 200 a 500 (OS-80455), el cambio tuvo que llegar a los cuatro. Hay que decidir cuál es el
dueño de la velocidad que se aplica en la red y cómo se enteran los demás.
Opciones: ...

## Decisión

Haremos ...

## Consecuencias

- ...
```

1. Completa el ADR 1: ¿quién es el dueño de la velocidad que se aplica en la red (el catálogo define la oferta, RADIUS la aplica) y cómo se traduce una cosa en la otra? Cita el principio «un dato, un dueño» del capítulo 16 y el capítulo 2.
2. Escribe el ADR 2: ¿el orquestador se construye sobre un motor abierto o se compra un producto? Usa los criterios del laboratorio «Comprar o construir» y lo que viste en el capítulo 10.
3. Escribe el ADR 3: ¿los sistemas se avisan por el bus de eventos o se llaman punto a punto? Usa los capítulos 9 y 13 y lo que pasó con el lote de cobranza.
4. En cada uno, escribe al menos tres consecuencias, y que al menos una sea mala.

**Qué observar:** al escribir las consecuencias aparecen cosas que no salían en la conversación: quién mantiene la tabla que traduce «Hogar 500» en `PLAN-500`, quién se despierta si el bus se cae a las tres de la mañana, qué pasa con los clientes cuyo perfil quedó distinto en RADIUS y en el pedido. Si una consecuencia te incomoda, el ADR está funcionando. En el proyecto final (capítulo 20) entregarás tus ADR junto con el resto de la arquitectura.

## Gobierno: quién aprueba qué

Un mapa, unos principios y unos ADR no sirven si cualquiera puede agregar un sistema o una integración sin pasar por nadie. El **gobierno de arquitectura** es el acuerdo sobre **quién decide qué** y **cómo**. En un operador como Fibra Ejemplo alcanza con tres reglas:

| Qué se quiere hacer | Quién lo aprueba | Qué queda escrito |
|---|---|---|
| Un **sistema nuevo** o reemplazar uno | El comité de arquitectura: Fernando, Silvana, el dueño de la capacidad, finanzas y seguridad | Un ADR, el mapa y la CMDB actualizados |
| Una **integración nueva** entre sistemas | Silvana con los dueños de los dos sistemas | Un ADR corto, si se aparta de los principios; el contrato publicado y la flecha en el mapa |
| Un **cambio de contrato**: una versión mayor de una API o una cláusula con un proveedor | Para una API, el dueño del sistema con sus consumidores; para un proveedor, Fernando con compras | La versión nueva, su plan de convivencia y el aviso a los consumidores |

*Diagrama: **Cómo se aprueba un cambio de arquitectura en Fibra Ejemplo.** Un flujo de izquierda a derecha. Un proyecto pide un sistema, una integración o un cambio de contrato. Silvana hace la revisión de arquitectura contra los principios y el mapa. Si es menor y cumple los principios, se registra y sigue. Si es mayor o se aparta de un principio, se escribe un ADR con estado «propuesta», el comité lo revisa y lo acepta, lo rechaza o pide cambios. Un ADR aceptado se guarda en el registro de gobierno, y el mapa y la CMDB se actualizan antes de que el proyecto construya. Debajo, la vida de un ADR: propuesta, aceptada y, años después, reemplazada por uno nuevo, sin borrar el viejo.* ([ver el diagrama](https://aaramirez.github.io/arquitectura-de-sistemas-telco/18-arquitectura-empresarial.html#18-diagrama-7))

El gobierno tiene que ser **liviano**, o la gente lo esquiva. Una revisión de media hora para los cambios mayores y un registro simple para los menores bastan. Lo importante es que **nada entre al mapa sin pasar por ahí**, porque cada integración que se salta la revisión es la deuda técnica del próximo año.

> **Un caso real.** Un operador FTTH de la región compró en cinco años tres sistemas que cubrían la misma capacidad, el registro de casos de atención: uno vino con la plataforma de ISP del principio, otro con el centro de contacto tercerizado y el tercero con un CRM nuevo. Cada compra la aprobó un área distinta, con buenas razones. Cuando dibujaron por primera vez el mapa de capacidades, el duplicado saltó a la vista: tres historias del mismo cliente, ninguna completa. Crearon un comité de arquitectura mensual con una regla única: ningún sistema nuevo sin mostrar en el mapa qué capacidad cubre y cuál deja de cubrir otro. En el primer año, el comité rechazó dos compras y retiró uno de los tres sistemas de casos.

> **En la práctica.** Para empezar: un mapa de capacidades de una página con dos niveles; el mapa de aplicaciones encima, pintado por cobertura, revisado cada seis meses; una carpeta `adr` en el repositorio de arquitectura con una plantilla y las decisiones que ya se tomaron, escritas aunque sea tarde; una lista visible de la deuda técnica, marcada en el mapa y priorizada por riesgo; y un comité mensual corto, con la tabla de quién aprueba qué. Con eso, las conversaciones con los proveedores empiezan por la capacidad y no por la demostración del producto.

Lo que te llevas de este capítulo: **la arquitectura se gobierna con un mapa de capacidades y decisiones escritas, no con la lista de sistemas que se fueron comprando.**

### Pruébate

- **¿Qué diferencia hay entre una capacidad de negocio y un sistema?**
  Respuesta: La capacidad es lo que la empresa tiene que saber hacer (facturar, consultar factibilidad), sin decir cómo ni con qué; el sistema es una de las formas de hacerlo y se puede reemplazar. Las capacidades cambian poco; los sistemas, más.
- **En el mapa de aplicaciones, una capacidad cubierta por tres sistemas, ¿es siempre un problema?**
  Respuesta: No. Si cada sistema hace una parte con una frontera clara (activar un servicio: gestor de OLT, ACS y RADIUS), está repartida y es sano. Es un problema si los tres hacen lo mismo sin una regla de quién manda: eso es un duplicado.
- **¿Qué cuatro criterios conviene pesar al decidir entre comprar, construir o contratar un SaaS?**
  Respuesta: Costo total de propiedad, plazo, diferenciación y control, y riesgo y salida (cuánto cuesta irse del proveedor).
- **¿Qué gana y qué paga una suite frente a componentes?**
  Respuesta: Gana integración incluida, un solo contrato y un solo soporte; paga atadura a un proveedor en varias capacidades y módulos que no se pueden cambiar por separado.
- **¿Cuáles son las cinco partes de un ADR según Michael Nygard?**
  Respuesta: Título, estado, contexto, decisión y consecuencias.
- **Si una decisión registrada en un ADR cambia, ¿qué se hace con el ADR viejo?**
  Respuesta: No se borra ni se edita: se escribe un ADR nuevo y el viejo pasa a estado «reemplazado», con el número del que lo reemplaza.

### Para investigar

*Estas preguntas no se responden en el capítulo: búscalas por tu cuenta.*

1. ¿Qué es el método de mapas de Wardley y cómo ayuda a decidir qué construir y qué comprar?
   Pista: busca «Wardley mapping evolución génesis producto commodity».
2. ¿Cómo se calcula el costo total de propiedad (TCO) de un sistema y qué costos se suelen olvidar?
   Pista: busca «total cost of ownership software costos ocultos».
3. ¿Qué es un modelo de referencia de capacidades del sector, como el que publica TM Forum, y cómo se usa para no empezar de cero?
   Pista: busca «TM Forum business capability map».
4. ¿Qué cláusulas de un contrato de SaaS protegen la salida del cliente (portabilidad de datos, aviso de fin de servicio)?
   Pista: busca «SaaS exit clause data portability».
5. ¿Qué otras plantillas de ADR existen además de la de Nygard, como MADR, y qué agregan?
   Pista: busca en adr.github.io.

### Para saber más

- [Documenting Architecture Decisions, Michael Nygard (inglés)](https://www.cognitect.com/blog/2011/11/15/documenting-architecture-decisions) · lectura
- [Architectural Decision Records: plantillas y herramientas (inglés)](https://adr.github.io/) · referencia
- [Ejemplos y plantillas de ADR, Joel Parker Henderson (inglés)](https://github.com/joelparkerhenderson/architecture-decision-record) · referencia
- [Los marcos de arquitectura empresarial: TOGAF, ArchiMate, Zachman e ISO/IEC 42010, capítulo 16 de este curso](https://aaramirez.github.io/arquitectura-de-sistemas-telco/16-marcos-de-arquitectura.html) · lectura
- [Cambiar un sistema sin apagar el operador, capítulo 19 de este curso](https://aaramirez.github.io/arquitectura-de-sistemas-telco/19-migrar-sin-dejar-de-operar.html) · lectura

---

# Cambiar un sistema sin apagar el operador: estrangulamiento, convivencia y migración de datos

*Fibra Ejemplo tiene que reemplazar un sistema viejo mientras sigue vendiendo, instalando y cobrando todos los días. Este capítulo muestra cómo se hace sin un fin de semana heroico: una fachada que desvía flujo por flujo, dos sistemas que conviven con reglas claras, datos que se migran y se concilian, una corrida en paralelo y un plan de vuelta atrás escrito antes del día del cambio.*

> Versión en Markdown de la página, para leerla con un asistente de IA. Los laboratorios y diagramas interactivos están en https://aaramirez.github.io/arquitectura-de-sistemas-telco/19-migrar-sin-dejar-de-operar.html.

Fernando, el gerente de tecnología de Fibra Ejemplo, entra a la sala con una pregunta corta: «¿Cuándo apagamos el sistema viejo?». Habla del sistema de clientes y pedidos que el operador compró hace quince años, cuando tenía un solo barrio. Guarda los nombres en mayúsculas y sin tildes, escribe la dirección en un solo renglón y no tiene una API decente. El proyecto para reemplazarlo ya compró el sistema nuevo. Falta lo difícil: cambiar uno por otro sin que el centro de contacto deje de atender, sin que las tiendas dejen de vender y sin que nadie reciba una factura equivocada.

Silvana Ocampo, la arquitecta de sistemas, contesta con otra pregunta: «¿Qué flujo quieres que deje de pasar por el viejo primero?». En esa respuesta está todo el capítulo. Un sistema que está en el centro del mapa no se apaga: se le van quitando flujos, uno por uno, hasta que no le queda nada que hacer.

## La analogía del puente que se reemplaza con el tráfico pasando

> **Imagínalo así.** Una ciudad tiene que reemplazar un puente viejo por el que pasan miles de autos al día. Cerrarlo un fin de semana y abrir el nuevo el lunes suena rápido, pero si el lunes el puente nuevo tiene una falla, la ciudad queda partida en dos. Lo que hacen los ingenieros es construir el puente nuevo al lado, poner un desvío con señales antes de la entrada y pasar el tráfico carril por carril: primero las bicicletas, después los autos livianos, al final los camiones. Durante unos meses funcionan los dos puentes y los conductores casi no lo notan, porque el desvío los lleva solo. Si un carril nuevo se agrieta, se vuelve a mandar ese tráfico al puente viejo en minutos. Cuando el último camión cruza por el nuevo, se demuele el viejo.

En un operador, los autos son los pedidos que llegan cada segundo (consultas, altas, cambios de plan, bajas), el puente viejo es el sistema que se reemplaza, el nuevo es el que se compró o se construyó, y el desvío con señales es una pieza de software llamada **fachada** (*facade*): un punto único al que le hablan los canales y que decide, con una regla, qué sistema atiende cada pedido. Este capítulo cuenta cómo se instala ese desvío, cómo conviven los dos puentes y qué se hace el día en que se pasa cada carril.

## Todo de una vez, por segmentos o en convivencia

Hay tres maneras de cambiar un sistema y cada una paga el riesgo en un lugar distinto.

**Todo de una vez** (*big bang*, el «gran estallido»). Se prepara el sistema nuevo durante meses, se elige un fin de semana, se migran todos los datos, se reconectan todas las integraciones y el lunes todo el operador trabaja en el nuevo. Es la más corta en el calendario y la más simple de explicar: no hay un período en que dos sistemas tengan el mismo dato. Pero concentra todo el riesgo en una sola noche. Si algo sale mal, la vuelta atrás es todo o nada, y casi siempre «nada», porque el lunes a las diez ya entraron pedidos al sistema nuevo que el viejo no conoce.

**Por segmentos.** Se divide a los clientes en grupos que no se mezclan y se los pasa de a uno: primero Las Acacias, después Los Pinos, después el resto; o primero los clientes de prepago y después los de pospago. El riesgo de cada paso es más chico y lo aprendido con el primer grupo sirve para el segundo. Exige que los datos se puedan partir de verdad: si un cliente tiene un servicio en cada barrio, o si la facturación consolida varias cuentas, el corte por segmentos se complica.

**En convivencia, flujo por flujo.** Los dos sistemas funcionan a la vez durante meses detrás de la fachada, y lo que se pasa de a uno no son clientes sino **flujos**: primero las consultas, después las altas, después los cambios de plan, al final las bajas. Cada paso es chico y se puede deshacer en minutos. El precio es la convivencia misma: mientras dure, hay que mantener sincronizados dos sistemas que tienen, en parte, los mismos datos.

*Diagrama: **Tres maneras de cambiar un sistema.** Doce meses de proyecto, de izquierda a derecha; el gris es el tiempo que atiende el viejo, el verde el que atiende el nuevo y el rayo, el momento de cada cambio. Arriba, todo de una vez: un solo rayo en el mes 9 para todo el operador. En el medio, por segmentos: un rayo por barrio. Abajo, en convivencia: un rayo por flujo (consultas, altas, cambios de plan y bajas) y una línea punteada cuando por fin se apaga el viejo. A la derecha, el riesgo del peor día, cómo se vuelve atrás y cuánto tiempo conviven los dos sistemas.* ([ver el diagrama](https://aaramirez.github.io/arquitectura-de-sistemas-telco/19-migrar-sin-dejar-de-operar.html#19-diagrama-1))

Ninguna es siempre la mejor. Todo de una vez conviene para un sistema chico, con pocas integraciones, cuyos datos no se pueden partir y que se puede probar entero antes. Por segmentos conviene cuando los clientes se dividen limpiamente. La convivencia conviene para lo que está en el centro del mapa y tiene muchos canales e integraciones alrededor, como el pedido, el CRM, la facturación o el orquestador: justo los sistemas que más daño hacen si fallan una noche entera. Fibra Ejemplo eligió la convivencia para su sistema de clientes y pedidos, y el resto del capítulo la sigue.

## El patrón de estrangulamiento: una fachada que desvía de a poco

El nombre lo puso Martin Fowler, un ingeniero de software británico, en 2004. En los bosques de Queensland, en Australia, vio una higuera que nace en la copa de otro árbol, baja sus raíces hasta el suelo y lo va envolviendo durante años, hasta que el árbol de adentro muere y la higuera queda en pie sola. Lo llamó **patrón de estrangulamiento** (*strangler fig pattern*, el patrón de la higuera estranguladora): el sistema nuevo crece alrededor del viejo, le va quitando funciones y, cuando el viejo ya no hace nada, se retira sin que nadie lo extrañe.

La pieza que lo hace posible es la fachada. Técnicamente es un **proxy inverso** (*reverse proxy*, intermediario inverso): un programa que recibe los pedidos de los clientes en nombre de uno o varios servidores y se los reenvía al que corresponde. En producción ese papel lo cumplen productos como nginx, Caddy o HAProxy, o la propia **pasarela de APIs** (*API gateway*) del operador. La fachada tiene tres trabajos:

1. **Un contrato que no cambia.** Los canales le piden siempre lo mismo y de la misma forma (por ejemplo, `GET /clientes/48214`) y reciben siempre la misma respuesta. Ese contrato estable es lo que hace que el cliente no note nada.
2. **Una regla de enrutamiento** (*routing rule*). Una tabla chica que dice qué sistema atiende cada tipo de pedido: «consultas → nuevo, altas → viejo». Cambiar la regla es cambiar el desvío.
3. **Traducir.** Cada sistema guarda los datos a su manera. La fachada convierte el pedido del canal al formato de cada uno y la respuesta de cada uno al contrato público.

*Diagrama: **El estrangulamiento en cuatro etapas.** ① Antes: cada canal le habla directo al sistema viejo. ② Se pone la fachada en medio y todo sigue yendo al viejo; el nuevo ya existe, pero no recibe tráfico. ③ La fachada manda las consultas al nuevo y las altas todavía al viejo, y los dos se copian lo que escriben. ④ Todo va al nuevo, el viejo se apaga y la fachada se queda como la puerta de siempre. El paso de ① a ② parece no cambiar nada y es el más importante: desde ahí, cada desvío es cambiar una regla.* ([ver el diagrama](https://aaramirez.github.io/arquitectura-de-sistemas-telco/19-migrar-sin-dejar-de-operar.html#19-diagrama-2))

Fíjate en el paso de ① a ②. Si cada canal le hablaba directo al sistema viejo, poner la fachada obliga a tocar todos los canales una vez, y es mejor hacerlo antes de empezar a migrar, cuando la fachada todavía no desvía nada. En Fibra Ejemplo ese trabajo ya está hecho: en el mapa, la web, la app y el centro de contacto le hablan a la pasarela de APIs y no a cada sistema ([capítulo 9](https://aaramirez.github.io/arquitectura-de-sistemas-telco/09-apis-eventos-y-buses.html)). La capa de integración, que parecía un costo extra, es la que permite cambiar un sistema sin tocar los canales.

El orden de los desvíos importa:

- **Primero las consultas.** Solo leen. Si el sistema nuevo contesta mal, nadie pierde un dato; el cliente vuelve a preguntar y la regla vuelve al viejo en un minuto. Además prueban la migración de datos con tráfico real: si un cliente no aparece en el nuevo, se nota de inmediato.
- **Después las altas.** Escriben, pero crean datos que no tienen historia: un cliente nuevo no tiene facturas viejas ni cambios pendientes.
- **Después los cambios de plan.** Tocan clientes que ya existen y que nacieron en el viejo. Con este paso, el dueño de esos clientes pasa a ser el nuevo.
- **Al final las bajas.** Cierran la facturación, liberan recursos de la red y recuperan equipos. Un error aquí cobra de más o deja puertos fantasma, que es lo que más cuesta encontrar después.

Así se ve, mensaje por mensaje, la fachada de la práctica con las dos reglas ya desviadas al sistema nuevo.

*Diagrama: **Una consulta y un alta pasando por la fachada.** Participantes: la app, la fachada, el sistema nuevo y el viejo (borde punteado); el tiempo corre hacia abajo y las respuestas van en gris. En la consulta (① a ⑤), la fachada lee su regla, le pide el cliente 48214 al nuevo en su formato y le devuelve a la app el contrato de siempre. En el alta (⑥ a ⑪), la fachada traduce el pedido, el nuevo le asigna el número 60001 y, antes de responder, copia el alta al viejo (⑧), porque mientras conviven hay procesos que todavía leen de allí. La app nunca sabe qué sistema le contestó.* ([ver el diagrama](https://aaramirez.github.io/arquitectura-de-sistemas-telco/19-migrar-sin-dejar-de-operar.html#19-diagrama-3))

Ahora prueba tú el orden. Mueve los flujos de un sistema al otro y mira el tráfico, el riesgo y lo que hay que sincronizar en cada paso.

> **Laboratorio interactivo: Estrangula el sistema viejo**
>
> Pasa cada flujo (consultas, altas, cambios de plan, bajas) del viejo al nuevo con su botón y mira cómo cambia el grosor de cada flecha, el riesgo del paso y las copias que hacen falta entre los dos sistemas. Mueve el deslizador de fallas del nuevo y compara cuántas escrituras fallidas deja cada orden. Cuando todo vaya al nuevo, apaga el viejo, y después prueba a volver un flujo atrás.
>
> Números de ejemplo para un día de Fibra Ejemplo. Prueba primero el orden del capítulo (consultas, altas, cambios, bajas) y después muévelo al revés.
>
> Se usa en la página: https://aaramirez.github.io/arquitectura-de-sistemas-telco/19-migrar-sin-dejar-de-operar.html#19-lab-1

### Práctica (en la terminal): Una fachada de estrangulamiento en Python

Vas a correr tres programas mínimos del curso: el sistema viejo (puerto 8101), el nuevo (8102) y la fachada (8100), y a desviar primero las consultas y luego las altas cambiando una regla. Solo necesitas Python 3.8 o más nuevo: usan la biblioteca estándar, no hay nada que instalar ni Docker. Descarga el código de las prácticas del curso y entra a la carpeta del capítulo:

```
# Windows (PowerShell)
Invoke-WebRequest -Uri https://aaramirez.github.io/arquitectura-de-sistemas-telco/arquitectura-ejemplo.zip -OutFile arquitectura-ejemplo.zip
Expand-Archive arquitectura-ejemplo.zip -DestinationPath .
cd arquitectura-ejemplo\cap19
python viejo.py
python nuevo.py
python fachada.py
python cliente.py consulta 48214
python cliente.py regla consultas nuevo
python cliente.py consulta 48214
python cliente.py consulta 48211
python cliente.py alta "Inés Rivas" 225 "Hogar 500"
python cliente.py regla altas nuevo
python cliente.py alta "Inés Rivas" 226 "Hogar 500"
python cliente.py directo viejo 60001
python cliente.py estado
python probar.py

# macOS y Linux
curl -LO https://aaramirez.github.io/arquitectura-de-sistemas-telco/arquitectura-ejemplo.zip
unzip arquitectura-ejemplo.zip
cd arquitectura-ejemplo/cap19
python3 viejo.py
python3 nuevo.py
python3 fachada.py
python3 cliente.py consulta 48214
python3 cliente.py regla consultas nuevo
python3 cliente.py consulta 48214
python3 cliente.py consulta 48211
python3 cliente.py alta "Inés Rivas" 225 "Hogar 500"
python3 cliente.py regla altas nuevo
python3 cliente.py alta "Inés Rivas" 226 "Hogar 500"
python3 cliente.py directo viejo 60001
python3 cliente.py estado
python3 probar.py
```

1. Abre tres terminales en la carpeta `cap19` y arranca un servicio en cada una, en orden: `viejo.py`, `nuevo.py` y `fachada.py`. Al arrancar, el nuevo dice cuántos clientes migró del viejo y cuáles rechazó.
2. En una cuarta terminal, consulta a Carmen (48214) por la fachada. Debajo de `HTTP 200` verás qué sistema atendió.
3. Desvía las consultas al nuevo con `regla consultas nuevo` y repite la consulta. Compara las dos respuestas. Mira en la terminal de la fachada cómo cambia el sistema que atiende, sin reiniciar nada: la regla está en `reglas.json` y se lee en cada pedido.
4. Consulta a Elena (48211) y busca en la terminal de la fachada la línea del respaldo.
5. Da un alta: todavía entra por el viejo. Desvía las altas y da otra. Mira el número que recibe cada una y consulta al viejo directamente el cliente 60001.
6. Detén los servicios con Ctrl+C. `probar.py` hace todo el recorrido solo (incluida una vuelta atrás y una caída del nuevo) con una copia temporal de las reglas.

**Qué observar:** el cuerpo de la respuesta es idéntico atienda quien atienda, y eso es lo que hace que el cliente no note el cambio: un contrato que no se mueve y una fachada que traduce. Elena no pasó la migración porque su dirección vieja («CALLE LOS SAUCES 14») no tiene número de casa; la fachada la pide al viejo como respaldo y lo anota, para que el hueco se vea y se corrija. Los dos sistemas numeran en rangos distintos (48… y 60…) para que dos altas no reciban el mismo número mientras conviven, y cada alta del nuevo llega al viejo por `/replica`: eso es lo que hay que sincronizar mientras haya alguien que lea del viejo. Fíjate también en Carmen: sale «Carmen Diaz», sin tilde, porque el viejo nunca la guardó y la migración no puede inventarla. En producción, la fachada sería nginx, Caddy o la pasarela de APIs, y la copia viajaría por el bus de eventos, pero las preguntas son las mismas.

## Convivencia: dos sistemas con el mismo dato y la regla que decide cuál manda

Durante la convivencia hay clientes cuyos datos están en los dos sistemas. Eso no rompe la regla del [capítulo 2](https://aaramirez.github.io/arquitectura-de-sistemas-telco/02-fuente-de-verdad.html) (un dato, un dueño) siempre que se cumpla una condición: **en cada momento, cada dato tiene un solo dueño, y la copia va siempre del dueño hacia el otro sistema.** Lo que cambia de una fase a otra es quién es el dueño.

*Diagrama: **Quién manda durante la convivencia.** Una fila por dato (cliente existente, cliente nuevo, producto contratado, pedido en curso y número de cliente) y una columna por fase, de «antes» a «viejo apagado». En cada celda, la estrella marca al dueño en esa fase y la flecha, hacia dónde va la copia; el verde es el nuevo y el gris, el viejo. Un cliente nuevo es del nuevo desde que las altas se desvían; uno existente, desde que se desvían los cambios. Un pedido en curso termina en el sistema donde nació.* ([ver el diagrama](https://aaramirez.github.io/arquitectura-de-sistemas-telco/19-migrar-sin-dejar-de-operar.html#19-diagrama-4))

Hay cuatro decisiones que no se pueden dejar para después:

**Hacia dónde va cada copia.** Mientras los cambios de plan se hagan en el viejo, el viejo es dueño de los clientes existentes y le copia al nuevo cada modificación; cuando los cambios se desvían, la dirección se invierte. Si se copia en los dos sentidos a la vez sin una regla, tarde o temprano un cambio pisa a otro.

**Cómo viaja la copia.** Hay tres formas, de mejor a peor. Un **evento** por el bus (*event*), como el `servicio.modificado` del [capítulo 9](https://aaramirez.github.io/arquitectura-de-sistemas-telco/09-apis-eventos-y-buses.html): el dueño avisa y el otro se entera, aunque esté apagado un rato. La **captura de cambios** (*Change Data Capture*, CDC): un programa lee el registro de transacciones de la base del viejo y publica cada cambio, sin tocar su código, que es útil cuando el viejo no sabe publicar eventos. Y la **escritura doble** (*dual write*): el canal o la fachada escriben en los dos sistemas a la vez. Parece la más simple y es la más peligrosa: si una escritura funciona y la otra falla, los dos sistemas quedan distintos y nadie sabe cuál tiene razón. En la práctica la copia la hace el sistema nuevo, que es el dueño de sus altas, y si el viejo no contesta la deja pendiente para reintentarla.

**Quién reparte los identificadores.** Si los dos sistemas dan altas, los dos numeran. Para que no choquen se usan rangos separados (el viejo del 48403 en adelante, el nuevo desde el 60001) o un solo emisor de números al que los dos le piden. Un número de cliente repetido es de los errores más caros de deshacer, porque ya salió en un contrato, en una factura y en la cuenta RADIUS de la línea.

**Qué pasa con lo que está a medio camino.** Un pedido que nació en el viejo y todavía no terminó (el alta de una casa con la visita del técnico agendada para el jueves) termina en el viejo. Moverlo a la mitad obliga a migrar también su estado y sus pasos, y es la fuente de las órdenes que se quedan a medias. Con la regla «termina donde nació», el viejo se vacía solo a medida que sus pedidos se cumplen.

> **En la práctica.** Durante la convivencia, la pantalla del agente de Contacto Uno tiene que mostrar lo mismo venga de donde venga, y Lucía no tiene por qué saber qué sistema atiende a cada cliente. Lo que sí conviene que sepa es qué hacer cuando algo no cuadra: si el plan que ve no es el que el cliente dice tener, no lo corrige a mano en ninguno de los dos sistemas (corregir la copia empeora la diferencia), sino que abre un caso con la etiqueta de la migración. Ese caso llega al equipo que concilia, que lo corrige en el dueño y deja que la copia se actualice sola.

## Migrar datos: limpiar, mapear identificadores, cargar y conciliar

Los datos son la mitad del trabajo de una migración, y casi siempre la mitad más larga. El proceso tiene cinco etapas que se conocen por las siglas **ETL** (*Extract, Transform, Load*, extraer, transformar y cargar), con la conciliación al final.

*Diagrama: **Las cinco etapas de una migración de datos.** Extraer del viejo; limpiar (direcciones a una sola forma, duplicados fusionados, lo imposible rechazado); mapear los identificadores con una tabla de equivalencias; cargar en el nuevo; y conciliar, donde lo que salió tiene que ser igual a lo que entró, más lo rechazado, más lo fusionado. Debajo, lo que le pasa a cada cliente de Fibra Ejemplo en cada etapa. La flecha de vuelta lleva los rechazados al origen: se corrigen allí y entran en la próxima corrida, el delta.* ([ver el diagrama](https://aaramirez.github.io/arquitectura-de-sistemas-telco/19-migrar-sin-dejar-de-operar.html#19-diagrama-5))

**Extraer.** Se sacan los datos del viejo, si se puede por una API o una exportación, y si no, directo de su base. Se hace muchas veces: la primera **carga inicial** (*initial load*) trae todo, y después cada **delta** trae solo lo que cambió desde la anterior. En la práctica, el nuevo hace la carga inicial al arrancar y `cliente.py migrar` trae el delta.

**Limpiar.** Lo que el viejo toleró durante años sale a la luz: la misma persona cargada dos veces con una coma de diferencia, direcciones escritas de cinco formas, códigos de plan que ya no existen, teléfonos con letras. Cada problema tiene tres salidas posibles: se arregla con una regla (normalizar la dirección contra el catálogo de calles del GIS), se fusiona (dos registros de una persona se vuelven uno) o se rechaza y se corrige en el origen. Nunca se inventa: si el viejo no guardó la tilde de «Díaz», la migración no la sabe.

**Mapear identificadores.** El resultado más valioso de la migración es la **tabla de equivalencias** (*crosswalk*, tabla de cruce): para cada número viejo, el nuevo; para cada servicio, su cliente y su recurso en la red. Con ella se traducen las facturas viejas, los tickets abiertos y los servicios que apuntaban al cliente con su número anterior. Se guarda años después del cambio, porque alguien va a preguntar «¿quién era este cliente en el sistema viejo?». Aquí aparece la trampa del [capítulo 2](https://aaramirez.github.io/arquitectura-de-sistemas-telco/02-fuente-de-verdad.html): si el viejo unía el servicio al cliente por la dirección escrita y la limpieza corrige esa dirección, el servicio queda **huérfano** (*orphan*): un registro que apunta a algo que ya no existe. Por eso se une por el número de servicio, el puerto (`0/5/3/5` de la `OLT-NORTE-1` para Carmen) o la cuenta RADIUS, nunca por un texto.

**Cargar.** Se escribe en el nuevo por lotes, con un registro de qué entró y qué no, de manera que la carga se pueda repetir sin duplicar nada.

**Conciliar.** Se cuenta y se compara. La cuenta tiene que cerrar: los mil clientes que salieron son los que entraron, más los rechazados, más los que se fusionaron. Además se cruzan los datos que dependen de otros: ningún servicio sin cliente, ninguna factura sin cuenta, ninguna ONT activa sin servicio. Las técnicas son las de la reconciliación del [capítulo 2](https://aaramirez.github.io/arquitectura-de-sistemas-telco/02-fuente-de-verdad.html), ahora entre el sistema viejo y el nuevo.

Todo esto se ensaya varias veces antes del día del cambio, con copias completas de los datos de producción, hasta que la conciliación cierra sola. Una migración que se corre por primera vez el día del cambio es un salto al vacío.

> **Laboratorio interactivo: Mapa de identificadores**
>
> Migra mil clientes simulados del sistema viejo al nuevo. Activa las reglas de limpieza una por una (fusionar duplicados, normalizar direcciones, unir servicios por número, usar la tabla de equivalencias) y mira qué cuadros quedan huérfanos o rechazados y si la conciliación cierra. Fíjate en lo que pasa con los servicios unidos por la dirección cuando normalizas las direcciones sin unirlos por número. Busca a Elena y a Carmen en la lista.
>
> Datos simulados de mil clientes del sistema viejo, numerados del 47500 al 48499, con 40 personas cargadas dos veces, 30 direcciones sin número de casa (20 se pueden arreglar con el catálogo de calles del GIS) y 60 servicios que el viejo une al cliente por la dirección escrita.
>
> Se usa en la página: https://aaramirez.github.io/arquitectura-de-sistemas-telco/19-migrar-sin-dejar-de-operar.html#19-lab-2

## Correr en paralelo y comparar: facturas, órdenes y sesiones

La prueba más convincente de que el sistema nuevo hace lo mismo que el viejo es ponerlos a hacer lo mismo y comparar. Se llama **corrida en paralelo** (*parallel run*) o **modo sombra** (*shadow mode*): las mismas entradas entran a los dos sistemas, el viejo produce el resultado de verdad y el nuevo produce el suyo en la sombra, sin que salga hacia nadie.

*Diagrama: **Correr en paralelo y comparar.** Las mismas entradas del ciclo (uso, pagos, altas y cambios de plan) entran a los dos sistemas. El viejo produce la factura que se manda; el nuevo, una factura en la sombra que no sale. Un comparador las cruza por número de cuenta y reparte cada diferencia en cuatro cajas: iguales, redondeo dentro de la tolerancia, error del nuevo (se corrige antes del cambio) y diferencias que en realidad son mejoras o errores del viejo (se documentan). Abajo, lo mismo con órdenes, pedidos y sesiones.* ([ver el diagrama](https://aaramirez.github.io/arquitectura-de-sistemas-telco/19-migrar-sin-dejar-de-operar.html#19-diagrama-6))

Tres comparaciones cubren casi todo lo que importa en un operador:

- **Facturas.** Cuenta por cuenta, cargo por cargo. Se fija antes una **tolerancia** (*tolerance*): una diferencia de un centavo por redondeo se acepta, una de un mes de servicio no. La diferencia que más enseña es la que resulta ser un error del viejo, como un prorrateo que llevaba años mal calculado; no se copia en el nuevo, se documenta y se decide qué decirles a los clientes.
- **Órdenes.** La misma orden de servicio tiene que terminar en el mismo estado en los dos sistemas: si el viejo dice «cumplida» y el nuevo «esperando al técnico», hay una regla distinta en algún lugar.
- **Sesiones.** Lo que el sistema nuevo mandaría a la red tiene que ser lo que la red ya tiene: el perfil `PLAN-500` de la cuenta RADIUS de Carmen, la VLAN de su servicio, la configuración de su ONT. Se compara sin mandar nada, leyendo.

La comparación se hace por identificador, y aquí vuelve a pagar la tabla de equivalencias: sin ella no se sabe qué factura del nuevo corresponde a qué factura del viejo. El paralelo dura lo suficiente para cubrir los casos raros: en facturación, al menos un ciclo completo, y mejor dos, para ver un cierre de mes con prorrateos, créditos y mora.

> **Un caso real.** Un operador FTTH de la región reemplazó su sistema de órdenes y quiso ahorrarse la corrida en paralelo porque «las pruebas daban bien». A las tres semanas, el equipo de cobranza notó que los clientes que se mudaban seguían pagando dos servicios: el nuevo sistema creaba el servicio en la casa nueva pero no cerraba el de la casa vieja cuando la orden tenía dos visitas. El viejo lo hacía por una regla que nadie había documentado. Corrigieron el error, devolvieron lo cobrado de más y, para el siguiente sistema que reemplazaron, corrieron un mes en paralelo comparando orden por orden. Encontraron otras cuatro reglas escondidas antes del cambio.

## El día del cambio y el plan de vuelta atrás

Con la convivencia, el «día del cambio» no es uno: hay uno por cada flujo que se desvía. Cada uno sigue el mismo guion, y el guion se escribe y se ensaya antes.

*Diagrama: **El día del cambio de las altas al sistema nuevo.** Una línea de tiempo del martes por la noche al jueves. A las 21:30, la lista de condiciones; a las 22:00, la decisión de seguir o no; a las 22:05, el cambio de la regla; a las 22:10, las pruebas de humo; hasta las 23:00, la vigilancia de los indicadores; a las 6:00, el primer turno de ventas; y 48 horas más de vigilancia antes de la siguiente regla. La rama roja es la vuelta atrás: si un indicador pasa su umbral, la regla vuelve al viejo en un minuto y las altas que alcanzaron a entrar al nuevo ya tienen su copia en el viejo.* ([ver el diagrama](https://aaramirez.github.io/arquitectura-de-sistemas-telco/19-migrar-sin-dejar-de-operar.html#19-diagrama-7))

**La lista de condiciones** (*go/no-go*, seguir o no seguir). Antes de tocar nada, se revisa una lista escrita: la última migración del delta cerró sin diferencias, las copias al viejo están al día, el paralelo de la semana no mostró errores nuevos, el equipo está en la sala, Contacto Uno sabe lo que va a pasar y no hay otro cambio grande esa noche. Si una condición no se cumple, no se sigue. Decidir con datos y no con ganas es lo que separa una migración aburrida de una heroica.

**El cambio.** Con la fachada, es cambiar una línea de una regla. Se elige la hora de menos tráfico para el flujo que se desvía: las altas casi no ocurren de noche; la cobranza, en cambio, tiene su pico al empezar el día.

**Las pruebas de humo** (*smoke tests*). Unas pocas operaciones reales que prueban que lo básico funciona: un alta de prueba con un cliente interno, una consulta, la copia que llega al viejo. Se llaman así por la vieja costumbre de encender un aparato recién armado y ver si sale humo.

**La vigilancia.** Antes del cambio se fijan los indicadores y sus umbrales: porcentaje de errores de la fachada, demora de las respuestas, copias pendientes hacia el viejo, reclamos en Contacto Uno. La [observabilidad](https://aaramirez.github.io/arquitectura-de-sistemas-telco/08-datos-y-transversales.html) los muestra en un tablero.

**La vuelta atrás** (*rollback*). Es la razón de todo el método. Si un indicador pasa su umbral, la regla vuelve al viejo, y como cada alta del nuevo ya se copió al viejo, no se perdió nada: solo hay que conciliar las que entraron en esos minutos. La vuelta atrás tiene un **punto de no retorno** (*point of no return*): el momento después del cual volver cuesta más que arreglar hacia adelante. Para las altas casi no existe; para las bajas llega cuando la red ya liberó los puertos; para el sistema entero, cuando se apaga el viejo y deja de recibir copias. Ese momento se elige a propósito y se anuncia, no se descubre.

En el mapa, el día del cambio de un sistema central se parece mucho a apagarlo un rato. Si en la ventana del cambio no hay ni viejo ni nuevo, lo que le llega por API se corta y lo que le llega por eventos espera en el bus. Pruébalo.

> **Laboratorio interactivo: El día del cambio en el mapa**
>
> Elige el sistema que Fibra Ejemplo está cambiando y cuántas horas dura la ventana en que ninguno de los dos atiende. El mapa lo muestra apagado y la tabla dice qué flujo se corta, cuál solo se atrasa y cuántas altas, cambios y bajas fallarían. Después convierte en eventos lo que le llega por API y mira cuántos cortes se vuelven esperas.
>
> El sistema elegido queda apagado en el mapa mientras dura la ventana. El botón convierte en eventos las llamadas que le llegan por API (sus propios avisos y lotes no cambian). Ritmo de un día típico: 60 altas, 400 cambios de plan y 40 bajas.
>
> Se usa en la página: https://aaramirez.github.io/arquitectura-de-sistemas-telco/19-migrar-sin-dejar-de-operar.html#19-lab-3

Las mismas ideas sirven para cambios que no son migraciones: el despliegue por etapas de la configuración de los BNG, que empieza por el equipo de respaldo, está en el capítulo [«Validar y desplegar sin cortar a nadie» de Automatizar el BNG](https://aaramirez.github.io/automatizacion-del-bng/12-desplegar-sin-cortar.html), y la gestión de cambios con su comité, en el [capítulo 17](https://aaramirez.github.io/arquitectura-de-sistemas-telco/17-gestion-de-servicios-y-gobierno.html).

## El caso de la facturación, a fondo en BSS

La facturación es el sistema más temido de migrar, por tres razones que no tienen los demás: tiene **saldos** que no pueden moverse ni un centavo, tiene **ciclos** (no se migra a mitad de un ciclo, sino al cierre) y tiene **facturas emitidas** que la ley obliga a conservar con su numeración. El método es el de este capítulo (convivencia, migración de datos, paralelo factura por factura y vuelta atrás), con esas tres restricciones encima. El detalle está en el curso BSS, en el capítulo 13, «Migrar el BSS sin dejar de facturar» ([temario del curso BSS](https://aaramirez.github.io/bss/temario.html)). Para el lado de la red, el ciclo de vida de cada servicio durante las migraciones está en el [capítulo 11 de OSS](https://aaramirez.github.io/oss/11-ciclo-de-vida-del-servicio.html).

Fernando ya tiene su respuesta. El sistema viejo de clientes y pedidos no se apaga en una fecha: se apaga cuando la fachada lleva un mes sin mandarle nada, la última copia ya no tiene quién la lea y la conciliación de la última semana dio cero. La fecha es una consecuencia.

**Lo que te llevas:** se migra por flujos y con vuelta atrás, nunca de un golpe y a ciegas.

### Pruébate

- **¿Qué hace una fachada de estrangulamiento y qué tres trabajos cumple?**
  Respuesta: Recibe todos los pedidos de los canales y decide qué sistema atiende cada uno. Mantiene un contrato que no cambia, aplica una regla de enrutamiento y traduce entre el contrato y el formato de cada sistema.
- **¿Por qué se desvían primero las consultas?**
  Respuesta: Porque solo leen: si el nuevo se equivoca nadie pierde datos, la vuelta atrás es inmediata, y prueban la migración con tráfico real.
- **Durante la convivencia, ¿cómo se cumple la regla «un dato, un dueño»?**
  Respuesta: En cada momento, cada dato tiene un solo dueño y la copia va del dueño hacia el otro sistema; lo que cambia de una fase a otra es quién es el dueño.
- **¿Por qué la escritura doble es peligrosa?**
  Respuesta: Porque si una de las dos escrituras falla, los sistemas quedan distintos y nadie sabe cuál tiene razón.
- **¿Para qué sirve la tabla de equivalencias y por qué se guarda después del cambio?**
  Respuesta: Une cada identificador viejo con el nuevo (clientes, servicios, recursos), traduce facturas, tickets y servicios, permite comparar en el paralelo y responde años después quién era un cliente en el sistema viejo.
- **La migración sacó 1.000 clientes; se cargaron 950 y se fusionaron 38. ¿Cuántos tienen que figurar como rechazados para que la conciliación cierre?**
  Respuesta: 12, porque 950 + 12 + 38 = 1.000.
- **¿Qué es el punto de no retorno de una vuelta atrás?**
  Respuesta: El momento después del cual volver al sistema viejo cuesta más que arreglar hacia adelante; se elige y se anuncia antes.

### Para investigar

*Estas preguntas no se responden en el capítulo: búscalas por tu cuenta.*

1. ¿Cómo lee una herramienta de captura de cambios, como Debezium, el registro de transacciones de una base de datos sin tocar el programa que la usa?
   Pista: busca «Debezium change data capture binlog WAL».
2. ¿Qué es un despliegue canario (*canary release*) y de dónde viene el nombre?
   Pista: busca «canary release Martin Fowler».
3. ¿Qué son las banderas de funcionalidad (*feature flags*) y en qué se parecen a la regla de la fachada?
   Pista: busca «feature toggles Pete Hodgson».
4. ¿Qué dice la ley de Conway y qué tiene que ver con los sistemas que se migran?
   Pista: busca «Conway's law 1968».
5. ¿Qué exigen las normas de facturación electrónica de tu país sobre la numeración y la conservación de las facturas emitidas?
   Pista: busca el sitio de la autoridad tributaria de tu país y «facturación electrónica numeración».

### Para saber más

- [Strangler Fig Application, de Martin Fowler (inglés)](https://martinfowler.com/bliki/StranglerFigApplication.html) · lectura
- [Patterns of Legacy Displacement, de Ian Cartwright, Rob Horn y James Lewis (inglés)](https://martinfowler.com/articles/patterns-legacy-displacement/) · lectura
- [El patrón Strangler Fig en el Centro de Arquitectura de Azure (inglés)](https://learn.microsoft.com/en-us/azure/architecture/patterns/strangler-fig) · referencia
- [Parallel Change, de Danilo Sato (inglés)](https://martinfowler.com/bliki/ParallelChange.html) · lectura
- [El módulo proxy de nginx (inglés)](https://nginx.org/en/docs/http/ngx_http_proxy_module.html) · referencia
- [http.server, la biblioteca de Python que usa la práctica (inglés)](https://docs.python.org/3/library/http.server.html) · referencia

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
