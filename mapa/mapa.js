/* mapa.js: GENERADO por mapa/construir.py a partir de componente.js y los JSON de mapa/. No lo edites a mano. */
/* MapaFibra: el mapa interactivo de los sistemas de Fibra Ejemplo (curso «Arquitectura de los sistemas de un telco»).
   Código fuente del componente. mapa/construir.py le incorpora los datos y escribe mapa/mapa.js.
   API: ver mapa/README.md. Sin dependencias; la única variable global es window.MapaFibra. */
(function () {
  'use strict';
  if (window.MapaFibra) return;

  var D = {"lienzo":{"ancho":900,"alto":504},"capas":[{"id":"canales","nombre":"Canales","pregunta":"Por dónde entra el cliente","color":"--d-casa","clase":"d-casa","texto":"k-casa","linea":"","banda":{"y":10,"h":70}},{"id":"negocio","nombre":"Negocio","pregunta":"Qué se vende y qué se cobra","color":"--d-sis","clase":"d-sis","texto":"k-sis","linea":"","banda":{"y":86,"h":70}},{"id":"integracion","nombre":"Integración","pregunta":"Cómo se hablan","color":"--c-tra","clase":"c-tra","texto":"k-tra","linea":"s-tra","banda":{"y":162,"h":70}},{"id":"operacion","nombre":"Operación","pregunta":"Cómo se entrega y se repara","color":"--c-red","clase":"c-red","texto":"k-red","linea":"s-red","banda":{"y":238,"h":116}},{"id":"datos","nombre":"Datos","pregunta":"Qué se aprende","color":"--c-enl","clase":"c-enl","texto":"k-enl","linea":"s-enl","banda":{"y":426,"h":70}},{"id":"transversales","nombre":"Transversales","pregunta":"Qué lo protege y lo vigila todo","color":"--c-apl","clase":"c-apl","texto":"k-apl","linea":"s-apl","banda":{"x":772,"y":10,"w":116,"h":486}},{"id":"red","nombre":"La red","pregunta":"Los equipos que los sistemas configuran (no son sistemas)","color":"--d-inet","clase":"d-inet","texto":"k-inet","linea":"","banda":{"y":360,"h":60},"auxiliar":true},{"id":"personas","nombre":"Personas","pregunta":"Quién empieza o termina los flujos (no son sistemas)","color":"--muted","clase":"caja","texto":"t-m","linea":"","auxiliar":true}],"versiones":{"1":["web","app","contacto","tiendas","tecnico","cliente","crm","catalogo","pedido","mediacion","facturacion","pagos","erp","apis","bus","gis","inventario","factibilidad","ipam","ordenes","orquestador","fsm","tickets","servicio","nms","gestor_olt","acs","radius","olt","ont","bng","lago","bi","identidad","observabilidad","cmdb"],"2":["web","app","contacto","tiendas","cliente","crm","apis"],"3":["web","app","contacto","tiendas","cliente","crm","apis","catalogo","pedido","mediacion","facturacion","pagos","erp"],"4":["web","app","contacto","tiendas","cliente","crm","apis","catalogo","pedido","mediacion","facturacion","pagos","erp","gis","inventario","factibilidad","ipam"],"5":["web","app","contacto","tiendas","cliente","crm","apis","catalogo","pedido","mediacion","facturacion","pagos","erp","gis","inventario","factibilidad","ipam","ordenes","orquestador","gestor_olt","acs","radius","olt","ont","bng"],"6":["web","app","contacto","tiendas","cliente","crm","apis","catalogo","pedido","mediacion","facturacion","pagos","erp","gis","inventario","factibilidad","ipam","ordenes","orquestador","gestor_olt","acs","radius","olt","ont","bng","nms","servicio","tickets","fsm","tecnico"],"7":["web","app","contacto","tiendas","cliente","crm","apis","catalogo","pedido","mediacion","facturacion","pagos","erp","gis","inventario","factibilidad","ipam","ordenes","orquestador","gestor_olt","acs","radius","olt","ont","bng","nms","servicio","tickets","fsm","tecnico","lago","bi","identidad","observabilidad"],"8":["web","app","contacto","tiendas","cliente","crm","apis","catalogo","pedido","mediacion","facturacion","pagos","erp","gis","inventario","factibilidad","ipam","ordenes","orquestador","gestor_olt","acs","radius","olt","ont","bng","nms","servicio","tickets","fsm","tecnico","lago","bi","identidad","observabilidad","bus"],"final":["web","app","contacto","tiendas","tecnico","cliente","crm","catalogo","pedido","mediacion","facturacion","pagos","erp","apis","bus","gis","inventario","factibilidad","ipam","ordenes","orquestador","fsm","tickets","servicio","nms","gestor_olt","acs","radius","olt","ont","bng","lago","bi","identidad","observabilidad","cmdb"]},"sistemas":[{"id":"web","nombre":"Web y portal de autogestión","corto":"Web","capa":"canales","tipo":"sistema","frase":"La página del operador y el portal donde el cliente ve su cuenta, paga y pide cambios sin llamar.","hace":["Muestra planes, cobertura y precios","Deja ver y pagar la factura","Recibe pedidos y reclamos"],"no_hace":["No calcula la deuda ni el precio: los pide a la facturación y al catálogo","No guarda clientes: el dueño es el CRM"],"duenio_de":["El contenido publicado de la página"],"habla_con":["apis","identidad"],"usuarios":["Clientes","Prospectos"],"ejemplos":["Drupal","WordPress","Liferay"],"curso":{"slug":"aplicaciones-web","titulo":"Aplicaciones web: de CGI a las SPA"},"capitulo":3,"oda":"Party Interaction (canal digital)","pos":{"x":22,"y":32,"w":98,"h":40}},{"id":"app","nombre":"App de clientes","corto":"App","capa":"canales","tipo":"sistema","frase":"La aplicación del celular: saldo, pago, cambio de plan, clave del Wi-Fi y avisos de fallas.","hace":["Muestra el saldo y la factura","Cambia la clave del Wi-Fi a través del ACS","Avisa de fallas en la zona"],"no_hace":["No tiene reglas de negocio propias: repetirlas en la app es el error clásico","No habla directo con la red"],"duenio_de":["Las preferencias de avisos del celular"],"habla_con":["apis","identidad"],"usuarios":["Clientes"],"ejemplos":["Flutter","React Native","Firebase Cloud Messaging (avisos)"],"curso":{"slug":"aplicaciones-moviles","titulo":"Aplicaciones móviles"},"capitulo":3,"oda":"Party Interaction (canal digital)","pos":{"x":127,"y":32,"w":98,"h":40}},{"id":"contacto","nombre":"Centro de contacto","corto":"Centro de contacto","capa":"canales","tipo":"sistema","frase":"La central telefónica, el IVR, las colas y la bandeja de WhatsApp donde atiende Contacto Uno, el centro tercerizado.","hace":["Recibe llamadas y mensajes y los reparte en colas","Le muestra al agente la pantalla del cliente","Graba y mide cada atención"],"no_hace":["No guarda la historia del cliente: la registra en el CRM","No diagnostica la red: consulta por las APIs"],"duenio_de":["Grabaciones y registros de llamadas","Colas, tiempos de espera y tipificaciones"],"habla_con":["crm","apis","tickets","identidad"],"usuarios":["Agentes de Contacto Uno (Lucía)","Supervisores (Mónica)"],"ejemplos":["Asterisk","Genesys Cloud","Amazon Connect"],"curso":{"slug":"call-center","titulo":"Cómo funciona un call center"},"capitulo":3,"oda":"Party Interaction (contact center)","pos":{"x":232,"y":32,"w":98,"h":40}},{"id":"tiendas","nombre":"Tiendas y fuerza de ventas","corto":"Tiendas","capa":"canales","tipo":"sistema","frase":"Las pantallas de los vendedores en tienda y en la calle: el mismo pedido, desde otro mostrador.","hace":["Registra prospectos y ventas","Consulta cobertura y ofertas","Lleva las metas de cada vendedor"],"no_hace":["No tiene precios propios: usa el catálogo","No guarda el pedido: lo crea en el pedido comercial"],"duenio_de":["Metas y comisiones de cada vendedor"],"habla_con":["crm","apis","identidad"],"usuarios":["Vendedores de tienda (Andrés)","Vendedores puerta a puerta"],"ejemplos":["Salesforce Sales Cloud","Microsoft Dynamics 365 Sales","Odoo (punto de venta)"],"curso":{"slug":"sistemas-crm","titulo":"CRM: el sistema que conoce a cada cliente"},"capitulo":3,"oda":"Party Interaction (tiendas)","pos":{"x":337,"y":32,"w":98,"h":40}},{"id":"tecnico","nombre":"Técnico de campo (app)","corto":"Técnico","capa":"personas","tipo":"persona","frase":"La persona que instala y repara, con la app del FSM en el celular (Jorge en las instalaciones de Las Acacias).","hace":["Recibe la orden de trabajo","Instala, mide y carga evidencias"],"no_hace":["No es un sistema: usa la app del FSM"],"duenio_de":[],"habla_con":["fsm"],"usuarios":["Técnicos y cuadrillas"],"ejemplos":[],"curso":{"slug":"gestion-de-servicio-en-campo","titulo":"Gestión de servicio en campo: órdenes, técnicos y calidad"},"capitulo":7,"oda":"","pos":{"x":547,"y":32,"w":98,"h":40}},{"id":"cliente","nombre":"Cliente","corto":"Cliente","capa":"personas","tipo":"persona","frase":"La persona que pide, usa, paga y reclama (Carmen Díaz, casa 214 de Las Acacias, recorre los flujos).","hace":["Pide, paga, reclama y se muda"],"no_hace":["No es un sistema: llega por los canales"],"duenio_de":[],"habla_con":["web","app","contacto","tiendas"],"usuarios":[],"ejemplos":[],"curso":null,"capitulo":1,"oda":"","pos":{"x":652,"y":32,"w":98,"h":40}},{"id":"crm","nombre":"CRM","corto":"CRM","capa":"negocio","tipo":"sistema","frase":"Conoce a cada cliente y prospecto: datos de contacto, casos, interacciones y la historia de todo lo que pasó con él.","hace":["Registra prospectos y clientes","Guarda casos e interacciones de todos los canales","Arma la vista 360 del cliente"],"no_hace":["No fija precios ni calcula saldos","No configura la red ni guarda puertos"],"duenio_de":["Cliente y sus datos de contacto","Prospectos y demanda sin cobertura","Casos e interacciones"],"habla_con":["contacto","tiendas","apis","catalogo","pedido","facturacion","factibilidad","tickets","bus"],"usuarios":["Ventas","Atención","Cobranza","Marketing"],"ejemplos":["Salesforce","Microsoft Dynamics 365","Odoo CRM","SuiteCRM"],"curso":{"slug":"sistemas-crm","titulo":"CRM: el sistema que conoce a cada cliente"},"capitulo":3,"oda":"Party Management y Customer Management (TMF629)","pos":{"x":22,"y":108,"w":98,"h":40}},{"id":"catalogo","nombre":"Catálogo de productos","corto":"Catálogo","capa":"negocio","tipo":"sistema","frase":"Dice qué se vende: ofertas, precios, paquetes y reglas (Hogar 200, Hogar 500, Hogar 1000, + Voz y la televisión).","hace":["Define ofertas, precios y paquetes","Dice qué se puede vender en cada zona","Describe qué servicios técnicos lleva cada plan"],"no_hace":["No sabe quién compró qué: eso es del pedido","No cobra: la facturación aplica sus precios"],"duenio_de":["Ofertas y precios","Reglas de elegibilidad y paquetes"],"habla_con":["crm","pedido","facturacion","apis","factibilidad"],"usuarios":["Producto y marketing","Ventas (consulta)"],"ejemplos":["Módulos de catálogo de suites BSS (Amdocs, Ericsson, Netcracker)","Odoo (productos)"],"curso":{"slug":"bss","titulo":"BSS: los sistemas del negocio del operador"},"capitulo":4,"oda":"Product Catalog Management (TMF620)","pos":{"x":127,"y":108,"w":98,"h":40}},{"id":"pedido","nombre":"Pedido comercial","corto":"Pedido","capa":"negocio","tipo":"sistema","frase":"Guarda lo que pidió el cliente (PC-48213), en qué estado está y cuándo pasa a la operación, y lo que tiene contratado.","hace":["Registra altas, cambios de plan, traslados y bajas","Lleva el estado del pedido","Guarda los productos contratados"],"no_hace":["No configura nada en la red: le pasa la orden al gestor de órdenes","No emite facturas"],"duenio_de":["Pedidos comerciales","Productos contratados por cada cliente"],"habla_con":["crm","catalogo","ordenes","facturacion","apis","bus"],"usuarios":["Ventas","Atención","Back office comercial"],"ejemplos":["Módulos de pedidos de suites BSS","Odoo (ventas)"],"curso":{"slug":"bss","titulo":"BSS: los sistemas del negocio del operador"},"capitulo":4,"oda":"Product Order Management (TMF622) y Product Inventory (TMF637)","pos":{"x":232,"y":108,"w":98,"h":40}},{"id":"mediacion","nombre":"Mediación y tarificación","corto":"Mediación","capa":"negocio","tipo":"sistema","frase":"Recoge el uso (llamadas de la línea de voz, datos de cada sesión), lo limpia y le pone precio antes de facturar.","hace":["Recoge registros de uso de la red","Quita duplicados y errores","Le pone precio a cada uso"],"no_hace":["No emite la factura","No decide el precio: lo toma del catálogo"],"duenio_de":["Registros de uso (CDR) tarificados"],"habla_con":["radius","facturacion","lago"],"usuarios":["Facturación","Aseguramiento de ingresos"],"ejemplos":["CGRateS","Módulos de mediación de suites BSS"],"curso":{"slug":"bss","titulo":"BSS: los sistemas del negocio del operador"},"capitulo":4,"oda":"Usage Management (TMF635)","pos":{"x":337,"y":108,"w":98,"h":40}},{"id":"facturacion","nombre":"Facturación","corto":"Facturación","capa":"negocio","tipo":"sistema","frase":"Calcula lo que debe cada cliente: ciclos, prorrateos, prepago y postpago, saldo y crédito, y emite la factura.","hace":["Abre y cierra la facturación de cada servicio","Calcula cargos y prorrateos","Emite facturas y lleva el saldo"],"no_hace":["No cobra ni concilia: eso es de pagos","No lleva la contabilidad: le pasa los totales al ERP"],"duenio_de":["Cuenta de facturación y saldo","Facturas, cargos y créditos"],"habla_con":["pedido","catalogo","mediacion","pagos","erp","crm","apis","bus"],"usuarios":["Finanzas","Atención","Cobranza"],"ejemplos":["Odoo (facturación)","Kill Bill","Zuora"],"curso":{"slug":"bss","titulo":"BSS: los sistemas del negocio del operador"},"capitulo":4,"oda":"Customer Bill Management (TMF678)","pos":{"x":442,"y":108,"w":98,"h":40}},{"id":"pagos","nombre":"Pagos y cobranza","corto":"Pagos y cobranza","capa":"negocio","tipo":"sistema","frase":"Recibe los pagos por pasarelas y bancos, los concilia y gestiona la mora hasta la orden de suspensión.","hace":["Recibe pagos de la web, la app, bancos y agentes","Concilia lo cobrado con el banco","Lleva la mora y pide suspender o reconectar"],"no_hace":["No calcula la deuda: la toma de la facturación","No corta la red: pide la orden de suspensión"],"duenio_de":["Pagos y conciliaciones","Estado de mora y gestiones de cobranza"],"habla_con":["facturacion","erp","ordenes","contacto","apis","bus"],"usuarios":["Cobranza","Tesorería","Atención"],"ejemplos":["Stripe","Mercado Pago","Adyen"],"curso":{"slug":"bss","titulo":"BSS: los sistemas del negocio del operador"},"capitulo":4,"oda":"Payment Management (TMF676)","pos":{"x":547,"y":108,"w":98,"h":40}},{"id":"erp","nombre":"ERP y finanzas","corto":"ERP","capa":"negocio","tipo":"sistema","frase":"Lleva la empresa: contabilidad, compras, equipos en bodega, pagos a contratistas e impuestos.","hace":["Registra asientos contables","Compra ONT, cables y servicios","Lleva el stock de equipos en bodega"],"no_hace":["No emite las facturas de los clientes","No sabe qué ONT está en qué casa: eso es del inventario de red"],"duenio_de":["Contabilidad (asientos)","Compras y proveedores","Stock de equipos en bodega"],"habla_con":["facturacion","pagos","fsm","gis","inventario"],"usuarios":["Finanzas","Compras","Logística"],"ejemplos":["SAP S/4HANA","Odoo","Oracle NetSuite","ERPNext"],"curso":{"slug":"sistemas-erp","titulo":"ERP: el sistema que lleva la empresa"},"capitulo":4,"oda":"Fuera de ODA (sistema corporativo)","pos":{"x":652,"y":108,"w":98,"h":40}},{"id":"apis","nombre":"Pasarela de APIs y BFF","corto":"APIs","capa":"integracion","tipo":"sistema","frase":"La puerta única por donde los canales piden datos: autentica, limita y arma la respuesta de cada pantalla (BFF).","hace":["Publica las APIs para canales y socios","Autentica y limita el uso","Junta varias respuestas en una pantalla (BFF)"],"no_hace":["No tiene reglas de negocio propias","No guarda datos de clientes"],"duenio_de":["Contratos publicados (OpenAPI) y credenciales de consumo"],"habla_con":["web","app","contacto","tiendas","crm","catalogo","pedido","facturacion","pagos","factibilidad","gestor_olt","acs","identidad"],"usuarios":["Desarrolladores de canales","Socios"],"ejemplos":["Kong","Apache APISIX","Tyk"],"curso":{"slug":"backend","titulo":"Backend y APIs"},"capitulo":9,"oda":"API Gateway (ODA Canvas)","pos":{"x":22,"y":184,"w":98,"h":40}},{"id":"bus","nombre":"Bus de eventos","corto":"Bus de eventos","capa":"integracion","tipo":"sistema","frase":"Reparte los avisos (pedido creado, servicio activado, pago recibido) a todos los que se suscribieron, aunque estén apagados un rato.","hace":["Recibe eventos y los reparte a los suscritos","Guarda los avisos mientras un consumidor está apagado"],"no_hace":["No decide nada de negocio","No es dueño de los datos que transporta"],"duenio_de":["Temas y esquemas de eventos (no los datos de negocio)"],"habla_con":["pedido","ordenes","orquestador","facturacion","pagos","crm","tickets","fsm","lago","observabilidad"],"usuarios":["Equipos de integración"],"ejemplos":["Apache Kafka","Redpanda","RabbitMQ"],"curso":{"slug":"backend","titulo":"Backend y APIs"},"capitulo":9,"oda":"Event Hub (TMF688)","pos":{"x":127,"y":184,"w":623,"h":40}},{"id":"gis","nombre":"GIS de planta","corto":"GIS","capa":"operacion","tipo":"sistema","frase":"El mapa de la planta: postes, cables, cajas NAP, splitters y fibras sobre la calle, y las direcciones de cada casa.","hace":["Dibuja y documenta la planta externa","Normaliza las direcciones","Diseña las redes nuevas y saca la lista de materiales"],"no_hace":["No sabe qué cliente usa cada puerto de la OLT: eso es del inventario de red","No configura equipos"],"duenio_de":["Planta externa (cables, cajas, splitters, fibras)","Direcciones normalizadas"],"habla_con":["factibilidad","inventario","erp","fsm"],"usuarios":["Ingeniería de planta","Proyectos","Técnicos"],"ejemplos":["OZMap","QGIS","3-GIS"],"curso":{"slug":"oss","titulo":"OSS: los sistemas que operan la red"},"capitulo":5,"oda":"Resource Inventory (planta física, TMF639) y Geographic Address (TMF673)","pos":{"x":22,"y":260,"w":98,"h":40}},{"id":"inventario","nombre":"Inventario de red","corto":"Inventario","capa":"operacion","tipo":"sistema","frase":"Sabe qué recursos existen y a quién están asignados: OLT, tarjetas, puertos PON, ONT, VLAN y servicios.","hace":["Registra recursos físicos y lógicos","Asigna y reserva puertos","Une cada servicio con sus recursos"],"no_hace":["No configura la OLT: eso lo hace el gestor de OLT","No sabe de precios ni de facturas"],"duenio_de":["Recursos (puertos, ONT, VLAN)","Servicios instalados y sus recursos"],"habla_con":["gis","factibilidad","ipam","orquestador","gestor_olt","servicio","erp"],"usuarios":["Ingeniería","Aprovisionamiento","NOC"],"ejemplos":["NetBox","Módulos de inventario de suites OSS"],"curso":{"slug":"oss","titulo":"OSS: los sistemas que operan la red"},"capitulo":5,"oda":"Resource Inventory (TMF639) y Service Inventory (TMF638)","pos":{"x":127,"y":260,"w":98,"h":40}},{"id":"factibilidad","nombre":"Factibilidad","corto":"Factibilidad","capa":"operacion","tipo":"sistema","frase":"Responde «¿se puede?»: con la dirección busca la caja más cercana y un puerto libre, y le contesta a ventas.","hace":["Busca la caja NAP más cercana","Verifica puertos libres","Aparta un puerto por unas horas"],"no_hace":["No vende: le responde al canal o al CRM","No dibuja la planta: la consulta en el GIS"],"duenio_de":["Respuestas de factibilidad y reservas temporales"],"habla_con":["gis","inventario","crm","apis","catalogo"],"usuarios":["Ventas","Tiendas","Canales digitales"],"ejemplos":["OZMap (factibilidad)","Módulos de factibilidad de suites OSS"],"curso":{"slug":"oss","titulo":"OSS: los sistemas que operan la red"},"capitulo":5,"oda":"Service Qualification (TMF645)","pos":{"x":232,"y":260,"w":98,"h":40}},{"id":"ipam","nombre":"IPAM, DHCP y DNS","corto":"IPAM","capa":"operacion","tipo":"sistema","frase":"Reparte y anota las direcciones IP: los pools por zona, las IP fijas, las VLAN de gestión y los nombres.","hace":["Administra pools y prefijos","Asigna IP fijas","Publica los nombres en el DNS"],"no_hace":["No abre sesiones: eso lo hace el BNG con RADIUS","No sabe de clientes, solo de direcciones"],"duenio_de":["Pools y direcciones IP asignadas","Nombres DNS"],"habla_con":["inventario","orquestador","radius","bng"],"usuarios":["Ingeniería de red","Aprovisionamiento"],"ejemplos":["NetBox","phpIPAM","Kea DHCP","BIND"],"curso":{"slug":"oss","titulo":"OSS: los sistemas que operan la red"},"capitulo":5,"oda":"Resource Inventory (direcciones, TMF639)","pos":{"x":337,"y":260,"w":98,"h":40}},{"id":"ordenes","nombre":"Gestor de órdenes","corto":"Órdenes","capa":"operacion","tipo":"sistema","frase":"Convierte el pedido comercial en órdenes de servicio (OS-77120) con sus tareas y lleva su estado hasta el cierre.","hace":["Descompone el pedido en órdenes de servicio","Manda la visita al FSM y la configuración al orquestador","Avisa al pedido cuando termina"],"no_hace":["No configura equipos","No conoce precios"],"duenio_de":["Órdenes de servicio y su estado"],"habla_con":["pedido","orquestador","fsm","pagos","bus"],"usuarios":["Aprovisionamiento","Back office técnico"],"ejemplos":["Módulos de órdenes de suites OSS","Camunda (como motor de procesos)"],"curso":{"slug":"oss","titulo":"OSS: los sistemas que operan la red"},"capitulo":6,"oda":"Service Order Management (TMF641)","pos":{"x":442,"y":260,"w":98,"h":40}},{"id":"orquestador","nombre":"Orquestador","corto":"Orquestador","capa":"operacion","tipo":"sistema","frase":"Descompone cada orden en pasos, llama a cada sistema de activación en su orden, reintenta y deshace si algo falla.","hace":["Ejecuta los pasos de cada orden","Reintenta y compensa","Es el único al que le habla el negocio para tocar la red"],"no_hace":["No toca los equipos: llama a los sistemas de activación","No decide qué se vende"],"duenio_de":["El estado de cada paso de la ejecución"],"habla_con":["ordenes","inventario","ipam","gestor_olt","acs","radius","bus"],"usuarios":["Aprovisionamiento","Desarrollo"],"ejemplos":["Camunda","Temporal","Cisco NSO","ONAP SO"],"curso":{"slug":"oss","titulo":"OSS: los sistemas que operan la red"},"capitulo":6,"oda":"Service Orchestration (Production)","pos":{"x":547,"y":260,"w":98,"h":40}},{"id":"fsm","nombre":"FSM: gestión de técnicos en campo","corto":"FSM","capa":"operacion","tipo":"sistema","frase":"Agenda la visita, despacha al técnico y recibe desde su app lo que hizo: fotos, potencias, equipos instalados y firma.","hace":["Crea órdenes de trabajo y citas","Despacha técnicos","Recibe evidencias de la visita"],"no_hace":["No configura la ONT: eso es de la activación","No abre tickets: los recibe"],"duenio_de":["Órdenes de trabajo y citas","Evidencias de la visita"],"habla_con":["ordenes","tickets","erp","gis","inventario","tecnico","bus"],"usuarios":["Despacho","Técnicos","Contratistas"],"ejemplos":["Salesforce Field Service","Odoo Field Service","Microsoft Dynamics 365 Field Service"],"curso":{"slug":"gestion-de-servicio-en-campo","titulo":"Gestión de servicio en campo: órdenes, técnicos y calidad"},"capitulo":7,"oda":"Work Order Management (TMF697) y Appointment (TMF646)","pos":{"x":652,"y":260,"w":98,"h":40}},{"id":"tickets","nombre":"Sistema de tickets","corto":"Tickets","capa":"operacion","tipo":"sistema","frase":"Ordena el trabajo de atención y de red: incidentes de clientes y de red, niveles, prioridades y SLA.","hace":["Abre y sigue tickets","Agrupa reclamos bajo un ticket masivo","Mide el SLA y guarda la causa del cierre"],"no_hace":["No vigila la red: recibe las alarmas del NMS","No manda técnicos: crea la orden de trabajo en el FSM"],"duenio_de":["Tickets y su SLA","Código de causa del cierre"],"habla_con":["crm","contacto","servicio","nms","gestor_olt","acs","radius","fsm","facturacion","cmdb"],"usuarios":["Atención","NOC","Soporte"],"ejemplos":["Jira Service Management","GLPI","ServiceNow","osTicket"],"curso":{"slug":"oss","titulo":"OSS: los sistemas que operan la red"},"capitulo":7,"oda":"Trouble Ticket (TMF621)","pos":{"x":22,"y":306,"w":98,"h":40}},{"id":"servicio","nombre":"Gestión de servicio","corto":"Gestión de servicio","capa":"operacion","tipo":"sistema","frase":"Ve la red con los ojos del cliente: de la alarma de un puerto PON saca la lista de servicios y clientes afectados.","hace":["Correlaciona alarmas con servicios","Calcula el impacto de una falla","Lleva la salud de cada servicio"],"no_hace":["No recoge las alarmas: las recibe del NMS","No atiende al cliente"],"duenio_de":["Impacto de cada falla en servicios y clientes","Estado de salud de cada servicio"],"habla_con":["nms","inventario","tickets","crm"],"usuarios":["NOC","Atención"],"ejemplos":["Módulos de aseguramiento de suites OSS","Zabbix (servicios y SLA)"],"curso":{"slug":"oss","titulo":"OSS: los sistemas que operan la red"},"capitulo":7,"oda":"Service Problem Management (TMF656)","pos":{"x":127,"y":306,"w":98,"h":40}},{"id":"nms","nombre":"NMS","corto":"NMS","capa":"operacion","tipo":"sistema","frase":"Vigila la red: descubre equipos, recoge métricas, dispara alarmas y mide la disponibilidad de unos 250 equipos.","hace":["Recoge métricas y alarmas","Muestra el estado de la red","Mide disponibilidad y tráfico"],"no_hace":["No sabe qué cliente está detrás de cada puerto: se lo pregunta la gestión de servicio al inventario","No configura servicios"],"duenio_de":["Alarmas y eventos de red","Métricas de rendimiento"],"habla_con":["olt","bng","gestor_olt","servicio","tickets","lago"],"usuarios":["NOC (Daniela, Beatriz)","Ingeniería (Rodrigo)"],"ejemplos":["Zabbix","LibreNMS","Prometheus"],"curso":{"slug":"nms","titulo":"NMS: la gestión de red"},"capitulo":7,"oda":"Alarm Management (TMF642) y Performance Management (TMF628)","pos":{"x":232,"y":306,"w":98,"h":40}},{"id":"gestor_olt","nombre":"Gestor de OLT","corto":"Gestor de OLT","capa":"operacion","tipo":"sistema","frase":"Autoriza las ONT, aplica los perfiles en la OLT y lee estados y potencias; habla con las OLT de cada marca.","hace":["Autoriza y da de baja ONT","Aplica perfiles y VLAN","Lee estados, potencias y alarmas de las ONT"],"no_hace":["No decide qué plan tiene el cliente","No configura el Wi-Fi de la casa: eso es del ACS"],"duenio_de":["Configuración aplicada en las OLT","Estados y potencias leídos de las ONT"],"habla_con":["orquestador","olt","inventario","nms","tickets"],"usuarios":["Aprovisionamiento","NOC","Soporte"],"ejemplos":["SmartOLT","Gestores de cada fabricante","VOLTHA"],"curso":{"slug":"gestores-de-olt","titulo":"Gestores de OLT: el software que administra la red de fibra"},"capitulo":6,"oda":"Resource Activation (TMF702)","pos":{"x":337,"y":306,"w":98,"h":40}},{"id":"acs","nombre":"ACS: gestión remota de equipos","corto":"ACS","capa":"operacion","tipo":"sistema","frase":"Configura el equipo de la casa por TR-069 o TR-369: Wi-Fi, voz, firmware y diagnósticos.","hace":["Configura Wi-Fi y voz","Actualiza el firmware","Hace diagnósticos y reinicios a distancia"],"no_hace":["No autoriza la ONT en la OLT","No sabe cuánto debe el cliente"],"duenio_de":["Configuración y firmware de cada equipo de casa"],"habla_con":["orquestador","ont","tickets","apis"],"usuarios":["Soporte","Atención","Clientes (Wi-Fi desde la app)"],"ejemplos":["GenieACS","Axiros AXACT"],"curso":{"slug":"gestion-remota-de-equipos","titulo":"Gestión remota de equipos (ACS)"},"capitulo":6,"oda":"Resource Activation (CPE, TMF702)","pos":{"x":442,"y":306,"w":98,"h":40}},{"id":"radius","nombre":"RADIUS (AAA)","corto":"RADIUS","capa":"operacion","tipo":"sistema","frase":"Autentica la línea de cada casa, le dice al BNG qué plan aplicar y cuenta el uso de cada sesión (radius-1 y radius-2).","hace":["Autentica la línea","Entrega el plan (PLAN-500) y la IP al BNG","Registra cada sesión; con el servicio de órdenes, manda el CoA que cambia o corta el plan"],"no_hace":["No sabe si el cliente pagó: se lo dice la orden","No configura la OLT"],"duenio_de":["Cuentas de acceso y su perfil","Registros de sesión (accounting)"],"habla_con":["orquestador","bng","ipam","mediacion","lago","tickets"],"usuarios":["Ingeniería de red","Soporte"],"ejemplos":["FreeRADIUS","Radiator"],"curso":{"slug":"radius-y-aaa","titulo":"RADIUS y AAA: autenticar, autorizar y contar"},"capitulo":6,"oda":"Resource Activation (AAA, TMF702)","pos":{"x":547,"y":306,"w":98,"h":40}},{"id":"olt","nombre":"OLT-NORTE-1","corto":"OLT-NORTE-1","capa":"red","tipo":"equipo","frase":"La OLT de la central Norte; su tarjeta 5 atiende Las Acacias con 8 puertos GPON.","hace":["Ilumina la fibra hacia las casas","Obedece al gestor de OLT"],"no_hace":["No es un sistema: es un equipo de la red"],"duenio_de":[],"habla_con":["gestor_olt","nms","ont","bng"],"usuarios":[],"ejemplos":[],"curso":{"slug":"olt","titulo":"OLT: la cabecera de la red de fibra"},"capitulo":6,"oda":"","pos":{"x":337,"y":382,"w":98,"h":32}},{"id":"ont","nombre":"ONT de la casa","corto":"ONT","capa":"red","tipo":"equipo","frase":"El equipo en casa del cliente (la de Carmen: EJMP0002D214, ONT 5 del puerto 0/5/3).","hace":["Recibe la configuración del ACS"],"no_hace":["No es un sistema: es un equipo de la red"],"duenio_de":[],"habla_con":["olt","acs"],"usuarios":[],"ejemplos":[],"curso":{"slug":"ont","titulo":"ONT: el equipo en casa del cliente"},"capitulo":6,"oda":"","pos":{"x":442,"y":382,"w":98,"h":32}},{"id":"bng","nombre":"BNG-NORTE-1 y BNG-NORTE-2","corto":"BNG-NORTE-1/2","capa":"red","tipo":"equipo","frase":"La puerta de banda ancha: abre la sesión de cada casa, aplica el plan (PLAN-500) y corta o reconecta.","hace":["Abre sesiones y aplica el plan","Pregunta a RADIUS"],"no_hace":["No es un sistema: es un equipo de la red"],"duenio_de":[],"habla_con":["radius","ipam","nms","olt"],"usuarios":[],"ejemplos":[],"curso":{"slug":"bng","titulo":"BNG: la puerta de banda ancha"},"capitulo":6,"oda":"","pos":{"x":547,"y":382,"w":98,"h":32}},{"id":"lago","nombre":"Almacén y lago de datos","corto":"Lago de datos","capa":"datos","tipo":"sistema","frase":"Guarda copias de todos los sistemas para analizar la historia; es una copia con fecha, nunca la fuente de verdad.","hace":["Recibe copias por lotes y eventos","Guarda años de historia","Alimenta tableros y modelos"],"no_hace":["No es fuente de verdad","No debe usarse para operar (nadie corrige un cliente aquí)"],"duenio_de":["Copias históricas y modelos analíticos (no datos maestros)"],"habla_con":["bus","crm","facturacion","radius","nms","mediacion","bi"],"usuarios":["Analistas","Científicos de datos"],"ejemplos":["Snowflake","Google BigQuery","Databricks","PostgreSQL"],"curso":{"slug":"ingenieria-de-datos","titulo":"Ingeniería de datos"},"capitulo":8,"oda":"Data Management (fuera de los componentes de negocio)","pos":{"x":22,"y":448,"w":203,"h":40}},{"id":"bi","nombre":"BI e IA","corto":"BI e IA","capa":"datos","tipo":"sistema","frase":"Tableros, reportes y modelos que predicen mora y abandono; leen del lago, no de los sistemas en vivo.","hace":["Arma tableros e indicadores","Predice mora y abandono","Responde preguntas con un asistente"],"no_hace":["No consulta en vivo la base del CRM ni la de la facturación","No corrige datos"],"duenio_de":["Tableros, indicadores y modelos predictivos"],"habla_con":["lago","crm","gis"],"usuarios":["Dirección","Finanzas","Marketing","NOC"],"ejemplos":["Metabase","Apache Superset","Power BI"],"curso":{"slug":"ingenieria-de-datos","titulo":"Ingeniería de datos"},"capitulo":8,"oda":"Business Intelligence (fuera de los componentes de negocio)","pos":{"x":232,"y":448,"w":98,"h":40}},{"id":"identidad","nombre":"Identidad y accesos","corto":"Identidad","capa":"transversales","tipo":"sistema","frase":"El directorio y el inicio de sesión único: quién es cada empleado, técnico, cliente o sistema y qué puede hacer.","hace":["Autentica personas y sistemas","Asigna roles y permisos","Guarda credenciales de servicio y secretos"],"no_hace":["No decide reglas de negocio","No reemplaza la seguridad de cada sistema"],"duenio_de":["Usuarios, roles y permisos","Credenciales de servicio y secretos"],"habla_con":["apis","web","app","contacto","tiendas","crm","fsm"],"usuarios":["Todos los empleados","Clientes","Sistemas"],"ejemplos":["Keycloak","Microsoft Entra ID","OpenLDAP","HashiCorp Vault (secretos)"],"curso":{"slug":"seguridad-informatica","titulo":"Seguridad informática"},"capitulo":8,"oda":"Identity and Access (Canvas)","pos":{"x":778,"y":50,"w":104,"h":48}},{"id":"observabilidad","nombre":"Observabilidad","corto":"Observabilidad","capa":"transversales","tipo":"sistema","frase":"Junta registros, métricas y trazas de todos los sistemas y sigue una orden de punta a punta por su identificador de correlación.","hace":["Recoge registros, métricas y trazas","Une los pasos de una orden por su identificador","Avisa cuando un sistema se demora"],"no_hace":["No vigila la red (eso es del NMS): vigila las aplicaciones","No corrige nada"],"duenio_de":["Registros, métricas y trazas de las aplicaciones"],"habla_con":["bus","orquestador","apis","ordenes","cmdb"],"usuarios":["Desarrollo","Operación de sistemas"],"ejemplos":["OpenTelemetry","Jaeger","Grafana","Elastic"],"curso":{"slug":"devops","titulo":"DevOps"},"capitulo":8,"oda":"Observability (Canvas)","pos":{"x":778,"y":210,"w":104,"h":48}},{"id":"cmdb","nombre":"CMDB","corto":"CMDB","capa":"transversales","tipo":"sistema","frase":"El inventario de los sistemas y de los servidores donde corren, con sus dependencias; distinto del inventario de la red.","hace":["Registra sistemas, servidores y sus relaciones","Calcula el impacto de un cambio","Apoya la gestión de cambios"],"no_hace":["No guarda la planta ni los puertos PON: eso es del inventario de red","No vigila nada en vivo"],"duenio_de":["Elementos de configuración (sistemas y servidores) y sus relaciones"],"habla_con":["tickets","observabilidad","nms"],"usuarios":["Operación de sistemas","Gestión de cambios","Auditoría"],"ejemplos":["i-doit","GLPI","ServiceNow CMDB"],"curso":null,"capitulo":17,"oda":"Fuera de ODA (gestión de TI)","pos":{"x":778,"y":370,"w":104,"h":48}}],"funciones":[{"id":"f001","funcion":"Cambiar el teléfono o el correo del cliente","duenio":"crm","consultan":["facturacion","contacto"],"capitulo":2,"sinonimos":["actualizar datos","email","celular"]},{"id":"f002","funcion":"Saber qué número de cliente tiene una persona","duenio":"crm","consultan":["facturacion","contacto","pedido"],"capitulo":2,"sinonimos":["identificador","cédula","documento"]},{"id":"f003","funcion":"Corregir la dirección de una casa","duenio":"gis","consultan":["crm","factibilidad","fsm"],"capitulo":2,"sinonimos":["domicilio","calle","dirección mal escrita"]},{"id":"f004","funcion":"Saber el número de serie de la ONT de un cliente","duenio":"inventario","consultan":["gestor_olt","acs","tickets"],"capitulo":2,"sinonimos":["serial","módem","equipo"]},{"id":"f005","funcion":"Saber en qué puerto PON está un cliente","duenio":"inventario","consultan":["gestor_olt","tickets","servicio"],"capitulo":2,"sinonimos":["puerto","OLT","tarjeta"]},{"id":"f006","funcion":"Ver qué IP tiene ahora la sesión de un cliente","duenio":"radius","consultan":["tickets","ipam"],"capitulo":2,"sinonimos":["dirección IP","sesión"]},{"id":"f007","funcion":"Encontrar servicios activos que no se facturan","duenio":"bi","consultan":["facturacion","inventario","radius"],"capitulo":2,"sinonimos":["fuga de ingresos","reconciliar","conciliación"]},{"id":"f008","funcion":"Encontrar ONT encendidas sin cliente","duenio":"bi","consultan":["gestor_olt","inventario","crm"],"capitulo":2,"sinonimos":["recurso olvidado","reconciliar","ONT huérfana"]},{"id":"f009","funcion":"Registrar un prospecto","duenio":"crm","consultan":["contacto","tiendas","web"],"capitulo":3,"sinonimos":["lead","interesado","posible cliente"]},{"id":"f010","funcion":"Ver la historia de llamadas y casos de un cliente","duenio":"crm","consultan":["contacto"],"capitulo":3,"sinonimos":["historial","vista 360","interacciones"]},{"id":"f011","funcion":"Ver los datos de contacto del cliente","duenio":"crm","consultan":["contacto","facturacion","fsm"],"capitulo":3,"sinonimos":["teléfono","correo"]},{"id":"f012","funcion":"Atender por WhatsApp","duenio":"contacto","consultan":["crm"],"capitulo":3,"sinonimos":["chat","mensajería"]},{"id":"f013","funcion":"Poner a un cliente en la cola correcta del IVR","duenio":"contacto","consultan":["crm","tickets"],"capitulo":3,"sinonimos":["menú telefónico","enrutar llamada"]},{"id":"f014","funcion":"Grabar una llamada","duenio":"contacto","consultan":[],"capitulo":3,"sinonimos":["grabación","calidad"]},{"id":"f015","funcion":"Calcular cuántos agentes hacen falta por hora","duenio":"contacto","consultan":["lago"],"capitulo":3,"sinonimos":["WFM","dimensionar","Erlang"]},{"id":"f016","funcion":"Iniciar sesión en la app o en el portal","duenio":"identidad","consultan":["app","web"],"capitulo":3,"sinonimos":["login","contraseña","usuario"]},{"id":"f017","funcion":"Armar la pantalla de inicio de la app","duenio":"apis","consultan":["facturacion","crm","acs"],"capitulo":3,"sinonimos":["BFF","home de la app"]},{"id":"f018","funcion":"Mostrar el saldo en la app y en la web","duenio":"facturacion","consultan":["apis","app","web"],"capitulo":3,"sinonimos":["cuánto debo","deuda","saldo"]},{"id":"f019","funcion":"Cambiar la clave del Wi-Fi desde la app","duenio":"acs","consultan":["app","apis"],"capitulo":3,"sinonimos":["contraseña wifi","password","red inalámbrica","SSID"]},{"id":"f020","funcion":"Registrar una venta en la tienda","duenio":"pedido","consultan":["tiendas","crm","catalogo"],"capitulo":3,"sinonimos":["vender","contratar"]},{"id":"f021","funcion":"Ver las metas de venta de cada vendedor","duenio":"tiendas","consultan":["crm"],"capitulo":3,"sinonimos":["comisiones","cuota"]},{"id":"f022","funcion":"Publicar la página de planes y precios","duenio":"web","consultan":["catalogo"],"capitulo":3,"sinonimos":["sitio web","promociones"]},{"id":"f023","funcion":"Recibir avisos en el celular","duenio":"app","consultan":["crm","servicio"],"capitulo":3,"sinonimos":["notificaciones","push"]},{"id":"f024","funcion":"Saber por qué canal llegó un cliente","duenio":"crm","consultan":["lago"],"capitulo":3,"sinonimos":["origen","atribución"]},{"id":"f025","funcion":"Registrar una queja formal","duenio":"crm","consultan":["contacto","tickets"],"capitulo":3,"sinonimos":["reclamo","libro de reclamaciones"]},{"id":"f026","funcion":"Definir un plan nuevo y su precio","duenio":"catalogo","consultan":["pedido","facturacion","crm"],"capitulo":4,"sinonimos":["oferta","tarifa","producto"]},{"id":"f027","funcion":"Saber qué planes se pueden vender en una dirección","duenio":"catalogo","consultan":["factibilidad","crm","web"],"capitulo":4,"sinonimos":["elegibilidad","ofertas disponibles"]},{"id":"f028","funcion":"Armar un paquete con televisión y voz","duenio":"catalogo","consultan":["pedido"],"capitulo":4,"sinonimos":["combo","triple play","bundle"]},{"id":"f029","funcion":"Registrar el pedido de un cliente","duenio":"pedido","consultan":["crm","ordenes"],"capitulo":4,"sinonimos":["orden comercial","contratación"]},{"id":"f030","funcion":"Saber en qué estado está un pedido","duenio":"pedido","consultan":["crm","contacto","app"],"capitulo":4,"sinonimos":["seguimiento","cuándo me instalan"]},{"id":"f031","funcion":"Saber qué plan tiene contratado un cliente","duenio":"pedido","consultan":["facturacion","crm","radius"],"capitulo":4,"sinonimos":["velocidad contratada","producto contratado","megas"]},{"id":"f032","funcion":"Contar los minutos de llamadas de la línea de voz","duenio":"mediacion","consultan":["facturacion"],"capitulo":4,"sinonimos":["CDR","consumo","telefonía"]},{"id":"f033","funcion":"Ponerle precio al consumo","duenio":"mediacion","consultan":["catalogo","facturacion"],"capitulo":4,"sinonimos":["tarificar","rating"]},{"id":"f034","funcion":"Emitir la factura","duenio":"facturacion","consultan":["erp","crm"],"capitulo":4,"sinonimos":["facturar","recibo","cobro mensual"]},{"id":"f035","funcion":"Calcular el prorrateo de un cambio de plan","duenio":"facturacion","consultan":["pedido"],"capitulo":4,"sinonimos":["proporcional","días"]},{"id":"f036","funcion":"Recargar saldo en prepago","duenio":"facturacion","consultan":["pagos","app"],"capitulo":4,"sinonimos":["recarga","prepago","saldo"]},{"id":"f037","funcion":"Aplicar un descuento o crédito a una factura","duenio":"facturacion","consultan":["crm","tickets"],"capitulo":4,"sinonimos":["nota de crédito","bonificación"]},{"id":"f038","funcion":"Evaluar el crédito de un cliente nuevo","duenio":"crm","consultan":["facturacion","pedido"],"capitulo":4,"sinonimos":["scoring","riesgo crediticio","postpago"]},{"id":"f039","funcion":"Recibir un pago por la pasarela","duenio":"pagos","consultan":["facturacion","web","app"],"capitulo":4,"sinonimos":["pagar","tarjeta","transferencia"]},{"id":"f040","funcion":"Conciliar los pagos con el banco","duenio":"pagos","consultan":["erp"],"capitulo":4,"sinonimos":["conciliación bancaria","extracto"]},{"id":"f041","funcion":"Generar la orden de suspensión por mora","duenio":"pagos","consultan":["ordenes","facturacion"],"capitulo":4,"sinonimos":["corte","moroso","deuda vencida"]},{"id":"f042","funcion":"Llamar a los clientes con facturas vencidas","duenio":"pagos","consultan":["contacto","crm"],"capitulo":4,"sinonimos":["cobranza","gestión de mora","campaña de cobro"]},{"id":"f043","funcion":"Registrar el ingreso en la contabilidad","duenio":"erp","consultan":["facturacion"],"capitulo":4,"sinonimos":["asiento","libro mayor","ingresos"]},{"id":"f044","funcion":"Comprar un lote de ONT","duenio":"erp","consultan":["inventario"],"capitulo":4,"sinonimos":["compras","proveedor","orden de compra"]},{"id":"f045","funcion":"Pagar a un contratista","duenio":"erp","consultan":["fsm"],"capitulo":4,"sinonimos":["proveedores","cuentas por pagar"]},{"id":"f046","funcion":"Calcular y declarar los impuestos","duenio":"erp","consultan":["facturacion"],"capitulo":4,"sinonimos":["IVA","fiscal"]},{"id":"f047","funcion":"Saber cuántas ONT hay en bodega","duenio":"erp","consultan":["fsm","inventario"],"capitulo":4,"sinonimos":["stock","almacén","existencias"]},{"id":"f048","funcion":"Saber si una casa tiene cobertura","duenio":"factibilidad","consultan":["crm","web","app","tiendas","gis","inventario"],"capitulo":5,"sinonimos":["factibilidad","llega la fibra","zona de cobertura"]},{"id":"f049","funcion":"Ubicar la caja NAP más cercana a una casa","duenio":"gis","consultan":["factibilidad","fsm"],"capitulo":5,"sinonimos":["caja","NAP","mapa"]},{"id":"f050","funcion":"Ver por dónde pasa un cable de fibra","duenio":"gis","consultan":["fsm","servicio"],"capitulo":5,"sinonimos":["ruta","planta externa","trazado"]},{"id":"f051","funcion":"Normalizar la dirección de un cliente","duenio":"gis","consultan":["crm","factibilidad"],"capitulo":5,"sinonimos":["geocodificar","dirección única"]},{"id":"f052","funcion":"Documentar la planta construida","duenio":"gis","consultan":["fsm","inventario"],"capitulo":5,"sinonimos":["as built","planos","como construido"]},{"id":"f053","funcion":"Saber cuántos puertos libres quedan en una caja","duenio":"inventario","consultan":["factibilidad","gis"],"capitulo":5,"sinonimos":["ocupación","capacidad"]},{"id":"f054","funcion":"Reservar un puerto al vender","duenio":"inventario","consultan":["factibilidad","ordenes"],"capitulo":5,"sinonimos":["apartar","reserva"]},{"id":"f055","funcion":"Confirmar el puerto al instalar","duenio":"inventario","consultan":["orquestador","fsm"],"capitulo":5,"sinonimos":["asignar","confirmar recurso"]},{"id":"f056","funcion":"Saber qué VLAN lleva cada servicio","duenio":"inventario","consultan":["gestor_olt","bng"],"capitulo":5,"sinonimos":["VLAN","C-VLAN","S-VLAN"]},{"id":"f057","funcion":"Saber qué clientes cuelgan de un splitter","duenio":"inventario","consultan":["servicio","gis"],"capitulo":5,"sinonimos":["divisor","afectados"]},{"id":"f058","funcion":"Ver la ocupación de los puertos PON de una OLT","duenio":"inventario","consultan":["gestor_olt","bi"],"capitulo":5,"sinonimos":["capacidad","puertos usados"]},{"id":"f059","funcion":"Asignar una IP fija a una pyme","duenio":"ipam","consultan":["orquestador","radius"],"capitulo":5,"sinonimos":["IP estática","dirección fija","empresa"]},{"id":"f060","funcion":"Saber qué pool de IP usa un barrio","duenio":"ipam","consultan":["bng","radius"],"capitulo":5,"sinonimos":["rango","prefijo","CGNAT"]},{"id":"f061","funcion":"Dar de alta un nombre en el DNS","duenio":"ipam","consultan":[],"capitulo":5,"sinonimos":["dominio","registro DNS"]},{"id":"f062","funcion":"Crear la orden de servicio a partir del pedido","duenio":"ordenes","consultan":["pedido","orquestador"],"capitulo":6,"sinonimos":["OS","orden técnica"]},{"id":"f063","funcion":"Saber en qué estado está una orden de servicio","duenio":"ordenes","consultan":["crm","contacto","pedido"],"capitulo":6,"sinonimos":["seguimiento de la instalación"]},{"id":"f064","funcion":"Saber en qué paso técnico se quedó una instalación","duenio":"orquestador","consultan":["ordenes","observabilidad"],"capitulo":6,"sinonimos":["paso","workflow"]},{"id":"f065","funcion":"Reintentar un paso que falló","duenio":"orquestador","consultan":["ordenes"],"capitulo":6,"sinonimos":["reintento","retry"]},{"id":"f066","funcion":"Deshacer los pasos de un alta que falló","duenio":"orquestador","consultan":["ordenes","inventario"],"capitulo":6,"sinonimos":["compensar","rollback","vuelta atrás"]},{"id":"f067","funcion":"Autorizar la ONT en la OLT","duenio":"gestor_olt","consultan":["orquestador","inventario"],"capitulo":6,"sinonimos":["provisionar ONT","dar de alta el equipo"]},{"id":"f068","funcion":"Ver la potencia de la ONT","duenio":"gestor_olt","consultan":["tickets","contacto","nms","fsm"],"capitulo":6,"sinonimos":["señal","dBm","nivel óptico","luz"]},{"id":"f069","funcion":"Dar de alta una OLT nueva en el gestor","duenio":"gestor_olt","consultan":["inventario","nms"],"capitulo":6,"sinonimos":["OLT nueva"]},{"id":"f070","funcion":"Reiniciar la ONT a distancia","duenio":"acs","consultan":["tickets","contacto"],"capitulo":6,"sinonimos":["reboot","reiniciar el módem"]},{"id":"f071","funcion":"Actualizar el firmware de las ONT","duenio":"acs","consultan":["cmdb","tickets"],"capitulo":6,"sinonimos":["software del equipo","actualización"]},{"id":"f072","funcion":"Configurar la línea de voz en el equipo","duenio":"acs","consultan":["orquestador"],"capitulo":6,"sinonimos":["telefonía","SIP","VoIP"]},{"id":"f073","funcion":"Ver los equipos conectados al Wi-Fi de la casa","duenio":"acs","consultan":["contacto","app"],"capitulo":6,"sinonimos":["dispositivos","quién está conectado"]},{"id":"f074","funcion":"Crear la cuenta de acceso de una línea","duenio":"radius","consultan":["orquestador"],"capitulo":6,"sinonimos":["usuario PPPoE","autenticación"]},{"id":"f075","funcion":"Subir la velocidad sin cortar la conexión","duenio":"radius","consultan":["orquestador","bng"],"capitulo":6,"sinonimos":["CoA","cambio de plan en caliente"]},{"id":"f076","funcion":"Ver si un cliente tiene sesión activa","duenio":"radius","consultan":["tickets","contacto"],"capitulo":6,"sinonimos":["conectado","sesión","navega"]},{"id":"f077","funcion":"Cortar la navegación de un cliente moroso","duenio":"radius","consultan":["pagos","ordenes","bng"],"capitulo":6,"sinonimos":["suspender","portal cautivo","corte"]},{"id":"f078","funcion":"Limitar la velocidad de cada sesión","duenio":"bng","consultan":["radius"],"capitulo":6,"sinonimos":["velocidad","política","QoS"]},{"id":"f079","funcion":"Recibir la alarma de un puerto PON caído","duenio":"nms","consultan":["servicio","tickets"],"capitulo":7,"sinonimos":["alarma","caída","LOS"]},{"id":"f080","funcion":"Medir la disponibilidad de la red","duenio":"nms","consultan":["bi"],"capitulo":7,"sinonimos":["uptime","disponibilidad"]},{"id":"f081","funcion":"Ver el tráfico de un enlace","duenio":"nms","consultan":["bi"],"capitulo":7,"sinonimos":["ancho de banda","saturación","utilización"]},{"id":"f082","funcion":"Saber qué clientes afecta una falla","duenio":"servicio","consultan":["tickets","crm","contacto"],"capitulo":7,"sinonimos":["afectados","impacto","falla masiva"]},{"id":"f083","funcion":"Saber el estado de salud de un servicio","duenio":"servicio","consultan":["tickets","contacto"],"capitulo":7,"sinonimos":["salud","degradado"]},{"id":"f084","funcion":"Abrir un ticket por un reclamo","duenio":"tickets","consultan":["crm","contacto"],"capitulo":7,"sinonimos":["incidente","reporte de falla","no tengo internet"]},{"id":"f085","funcion":"Abrir un ticket masivo y agrupar los reclamos","duenio":"tickets","consultan":["servicio","contacto"],"capitulo":7,"sinonimos":["ticket padre","falla masiva"]},{"id":"f086","funcion":"Medir el SLA de un cliente pyme","duenio":"tickets","consultan":["servicio","crm"],"capitulo":7,"sinonimos":["acuerdo de nivel de servicio","tiempo de reparación"]},{"id":"f087","funcion":"Diagnosticar la conexión de un cliente","duenio":"tickets","consultan":["gestor_olt","radius","acs","nms"],"capitulo":7,"sinonimos":["diagnóstico","por qué no navega"]},{"id":"f088","funcion":"Cerrar un ticket con su código de causa","duenio":"tickets","consultan":["crm","nms","bi"],"capitulo":7,"sinonimos":["causa raíz","cierre"]},{"id":"f089","funcion":"Agendar la visita de un técnico","duenio":"fsm","consultan":["tickets","ordenes","crm"],"capitulo":7,"sinonimos":["cita","visita técnica","agenda"]},{"id":"f090","funcion":"Despachar al técnico más cercano","duenio":"fsm","consultan":[],"capitulo":7,"sinonimos":["despacho","ruta del técnico"]},{"id":"f091","funcion":"Registrar fotos, potencias y firma de la visita","duenio":"fsm","consultan":["tickets","inventario"],"capitulo":7,"sinonimos":["evidencias","acta"]},{"id":"f092","funcion":"Llevar el control de los equipos que lleva el técnico","duenio":"fsm","consultan":["erp"],"capitulo":7,"sinonimos":["stock del técnico","materiales"]},{"id":"f093","funcion":"Avisar a los clientes de una falla en su zona","duenio":"crm","consultan":["servicio","contacto"],"capitulo":7,"sinonimos":["aviso proactivo","mensaje masivo"]},{"id":"f094","funcion":"Ver el tablero de ventas del mes","duenio":"bi","consultan":["lago"],"capitulo":8,"sinonimos":["reporte","dashboard","indicadores"]},{"id":"f095","funcion":"Predecir qué clientes van a caer en mora","duenio":"bi","consultan":["lago","pagos"],"capitulo":8,"sinonimos":["modelo","riesgo de mora"]},{"id":"f096","funcion":"Predecir qué clientes se van a ir","duenio":"bi","consultan":["lago","crm"],"capitulo":8,"sinonimos":["abandono","churn","fuga de clientes"]},{"id":"f097","funcion":"Responder preguntas con un asistente que consulta varios sistemas","duenio":"bi","consultan":["apis","crm","facturacion"],"capitulo":8,"sinonimos":["IA","chatbot interno","asistente"]},{"id":"f098","funcion":"Guardar la historia de consumo de varios años","duenio":"lago","consultan":["radius","bi"],"capitulo":8,"sinonimos":["histórico","almacén de datos"]},{"id":"f099","funcion":"Enmascarar los datos personales en las copias para analizar","duenio":"lago","consultan":["identidad"],"capitulo":8,"sinonimos":["protección de datos","anonimizar"]},{"id":"f100","funcion":"Dar acceso a un empleado nuevo","duenio":"identidad","consultan":["crm","fsm"],"capitulo":8,"sinonimos":["alta de usuario","permisos","roles"]},{"id":"f101","funcion":"Quitarle los accesos a quien se va de la empresa","duenio":"identidad","consultan":[],"capitulo":8,"sinonimos":["baja de usuario","revocar"]},{"id":"f102","funcion":"Entrar una sola vez a todos los sistemas","duenio":"identidad","consultan":[],"capitulo":8,"sinonimos":["inicio de sesión único","SSO"]},{"id":"f103","funcion":"Guardar las claves con que se hablan los sistemas","duenio":"identidad","consultan":["apis","orquestador"],"capitulo":8,"sinonimos":["secretos","credenciales de servicio"]},{"id":"f104","funcion":"Seguir una orden por todos los sistemas","duenio":"observabilidad","consultan":["orquestador","bus"],"capitulo":8,"sinonimos":["traza","identificador de correlación"]},{"id":"f105","funcion":"Saber qué sistema se demoró en un alta","duenio":"observabilidad","consultan":["ordenes"],"capitulo":8,"sinonimos":["lentitud","cuello de botella"]},{"id":"f106","funcion":"Ver los registros de una aplicación","duenio":"observabilidad","consultan":[],"capitulo":8,"sinonimos":["logs","bitácora"]},{"id":"f107","funcion":"Avisar que un pedido se creó","duenio":"bus","consultan":["pedido","ordenes","facturacion","crm"],"capitulo":9,"sinonimos":["evento","pedido.creado","publicar"]},{"id":"f108","funcion":"Avisar que un pago se recibió","duenio":"bus","consultan":["pagos","facturacion","ordenes"],"capitulo":9,"sinonimos":["evento","pago.recibido"]},{"id":"f109","funcion":"Guardar los avisos mientras un sistema está apagado","duenio":"bus","consultan":[],"capitulo":9,"sinonimos":["cola","persistencia de eventos"]},{"id":"f110","funcion":"Publicar una API para los canales","duenio":"apis","consultan":["web","app"],"capitulo":9,"sinonimos":["REST","endpoint"]},{"id":"f111","funcion":"Limitar cuántas consultas hace un canal","duenio":"apis","consultan":[],"capitulo":9,"sinonimos":["rate limit","cuota"]},{"id":"f112","funcion":"Recibir el archivo de pagos del banco","duenio":"pagos","consultan":["erp"],"capitulo":9,"sinonimos":["lote","archivo","batch"]},{"id":"f113","funcion":"Atender las órdenes atascadas","duenio":"ordenes","consultan":["orquestador","observabilidad"],"capitulo":10,"sinonimos":["fallout","excepciones","bandeja"]},{"id":"f114","funcion":"No cobrar dos veces el mismo pedido","duenio":"facturacion","consultan":["pedido"],"capitulo":10,"sinonimos":["idempotencia","duplicado"]},{"id":"f115","funcion":"Desautorizar la ONT cuando falla la cuenta RADIUS","duenio":"orquestador","consultan":["gestor_olt","radius"],"capitulo":10,"sinonimos":["compensación","saga"]},{"id":"f116","funcion":"Publicar el contrato de una API","duenio":"apis","consultan":[],"capitulo":11,"sinonimos":["OpenAPI","especificación","TMF"]},{"id":"f117","funcion":"Cambiar un contrato sin romper a los consumidores","duenio":"apis","consultan":["bus"],"capitulo":11,"sinonimos":["versionar","compatibilidad"]},{"id":"f118","funcion":"Registrar demanda sin cobertura","duenio":"crm","consultan":["factibilidad","bi"],"capitulo":12,"sinonimos":["interesados","lista de espera"]},{"id":"f119","funcion":"Elegir el próximo barrio a construir","duenio":"bi","consultan":["crm","lago","gis"],"capitulo":12,"sinonimos":["expansión","despliegue"]},{"id":"f120","funcion":"Diseñar la red de un barrio","duenio":"gis","consultan":["erp"],"capitulo":12,"sinonimos":["diseño de planta","proyecto"]},{"id":"f121","funcion":"Comprar los materiales de la obra","duenio":"erp","consultan":["gis"],"capitulo":12,"sinonimos":["lista de materiales","compras"]},{"id":"f122","funcion":"Controlar la obra del contratista","duenio":"fsm","consultan":["erp","gis"],"capitulo":12,"sinonimos":["construcción","avance de obra"]},{"id":"f123","funcion":"Liberar una zona a ventas","duenio":"factibilidad","consultan":["catalogo","crm","inventario"],"capitulo":12,"sinonimos":["zona nueva","habilitar venta"]},{"id":"f124","funcion":"Firmar el contrato del cliente","duenio":"crm","consultan":["pedido"],"capitulo":13,"sinonimos":["contrato","firma digital"]},{"id":"f125","funcion":"Abrir la facturación desde el día de activación","duenio":"facturacion","consultan":["pedido"],"capitulo":13,"sinonimos":["inicio de cobro","primera factura"]},{"id":"f126","funcion":"Avisar que el servicio quedó activo","duenio":"ordenes","consultan":["pedido","crm","facturacion"],"capitulo":13,"sinonimos":["servicio activado","evento"]},{"id":"f127","funcion":"Vincular una llamada a una falla masiva","duenio":"tickets","consultan":["contacto","servicio"],"capitulo":14,"sinonimos":["ticket hijo","relacionar"]},{"id":"f128","funcion":"Dar un crédito por caída del servicio","duenio":"facturacion","consultan":["tickets"],"capitulo":14,"sinonimos":["compensación al cliente","descuento por falla"]},{"id":"f129","funcion":"Cambiar de plan de 200 a 500 megas","duenio":"pedido","consultan":["catalogo","ordenes","radius","facturacion"],"capitulo":15,"sinonimos":["subir de plan","upgrade","más velocidad"]},{"id":"f130","funcion":"Reconectar al cliente que pagó","duenio":"ordenes","consultan":["pagos","radius","bng"],"capitulo":15,"sinonimos":["reconexión","levantar suspensión"]},{"id":"f131","funcion":"Trasladar el servicio a otra casa","duenio":"pedido","consultan":["factibilidad","ordenes","inventario"],"capitulo":15,"sinonimos":["mudanza","cambio de domicilio"]},{"id":"f132","funcion":"Liberar el puerto y la IP de una baja","duenio":"inventario","consultan":["orquestador","ipam"],"capitulo":15,"sinonimos":["puertos fantasma","liberar recursos"]},{"id":"f133","funcion":"Recuperar la ONT de una baja","duenio":"fsm","consultan":["erp","inventario"],"capitulo":15,"sinonimos":["retiro del equipo","devolución"]},{"id":"f134","funcion":"Retener a un cliente que pide la baja","duenio":"crm","consultan":["catalogo","facturacion"],"capitulo":15,"sinonimos":["retención","contraoferta"]},{"id":"f135","funcion":"Cerrar la cuenta al final de la baja","duenio":"facturacion","consultan":["crm","pagos"],"capitulo":15,"sinonimos":["última factura","cierre de cuenta"]},{"id":"f136","funcion":"Registrar un cambio de firmware en la gestión de cambios","duenio":"tickets","consultan":["cmdb","acs"],"capitulo":17,"sinonimos":["ITIL","cambio","RFC"]},{"id":"f137","funcion":"Saber qué sistemas dependen de un servidor","duenio":"cmdb","consultan":["tickets","observabilidad"],"capitulo":17,"sinonimos":["dependencias","análisis de impacto"]},{"id":"f138","funcion":"Registrar un incidente de un sistema interno","duenio":"tickets","consultan":["cmdb","observabilidad"],"capitulo":17,"sinonimos":["mesa de ayuda","incidente de TI"]},{"id":"f139","funcion":"Saber qué sistemas tiene la empresa y quién es su dueño","duenio":"cmdb","consultan":["identidad"],"capitulo":18,"sinonimos":["mapa de aplicaciones","portafolio"]}],"flujos":[{"id":"alta","nombre":"Alta de Carmen: de prospecto a cobro","capitulo":13,"protagonista":"Carmen Díaz, casa 214 de Las Acacias (PC-48213, OS-77120)","resumen":"Del correo que Carmen deja en la web al primer cobro: factibilidad, pedido, orden, visita, activación, factura y débito automático.","pasos":[{"de":"cliente","a":"web","dato":"correo de Carmen: «Avísame cuando pueda contratar»","mensaje":"A mediados de noviembre, Carmen deja su correo en la web de Fibra Ejemplo.","tipo":"api","estado":"Prospecto"},{"de":"web","a":"apis","dato":"prospecto: correo de Carmen, Las Acacias","mensaje":"La web pasa el formulario a la pasarela de APIs, la puerta única de los canales.","tipo":"api","estado":"Prospecto"},{"de":"apis","a":"crm","dato":"prospecto: correo de Carmen, Las Acacias","mensaje":"El CRM registra a Carmen como prospecto.","tipo":"api","estado":"Prospecto"},{"de":"web","a":"apis","dato":"dirección de la casa 214","mensaje":"El miércoles 3 de diciembre, a las ocho de la noche, Carmen vuelve a la web y escribe su dirección.","tipo":"api","estado":"Prospecto"},{"de":"apis","a":"factibilidad","dato":"dirección normalizada de la casa 214","mensaje":"La pasarela pregunta si hay cobertura.","tipo":"api","tmf":"TMF645","estado":"Prospecto"},{"de":"factibilidad","a":"gis","dato":"casa 214 → caja NAP-ACA-14","mensaje":"El GIS ubica la caja NAP más cercana.","tipo":"api","estado":"Prospecto"},{"de":"factibilidad","a":"inventario","dato":"reservar puerto 6 de NAP-ACA-14 (0/5/3)","mensaje":"El inventario confirma un puerto libre y lo aparta por unas horas.","tipo":"api","tmf":"TMF639","compensacion":"Liberar la reserva del puerto","estado":"Factible"},{"de":"apis","a":"catalogo","dato":"ofertas para la casa 214 y la promoción web","mensaje":"El catálogo responde qué se puede vender ahí: Carmen elige Hogar 500 + Voz.","tipo":"api","tmf":"TMF620","estado":"Oferta aceptada"},{"de":"apis","a":"crm","dato":"documento, correo y celular de Carmen","mensaje":"El CRM busca el prospecto de noviembre por el correo para convertirlo en la clienta 48214, con la cuenta CF-48214.","tipo":"api","estado":"Oferta aceptada"},{"de":"crm","a":"identidad","dato":"código de verificación al celular de Carmen","mensaje":"La validación: Carmen escribe el código que le llega al celular y queda creado su usuario de la web y la app.","tipo":"api","estado":"Oferta aceptada"},{"de":"apis","a":"pedido","dato":"PC-48213: Hogar 500 + Voz, casa 214, CF-48214","mensaje":"A las 20:04 Carmen pulsa «Contratar»: llega el pedido comercial, que queda aceptado a las 20:05.","tipo":"api","tmf":"TMF622","estado":"Pedido registrado"},{"de":"pedido","a":"ordenes","dato":"pedido.creado PC-48213","mensaje":"El pedido avisa que se creó; el gestor de órdenes lo escucha.","tipo":"evento","tmf":"TMF688","estado":"Pedido en curso"},{"de":"ordenes","a":"orquestador","dato":"OS-77120: acceso-500-250 y hogar-500-voz","mensaje":"El gestor de órdenes crea la orden de servicio y le pasa la parte técnica al orquestador.","tipo":"api","tmf":"TMF641","estado":"Pedido en curso"},{"de":"orquestador","a":"inventario","dato":"confirmar 0/5/3, ONT 5","mensaje":"El orquestador confirma la reserva del puerto.","tipo":"api","tmf":"TMF639","compensacion":"Liberar el puerto y la posición de la ONT","estado":"Pedido en curso"},{"de":"orquestador","a":"ipam","dato":"IP para 0/5/3:5 → 100.64.12.142","mensaje":"El IPAM anota la dirección de la línea.","tipo":"api","compensacion":"Devolver la IP al pool","estado":"Pedido en curso"},{"de":"ordenes","a":"fsm","dato":"OS-77120: instalar, cita viernes 5 de 9 a 12","mensaje":"El gestor de órdenes pide la visita; el FSM agenda la cita.","tipo":"api","tmf":"TMF697","compensacion":"Cancelar la cita","estado":"Instalación agendada"},{"de":"fsm","a":"tecnico","dato":"orden de trabajo y dirección","mensaje":"Jorge recibe la visita en la app.","tipo":"api","estado":"Instalación agendada"},{"de":"tecnico","a":"fsm","dato":"serie EJMP0002D214, −21,4 dBm, fotos","mensaje":"Jorge instala la ONT y carga la serie y la potencia.","tipo":"api","estado":"Instalando"},{"de":"fsm","a":"ordenes","dato":"visita terminada: EJMP0002D214","mensaje":"El FSM avisa que la visita terminó.","tipo":"evento","estado":"Instalando"},{"de":"orquestador","a":"gestor_olt","dato":"autorizar EJMP0002D214 en 0/5/3/5 (acceso-500-250)","mensaje":"Primero la OLT: el orquestador pide autorizar la ONT.","tipo":"api","tmf":"TMF702","compensacion":"Desautorizar la ONT","estado":"Activando"},{"de":"gestor_olt","a":"olt","dato":"alta de la ONT 5 en 0/5/3","mensaje":"El gestor de OLT configura la OLT-NORTE-1.","tipo":"api","estado":"Activando"},{"de":"orquestador","a":"radius","dato":"cuenta OLT-NORTE-1 xpon 0/5/3:5, PLAN-500","mensaje":"Después, a la vez, RADIUS y el ACS: se crea la cuenta de la línea.","tipo":"api","tmf":"TMF702","compensacion":"Borrar la cuenta de la línea","estado":"Activando"},{"de":"orquestador","a":"acs","dato":"perfil hogar-500-voz para EJMP0002D214","mensaje":"El orquestador pide la configuración de la casa.","tipo":"api","tmf":"TMF702","compensacion":"Volver el equipo a la configuración de fábrica","estado":"Activando"},{"de":"acs","a":"ont","dato":"Wi-Fi y voz (02) 555-0148","mensaje":"El ACS configura la ONT de Carmen.","tipo":"api","estado":"Activando"},{"de":"bng","a":"radius","dato":"Access-Request de 0/5/3:5 → PLAN-500, 100.64.12.142","mensaje":"La ONT se conecta: el BNG pregunta a RADIUS y abre la sesión.","tipo":"api","estado":"Verificando"},{"de":"orquestador","a":"ordenes","dato":"OS-77120 verificada","mensaje":"Al final, la verificación: el orquestador da la orden por cumplida.","tipo":"evento","estado":"Activo"},{"de":"ordenes","a":"pedido","dato":"servicio.activado OS-77120","mensaje":"El gestor de órdenes avisa que el servicio quedó activo.","tipo":"evento","tmf":"TMF688","estado":"Pedido completado"},{"de":"pedido","a":"facturacion","dato":"Hogar 500 + Voz desde el día de activación","mensaje":"El pedido abre la facturación con la fecha correcta.","tipo":"evento","estado":"Facturación abierta"},{"de":"pedido","a":"crm","dato":"pedido PC-48213 completado","mensaje":"El CRM actualiza la historia de Carmen.","tipo":"evento","estado":"Facturación abierta"},{"de":"facturacion","a":"cliente","dato":"FAC-0104821: US$42,90, con prorrateo","mensaje":"El lunes 8 de diciembre, el lote del ciclo del 8 emite la primera factura: 3 días de prorrateo y el mes siguiente por adelantado.","tipo":"lote","estado":"Facturado"},{"de":"facturacion","a":"pagos","dato":"débito automático de FAC-0104821, vence el 23","mensaje":"El día del vencimiento, la facturación pasa a pagos el lote de débitos automáticos: el martes 23 se cobra la factura con la tarjeta de Carmen.","tipo":"lote","estado":"Facturado"},{"de":"pagos","a":"facturacion","dato":"pago.recibido","mensaje":"Pagos avisa a la facturación y el saldo queda en cero.","tipo":"evento","estado":"Cobrado"},{"de":"pagos","a":"erp","dato":"conciliación del 24","mensaje":"La noche siguiente, la conciliación pasa al ERP como asiento contable.","tipo":"lote","estado":"Cobrado"}]},{"id":"falla-reclamo","nombre":"Falla por reclamo: la luz roja de Carmen","capitulo":14,"protagonista":"Carmen Díaz, casa 214: un latiguillo pisado bajo el sillón","resumen":"La clienta llama, el agente diagnostica por capas consultando tres sistemas a la vez, el técnico repara y el ticket se cierra con su causa.","pasos":[{"de":"cliente","a":"contacto","dato":"«No tengo internet», línea (02) 555-0148","mensaje":"Carmen llama a Contacto Uno.","tipo":"api"},{"de":"contacto","a":"crm","dato":"teléfono → Carmen Díaz, casa 214","mensaje":"El CRM reconoce a la clienta por su número.","tipo":"api"},{"de":"crm","a":"tickets","dato":"ticket nuevo: servicio de 0/5/3/5","mensaje":"Lucía abre el ticket desde la pantalla del cliente.","tipo":"api","tmf":"TMF621"},{"de":"tickets","a":"servicio","dato":"¿falla masiva en 0/5/3? → no","mensaje":"No hay falla masiva en su puerto: el problema es solo de esa casa.","tipo":"api"},{"de":"tickets","a":"gestor_olt","dato":"estado de 0/5/3/5 → sin señal","mensaje":"El gestor de OLT ve la ONT sin señal óptica.","tipo":"api"},{"de":"tickets","a":"radius","dato":"¿sesión activa? → sin sesión","mensaje":"RADIUS confirma que no hay sesión desde la tarde.","tipo":"api"},{"de":"tickets","a":"acs","dato":"¿última conexión? → hace 2 h","mensaje":"El ACS no la oye desde hace dos horas: no se puede arreglar a distancia.","tipo":"api"},{"de":"tickets","a":"fsm","dato":"orden de trabajo: reparación, casa 214","mensaje":"El ticket pide una visita.","tipo":"api","tmf":"TMF697"},{"de":"fsm","a":"tecnico","dato":"visita de reparación","mensaje":"Jorge recibe la visita.","tipo":"api"},{"de":"tecnico","a":"fsm","dato":"latiguillo reemplazado, −21,4 dBm","mensaje":"Jorge encuentra el latiguillo pisado bajo el sillón y lo cambia.","tipo":"api"},{"de":"fsm","a":"tickets","dato":"visita cerrada","mensaje":"El FSM avisa al ticket.","tipo":"evento"},{"de":"tickets","a":"crm","dato":"ticket cerrado, causa: latiguillo dañado en casa","mensaje":"El cierre con su código de causa queda en la historia de Carmen.","tipo":"evento"},{"de":"tickets","a":"facturacion","dato":"crédito por caída (si pasa el umbral)","mensaje":"Si la caída pasó el umbral del contrato, la facturación aplica el crédito.","tipo":"evento"}]},{"id":"falla-alarma","nombre":"Falla por alarma: el cable cortado de las manzanas 7 y 8","capitulo":14,"protagonista":"Puerto 0/5/1 de la OLT-NORTE-1, cable de distribución cortado a las 8:40; llama Héctor Salinas (casa 118)","resumen":"La red avisa antes que los clientes: la alarma se vuelve ticket masivo, lista de afectados y aviso proactivo, y la llamada de Héctor se suma al ticket padre.","pasos":[{"de":"olt","a":"nms","dato":"13 ONT sin señal en 0/5/1 (8:40)","mensaje":"La OLT avisa: trece ONT perdieron la señal a la vez.","tipo":"evento"},{"de":"nms","a":"servicio","dato":"alarma correlacionada: 0/5/1, manzanas 7 y 8","mensaje":"El NMS agrupa las alarmas en una sola.","tipo":"evento","tmf":"TMF642"},{"de":"servicio","a":"inventario","dato":"¿qué servicios cuelgan de NAP-ACA-07 y NAP-ACA-08?","mensaje":"La gestión de servicio busca los servicios afectados.","tipo":"api"},{"de":"servicio","a":"tickets","dato":"ticket padre: falla masiva, 13 servicios","mensaje":"Se abre un ticket masivo con la lista de afectados.","tipo":"api","tmf":"TMF621"},{"de":"tickets","a":"crm","dato":"falla.masiva: 13 clientes","mensaje":"El CRM marca a los clientes afectados.","tipo":"evento"},{"de":"crm","a":"contacto","dato":"aviso proactivo y mensaje en el IVR","mensaje":"El IVR ya sabe de la falla y los clientes reciben un aviso.","tipo":"api"},{"de":"cliente","a":"contacto","dato":"Héctor llama a las 9:00","mensaje":"Héctor llama igual.","tipo":"api"},{"de":"contacto","a":"tickets","dato":"vincular la llamada al ticket padre","mensaje":"Lucía suma la llamada al ticket padre: no hace falta otra visita.","tipo":"api"},{"de":"tickets","a":"fsm","dato":"orden de trabajo: empalme en la calle","mensaje":"El ticket padre manda a la cuadrilla.","tipo":"api","tmf":"TMF697"},{"de":"fsm","a":"tecnico","dato":"cuadrilla a NAP-ACA-08","mensaje":"La cuadrilla va al tramo cortado.","tipo":"api"},{"de":"tecnico","a":"fsm","dato":"cable empalmado","mensaje":"La cuadrilla empalma el cable.","tipo":"api"},{"de":"olt","a":"nms","dato":"13 ONT de vuelta","mensaje":"Las ONT vuelven a tener señal.","tipo":"evento"},{"de":"nms","a":"tickets","dato":"alarma despejada","mensaje":"El NMS despeja la alarma.","tipo":"evento"},{"de":"tickets","a":"crm","dato":"cerrar hijos, causa: cable de distribución cortado","mensaje":"Se cierran el padre y los hijos con la misma causa.","tipo":"evento"},{"de":"tickets","a":"facturacion","dato":"créditos por caída (si pasan el umbral)","mensaje":"La facturación aplica los créditos que correspondan.","tipo":"evento"}]},{"id":"cambio-plan","nombre":"Cambio de plan de Elena: de 200 a 500 megas","capitulo":15,"protagonista":"Elena Paredes, casa 14 de la calle Los Sauces (OS-80455)","resumen":"Subir de plan en caliente: el catálogo, el pedido, el orquestador, el perfil de la ONT en la OLT y un CoA, con el prorrateo en la factura.","pasos":[{"de":"cliente","a":"app","dato":"subir a Hogar 500","mensaje":"Elena pide el cambio desde la app.","tipo":"api"},{"de":"app","a":"apis","dato":"ofertas y cambio de plan de Elena","mensaje":"La app solo le habla a la pasarela de APIs.","tipo":"api"},{"de":"apis","a":"catalogo","dato":"¿Hogar 500 para su cuenta? precio","mensaje":"El catálogo confirma la oferta y el precio.","tipo":"api","tmf":"TMF620"},{"de":"apis","a":"pedido","dato":"pedido de cambio: PLAN-200 → PLAN-500","mensaje":"Se crea el pedido de cambio.","tipo":"api","tmf":"TMF622","estado":"Pedido registrado"},{"de":"pedido","a":"ordenes","dato":"pedido.creado (cambio de plan)","mensaje":"El pedido avisa.","tipo":"evento","estado":"Pedido en curso"},{"de":"ordenes","a":"orquestador","dato":"OS-80455: Hogar 200 → Hogar 500","mensaje":"La orden de servicio pasa al orquestador: dos sistemas que cambiar, la OLT y RADIUS.","tipo":"api","tmf":"TMF641","estado":"Pedido en curso"},{"de":"orquestador","a":"gestor_olt","dato":"ONT 0/5/3/1 → perfil acceso-500-250","mensaje":"Primero la OLT: el orquestador le pide al gestor de OLT el perfil de acceso del plan nuevo.","tipo":"api","compensacion":"Volver la ONT 0/5/3/1 al perfil de 200","estado":"Activando"},{"de":"gestor_olt","a":"olt","dato":"0/5/3/1: plantilla hogar-500 (techo de subida)","mensaje":"El gestor compara las plantillas: en la OLT solo cambia el techo de subida de Internet en la PON. No borra ni vuelve a crear la ONT.","tipo":"api","estado":"Activando"},{"de":"orquestador","a":"radius","dato":"cuenta 0/5/3:1 → PLAN-500","mensaje":"La velocidad de la sesión vive en el perfil de la cuenta en RADIUS.","tipo":"api","compensacion":"Volver la cuenta a PLAN-200","estado":"Activando"},{"de":"radius","a":"bng","dato":"CoA: PLAN-500 en la sesión de Elena","mensaje":"El CoA (lo manda el servicio de órdenes) cambia el plan sin cortar la conexión.","tipo":"api","estado":"Activando"},{"de":"orquestador","a":"ordenes","dato":"OS-80455 completa","mensaje":"La orden se cumplió: la OLT y RADIUS confirmaron.","tipo":"evento","estado":"Activo"},{"de":"ordenes","a":"pedido","dato":"servicio.modificado","mensaje":"El pedido queda completado.","tipo":"evento","estado":"Pedido completado"},{"de":"pedido","a":"facturacion","dato":"PLAN-500 desde hoy: prorrateo","mensaje":"La facturación prorratea los dos planes en la próxima factura.","tipo":"evento","estado":"Pedido completado"},{"de":"pedido","a":"crm","dato":"historial: subió a Hogar 500","mensaje":"El CRM guarda el cambio en la historia de Elena.","tipo":"evento","estado":"Pedido completado"}]},{"id":"corte","nombre":"Corte por mora de Marcos","capitulo":15,"protagonista":"Marcos Ibáñez, casa 37 (OS-80470, el día 3 a las 00:05)","resumen":"De la factura vencida a la orden de suspensión y el CoA que deja a Marcos con 1 Mbps y el portal de pago.","pasos":[{"de":"facturacion","a":"pagos","dato":"facturas vencidas del ciclo","mensaje":"Cada noche la facturación pasa la cartera vencida a cobranza.","tipo":"lote"},{"de":"pagos","a":"contacto","dato":"lista de cobranza preventiva","mensaje":"Contacto Uno llama a los clientes con deuda.","tipo":"lote"},{"de":"pagos","a":"ordenes","dato":"orden de suspensión de la línea 0/5/0:27","mensaje":"Vencido el plazo, cobranza pide suspender.","tipo":"api","estado":"Suspensión pedida"},{"de":"ordenes","a":"orquestador","dato":"OS-80470: suspender","mensaje":"El gestor de órdenes crea la orden de servicio.","tipo":"api","tmf":"TMF641","estado":"Suspensión pedida"},{"de":"orquestador","a":"radius","dato":"cliente 48037 → perfil de suspensión","mensaje":"El orquestador cambia el perfil de la cuenta.","tipo":"api","compensacion":"Volver al perfil del plan","estado":"Suspendiendo"},{"de":"radius","a":"bng","dato":"CoA: 1 Mbps y portal cautivo (00:05)","mensaje":"El BNG aplica la suspensión sin cortar la fibra.","tipo":"api","estado":"Suspendido"},{"de":"orquestador","a":"ordenes","dato":"OS-80470 completa","mensaje":"La orden se cumplió.","tipo":"evento","estado":"Suspendido"},{"de":"ordenes","a":"crm","dato":"cliente suspendido por mora","mensaje":"Atención ve la suspensión en la historia de Marcos.","tipo":"evento","estado":"Suspendido"},{"de":"ordenes","a":"facturacion","dato":"servicio suspendido desde el día 3","mensaje":"La facturación lo sabe para el próximo ciclo.","tipo":"evento","estado":"Suspendido"},{"de":"cliente","a":"web","dato":"Marcos abre una página y cae en el portal de pago","mensaje":"El portal cautivo lo lleva a pagar.","tipo":"api","estado":"Suspendido"}]},{"id":"reconexion","nombre":"Reconexión de Marcos al pagar","capitulo":15,"protagonista":"Marcos Ibáñez, casa 37 (OS-80471, 10:12)","resumen":"Del pago en el portal al CoA que devuelve el plan en segundos: pasarela, evento de pago y orden de reconexión.","pasos":[{"de":"cliente","a":"web","dato":"pago de la factura vencida","mensaje":"Marcos paga en el portal de pago.","tipo":"api"},{"de":"web","a":"apis","dato":"pago con tarjeta","mensaje":"La web le habla a la pasarela de APIs.","tipo":"api"},{"de":"apis","a":"pagos","dato":"cobro aprobado","mensaje":"Pagos registra el cobro.","tipo":"api","tmf":"TMF676"},{"de":"pagos","a":"facturacion","dato":"pago.recibido","mensaje":"La facturación baja el saldo vencido.","tipo":"evento"},{"de":"pagos","a":"ordenes","dato":"levantar la suspensión de 0/5/0:27","mensaje":"Cobranza pide reconectar.","tipo":"evento","estado":"Reconexión pedida"},{"de":"ordenes","a":"orquestador","dato":"OS-80471: reconectar","mensaje":"Se crea la orden de reconexión.","tipo":"api","tmf":"TMF641","estado":"Reconexión pedida"},{"de":"orquestador","a":"radius","dato":"cliente 48037 → perfil de su plan","mensaje":"La cuenta vuelve a su plan.","tipo":"api","estado":"Reconectando"},{"de":"radius","a":"bng","dato":"CoA: plan normal (10:12)","mensaje":"En segundos, Marcos navega de nuevo.","tipo":"api","estado":"Activo"},{"de":"orquestador","a":"ordenes","dato":"OS-80471 completa","mensaje":"La orden se cumplió.","tipo":"evento","estado":"Activo"},{"de":"ordenes","a":"crm","dato":"cliente reconectado","mensaje":"La historia de Marcos lo registra.","tipo":"evento","estado":"Activo"},{"de":"pagos","a":"erp","dato":"conciliación del banco","mensaje":"Por la noche se concilia el pago y pasa a la contabilidad.","tipo":"lote","estado":"Activo"}]},{"id":"traslado","nombre":"Traslado de Carmen a Los Pinos","capitulo":15,"protagonista":"Carmen Díaz se muda a Los Pinos (OS-88210, OLT-SUR-1 0/2/4/9)","resumen":"Factibilidad en la casa nueva, una sola orden para el cliente y los recursos de la casa vieja liberados.","pasos":[{"de":"cliente","a":"contacto","dato":"«me mudo a Los Pinos»","mensaje":"Carmen avisa que se muda.","tipo":"api"},{"de":"contacto","a":"crm","dato":"caso: traslado","mensaje":"Lucía abre el caso en el CRM.","tipo":"api"},{"de":"crm","a":"factibilidad","dato":"¿cobertura en la casa nueva?","mensaje":"El CRM pregunta por la dirección nueva.","tipo":"api","tmf":"TMF645"},{"de":"factibilidad","a":"gis","dato":"dirección nueva → NAP-PIN-06","mensaje":"El GIS ubica la caja de Los Pinos.","tipo":"api"},{"de":"factibilidad","a":"inventario","dato":"reservar puerto 3 de NAP-PIN-06 (0/2/4/9)","mensaje":"Se aparta el puerto en la OLT-SUR-1.","tipo":"api","compensacion":"Liberar la reserva","estado":"Factible"},{"de":"crm","a":"pedido","dato":"pedido de traslado","mensaje":"Se crea un solo pedido para el cliente.","tipo":"api","tmf":"TMF622","estado":"Pedido registrado"},{"de":"pedido","a":"ordenes","dato":"pedido.creado (traslado)","mensaje":"El pedido avisa.","tipo":"evento","estado":"Pedido en curso"},{"de":"ordenes","a":"fsm","dato":"OS-88210: retirar en Las Acacias e instalar en Los Pinos","mensaje":"Una sola orden con dos visitas.","tipo":"api","tmf":"TMF697","compensacion":"Cancelar las citas","estado":"Instalación agendada"},{"de":"ordenes","a":"orquestador","dato":"OS-88210","mensaje":"La parte técnica pasa al orquestador.","tipo":"api","tmf":"TMF641","estado":"Activando"},{"de":"orquestador","a":"gestor_olt","dato":"autorizar en OLT-SUR-1 0/2/4/9; borrar 0/5/3/5","mensaje":"La ONT se autoriza en la central Sur y se borra en la Norte.","tipo":"api","compensacion":"Desautorizar en la OLT-SUR-1","estado":"Activando"},{"de":"orquestador","a":"ipam","dato":"IP del pool PINOS-CGN; liberar 100.64.12.142","mensaje":"La IP vieja vuelve al pool de Las Acacias.","tipo":"api","estado":"Activando"},{"de":"orquestador","a":"radius","dato":"cuenta OLT-SUR-1 xpon 0/2/4:9; borrar 0/5/3:5","mensaje":"La cuenta cambia de línea.","tipo":"api","estado":"Activando"},{"de":"orquestador","a":"acs","dato":"misma configuración de Wi-Fi y voz","mensaje":"Carmen conserva su red Wi-Fi y su línea.","tipo":"api","estado":"Activando"},{"de":"orquestador","a":"inventario","dato":"liberar 0/5/3/5 y el puerto 6 de NAP-ACA-14","mensaje":"El paso que más se olvida: liberar los recursos de la casa vieja.","tipo":"api","estado":"Activo"},{"de":"ordenes","a":"pedido","dato":"servicio.modificado (dirección nueva)","mensaje":"La orden se cumplió.","tipo":"evento","estado":"Pedido completado"},{"de":"pedido","a":"facturacion","dato":"cambio de dirección del servicio","mensaje":"La facturación sigue con la misma cuenta.","tipo":"evento","estado":"Pedido completado"},{"de":"pedido","a":"crm","dato":"traslado completado","mensaje":"La historia de Carmen registra la mudanza.","tipo":"evento","estado":"Pedido completado"}]},{"id":"baja","nombre":"Baja de Carmen","capitulo":15,"protagonista":"Carmen Díaz, en Los Pinos (OS-91802)","resumen":"Retención, fin de la facturación, recursos liberados y la ONT recuperada con el FSM y el ERP.","pasos":[{"de":"cliente","a":"contacto","dato":"«quiero darme de baja»","mensaje":"Carmen pide la baja.","tipo":"api"},{"de":"contacto","a":"crm","dato":"caso de baja y oferta de retención","mensaje":"El CRM propone una oferta de retención; Carmen la rechaza.","tipo":"api"},{"de":"crm","a":"pedido","dato":"pedido de baja","mensaje":"Se crea el pedido de baja.","tipo":"api","tmf":"TMF622","estado":"Pedido registrado"},{"de":"pedido","a":"ordenes","dato":"pedido.creado (baja)","mensaje":"El pedido avisa.","tipo":"evento","estado":"Pedido en curso"},{"de":"ordenes","a":"orquestador","dato":"OS-91802","mensaje":"La orden pasa al orquestador.","tipo":"api","tmf":"TMF641","estado":"Desactivando"},{"de":"orquestador","a":"radius","dato":"borrar la cuenta OLT-SUR-1 xpon 0/2/4:9","mensaje":"Se borra la cuenta de la línea.","tipo":"api","estado":"Desactivando"},{"de":"radius","a":"bng","dato":"Disconnect de la sesión","mensaje":"El BNG cierra la sesión.","tipo":"api","estado":"Desactivando"},{"de":"orquestador","a":"gestor_olt","dato":"desautorizar 0/2/4/9","mensaje":"La ONT se borra de la OLT-SUR-1.","tipo":"api","estado":"Desactivando"},{"de":"orquestador","a":"ipam","dato":"liberar la IP","mensaje":"La IP vuelve al pool.","tipo":"api","estado":"Desactivando"},{"de":"orquestador","a":"inventario","dato":"liberar el puerto 3 de NAP-PIN-06","mensaje":"Sin este paso, el puerto queda como fantasma.","tipo":"api","estado":"Recursos liberados"},{"de":"ordenes","a":"fsm","dato":"retirar la ONT EJMP0002D214","mensaje":"Se agenda el retiro del equipo.","tipo":"api","tmf":"TMF697","estado":"Retiro agendado"},{"de":"tecnico","a":"fsm","dato":"ONT recuperada","mensaje":"El técnico recoge la ONT.","tipo":"api","estado":"Equipo recuperado"},{"de":"fsm","a":"erp","dato":"ONT de vuelta a bodega","mensaje":"El ERP la suma al stock.","tipo":"evento","estado":"Equipo recuperado"},{"de":"pedido","a":"facturacion","dato":"fin de la facturación con prorrateo","mensaje":"La facturación emite la última factura.","tipo":"evento","estado":"Pedido completado"},{"de":"pedido","a":"crm","dato":"cuenta cerrada","mensaje":"La historia queda cerrada, no borrada.","tipo":"evento","estado":"Pedido completado"}]},{"id":"zona-nueva","nombre":"Zona nueva: Las Acacias, de la demanda al primer cliente","capitulo":12,"protagonista":"Las Acacias: 512 casas, OLT-NORTE-1 tarjeta 5, armario ARM-ACA-01","resumen":"La demanda en el CRM se vuelve proyecto, obra, inventario y una zona liberada a ventas.","pasos":[{"de":"crm","a":"lago","dato":"prospectos sin cobertura por dirección","mensaje":"Cada noche, los prospectos sin cobertura pasan al lago.","tipo":"lote"},{"de":"lago","a":"bi","dato":"demanda por barrio","mensaje":"El tablero muestra la demanda por barrio.","tipo":"lote"},{"de":"bi","a":"gis","dato":"zona elegida: Las Acacias (512 casas)","mensaje":"Dirección elige Las Acacias e ingeniería diseña la red.","tipo":"api"},{"de":"gis","a":"erp","dato":"lista de materiales: cable, ARM-ACA-01, 32 NAP, splitters 1:8","mensaje":"El diseño produce la lista de materiales.","tipo":"api"},{"de":"erp","a":"fsm","dato":"obra contratada","mensaje":"Compras contrata la obra y el FSM la organiza.","tipo":"api"},{"de":"fsm","a":"tecnico","dato":"construir troncal, armario y cajas","mensaje":"El contratista construye.","tipo":"api"},{"de":"tecnico","a":"fsm","dato":"mediciones y planos de lo construido","mensaje":"Se certifica y se documenta.","tipo":"api"},{"de":"fsm","a":"gis","dato":"planta como construida","mensaje":"El GIS se actualiza con lo que de verdad se construyó.","tipo":"api"},{"de":"gis","a":"inventario","dato":"cajas, splitters y puertos vendibles","mensaje":"El inventario conoce los recursos nuevos.","tipo":"api"},{"de":"inventario","a":"gestor_olt","dato":"tarjeta 5 de OLT-NORTE-1: 8 puertos GPON","mensaje":"La OLT se da de alta en el gestor.","tipo":"api"},{"de":"gestor_olt","a":"olt","dato":"configurar los 8 puertos de la tarjeta 5","mensaje":"El gestor configura la OLT.","tipo":"api"},{"de":"ipam","a":"bng","dato":"pool 100.64.12.0/22 de Las Acacias","mensaje":"El pool de direcciones queda en el BNG.","tipo":"api"},{"de":"nms","a":"olt","dato":"vigilar la tarjeta 5 y sus puertos","mensaje":"El NMS empieza a vigilar la zona.","tipo":"api"},{"de":"catalogo","a":"factibilidad","dato":"Hogar 200, 500 y 1000 en Las Acacias","mensaje":"El catálogo ofrece los planes en la zona.","tipo":"api"},{"de":"factibilidad","a":"crm","dato":"zona liberada: factibilidad en verde","mensaje":"La factibilidad responde que sí.","tipo":"evento"},{"de":"crm","a":"contacto","dato":"campaña a los interesados","mensaje":"Contacto Uno llama a los prospectos que esperaban.","tipo":"lote"}]},{"id":"copias-al-lago","nombre":"Las copias que recibe el lago de datos","capitulo":8,"protagonista":"El lago de datos de Fibra Ejemplo","resumen":"Qué copia recibe el lago de cada sistema y con cuánto retraso; ninguna es la fuente de verdad.","pasos":[{"de":"crm","a":"lago","dato":"clientes y casos","mensaje":"Copia completa cada noche.","tipo":"lote","retraso":"hasta 24 h"},{"de":"facturacion","a":"lago","dato":"facturas y saldos","mensaje":"Copia al cerrar cada ciclo y cada noche.","tipo":"lote","retraso":"hasta 24 h"},{"de":"mediacion","a":"lago","dato":"uso tarificado","mensaje":"Archivos cada hora.","tipo":"lote","retraso":"1 h"},{"de":"radius","a":"lago","dato":"sesiones y consumo","mensaje":"Registros de sesión cada hora.","tipo":"lote","retraso":"1 h"},{"de":"nms","a":"lago","dato":"métricas de la red","mensaje":"Resumen cada 5 minutos.","tipo":"lote","retraso":"5 min"},{"de":"bus","a":"lago","dato":"eventos del negocio","mensaje":"Cada evento llega al lago en segundos.","tipo":"evento","retraso":"segundos"},{"de":"lago","a":"bi","dato":"tableros y modelos","mensaje":"Los tableros se recalculan con lo que llegó.","tipo":"lote","retraso":"según la copia más lenta"}]}],"capitulos":[{"n":1,"slug":"el-mapa-completo","corto":"El mapa completo","archivo":"01-el-mapa-completo.html"},{"n":2,"slug":"fuente-de-verdad","corto":"De quién es cada dato","archivo":"02-fuente-de-verdad.html"},{"n":3,"slug":"canales-y-crm","corto":"Canales y CRM","archivo":"03-canales-y-crm.html"},{"n":4,"slug":"catalogo-pedido-y-dinero","corto":"Catálogo, pedido y dinero","archivo":"04-catalogo-pedido-y-dinero.html"},{"n":5,"slug":"inventario-y-factibilidad","corto":"Inventario y factibilidad","archivo":"05-inventario-y-factibilidad.html"},{"n":6,"slug":"ordenes-y-activacion","corto":"Órdenes y activación","archivo":"06-ordenes-y-activacion.html"},{"n":7,"slug":"vigilar-atender-y-reparar","corto":"Vigilar, atender y reparar","archivo":"07-vigilar-atender-y-reparar.html"},{"n":8,"slug":"datos-y-transversales","corto":"Datos y transversales","archivo":"08-datos-y-transversales.html"},{"n":9,"slug":"apis-eventos-y-buses","corto":"APIs, eventos y buses","archivo":"09-apis-eventos-y-buses.html"},{"n":10,"slug":"orquestacion-y-sagas","corto":"Orquestación y sagas","archivo":"10-orquestacion-y-sagas.html"},{"n":11,"slug":"tm-forum-y-contratos","corto":"TM Forum y contratos","archivo":"11-tm-forum-y-contratos.html"},{"n":12,"slug":"construir-una-zona-nueva","corto":"Construir una zona nueva","archivo":"12-construir-una-zona-nueva.html"},{"n":13,"slug":"de-prospecto-a-cobro","corto":"De prospecto a cobro","archivo":"13-de-prospecto-a-cobro.html"},{"n":14,"slug":"de-falla-a-solucion","corto":"De falla a solución","archivo":"14-de-falla-a-solucion.html"},{"n":15,"slug":"la-vida-del-cliente","corto":"La vida del cliente","archivo":"15-la-vida-del-cliente.html"},{"n":16,"slug":"marcos-de-arquitectura","corto":"Marcos de arquitectura","archivo":"16-marcos-de-arquitectura.html"},{"n":17,"slug":"gestion-de-servicios-y-gobierno","corto":"ITIL, COBIT e ISO","archivo":"17-gestion-de-servicios-y-gobierno.html"},{"n":18,"slug":"arquitectura-empresarial","corto":"Arquitectura empresarial","archivo":"18-arquitectura-empresarial.html"},{"n":19,"slug":"migrar-sin-dejar-de-operar","corto":"Migrar sin dejar de operar","archivo":"19-migrar-sin-dejar-de-operar.html"},{"n":20,"slug":"proyecto-final","corto":"Proyecto final","archivo":"20-proyecto-final.html"}]};
  var NS = 'http://www.w3.org/2000/svg';
  var W = D.lienzo.ancho, H = D.lienzo.alto;
  var CAPA = {}, SIS = {}, FLU = {}, CAP = {};
  D.capas.forEach(function (c) { CAPA[c.id] = c; });
  D.sistemas.forEach(function (s) { SIS[s.id] = s; });
  D.flujos.forEach(function (f) { FLU[f.id] = f; });
  D.capitulos.forEach(function (c) { CAP[c.n] = c; });
  var ORDEN_CAPAS = ['personas', 'canales', 'negocio', 'integracion', 'operacion', 'red', 'datos', 'transversales'];
  var TIPO_TXT = { api: 'API: pide y espera la respuesta', evento: 'Evento: avisa por el bus y no espera', lote: 'Lote: archivo o proceso programado' };
  var reducido = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var nInst = 0;

  /* ---------- utilidades ---------- */
  function esc(s) { return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  function el(tag, attrs, html) {
    var e = document.createElement(tag);
    if (attrs) Object.keys(attrs).forEach(function (k) { e.setAttribute(k, attrs[k]); });
    if (html != null) e.innerHTML = html;
    return e;
  }
  function sv(tag, attrs) {
    var e = document.createElementNS(NS, tag);
    if (attrs) Object.keys(attrs).forEach(function (k) { e.setAttribute(k, attrs[k]); });
    return e;
  }
  function norm(s) { return String(s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9ñ\s./-]/g, ' '); }
  function nombre(id) { var s = SIS[id]; return s ? s.corto : id; }
  function lista(arr) {
    if (!arr.length) return '';
    if (arr.length === 1) return arr[0];
    return arr.slice(0, -1).join(', ') + ' y ' + arr[arr.length - 1];
  }
  function capLink(n) {
    var c = CAP[n];
    return c ? '<a href="' + esc(c.archivo) + '">capítulo ' + n + ': ' + esc(c.corto) + '</a>' : 'capítulo ' + n;
  }
  function cursoLink(s) {
    if (!s.curso) return '';
    return '<a href="https://aaramirez.github.io/' + esc(s.curso.slug) + '/temario.html" target="_blank" rel="noopener">' + esc(s.curso.titulo) + '</a>';
  }
  function funcionesDe(id) { return D.funciones.filter(function (f) { return f.duenio === id; }); }

  /* ---------- estilos (una sola vez) ---------- */
  function estilos() {
    if (document.getElementById('mapafibra-css')) return;
    var capas = D.capas.map(function (c) {
      var col = 'var(' + c.color + ')', suave = c.color === '--muted' ? 'var(--paper)' : 'var(' + c.color + '-s)';
      return '.mf-k-' + c.id + '{--mf-c:' + col + ';--mf-s:' + suave + '}';
    }).join('');
    var css = capas +
      '.mf{display:grid;gap:10px;min-width:0;font-family:var(--f-display)}' +
      '.mf-lienzo{min-width:0}' +
      '.mf-svg{display:block;width:100%;height:auto;background:var(--card);border:1px solid var(--line);border-radius:10px;font-family:var(--f-display)}' +
      '.mf-banda{fill:var(--mf-s);fill-opacity:.45;stroke:var(--mf-c);stroke-opacity:.45}' +
      '.mf-banda.mf-aux{fill:none;stroke-dasharray:4 4}' +
      '.mf-bt{fill:var(--mf-c);font-size:11px;font-weight:700;letter-spacing:.08em}' +
      '.mf-bp{fill:var(--muted);font-size:11px}' +
      '.mf-sis{cursor:pointer;outline:none}' +
      '.mf-sis rect{fill:var(--mf-s);stroke:var(--mf-c);stroke-width:1.5;transition:opacity .2s}' +
      '.mf-sis text{fill:var(--ink);font-weight:700;pointer-events:none}' +
      '.mf-sis.mf-equipo rect{fill:var(--card);stroke-dasharray:5 3}' +
      '.mf-sis.mf-equipo text{font-family:var(--f-mono);font-weight:600}' +
      '.mf-sis.mf-persona rect{fill:var(--card);stroke:var(--muted);stroke-dasharray:2 3}' +
      '.mf-sis:hover rect{stroke-width:3}' +
      '.mf-sis:focus-visible rect{stroke:var(--accent);stroke-width:3.5}' +
      '.mf-sis.mf-fant rect{fill:none;stroke:var(--line);stroke-dasharray:4 4}' +
      '.mf-sis.mf-fant text{fill:var(--muted);font-weight:500}' +
      '.mf-sis.mf-tenue{opacity:.28}' +
      '.mf-sis.mf-res rect{stroke-width:3.5}' +
      '.mf-sis.mf-res .mf-halo{display:block}' +
      '.mf-halo{display:none;fill:none;stroke:var(--mf-c);stroke-opacity:.35;stroke-width:6}' +
      '.mf-sis.mf-act rect{stroke:var(--accent);stroke-width:3.5}' +
      '.mf-sis.mf-act .mf-halo{display:block;stroke:var(--accent)}' +
      '.mf-sis.mf-off rect{fill:var(--paper);stroke:var(--warm);stroke-width:2;stroke-dasharray:6 3}' +
      '.mf-sis.mf-off text{fill:var(--muted);text-decoration:line-through}' +
      '.mf-x{display:none;stroke:var(--warm);stroke-width:2.2;stroke-linecap:round}' +
      '.mf-sis.mf-off .mf-x{display:block}' +
      '.mf-sis .mf-ins{fill:var(--warm);font-size:15px;font-weight:700;paint-order:stroke;stroke:var(--card);stroke-width:3px}' +
      '.mf-sis .mf-ins.mf-ins-c{fill:var(--accent)}' +
      '.mf-fl{fill:none;stroke:var(--muted);stroke-width:1.6}' +
      '.mf-fl.mf-evento{stroke-dasharray:7 5}' +
      '.mf-fl.mf-lote{stroke-dasharray:1.5 5;stroke-linecap:round;stroke-width:2.4}' +
      '.mf-fl.mf-rastro{opacity:.4}' +
      '.mf-fl.mf-act{stroke:var(--accent);stroke-width:3}' +
      '.mf-fl.mf-mal{stroke:var(--warm);stroke-width:3}' +
      '.mf-fl.mf-cola{stroke:var(--warm);stroke-width:2.4;opacity:.8}' +
      '.mf-fl.mf-con{stroke:var(--accent);opacity:.55}' +
      '.mf-mk{fill:var(--muted)}.mf-mk-act{fill:var(--accent)}.mf-mk-mal{fill:var(--warm)}' +
      '.mf-et{fill:var(--ink);font-size:12px;font-weight:600;paint-order:stroke;stroke:var(--card);stroke-width:4px;stroke-linejoin:round}' +
      '.mf-et.mf-mal{fill:var(--warm)}' +
      '.mf-et.mf-chico{font-size:11px;font-weight:500;fill:var(--muted)}' +
      '.mf-pkt{fill:var(--warm)}' +
      '@media (prefers-reduced-motion:reduce){.mf-pkt{display:none}.mf-sis rect{transition:none}}' +
      '.mf-ley{display:flex;flex-wrap:wrap;gap:6px 14px;font-size:.8rem;color:var(--muted);align-items:center}' +
      '.mf-ley span{display:inline-flex;align-items:center;gap:5px}' +
      '.mf-ley i{display:inline-block;width:14px;height:14px;border-radius:4px;background:var(--mf-s);border:1.5px solid var(--mf-c)}' +
      '.mf-ley svg{width:30px;height:10px}' +
      '.mf-ficha{border:1px solid var(--line);border-left:4px solid var(--mf-c,var(--accent));border-radius:10px;background:var(--paper);padding:10px 14px;display:grid;gap:6px;font-size:.92rem;min-width:0}' +
      '.mf-ficha h4{margin:0;font:700 1rem var(--f-display);display:flex;flex-wrap:wrap;gap:8px;align-items:baseline}' +
      '.mf-ficha h4 small{font:600 .72rem var(--f-display);letter-spacing:.08em;text-transform:uppercase;color:var(--mf-c)}' +
      '.mf-ficha p{margin:0}' +
      '.mf-ficha dl{margin:0;display:grid;grid-template-columns:minmax(0,10.5em) minmax(0,1fr);gap:4px 12px}' +
      '.mf-ficha dt{font:700 .78rem var(--f-display);color:var(--muted);padding-top:2px}' +
      '.mf-ficha dd{margin:0;min-width:0;overflow-wrap:anywhere}' +
      '.mf-ficha ul{margin:0;padding-left:1.1em}' +
      '.mf-ficha .mf-vacia{color:var(--muted);font-style:italic}' +
      '@media (max-width:560px){.mf-ficha dl{grid-template-columns:minmax(0,1fr)}.mf-ficha dt{padding-top:6px}}' +
      '.mf-chip{font:600 .8rem var(--f-display);padding:3px 8px;border-radius:6px;border:1.5px solid var(--mf-c);background:var(--mf-s);color:var(--ink);cursor:pointer;margin:0 4px 4px 0}' +
      '.mf-lista{display:grid;gap:8px}' +
      '.mf-lcapa{border-left:4px solid var(--mf-c);padding:4px 0 2px 10px}' +
      '.mf-lcapa h4{margin:0 0 4px;font:700 .74rem var(--f-display);letter-spacing:.08em;text-transform:uppercase;color:var(--mf-c)}' +
      '.mf-lcapa h4 small{font-weight:500;letter-spacing:0;text-transform:none;color:var(--muted)}' +
      '.mf-lcapa .mf-chip{font-size:.86rem;padding:5px 9px}' +
      '.mf-chip.mf-fant{background:none;border-style:dashed;border-color:var(--line);color:var(--muted)}' +
      '.mf-chip.mf-tenue{opacity:.35}' +
      '.mf-chip.mf-res{box-shadow:0 0 0 3px var(--mf-s);border-width:2.5px}' +
      '.mf-chip.mf-act{border-color:var(--accent);box-shadow:0 0 0 3px var(--accent-soft)}' +
      '.mf-chip.mf-off{text-decoration:line-through;border-color:var(--warm);border-style:dashed;background:var(--paper);color:var(--muted)}' +
      '.mf-chip.mf-equipo{font-family:var(--f-mono);background:var(--card);border-style:dashed}' +
      '.mf-chip.mf-persona{background:var(--card);border-color:var(--muted);border-style:dotted}' +
      '.mf-lflechas{margin:0;padding-left:1.2em;font-size:.86rem}' +
      '.mf-ctl{display:grid;gap:8px}' +
      '.mf-ctl label{display:grid;gap:4px;font:600 .82rem var(--f-display);color:var(--muted)}' +
      '.mf-ctl select{font:500 .92rem var(--f-display);padding:6px 8px;border:1px solid var(--line);border-radius:6px;background:var(--card);color:var(--ink);width:100%;max-width:100%}' +
      '.mf-sel{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,220px),1fr));gap:10px}' +
      '.mf-out{font-family:var(--f-body);white-space:normal}' +
      '.mf-out .mf-tipo{font:600 .8rem var(--f-mono);color:var(--muted)}' +
      '.mf-pasos{font-size:.88rem}' +
      '.mf-pasos summary{cursor:pointer;font:600 .86rem var(--f-display);color:var(--muted)}' +
      '.mf-pasos ol{margin:6px 0 0;padding-left:1.6em;display:grid;gap:2px}' +
      '.mf-pasos li button{all:unset;cursor:pointer;display:block;padding:2px 6px;border-radius:5px;overflow-wrap:anywhere}' +
      '.mf-pasos li button:focus-visible{outline:2px solid var(--accent)}' +
      '.mf-pasos li.mf-act button{background:var(--accent-soft);font-weight:700}' +
      '.mf-pasos li.mf-futuro{color:var(--muted)}' +
      '.mf-pasos li.mf-cortado,.mf-pasos li.mf-en_cola{color:var(--warm)}' +
      '.mf-pasos li.mf-bloqueado{color:var(--muted);text-decoration:line-through}' +
      '.mf-bus{display:grid;gap:8px}' +
      '.mf-bus input{font:500 1rem var(--f-display);padding:8px 10px;border:1px solid var(--line);border-radius:7px;background:var(--card);color:var(--ink);width:100%;box-sizing:border-box}' +
      '.mf-bus label{font:600 .82rem var(--f-display);color:var(--muted);display:grid;gap:4px}' +
      '.mf-resul{list-style:none;margin:0;padding:0;display:grid;gap:4px}' +
      '.mf-resul button{all:unset;box-sizing:border-box;width:100%;cursor:pointer;display:grid;grid-template-columns:minmax(0,1fr) auto;gap:8px;align-items:center;padding:6px 10px;border:1px solid var(--line);border-radius:7px;background:var(--card);font:500 .92rem var(--f-display);color:var(--ink)}' +
      '.mf-resul button:hover,.mf-resul button:focus-visible{border-color:var(--accent);outline:none}' +
      '.mf-resul button[aria-pressed="true"]{border-color:var(--accent);background:var(--accent-soft)}' +
      '.mf-resul small{font:600 .74rem var(--f-display);color:var(--mf-c);white-space:nowrap}';
    var st = document.createElement('style');
    st.id = 'mapafibra-css';
    st.textContent = css;
    document.head.appendChild(st);
  }

  /* ---------- estado de un flujo con sistemas apagados ---------- */
  function calcular(flujo, apagados, tipos) {
    var ap = apagados instanceof Set ? apagados : new Set(apagados || []);
    tipos = tipos || {};
    var corte = -1;
    var pasos = flujo.pasos.map(function (p, i) {
      var tipo = tipos[i] || p.tipo, e = 'ok', motivo = '';
      if (corte >= 0 && !p.independiente) { e = 'bloqueado'; motivo = 'No llega a ocurrir: el flujo se detuvo en el paso ' + (corte + 1) + '.'; }
      else if (ap.has(p.de)) { e = 'cortado'; motivo = nombre(p.de) + ' está apagado: este paso no ocurre.'; }
      else if (tipo === 'evento' && ap.has('bus')) { e = 'cortado'; motivo = 'Sin el bus de eventos nadie reparte el aviso: ' + nombre(p.a) + ' no se entera.'; }
      else if (ap.has(p.a)) {
        if (tipo === 'api') { e = 'cortado'; motivo = nombre(p.a) + ' no responde y ' + nombre(p.de) + ' recibe un error: el flujo se detiene aquí.'; }
        else if (tipo === 'evento') { e = 'en_cola'; motivo = 'El bus guarda el aviso hasta que ' + nombre(p.a) + ' vuelva: se entera tarde, pero no se pierde.'; }
        else { e = 'en_cola'; motivo = 'El archivo espera a que ' + nombre(p.a) + ' vuelva y se procesa en la próxima corrida.'; }
      }
      if (e === 'cortado' && corte < 0) corte = i;
      var o = {}; Object.keys(p).forEach(function (k) { o[k] = p[k]; });
      o.estado_pedido = p.estado || ''; o.tipo = tipo; o.estado = e; o.motivo = motivo; o.n = i + 1;
      return o;
    });
    var comp = [];
    if (corte >= 0) for (var i = corte - 1; i >= 0; i--) if (pasos[i].estado === 'ok' && pasos[i].compensacion) comp.push(pasos[i].compensacion);
    function nums(e) { return pasos.filter(function (p) { return p.estado === e; }).map(function (p) { return p.n; }); }
    return { flujo: flujo.id, nombre: flujo.nombre, pasos: pasos, corte: corte >= 0 ? corte + 1 : null,
      cortados: nums('cortado'), en_cola: nums('en_cola'), bloqueados: nums('bloqueado'), compensaciones: comp };
  }

  /* ---------- geometría ---------- */
  function caja(id) { return SIS[id].pos; }
  function centro(b) { return { x: b.x + b.w / 2, y: b.y + b.h / 2 }; }
  function borde(b, hacia, margen) {
    var c = centro(b), dx = hacia.x - c.x, dy = hacia.y - c.y;
    if (!dx && !dy) return c;
    var hw = b.w / 2 + (margen || 0), hh = b.h / 2 + (margen || 0);
    var t = Math.min(dx ? hw / Math.abs(dx) : Infinity, dy ? hh / Math.abs(dy) : Infinity);
    return { x: c.x + dx * t, y: c.y + dy * t };
  }
  function f1(n) { return Math.round(n * 10) / 10; }
  function ruta(de, a, viaBus) {
    var A = caja(de), B = caja(a), ca = centro(A), cb = centro(B);
    if (viaBus && de !== 'bus' && a !== 'bus') {
      var bus = caja('bus'), by = bus.y + bus.h / 2;
      var tramo = function (b) {
        var c = centro(b), x = Math.max(bus.x + 14, Math.min(bus.x + bus.w - 14, c.x));
        if (b.x > bus.x + bus.w) { var y = Math.max(bus.y + 8, Math.min(bus.y + bus.h - 8, c.y)); return { p: { x: b.x, y: c.y }, q: { x: bus.x + bus.w, y: y }, x: bus.x + bus.w - 14, y: y }; }
        if (c.y < bus.y) return { p: { x: c.x, y: b.y + b.h }, q: { x: x, y: bus.y }, x: x, y: by };
        return { p: { x: c.x, y: b.y }, q: { x: x, y: bus.y + bus.h }, x: x, y: by };
      };
      var s = tramo(A), r = tramo(B);
      var fin = r.p, dir = { x: r.p.x - r.q.x, y: r.p.y - r.q.y }, L = Math.hypot(dir.x, dir.y) || 1;
      fin = { x: r.p.x - dir.x / L * 3, y: r.p.y - dir.y / L * 3 };
      var d = 'M' + f1(s.p.x) + ' ' + f1(s.p.y) + 'L' + f1(s.q.x) + ' ' + f1(s.q.y) + 'L' + f1(s.x) + ' ' + f1(s.y) +
        'L' + f1(r.x) + ' ' + f1(r.y) + 'L' + f1(r.q.x) + ' ' + f1(r.q.y) + 'L' + f1(fin.x) + ' ' + f1(fin.y);
      return { d: d, et: { x: (r.q.x + r.p.x) / 2, y: (r.q.y + r.p.y) / 2 } };
    }
    if (Math.abs(ca.y - cb.y) < 8) {
      var p0 = { x: ca.x, y: A.y + A.h }, p1 = { x: cb.x, y: B.y + B.h + 3 };
      var k = { x: (p0.x + p1.x) / 2, y: Math.max(p0.y, p1.y) + 22 + Math.min(30, Math.abs(p1.x - p0.x) * 0.05) };
      return { d: 'M' + f1(p0.x) + ' ' + f1(p0.y) + 'Q' + f1(k.x) + ' ' + f1(k.y) + ' ' + f1(p1.x) + ' ' + f1(p1.y),
        et: { x: k.x, y: (p0.y + 2 * k.y + p1.y) / 4 + 13 } };
    }
    var p = borde(A, cb, 0), q = borde(B, ca, 3);
    var dx = q.x - p.x, dy = q.y - p.y, len = Math.hypot(dx, dy) || 1, off = Math.min(36, len * 0.12);
    var c = { x: (p.x + q.x) / 2 - dy / len * off, y: (p.y + q.y) / 2 + dx / len * off };
    return { d: 'M' + f1(p.x) + ' ' + f1(p.y) + 'Q' + f1(c.x) + ' ' + f1(c.y) + ' ' + f1(q.x) + ' ' + f1(q.y),
      et: { x: 0.25 * p.x + 0.5 * c.x + 0.25 * q.x, y: 0.25 * p.y + 0.5 * c.y + 0.25 * q.y } };
  }
  function lineasTexto(txt, w, fs) {
    var max = (w - 10) / (fs * 0.58);
    if (txt.length <= max) return [txt];
    var pal = txt.split(' '), l1 = '', i = 0;
    while (i < pal.length && (l1 + ' ' + pal[i]).trim().length <= max) { l1 = (l1 + ' ' + pal[i]).trim(); i++; }
    if (!l1) return [txt];
    var l2 = pal.slice(i).join(' ');
    return l2 ? [l1, l2] : [l1];
  }

  /* ---------- el mapa ---------- */
  function Mapa(contenedor, op) {
    estilos();
    if (typeof contenedor === 'string') contenedor = document.querySelector(contenedor);
    if (!contenedor) throw new Error('MapaFibra: no encuentro el contenedor');
    this.raiz = contenedor;
    this.uid = 'mf' + (++nInst);
    op = op || {};
    this.op = op;
    this.ver = op.version != null ? String(op.version) : null;
    this.capas = new Set(op.capas || ORDEN_CAPAS);
    this.lista = op.sistemas ? new Set(op.sistemas) : null;
    this.res = new Set(op.resaltar || []);
    this.off = new Set(op.apagados || []);
    this.ins = op.insignias || {};
    this.fl = op.flechas || [];
    this.con = op.conexiones || false;
    this.tipos = {};
    this.flujoId = null; this.pasoN = 0; this.timer = null;
    this.fichaId = null; this.tocado = null; this.foco = null;
    this.modo = op.modo || 'auto';
    this.esLista = false;
    this.armar();
    if (op.flujo) this.flujo(op.flujo, op.paso || 0); else this.refrescar();
    var self = this;
    if (window.ResizeObserver && this.modo === 'auto') {
      this.ro = new ResizeObserver(function () { var w = self.raiz.clientWidth, l = w > 0 && w < 640; if (!w) return; if (l !== self.esLista) { self.armar(); self.refrescar(); } });
      this.ro.observe(this.raiz);
    }
  }
  var M = Mapa.prototype;

  M.visible = function (id) {
    var s = SIS[id];
    if (!s || !this.capas.has(s.capa)) return false;
    if (this.lista) return this.lista.has(id) || this.participa(id);
    return true;
  };
  M.fantasma = function (id) {
    if (this.lista || !this.ver || !D.versiones[this.ver]) return false;
    return D.versiones[this.ver].indexOf(id) < 0 && !this.participa(id);
  };
  M.participa = function (id) {
    var f = this.flujoId && FLU[this.flujoId];
    if (!f) return false;
    if (id === 'bus') return f.pasos.some(function (p, i) { return (this.tipos[i] || p.tipo) === 'evento'; }, this);
    return f.pasos.some(function (p) { return p.de === id || p.a === id; });
  };

  M.armar = function () {
    var self = this, op = this.op;
    this.esLista = this.modo === 'lista' || (this.modo === 'auto' && this.raiz.clientWidth > 0 && this.raiz.clientWidth < 640);
    this.raiz.innerHTML = '';
    var r = el('div', { class: 'mf' });
    this.raiz.appendChild(r);
    this.r = r;
    // controles
    var quiere = function (k) { var c = op.controles; return c === true ? ['flujo', 'pasos'].indexOf(k) >= 0 || (k === 'apagar' && op.apagable) || (k === 'tipo' && op.alternarTipo) : Array.isArray(c) && c.indexOf(k) >= 0; };
    this.ctl = {};
    if (op.controles) {
      var ctl = el('div', { class: 'mf-ctl' }), sel = el('div', { class: 'mf-sel' });
      var flujos = op.flujos === 'todos' ? D.flujos.map(function (f) { return f.id; }) : (op.flujos || []);
      if (quiere('flujo') && flujos.length > 1) {
        var lf = el('label', null, 'Flujo'), sf = el('select');
        flujos.forEach(function (id) { if (FLU[id]) sf.appendChild(el('option', { value: id }, esc(FLU[id].nombre))); });
        sf.addEventListener('change', function () { self.flujo(sf.value, 0); });
        lf.appendChild(sf); sel.appendChild(lf); this.ctl.flujo = sf;
      }
      if (quiere('apagar')) {
        var la = el('label', null, 'Apagar un sistema'), sa = el('select');
        sa.appendChild(el('option', { value: '' }, 'Ninguno: todo funciona'));
        ORDEN_CAPAS.forEach(function (c) {
          if (c === 'personas') return;
          var g = el('optgroup', { label: CAPA[c].nombre });
          D.sistemas.forEach(function (s) { if (s.capa === c && self.capas.has(c)) g.appendChild(el('option', { value: s.id }, esc(s.nombre))); });
          if (g.children.length) sa.appendChild(g);
        });
        sa.addEventListener('change', function () { self.apagados(sa.value ? [sa.value] : []); });
        la.appendChild(sa); sel.appendChild(la); this.ctl.apagar = sa;
      }
      if (sel.children.length) ctl.appendChild(sel);
      if (quiere('pasos')) {
        var b = el('div', { class: 'btns' });
        var bi = el('button', { type: 'button' }, '⏮ Inicio'), ba = el('button', { type: 'button' }, '◀ Anterior'),
          bs = el('button', { type: 'button', class: 'primary' }, 'Siguiente ▶'), bp = el('button', { type: 'button', 'aria-pressed': 'false' }, '▶ Reproducir');
        bi.addEventListener('click', function () { self.detener(); self.paso(0); });
        ba.addEventListener('click', function () { self.detener(); self.anterior(); });
        bs.addEventListener('click', function () { self.detener(); self.siguiente(); });
        bp.addEventListener('click', function () { if (self.timer) self.detener(); else self.reproducir(); });
        [bi, ba, bs, bp].forEach(function (x) { b.appendChild(x); });
        ctl.appendChild(b);
        this.ctl.ini = bi; this.ctl.ant = ba; this.ctl.sig = bs; this.ctl.rep = bp;
      }
      r.appendChild(ctl);
    }
    this.ctl.tipo = quiere('tipo') || op.alternarTipo;
    // lienzo
    var lienzo = el('div', { class: 'mf-lienzo' });
    r.appendChild(lienzo);
    if (this.esLista) this.armarLista(lienzo); else this.armarSvg(lienzo);
    if (op.leyenda !== false) r.appendChild(this.leyenda());
    if (op.controles) {
      this.out = el('div', { class: 'readout mf-out', 'aria-live': 'polite' });
      r.appendChild(this.out);
      if (quiere('pasos')) {
        this.det = el('details', { class: 'mf-pasos' });
        if (this.esLista || op.verPasos) this.det.open = true;
        r.appendChild(this.det);
      }
    }
    if (op.ficha !== false) {
      this.fichaEl = el('div', { class: 'mf-ficha', 'aria-live': 'polite' });
      r.appendChild(this.fichaEl);
    }
  };

  M.armarSvg = function (lienzo) {
    var self = this, u = this.uid;
    var svg = sv('svg', { viewBox: '0 0 ' + W + ' ' + H, class: 'mf-svg', role: 'group',
      'aria-label': this.op.titulo || 'Mapa de los sistemas de Fibra Ejemplo por capas. Usa las flechas del teclado para moverte entre sistemas y Enter para ver la ficha.' });
    var defs = sv('defs');
    [['a', 'mf-mk'], ['act', 'mf-mk-act'], ['mal', 'mf-mk-mal']].forEach(function (m) {
      var mk = sv('marker', { id: u + '-' + m[0], viewBox: '0 0 10 10', refX: '8', refY: '5', markerWidth: '7', markerHeight: '7', orient: 'auto-start-reverse', markerUnits: 'userSpaceOnUse' });
      mk.setAttribute('markerWidth', '9'); mk.setAttribute('markerHeight', '9');
      mk.appendChild(sv('path', { d: 'M0 0L10 5L0 10z', class: m[1] }));
      defs.appendChild(mk);
    });
    svg.appendChild(defs);
    // bandas
    D.capas.forEach(function (c) {
      if (!c.banda || !self.capas.has(c.id)) return;
      var b = c.banda, x = b.x != null ? b.x : 12, w = b.w != null ? b.w : 748;
      var g = sv('g', { class: 'mf-k-' + c.id, 'aria-hidden': 'true' });
      g.appendChild(sv('rect', { x: x, y: b.y, width: w, height: b.h, rx: 10, class: 'mf-banda' + (c.auxiliar ? ' mf-aux' : '') }));
      var t = sv('text', { x: x + 10, y: b.y + 15, class: 'mf-bt' });
      t.textContent = c.nombre.toUpperCase();
      g.appendChild(t);
      if (!b.x) {
        var p = sv('text', { x: x + 10 + c.nombre.length * 8.6 + 8, y: b.y + 15, class: 'mf-bp' });
        p.textContent = '· ' + c.pregunta;
        g.appendChild(p);
      }
      svg.appendChild(g);
    });
    this.capaFl = sv('g', { class: 'mf-flechas', 'aria-hidden': 'true' });
    var capaSis = sv('g');
    this.cajas = {};
    D.sistemas.forEach(function (s) {
      if (!self.capas.has(s.capa)) return;
      var b = s.pos;
      var g = sv('g', { class: 'mf-sis mf-k-' + s.capa + (s.tipo !== 'sistema' ? ' mf-' + s.tipo : ''), 'data-id': s.id, role: 'button', tabindex: '-1' });
      g.appendChild(sv('rect', { x: b.x - 4, y: b.y - 4, width: b.w + 8, height: b.h + 8, rx: 11, class: 'mf-halo' }));
      g.appendChild(sv('rect', { x: b.x, y: b.y, width: b.w, height: b.h, rx: 8 }));
      var fs = s.tipo === 'equipo' ? 12 : 13.5, ls = lineasTexto(s.corto, b.w, fs);
      if (ls.length === 1) { var est = s.corto.length * fs * 0.6; if (est > b.w - 8) fs = Math.max(10.5, (b.w - 8) / (s.corto.length * 0.6)); }
      ls.forEach(function (l, i) {
        var t = sv('text', { x: b.x + b.w / 2, y: b.y + b.h / 2 + (i - (ls.length - 1) / 2) * (fs + 1.5) + fs * 0.36, 'text-anchor': 'middle', 'font-size': fs });
        t.textContent = l; g.appendChild(t);
      });
      g.appendChild(sv('path', { d: 'M' + (b.x + 6) + ' ' + (b.y + 6) + 'L' + (b.x + b.w - 6) + ' ' + (b.y + b.h - 6) + 'M' + (b.x + b.w - 6) + ' ' + (b.y + 6) + 'L' + (b.x + 6) + ' ' + (b.y + b.h - 6), class: 'mf-x' }));
      var ins = sv('text', { x: b.x + b.w - 2, y: b.y + 4, 'text-anchor': 'middle', class: 'mf-ins' });
      g.appendChild(ins);
      g.addEventListener('click', function () { self.tocar(s.id); });
      g.addEventListener('pointerenter', function () { if (self.op.ficha !== false) self.mostrarFicha(s.id, true); });
      g.addEventListener('focus', function () { self.foco = s.id; self.ponerTab(s.id); if (self.op.ficha !== false) self.mostrarFicha(s.id, true); });
      g.addEventListener('keydown', function (ev) { self.tecla(ev, s.id); });
      capaSis.appendChild(g);
      self.cajas[s.id] = g;
    });
    svg.appendChild(capaSis);
    svg.appendChild(this.capaFl);
    lienzo.appendChild(svg);
    this.svg = svg;
  };

  M.armarLista = function (lienzo) {
    var self = this, cont = el('div', { class: 'mf-lista', role: 'group', 'aria-label': this.op.titulo || 'Sistemas de Fibra Ejemplo por capas' });
    this.cajas = {};
    ['personas', 'canales', 'negocio', 'integracion', 'operacion', 'red', 'datos', 'transversales'].forEach(function (c) {
      if (!self.capas.has(c)) return;
      var sec = el('div', { class: 'mf-lcapa mf-k-' + c });
      sec.appendChild(el('h4', null, esc(CAPA[c].nombre) + ' <small>· ' + esc(CAPA[c].pregunta) + '</small>'));
      var chips = el('div');
      D.sistemas.forEach(function (s) {
        if (s.capa !== c) return;
        var b = el('button', { type: 'button', class: 'mf-chip mf-k-' + c + (s.tipo !== 'sistema' ? ' mf-' + s.tipo : ''), 'data-id': s.id }, esc(s.corto));
        b.addEventListener('click', function () { self.tocar(s.id); });
        b.addEventListener('focus', function () { if (self.op.ficha !== false) self.mostrarFicha(s.id, true); });
        chips.appendChild(b);
        self.cajas[s.id] = b;
      });
      sec.appendChild(chips);
      cont.appendChild(sec);
      self['sec_' + c] = sec;
    });
    this.flLista = el('ol', { class: 'mf-lflechas' });
    cont.appendChild(this.flLista);
    lienzo.appendChild(cont);
  };

  M.leyenda = function () {
    var self = this, d = el('div', { class: 'mf-ley', 'aria-hidden': 'true' }), h = '';
    D.capas.forEach(function (c) { if (!c.auxiliar && self.capas.has(c.id)) h += '<span class="mf-k-' + c.id + '"><i></i>' + esc(c.nombre) + '</span>'; });
    var ln = function (cls) { return '<svg viewBox="0 0 30 10"><line x1="1" y1="5" x2="29" y2="5" class="mf-fl ' + cls + '" style="stroke:var(--ink)"/></svg>'; };
    h += '<span>' + ln('') + 'API (pide)</span><span>' + ln('mf-evento') + 'evento (avisa)</span><span>' + ln('mf-lote') + 'lote</span>';
    h += '<span><b style="color:var(--warm)">★</b> dueño del dato</span>';
    d.innerHTML = h;
    return d;
  };

  /* ---------- refrescar estado ---------- */
  M.refrescar = function () {
    var self = this, f = this.flujoId && FLU[this.flujoId];
    var est = f ? calcular(f, this.off, this.tipos) : null;
    this.est = est;
    var cur = est ? est.pasos[this.pasoN] : null;
    var hayRes = this.res.size > 0 && this.op.atenuar !== false;
    var tabPuesto = false;
    D.sistemas.forEach(function (s) {
      var g = self.cajas[s.id];
      if (!g) return;
      var vis = self.visible(s.id);
      var cls = [];
      if (self.fantasma(s.id)) cls.push('mf-fant');
      if (f && !self.participa(s.id)) cls.push('mf-tenue');
      else if (!f && hayRes && !self.res.has(s.id) && !self.ins[s.id]) cls.push('mf-tenue');
      if (self.res.has(s.id)) cls.push('mf-res');
      if (cur && (cur.de === s.id || cur.a === s.id || (cur.tipo === 'evento' && s.id === 'bus'))) cls.push('mf-act');
      if (self.off.has(s.id)) cls.push('mf-off');
      ['mf-fant', 'mf-tenue', 'mf-res', 'mf-act', 'mf-off'].forEach(function (c) { g.classList.toggle(c, cls.indexOf(c) >= 0); });
      if (self.esLista) {
        g.hidden = !vis;
        var i = self.ins[s.id];
        g.textContent = (i ? i + ' ' : '') + s.corto;
        g.setAttribute('aria-label', etiqueta(s, self));
      } else {
        g.style.display = vis ? '' : 'none';
        var t = g.querySelector('.mf-ins');
        t.textContent = self.ins[s.id] || '';
        t.setAttribute('class', 'mf-ins' + (self.ins[s.id] && self.ins[s.id] !== '★' ? ' mf-ins-c' : ''));
        g.setAttribute('aria-label', etiqueta(s, self));
        if (vis && !tabPuesto && (!self.foco || !self.visible(self.foco))) { self.foco = s.id; }
      }
    });
    if (!this.esLista && this.foco) this.ponerTab(this.foco);
    this.dibujarFlechas(est, cur);
    this.escribirOut(est, cur);
    if (this.fichaEl) this.mostrarFicha(this.fichaId, false);
    if (this.op.alCambiar) this.op.alCambiar(this.estado(), this);
  };

  function etiqueta(s, m) {
    var t = s.nombre + '. ' + (CAPA[s.capa] ? 'Capa ' + CAPA[s.capa].nombre.toLowerCase() + '. ' : '');
    if (m.off.has(s.id)) t += 'Apagado. ';
    if (m.ins[s.id] === '★') t += 'Dueño. ';
    else if (m.ins[s.id]) t += 'Consulta. ';
    if (m.fantasma(s.id)) t += 'Todavía no presentado. ';
    return t + s.frase;
  }

  M.ponerTab = function (id) {
    var self = this;
    Object.keys(this.cajas).forEach(function (k) { if (!self.esLista) self.cajas[k].setAttribute('tabindex', k === id ? '0' : '-1'); });
  };

  M.tecla = function (ev, id) {
    var k = ev.key, self = this;
    if (k === 'Enter' || k === ' ') { ev.preventDefault(); this.tocar(id); return; }
    if (k === 'Escape') { this.fichaId = null; this.tocado = null; this.refrescar(); return; }
    var dir = { ArrowRight: [1, 0], ArrowLeft: [-1, 0], ArrowDown: [0, 1], ArrowUp: [0, -1] }[k];
    if (!dir) return;
    ev.preventDefault();
    var c = centro(caja(id)), mejor = null, md = Infinity;
    D.sistemas.forEach(function (s) {
      if (s.id === id || !self.cajas[s.id] || !self.visible(s.id)) return;
      var b = s.pos, o = { x: Math.max(b.x, Math.min(b.x + b.w, c.x)), y: Math.max(b.y, Math.min(b.y + b.h, c.y)) };
      if (o.x === c.x && o.y === c.y) o = centro(b);
      var dx = o.x - c.x, dy = o.y - c.y, ade = dx * dir[0] + dy * dir[1];
      if (ade <= 4) return;
      var lado = Math.abs(dx * dir[1] - dy * dir[0]), d = ade + lado * 2.2;
      if (d < md) { md = d; mejor = s.id; }
    });
    if (mejor) { this.foco = mejor; this.ponerTab(mejor); this.cajas[mejor].focus(); }
  };

  M.dibujarFlechas = function (est, cur) {
    var self = this, flechas = [];
    var visible = function (id) { return self.visible(id) && self.cajas[id]; };
    // conexiones habla_con
    var conDe = [];
    if (this.con === 'todas') conDe = D.sistemas.filter(function (s) { return s.tipo === 'sistema' && visible(s.id); }).map(function (s) { return s.id; });
    else if (this.con === 'resaltados') conDe = Array.from(this.res);
    else if (this.con === 'tocado' && this.tocado) conDe = [this.tocado];
    var vistos = {};
    conDe.forEach(function (id) {
      (SIS[id].habla_con || []).forEach(function (o) {
        var k = [id, o].sort().join('|');
        if (vistos[k] || !visible(o) || !visible(id)) return;
        vistos[k] = 1;
        flechas.push({ de: id, a: o, tipo: 'api', cls: 'mf-con', sinPunta: true, dato: self.con === 'todas' ? '' : '' });
      });
    });
    // flechas fijas
    this.fl.forEach(function (x) {
      if (!visible(x.de) || !visible(x.a)) return;
      var mal = x.estado === 'mal' || self.off.has(x.de) || self.off.has(x.a);
      flechas.push({ de: x.de, a: x.a, tipo: x.tipo || 'api', dato: x.dato || '', cls: mal ? 'mf-mal' : (x.estado === 'act' ? 'mf-act' : ''), et: true });
    });
    // flujo
    if (est) {
      if (this.op.rastro !== false) for (var i = 0; i < this.pasoN; i++) {
        var p = est.pasos[i];
        flechas.push({ de: p.de, a: p.a, tipo: p.tipo, cls: 'mf-rastro' + (p.estado === 'cortado' ? ' mf-mal' : ''), sinPunta: false });
      }
      if (cur) {
        var etq = this.op.etiqueta === 'tmf' ? (cur.tmf || cur.dato) : this.op.etiqueta === 'mensaje' ? cur.mensaje : cur.dato;
        var cls = cur.estado === 'cortado' ? 'mf-mal' : cur.estado === 'en_cola' ? 'mf-cola' : cur.estado === 'bloqueado' ? 'mf-rastro' : 'mf-act';
        flechas.push({ de: cur.de, a: cur.a, tipo: cur.tipo, dato: (cur.estado === 'cortado' ? '✕ ' : cur.estado === 'en_cola' ? '⏳ ' : '') + etq, cls: cls, et: true, pkt: cur.estado === 'ok' || cur.estado === 'en_cola', actual: true });
      }
    }
    if (this.esLista) {
      this.flLista.innerHTML = flechas.filter(function (x) { return x.et; }).map(function (x) {
        return '<li' + (x.cls.indexOf('mf-mal') >= 0 ? ' style="color:var(--warm)"' : '') + '>' + esc(nombre(x.de)) + ' → ' + esc(nombre(x.a)) +
          ' <span style="color:var(--muted)">(' + x.tipo + ')</span>' + (x.dato ? ': ' + esc(x.dato) : '') + '</li>';
      }).join('');
      this.flLista.hidden = !this.flLista.children.length;
      return;
    }
    var g = this.capaFl;
    while (g.firstChild) g.removeChild(g.firstChild);
    var u = this.uid, busVisible = visible('bus');
    var etiquetas = sv('g');
    flechas.forEach(function (x) {
      var r = ruta(x.de, x.a, x.tipo === 'evento' && busVisible);
      var mk = x.cls.indexOf('mf-mal') >= 0 || x.cls.indexOf('mf-cola') >= 0 ? 'mal' : x.cls.indexOf('mf-act') >= 0 ? 'act' : 'a';
      var path = sv('path', { d: r.d, class: 'mf-fl ' + (x.tipo !== 'api' ? 'mf-' + x.tipo + ' ' : '') + x.cls });
      if (!x.sinPunta) path.setAttribute('marker-end', 'url(#' + u + '-' + mk + ')');
      g.appendChild(path);
      if (x.pkt && !reducido) {
        var c = sv('circle', { r: 5.5, class: 'mf-pkt', cx: 0, cy: 0 });
        var am = sv('animateMotion', { dur: '1.1s', fill: 'freeze', path: r.d, begin: 'indefinite' });
        c.appendChild(am); g.appendChild(c);
        try { am.beginElement(); } catch (e) { /* sin SMIL */ }
      }
      if (x.et && x.dato) {
        var txt = x.dato.length > 48 ? x.dato.slice(0, 46) + '…' : x.dato;
        var ancho = txt.length * 6.6, xx = Math.max(ancho / 2 + 6, Math.min(W - ancho / 2 - 6, r.et.x));
        var t = sv('text', { x: f1(xx), y: f1(r.et.y + 4), 'text-anchor': 'middle', class: 'mf-et' + (x.cls.indexOf('mf-mal') >= 0 ? ' mf-mal' : '') + (x.actual ? '' : ' mf-chico') });
        t.textContent = txt;
        etiquetas.appendChild(t);
      }
    });
    g.appendChild(etiquetas);
  };

  M.escribirOut = function (est, cur) {
    var self = this;
    if (this.ctl.ini) {
      var n = est ? est.pasos.length : 0;
      this.ctl.ini.disabled = this.ctl.ant.disabled = !est || this.pasoN === 0;
      this.ctl.sig.disabled = !est || this.pasoN >= n - 1;
      this.ctl.rep.disabled = !est;
    }
    if (this.ctl.flujo && this.flujoId) this.ctl.flujo.value = this.flujoId;
    if (this.ctl.apagar) this.ctl.apagar.value = this.off.size === 1 ? Array.from(this.off)[0] : '';
    if (!this.out) return;
    if (!est) { this.out.innerHTML = '<span>' + (this.op.textoInicial || 'Toca un sistema para ver su ficha.') + '</span>'; return; }
    var f = FLU[this.flujoId], h = '';
    h += '<span class="big">' + esc(f.nombre) + ' · paso ' + cur.n + ' de ' + est.pasos.length + '</span>';
    h += '<span><b>' + esc(nombre(cur.de)) + ' → ' + esc(nombre(cur.a)) + '</b> <span class="mf-tipo">' + esc(TIPO_TXT[cur.tipo]) + (cur.tmf && !this.tipos[this.pasoN] ? ' · ' + esc(cur.tmf) : '') + '</span></span>';
    h += '<span>Dato que cruza: <b>' + esc(cur.dato) + '</b></span>';
    h += '<span>' + esc(cur.mensaje) + '</span>';
    if (cur.estado_pedido) h += '<span class="mf-tipo">Estado del pedido: ' + esc(cur.estado_pedido) + '</span>';
    if (cur.retraso) h += '<span class="mf-tipo">Retraso: ' + esc(cur.retraso) + '</span>';
    if (cur.estado !== 'ok') h += '<span class="warn">' + (cur.estado === 'cortado' ? '✕ ' : cur.estado === 'en_cola' ? '⏳ ' : '— ') + esc(cur.motivo) + '</span>';
    if (this.off.size) {
      var offs = lista(Array.from(this.off).map(nombre));
      if (est.corte) {
        h += '<span class="warn">Con ' + esc(offs) + ' apagado, el flujo se corta en el paso ' + est.corte + ': quedan hechos ' + (est.corte - 1) + ' pasos y ' + est.bloqueados.length + ' no llegan a ocurrir.</span>';
        if (est.compensaciones.length) h += '<span>Para deshacer lo que quedó a medias: ' + esc(est.compensaciones.join('; ')) + '.</span>';
      } else if (est.en_cola.length) h += '<span>Con ' + esc(offs) + ' apagado, el flujo no se corta, pero ' + (est.en_cola.length === 1 ? 'el paso ' : 'los pasos ') + est.en_cola.join(', ') + ' esperan a que vuelva.</span>';
      else h += '<span class="ok">Con ' + esc(offs) + ' apagado, este flujo no se entera: no lo usa.</span>';
    }
    this.out.innerHTML = h;
    if (this.ctl.tipo && cur.tipo !== 'lote') {
      var otro = cur.tipo === 'api' ? 'evento' : 'api';
      var b = el('button', { type: 'button' }, 'Cambiar esta flecha a ' + (otro === 'api' ? 'API' : 'evento'));
      b.style.justifySelf = 'start';
      b.addEventListener('click', function () { self.cambiarTipo(self.pasoN, otro); });
      this.out.appendChild(b);
    }
    if (this.det) {
      var li = est.pasos.map(function (p, i) {
        var c = (i === self.pasoN ? 'mf-act ' : i > self.pasoN ? 'mf-futuro ' : '') + 'mf-' + p.estado;
        return '<li class="' + c + '"><button type="button" data-i="' + i + '"' + (i === self.pasoN ? ' aria-current="step"' : '') + '>' +
          esc(nombre(p.de)) + ' → ' + esc(nombre(p.a)) + ': ' + esc(p.dato) + (p.tipo !== 'api' ? ' <i>(' + p.tipo + ')</i>' : '') +
          (p.estado === 'cortado' ? ' ✕' : p.estado === 'en_cola' ? ' ⏳' : '') + '</button></li>';
      }).join('');
      this.det.innerHTML = '<summary>Todos los pasos del flujo (' + est.pasos.length + ')</summary><ol>' + li + '</ol>';
      Array.prototype.forEach.call(this.det.querySelectorAll('button'), function (b) {
        b.addEventListener('click', function () { self.detener(); self.paso(+b.getAttribute('data-i')); });
      });
    }
  };

  M.mostrarFicha = function (id, temporal) {
    if (!this.fichaEl) return;
    if (!temporal) id = this.fichaId;
    var s = id && SIS[id], fe = this.fichaEl;
    if (!s) {
      fe.className = 'mf-ficha';
      fe.innerHTML = '<p class="mf-vacia">' + (this.esLista ? 'Toca un sistema' : 'Pasa el cursor, toca o enfoca un sistema con el teclado') + ' para ver su ficha.</p>';
      return;
    }
    fe.className = 'mf-ficha mf-k-' + s.capa;
    var h = '<h4>' + esc(s.nombre) + ' <small>' + esc(CAPA[s.capa].nombre) + (s.tipo === 'equipo' ? ' · equipo' : s.tipo === 'persona' ? ' · persona' : '') + '</small></h4>';
    h += '<p>' + esc(s.frase) + '</p>';
    if (this.fantasma(id) && s.capitulo) h += '<p class="mf-vacia">Su ficha completa está en el ' + capLink(s.capitulo) + '.</p>';
    var breve = this.op.ficha === 'breve' || s.tipo !== 'sistema';
    var dl = '';
    var item = function (t, v) { dl += '<dt>' + t + '</dt><dd>' + v + '</dd>'; };
    var ul = function (a) { return a && a.length ? (a.length === 1 ? esc(a[0]) : '<ul>' + a.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul>') : '<span class="mf-vacia">—</span>'; };
    if (!breve) {
      item('Qué hace', ul(s.hace));
      item('Qué no hace', ul(s.no_hace));
      item('<span style="color:var(--warm)">★</span> Dueño de', ul(s.duenio_de));
      item('Con quién habla', s.habla_con.map(function (o) { return '<button type="button" class="mf-chip mf-k-' + SIS[o].capa + '" data-ir="' + o + '">' + esc(SIS[o].corto) + '</button>'; }).join(''));
      item('Quién lo usa', esc(s.usuarios.join(', ')) || '—');
      item('Ejemplos del mercado', s.ejemplos.length ? esc(s.ejemplos.join(', ')) + ' <small style="color:var(--muted)">(ejemplos públicos)</small>' : '—');
    }
    var fondo = [];
    if (s.curso) fondo.push(cursoLink(s));
    if (s.capitulo && s.tipo === 'sistema') fondo.push('en este curso, ' + capLink(s.capitulo));
    item('A fondo en', fondo.join(' · ') || '—');
    if (!breve) {
      var fs = funcionesDe(id);
      if (fs.length) item('Funciones de las que es dueño (' + fs.length + ')', ul(fs.slice(0, 6).map(function (f) { return f.funcion; })) + (fs.length > 6 ? '<small style="color:var(--muted)">y ' + (fs.length - 6) + ' más</small>' : ''));
    }
    h += '<dl>' + dl + '</dl>';
    fe.innerHTML = h;
    var self = this;
    Array.prototype.forEach.call(fe.querySelectorAll('[data-ir]'), function (b) {
      b.addEventListener('click', function () { var o = b.getAttribute('data-ir'); self.tocar(o); if (self.cajas[o] && self.visible(o)) self.cajas[o].focus(); });
    });
  };

  /* ---------- API pública de la instancia ---------- */
  M.tocar = function (id) {
    this.fichaId = id; this.tocado = id; this.foco = id;
    this.refrescar();
    if (this.op.alTocar) this.op.alTocar(id, this);
  };
  M.ficha = function (id) { this.fichaId = id || null; this.refrescar(); return this; };
  M.mostrarCapas = function (capas) { this.capas = new Set(capas || ORDEN_CAPAS); this.armar(); this.refrescar(); return this; };
  M.mostrarSistemas = function (ids) { this.lista = ids ? new Set(ids) : null; this.refrescar(); return this; };
  M.version = function (v) { this.ver = v == null ? null : String(v); this.lista = null; this.refrescar(); return this; };
  M.resaltar = function (ids) { this.res = new Set(ids || []); this.refrescar(); return this; };
  M.insignias = function (mapa) { this.ins = mapa || {}; this.refrescar(); return this; };
  M.apagar = function (id, si) { if (si === false) this.off.delete(id); else this.off.add(id); this.refrescar(); return this; };
  M.apagados = function (ids) { this.off = new Set(ids || []); this.refrescar(); return this; };
  M.flechas = function (lista) { this.fl = lista || []; this.refrescar(); return this; };
  M.conexiones = function (modo) { this.con = modo || false; this.refrescar(); return this; };
  M.flujo = function (id, n) {
    this.detener();
    this.flujoId = id && FLU[id] ? id : null;
    this.tipos = {};
    this.pasoN = 0;
    if (this.flujoId) this.paso(n || 0); else this.refrescar();
    return this;
  };
  M.paso = function (n) {
    var f = FLU[this.flujoId];
    if (!f) return this;
    this.pasoN = Math.max(0, Math.min(f.pasos.length - 1, n | 0));
    this.refrescar();
    if (this.op.alPaso) this.op.alPaso(this.est.pasos[this.pasoN], this);
    return this;
  };
  M.siguiente = function () { return this.paso(this.pasoN + 1); };
  M.anterior = function () { return this.paso(this.pasoN - 1); };
  M.reproducir = function (ms) {
    var self = this, f = FLU[this.flujoId];
    if (!f) return this;
    this.detener();
    if (this.pasoN >= f.pasos.length - 1) this.paso(0);
    this.timer = setInterval(function () {
      if (self.pasoN >= f.pasos.length - 1) { self.detener(); return; }
      self.siguiente();
    }, ms || this.op.velocidad || 1800);
    if (this.ctl.rep) { this.ctl.rep.setAttribute('aria-pressed', 'true'); this.ctl.rep.textContent = '⏸ Pausa'; }
    return this;
  };
  M.detener = function () {
    if (this.timer) clearInterval(this.timer);
    this.timer = null;
    if (this.ctl && this.ctl.rep) { this.ctl.rep.setAttribute('aria-pressed', 'false'); this.ctl.rep.textContent = '▶ Reproducir'; }
    return this;
  };
  M.cambiarTipo = function (i, tipo) { this.tipos[i] = tipo; this.refrescar(); return this; };
  M.estadoFlujo = function () { var f = FLU[this.flujoId]; return f ? calcular(f, this.off, this.tipos) : null; };
  M.estado = function () {
    return { flujo: this.flujoId, paso: this.flujoId ? this.pasoN : null, apagados: Array.from(this.off), resaltados: Array.from(this.res),
      ficha: this.fichaId, modo: this.esLista ? 'lista' : 'mapa', tipos: JSON.parse(JSON.stringify(this.tipos)) };
  };
  M.elemento = function (id) { return this.cajas[id] || null; };
  M.destruir = function () { this.detener(); if (this.ro) this.ro.disconnect(); this.raiz.innerHTML = ''; };

  /* ---------- buscador de funciones ---------- */
  var VACIAS = new Set('de la el los las un una unos unas y o a en por para con del al que se mi su sus como lo le me es si no hay'.split(' '));
  function raiz(t) { return t.length > 4 ? t.replace(/(es|s)$/, '') : t; }
  function tokens(s) { return norm(s).split(/[\s./-]+/).filter(function (t) { return t.length > 1 && !VACIAS.has(t); }).map(raiz); }
  var INDICE = D.funciones.map(function (f) {
    var s = SIS[f.duenio];
    return { f: f, tf: tokens(f.funcion), ts: tokens(f.sinonimos.join(' ')), tn: tokens(s.nombre + ' ' + s.corto), txt: norm(f.funcion + ' ' + f.sinonimos.join(' ')) };
  });
  function buscar(texto, max) {
    var q = tokens(texto), nq = norm(texto).trim();
    if (!q.length) return [];
    var hits = INDICE.map(function (x) {
      var p = 0, todas = true, hechas = 0;
      q.forEach(function (t) {
        var en = function (arr) { return arr.some(function (h) { return h === t || (t.length >= 3 && h.indexOf(t) === 0) || (h.length >= 4 && t.indexOf(h) === 0); }); };
        var v = 0;
        if (en(x.tf)) v = en(x.ts) ? 3.5 : 3; else if (en(x.ts)) v = 2.5; else if (en(x.tn)) v = 2; else if (t.length >= 4 && x.txt.indexOf(t) >= 0) v = 1;
        if (!v) todas = false; else hechas++;
        p += v;
      });
      if (nq.length > 5 && x.txt.indexOf(nq) >= 0) p += 4;
      if (todas) p += 2;
      if (hechas < Math.ceil(q.length / 2)) p = 0;
      return { f: x.f, p: p };
    }).filter(function (x) { return x.p >= 2; });
    hits.sort(function (a, b) { return b.p - a.p || a.f.funcion.length - b.f.funcion.length; });
    return hits.slice(0, max || 8).map(function (x) { var o = JSON.parse(JSON.stringify(x.f)); o.puntaje = x.p; return o; });
  }

  function Buscador(contenedor, op) {
    estilos();
    if (typeof contenedor === 'string') contenedor = document.querySelector(contenedor);
    op = op || {};
    var self = this, u = 'mfb' + (++nInst);
    this.raiz = contenedor; this.op = op;
    contenedor.innerHTML = '';
    var r = el('div', { class: 'mf-bus' });
    var lab = el('label', { for: u + '-q' }, esc(op.rotulo || 'Escribe lo que necesitas hacer, como lo dirías en tu área'));
    var inp = el('input', { type: 'search', id: u + '-q', autocomplete: 'off', spellcheck: 'false', placeholder: op.placeholder || 'Por ejemplo: cambiar la clave del wifi', 'aria-describedby': u + '-n' });
    lab.appendChild(inp); r.appendChild(lab);
    var cuenta = el('div', { id: u + '-n', class: 'hint', 'aria-live': 'polite', style: 'font-size:.85rem;color:var(--muted)' });
    var ul = el('ul', { class: 'mf-resul', 'aria-label': 'Funciones encontradas' });
    var out = el('div', { class: 'readout mf-out', 'aria-live': 'polite' });
    var cm = el('div');
    r.appendChild(cuenta); r.appendChild(ul); r.appendChild(out); r.appendChild(cm);
    contenedor.appendChild(r);
    this.inp = inp; this.ul = ul; this.out = out;
    this.mapa = op.mapa === false ? null : (op.mapa instanceof Mapa ? op.mapa : new Mapa(cm, { ficha: 'breve', modo: op.modo || 'auto', titulo: 'Mapa de Fibra Ejemplo: el dueño de la función se marca con ★ y los que la consultan, con ◇' }));
    var pintar = function () {
      var res = buscar(inp.value, op.max || 8);
      self.res = res;
      ul.innerHTML = '';
      if (!inp.value.trim()) cuenta.textContent = 'Hay ' + D.funciones.length + ' funciones en el catálogo. Escribe con tus palabras: «emitir la factura», «ver la potencia de la ONT», «cobertura».';
      else cuenta.textContent = res.length ? res.length + (res.length === 1 ? ' función encontrada.' : ' funciones encontradas.') + ' Elige una para verla en el mapa.' : 'No encontré esa función. Prueba con otras palabras o con el nombre de un sistema.';
      res.forEach(function (f) {
        var s = SIS[f.duenio];
        var b = el('button', { type: 'button', class: 'mf-k-' + s.capa, 'aria-pressed': 'false' }, '<span>' + esc(f.funcion) + '</span><small>★ ' + esc(s.corto) + '</small>');
        b.addEventListener('click', function () { self.elegir(f.id); });
        b.addEventListener('keydown', function (ev) {
          var li = b.parentNode;
          if (ev.key === 'ArrowDown' && li.nextSibling) { ev.preventDefault(); li.nextSibling.firstChild.focus(); }
          if (ev.key === 'ArrowUp') { ev.preventDefault(); if (li.previousSibling) li.previousSibling.firstChild.focus(); else inp.focus(); }
        });
        var li = el('li'); li.appendChild(b); ul.appendChild(li);
      });
      if (res.length && op.autoElegir !== false) self.elegir(res[0].id, true);
      else if (!res.length) self.limpiar();
    };
    inp.addEventListener('input', pintar);
    inp.addEventListener('keydown', function (ev) {
      if (ev.key === 'ArrowDown' && ul.firstChild) { ev.preventDefault(); ul.firstChild.firstChild.focus(); }
      if (ev.key === 'Enter' && self.res && self.res[0]) { ev.preventDefault(); self.elegir(self.res[0].id); }
    });
    inp.value = op.inicial || '';
    pintar();
  }
  Buscador.prototype.limpiar = function () {
    this.out.innerHTML = '<span>Elige una función para ver qué sistema es su dueño, cuáles la consultan y en qué capítulo se explica.</span>';
    if (this.mapa) { this.mapa.insignias({}); this.mapa.resaltar([]); this.mapa.flechas([]); this.mapa.ficha(null); }
  };
  Buscador.prototype.elegir = function (fid, suave) {
    var f = D.funciones.filter(function (x) { return x.id === fid; })[0];
    if (!f) return;
    var s = SIS[f.duenio];
    Array.prototype.forEach.call(this.ul.querySelectorAll('button'), function (b, i) { b.setAttribute('aria-pressed', String(this.res[i] && this.res[i].id === fid)); }, this);
    var h = '<span class="big">' + esc(f.funcion) + '</span>';
    h += '<span><b style="color:var(--warm)">★ Dueño:</b> ' + esc(s.nombre) + ' <span class="mf-tipo">(' + esc(CAPA[s.capa].nombre) + ')</span></span>';
    h += '<span><b>◇ La consultan:</b> ' + (f.consultan.length ? esc(lista(f.consultan.map(function (c) { return SIS[c].corto; }))) : 'nadie más') + '</span>';
    h += '<span>Se explica en el ' + capLink(f.capitulo) + '.</span>';
    this.out.innerHTML = h;
    if (this.mapa) {
      var ins = {}; ins[f.duenio] = '★';
      f.consultan.forEach(function (c) { ins[c] = '◇'; });
      this.mapa.ins = ins;
      this.mapa.res = new Set([f.duenio]);
      this.mapa.fl = f.consultan.map(function (c) { return { de: c, a: f.duenio, tipo: 'api', dato: '' }; });
      this.mapa.fichaId = f.duenio;
      this.mapa.refrescar();
    }
    if (this.op.alElegir) this.op.alElegir(f, this);
  };
  Buscador.prototype.buscar = function (texto) { this.inp.value = texto; this.inp.dispatchEvent(new Event('input')); return this.res; };

  /* ---------- global ---------- */
  window.MapaFibra = {
    version: '1.0',
    datos: D,
    dibujar: function (contenedor, opciones) { return new Mapa(contenedor, opciones); },
    buscador: function (contenedor, opciones) { return new Buscador(contenedor, opciones); },
    buscar: buscar,
    sistema: function (id) { return SIS[id] || null; },
    flujo: function (id) { return FLU[id] || null; },
    funcionesDe: funcionesDe,
    capitulo: function (n) { return CAP[n] || null; },
    calcular: function (idFlujo, apagados, tipos) { return FLU[idFlujo] ? calcular(FLU[idFlujo], apagados, tipos) : null; },
    impacto: function (apagados, tipos) { return D.flujos.map(function (f) { return calcular(f, apagados, tipos && tipos[f.id]); }); }
  };
})();
