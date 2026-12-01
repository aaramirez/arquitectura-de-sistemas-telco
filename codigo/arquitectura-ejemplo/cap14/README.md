# Capítulo 14: consulta en serie y en paralelo

Práctica del capítulo [De falla a solución](https://aaramirez.github.io/arquitectura-de-sistemas-telco/14-de-falla-a-solucion.html).

`diagnostico.py` simula las cuatro consultas del diagnóstico de la casa 214 (gestión de servicio, gestor de OLT, RADIUS y ACS) con sus tiempos de respuesta, y las hace primero una detrás de otra y después a la vez con `asyncio`. No necesita instalar nada: solo Python 3.8 o más nuevo.

```
python diagnostico.py
```

Qué observar: en serie tarda la suma de los tiempos (6,6 s); en paralelo, la gestión de servicio más el sistema más lento (4,5 s). Cambia el tiempo del ACS o la respuesta de la gestión de servicio (`"falla masiva en 0/5/3"`) y vuelve a correrlo.
