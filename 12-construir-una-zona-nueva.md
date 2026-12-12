---
titulo: "Construir una zona nueva: de la demanda al primer cliente"
curso: "Arquitectura de los sistemas de un telco: qué hace cada uno y cómo se hablan"
posicion: "Capítulo 12 de 20"
url: https://aaramirez.github.io/arquitectura-de-sistemas-telco/12-construir-una-zona-nueva.html
autor: "Alexander A. Ramírez M."
licencia: "CC BY-SA 4.0 (https://creativecommons.org/licenses/by-sa/4.0/deed.es)"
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
