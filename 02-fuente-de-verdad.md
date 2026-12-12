---
titulo: "De quién es cada dato: fuente de verdad, datos maestros e identificadores"
curso: "Arquitectura de los sistemas de un telco: qué hace cada uno y cómo se hablan"
posicion: "Capítulo 02 de 20"
url: https://aaramirez.github.io/arquitectura-de-sistemas-telco/02-fuente-de-verdad.html
autor: "Alexander A. Ramírez M."
licencia: "CC BY-SA 4.0 (https://creativecommons.org/licenses/by-sa/4.0/deed.es)"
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
