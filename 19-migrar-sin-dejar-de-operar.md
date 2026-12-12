---
titulo: "Cambiar un sistema sin apagar el operador: estrangulamiento, convivencia y migración de datos"
curso: "Arquitectura de los sistemas de un telco: qué hace cada uno y cómo se hablan"
posicion: "Capítulo 19 de 20"
url: https://aaramirez.github.io/arquitectura-de-sistemas-telco/19-migrar-sin-dejar-de-operar.html
autor: "Alexander A. Ramírez M."
licencia: "CC BY-SA 4.0 (https://creativecommons.org/licenses/by-sa/4.0/deed.es)"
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
