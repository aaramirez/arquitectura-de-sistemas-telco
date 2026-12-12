---
titulo: "Tabla de contenido"
curso: "Arquitectura de los sistemas de un telco: qué hace cada uno y cómo se hablan"
url: https://aaramirez.github.io/arquitectura-de-sistemas-telco/temario.html
autor: "Alexander A. Ramírez M."
licencia: "CC BY-SA 4.0 (https://creativecommons.org/licenses/by-sa/4.0/deed.es)"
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
