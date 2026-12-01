/*
 * La arquitectura de Fibra Ejemplo en Structurizr DSL (modelo C4: contexto y contenedores).
 * Plantilla del proyecto final del curso «Arquitectura de los sistemas de un telco».
 *
 * Cómo verla: pega este archivo en el editor en línea de Structurizr (https://playground.structurizr.com) o ábrelo con
 * Structurizr Lite (necesita Java). Los nombres son los del mapa de Fibra Ejemplo del curso.
 *
 * Tu trabajo: agrega lo que cambia con tres barrios y con la televisión y la voz para todos (busca «TODO»).
 */
workspace "Fibra Ejemplo" "Los sistemas de Fibra Ejemplo y cómo se hablan. Plantilla del proyecto final." {

    !identifiers hierarchical

    model {
        cliente = person "Cliente" "Pide, usa, paga y reclama (Carmen Díaz, casa 214 de Las Acacias)."
        agente = person "Agente de atención" "Atiende la cola de Fibra Ejemplo en Contacto Uno (Lucía)."
        tecnico = person "Técnico de campo" "Instala y repara con la app del FSM (Jorge)."

        contactoUno = softwareSystem "Contacto Uno" "Centro de contacto tercerizado: central, IVR, colas y WhatsApp." "Externo"
        bancos = softwareSystem "Bancos y pasarelas de pago" "Cobran con tarjeta y transferencia." "Externo"
        red = softwareSystem "La red de acceso" "OLT-NORTE-1, las ONT y BNG-NORTE-1/2: equipos que los sistemas configuran, no sistemas." "Red"

        fe = softwareSystem "Sistemas de Fibra Ejemplo" "Canales propios, negocio, integración, operación, datos y transversales." {
            # Canales
            web = container "Web y portal de autogestión" "La página y el portal donde el cliente ve su cuenta, paga y pide cambios." "Web" "Canales"
            app = container "App de clientes" "Saldo, pago, cambio de plan, clave del Wi-Fi y avisos de fallas." "Móvil" "Canales"

            # Negocio
            crm = container "CRM" "Dueño del cliente, los prospectos, los casos y las interacciones." "" "Negocio"
            catalogo = container "Catálogo de productos" "Dueño de las ofertas, los precios y las reglas." "" "Negocio"
            pedido = container "Pedido comercial" "Dueño de los pedidos y de los productos contratados." "" "Negocio"
            facturacion = container "Facturación" "Dueña de la cuenta, el saldo y las facturas." "" "Negocio"
            pagos = container "Pagos y cobranza" "Dueño de los pagos, las conciliaciones y la mora." "" "Negocio"
            erp = container "ERP y finanzas" "Dueño de la contabilidad, las compras y el stock de bodega." "" "Negocio"

            # Integración
            apis = container "Pasarela de APIs y BFF" "La puerta única de los canales: autentica, limita y arma cada pantalla." "HTTPS, OpenAPI" "Integracion"
            bus = container "Bus de eventos" "Reparte los avisos a quien se suscribió, aunque esté apagado un rato." "Eventos" "Integracion"

            # Operación
            gis = container "GIS de planta" "Dueño de la planta externa y de las direcciones normalizadas." "" "Operacion"
            inventario = container "Inventario de red" "Dueño de los recursos (puertos, ONT, VLAN) y de los servicios instalados." "" "Operacion"
            factibilidad = container "Factibilidad" "Responde «¿se puede?» y reserva un puerto por unas horas." "" "Operacion"
            ipam = container "IPAM, DHCP y DNS" "Dueño de los pools y de las direcciones IP." "" "Operacion"
            ordenes = container "Gestor de órdenes" "Dueño de las órdenes de servicio y su estado." "" "Operacion"
            orquestador = container "Orquestador" "Descompone la orden en pasos, reintenta y deshace." "" "Operacion"
            fsm = container "FSM" "Dueño de las órdenes de trabajo, las citas y las evidencias de la visita." "" "Operacion"
            tickets = container "Sistema de tickets" "Dueño de los tickets, su SLA y la causa del cierre." "" "Operacion"
            servicio = container "Gestión de servicio" "De una alarma saca los servicios y clientes afectados." "" "Operacion"
            nms = container "NMS" "Dueño de las alarmas y las métricas de la red." "SNMP, telemetría" "Operacion"
            gestorOlt = container "Gestor de OLT" "Autoriza las ONT y aplica los perfiles en las OLT." "NETCONF, SNMP, consola" "Operacion"
            acs = container "ACS" "Configura el equipo de la casa: Wi-Fi, voz, firmware y diagnósticos." "TR-069, TR-369" "Operacion"
            radius = container "RADIUS (AAA)" "Dueño de las cuentas de acceso, su perfil y los registros de sesión." "RADIUS" "Operacion"

            # Datos y transversales
            lago = container "Lago de datos" "Copias con fecha de todos los sistemas; nunca la fuente de verdad." "" "Datos"
            identidad = container "Identidad y accesos" "Usuarios, roles, permisos y credenciales de servicio." "OIDC" "Transversales"

            # TODO: la televisión y la voz para todos. ¿Hace falta una plataforma de TV (middleware, acceso
            # condicional) y una de voz como cajas nuevas, o alcanza con el ACS y la OLT? Decídelo en un ADR.
        }

        # Contexto
        cliente -> fe.web "Paga y pide cambios" "HTTPS"
        cliente -> fe.app "Ve su saldo, paga y cambia la clave del Wi-Fi" "HTTPS"
        cliente -> contactoUno "Llama o escribe por WhatsApp"
        agente -> contactoUno "Atiende las conversaciones"
        tecnico -> fe.fsm "Carga la serie, la potencia y las fotos" "App del FSM"
        contactoUno -> fe.crm "Registra casos e interacciones" "HTTPS"
        contactoUno -> fe.apis "Consulta saldo y estado del servicio" "HTTPS"
        fe.pagos -> bancos "Cobra y concilia" "HTTPS, archivos"

        # Canales y negocio
        fe.web -> fe.apis "Pide datos y operaciones" "HTTPS"
        fe.app -> fe.apis "Pide datos y operaciones" "HTTPS"
        fe.apis -> fe.identidad "Valida el token" "OIDC"
        fe.apis -> fe.catalogo "Ofertas y precios" "HTTPS"
        fe.apis -> fe.pedido "Crea pedidos de cambio" "HTTPS"
        fe.apis -> fe.facturacion "Saldo y facturas" "HTTPS"
        fe.apis -> fe.pagos "Cobros" "HTTPS"
        fe.apis -> fe.acs "Clave del Wi-Fi" "HTTPS"
        fe.crm -> fe.factibilidad "¿Hay cobertura en esta dirección?" "HTTPS"
        fe.crm -> fe.catalogo "Ofertas para la casa" "HTTPS"
        fe.crm -> fe.pedido "Crea el pedido" "HTTPS"
        fe.pedido -> fe.bus "pedido.creado" "Evento" "Evento"
        fe.bus -> fe.ordenes "pedido.creado" "Evento" "Evento"
        fe.bus -> fe.facturacion "servicio.activado, pago.recibido" "Evento" "Evento"
        fe.bus -> fe.crm "pedido completado, ticket cerrado" "Evento" "Evento"
        fe.facturacion -> fe.pagos "Facturas vencidas del ciclo" "Lote" "Lote"
        fe.pagos -> fe.ordenes "Orden de suspensión" "HTTPS"
        fe.pagos -> fe.erp "Conciliación del día" "Lote" "Lote"

        # Operación
        fe.factibilidad -> fe.gis "Caja NAP más cercana" "HTTPS"
        fe.factibilidad -> fe.inventario "Reserva un puerto" "HTTPS"
        fe.ordenes -> fe.orquestador "Orden de servicio" "HTTPS"
        fe.ordenes -> fe.fsm "Pide la visita" "HTTPS"
        fe.orquestador -> fe.inventario "Confirma el puerto" "HTTPS"
        fe.orquestador -> fe.ipam "Pide la IP" "HTTPS"
        fe.orquestador -> fe.gestorOlt "Autoriza la ONT" "HTTPS"
        fe.orquestador -> fe.radius "Crea o cambia la cuenta" "HTTPS"
        fe.orquestador -> fe.acs "Perfil de la casa" "HTTPS"
        fe.orquestador -> fe.bus "Orden verificada" "Evento" "Evento"
        fe.gestorOlt -> red "Alta de la ONT y perfiles" "NETCONF, SNMP, consola"
        fe.acs -> red "Configura la ONT" "TR-069, TR-369"
        red -> fe.radius "Access-Request y accounting" "RADIUS"
        fe.radius -> red "CoA: cambia el plan en la sesión" "RADIUS"
        fe.nms -> red "Vigila equipos y puertos" "SNMP, telemetría"
        fe.nms -> fe.servicio "Alarma correlacionada" "Evento" "Evento"
        fe.servicio -> fe.inventario "¿Qué servicios cuelgan de aquí?" "HTTPS"
        fe.servicio -> fe.tickets "Ticket masivo" "HTTPS"
        fe.tickets -> fe.fsm "Orden de trabajo" "HTTPS"
        fe.fsm -> fe.bus "Visita terminada" "Evento" "Evento"
        fe.bus -> fe.lago "Todos los eventos" "Evento" "Evento"
        fe.radius -> fe.lago "Sesiones y consumo" "Lote" "Lote"

        # TODO: agrega las relaciones que traen Los Pinos (central Sur) y el tercer barrio.
    }

    views {
        systemContext fe "Contexto" "Quién usa los sistemas de Fibra Ejemplo y con qué sistemas externos hablan." {
            include *
            autoLayout lr
        }

        container fe "Contenedores" "Los sistemas por dentro: canales, negocio, integración, operación, datos y transversales." {
            include *
            autoLayout tb
        }

        styles {
            element "Person" {
                shape Person
                background #5b6470
                color #ffffff
            }
            element "Canales" {
                background #1f7a74
                color #ffffff
            }
            element "Negocio" {
                background #a4532d
                color #ffffff
            }
            element "Integracion" {
                background #6b4fa3
                color #ffffff
            }
            element "Operacion" {
                background #2f5f9e
                color #ffffff
            }
            element "Datos" {
                background #3f7f3a
                color #ffffff
                shape Cylinder
            }
            element "Transversales" {
                background #a63d6b
                color #ffffff
            }
            element "Externo" {
                background #9aa1a9
                color #ffffff
            }
            element "Red" {
                background #d9dde1
                color #222222
                border dashed
            }
            relationship "Evento" {
                style dashed
            }
            relationship "Lote" {
                style dotted
            }
        }
    }
}
