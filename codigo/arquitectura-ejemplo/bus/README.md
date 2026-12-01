# El bus de eventos mínimo (`bus.py`)

Un bus de eventos en un solo archivo de Python, sin nada que instalar (usa SQLite, que ya viene con Python). Lo usan las prácticas de los capítulos 9 («Cómo se hablan los sistemas: APIs, eventos y buses»), 10 («Orquestación y sagas») y 13 («De prospecto a cobro») del curso *Arquitectura de los sistemas de un telco*.

Hace en pequeño lo que Apache Kafka, Redpanda o RabbitMQ hacen en producción:

| Idea | En `bus.py` |
|---|---|
| **Tema** (*topic*) | Un registro que solo crece: `pedido.creado`, `servicio.activado`, `pago.recibido`. Cada mensaje tiene su **posición** (1, 2, 3…) |
| **Publicar** | Agrega un mensaje al final del tema. El emisor no sabe quién escucha |
| **Grupo de consumidores** (*consumer group*) | Cada sistema escucha con su nombre de grupo (`facturacion`, `crm`…). El bus guarda la última posición **confirmada** de cada grupo en cada tema |
| **Los mensajes esperan** | Si un consumidor está apagado, su posición no avanza; al volver recibe lo pendiente, en orden |
| **Al menos una vez** (*at-least-once*) | Se confirma *después* de procesar. Si el consumidor se cae a la mitad, recibe el mensaje otra vez; cada mensaje lleva un `id` único para reconocer repetidos |
| **Mensajes fallidos** (*dead letter*) | Si procesar un mensaje falla 3 veces seguidas, se copia a `<tema>.fallidos` con el error y el grupo sigue |
| **Persistencia** | Un archivo SQLite (`bus.db` en la carpeta donde lo corres, o el que digan `--db` o la variable `BUS_DB`). Varios procesos lo usan a la vez |
| **Un consumidor activo por grupo** | Como una partición de Kafka: un segundo proceso con el mismo grupo espera a que el primero se detenga, o a que pasen 5 segundos sin señales suyas |

No es un bus de producción: no reparte los temas entre varias máquinas, no replica los datos, no tiene seguridad ni borra mensajes viejos. Sirve para mirar las ideas con dos o tres terminales abiertas.

## Requisitos

Python 3.8 o más nuevo. En Windows el comando es `python`; en macOS y Linux, `python3`.

## Desde la terminal

Abre dos terminales en esta carpeta. En la primera, escucha:

```
python bus.py escuchar pedido.creado --grupo facturacion
```

En la segunda, publica y mira el estado:

```
python bus.py publicar pedido.creado "{\"pedido\": \"PC-48213\", \"plan\": \"Hogar 500 + Voz\"}" --clave PC-48213
python bus.py estado
python bus.py ver pedido.creado
```

(En PowerShell, si las comillas dan problemas, publica un texto suelto: `python bus.py publicar pedido.creado PC-48213`.)

| Orden | Qué hace |
|---|---|
| `publicar TEMA DATOS [--clave K] [--correlacion C]` | Publica un mensaje (JSON o texto) |
| `escuchar TEMA... --grupo G [--desde inicio\|final] [--una-vez]` | Consume con el grupo e imprime cada mensaje (con la hora en que se publicó). Ctrl+C para salir |
| `ver TEMA [--desde N]` | Muestra el registro del tema sin consumir |
| `estado` | Temas, grupos, posición de cada grupo y cuántos mensajes le faltan |
| `rebobinar TEMA --grupo G [--a N]` | Mueve la posición del grupo para releer (por ejemplo, después de corregir un error) |

Para empezar de cero, borra `bus.db`, `bus.db-wal` y `bus.db-shm`.

## Desde Python

```python
import sys
sys.path.insert(0, "../bus")          # la carpeta donde está bus.py
from bus import Bus

bus = Bus("bus.db")
bus.publicar("pedido.creado", {"pedido": "PC-48213", "plan": "Hogar 500 + Voz"},
             clave="PC-48213", correlacion="PC-48213")

def al_recibir(m):
    print(m.posicion, m.datos, m.id)   # si lanza una excepción, el mensaje no se confirma

bus.consumir("pedido.creado", "facturacion", al_recibir)            # escucha hasta Ctrl+C
bus.consumir(["orden.alta", "saga.respuestas"], "orquestador", al_recibir, una_vez=True)
```

| Método | Qué hace |
|---|---|
| `publicar(tema, datos, clave=, correlacion=, cabeceras=, id=)` | Devuelve el `Mensaje` con su posición. Con un `id` repetido no publica dos veces |
| `consumir(temas, grupo, funcion, desde=, una_vez=, intentos=3, al_esperar=, parar=)` | Bucle de consumo: llama a `funcion(mensaje)` y confirma si termina bien. `al_esperar()` se llama en cada vuelta sin mensajes (para revisar plazos) |
| `leer(tema, grupo, maximo=10)` y `confirmar(mensaje, grupo)` | Las dos mitades de `consumir`, para quien quiera controlar cuándo confirma |
| `temas()`, `grupos()`, `pendientes(tema, grupo)`, `historial(tema)` | Consultas para mirar el bus |
| `rebobinar(tema, grupo, posicion)` | Cambia la posición de un grupo |

Un `Mensaje` tiene `tema`, `posicion`, `id`, `datos`, `clave`, `correlacion`, `cabeceras` y `fecha`.

## Lo mismo en un bus de verdad

| `bus.py` | Apache Kafka y Redpanda | RabbitMQ |
|---|---|---|
| tema | *topic* (con particiones) | *exchange* + colas, o *streams* |
| posición confirmada del grupo | *committed offset* del *consumer group* | *ack* de cada mensaje |
| `<tema>.fallidos` | tema de mensajes muertos que escribe la aplicación | *dead letter exchange* |
| `bus.db` | registros replicados en varios servidores | colas en disco, replicadas |

Para seguir: la documentación de [Apache Kafka](https://kafka.apache.org/documentation/) (en inglés) y el curso *Backend y APIs*, capítulos 20 y 21.
