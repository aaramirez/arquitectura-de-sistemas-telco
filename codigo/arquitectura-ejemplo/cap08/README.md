# Capítulo 08: seguir un alta con OpenTelemetry

Tres servicios mínimos de Fibra Ejemplo (pedido, orquestador y activación) instrumentados con **OpenTelemetry**. Lanzan el alta de Carmen (pedido `PC-48213`, orden `OS-77120`) y escriben cada tramo de la traza en la terminal. No hace falta Docker ni ningún servidor: solo Python 3.9 o más nuevo.

| Archivo | Qué hace |
|---|---|
| `servicios.py` | Los tres servicios HTTP (puertos 8101, 8102 y 8103 de `127.0.0.1`), cada uno con su propio nombre de servicio y su exportador a la consola |
| `alta.py` | Levanta los tres servicios, manda el alta y los apaga |
| `requirements.txt` | Las dos bibliotecas de OpenTelemetry, con versión fija |

## Cómo se corre

```
python -m venv venv-otel
venv-otel\Scripts\activate          (Windows)
source venv-otel/bin/activate       (macOS y Linux)
pip install -r requirements.txt
python alta.py
python alta.py --sin-propagar
```

## Qué mirar

- Cada línea es un tramo (*span*): servicio, los primeros 8 caracteres del identificador de traza, el tramo, su padre, el nombre y la duración. Los tramos se imprimen al terminar, así que los hijos salen antes que sus padres.
- Con `python alta.py`, los nueve tramos comparten la misma traza: el contexto viaja de un servicio a otro en la cabecera HTTP `traceparent` (W3C Trace Context).
- Con `--sin-propagar`, el orquestador no inyecta esa cabecera al llamar a la activación: los tres tramos de la activación quedan como raíces de trazas sueltas. Solo el atributo `fibra.orden` (`OS-77120`) permite encontrarlos: es el identificador de correlación de negocio.
