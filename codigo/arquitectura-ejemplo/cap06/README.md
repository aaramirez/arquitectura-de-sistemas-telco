# Capítulos 06 y 07: leer el contrato de una Open API del TM Forum

`contrato.py` descarga una especificación pública (archivo Swagger en JSON) de los repositorios del TM Forum en GitHub y muestra su título, su versión, sus rutas y sus listas cerradas de valores. Solo usa la biblioteca estándar de Python: no hace falta instalar nada.

```
python contrato.py https://raw.githubusercontent.com/tmforum-apis/TMF641_ServiceOrder/main/TMF641-ServiceOrdering-v4.1.0.swagger.json
python contrato.py https://raw.githubusercontent.com/tmforum-apis/TMF621_TroubleTicket/main/TMF621-TroubleTicket-v4.0.0.swagger.json
```

- Capítulo 06: los estados de una orden de servicio (TMF641) y los avisos que publica.
- Capítulo 07: los estados de un ticket (TMF621) y su relación con otros tickets.
