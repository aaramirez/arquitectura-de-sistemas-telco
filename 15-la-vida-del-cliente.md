---
titulo: "La vida del cliente después del alta: cambio de plan, corte, traslado y baja"
curso: "Arquitectura de los sistemas de un telco: qué hace cada uno y cómo se hablan"
posicion: "Capítulo 15 de 20"
url: https://aaramirez.github.io/arquitectura-de-sistemas-telco/15-la-vida-del-cliente.html
autor: "Alexander A. Ramírez M."
licencia: "CC BY-SA 4.0 (https://creativecommons.org/licenses/by-sa/4.0/deed.es)"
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
