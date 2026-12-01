# Capítulo 17: la CMDB en un archivo y el análisis de impacto

Una **CMDB** (*Configuration Management Database*, base de datos de gestión de la configuración) mínima de Fibra Ejemplo escrita en YAML, y un programa que calcula qué sistemas, flujos y clientes afecta apagar uno o varios servidores. No hace falta Docker ni ninguna base de datos: Python 3.8 o más nuevo y la biblioteca PyYAML.

| Archivo | Qué hace |
|---|---|
| `cmdb.yaml` | Doce servidores, cinco sistemas del mapa (CRM, pedido, órdenes, orquestador y RADIUS), el bus de eventos, sus dependencias y seis flujos |
| `impacto.py` | Lee la CMDB, valida que toda referencia exista y calcula el impacto |
| `requirements.txt` | PyYAML, con versión fija |

Los ids de los sistemas y de los flujos son los del mapa del curso (`crm`, `pedido`, `ordenes`, `orquestador`, `radius`, `bus`; `alta`, `cambio-plan`, `corte`…). Los nombres de los servidores son de este ejemplo, salvo `radius-1` y `radius-2`, que son los de toda la serie de cursos.

## Cómo se corre

```
python -m venv venv-cmdb
venv-cmdb\Scripts\activate          (Windows)
source venv-cmdb/bin/activate       (macOS y Linux)
pip install -r requirements.txt
python impacto.py --lista
python impacto.py radius-1
python impacto.py radius-1 radius-2
python impacto.py db-ventas-1
python impacto.py bus-1 bus-2
python impacto.py --todos
```

## Qué mirar

- `radius-1` solo no tumba nada: RADIUS sigue con su respaldo, pero el informe avisa que se quedó sin margen. Con los dos, caen todos los flujos que tocan la red.
- `db-ventas-1` es una sola base para el CRM y el pedido: un servidor que nadie mira tumba dos sistemas y los seis flujos. `--todos` la marca como **punto único de falla**, junto con `srv-crm-1` y `srv-orq-1`.
- `bus-1 bus-2` deja al bus con un nodo de tres, por debajo de su mínimo de dos. Con la CMDB tal como viene, el análisis dice que solo se cortan el alta y el cambio de plan.
- Ahora corrige las dos dependencias olvidadas (están marcadas con «¿Falta algo?»): agrega `bus` a `depende_de` del pedido (`[crm, bus]`) y del gestor de órdenes (`[bus]`), y vuelve a correr `python impacto.py bus-1 bus-2`. Caen tres sistemas y cinco flujos: el análisis de impacto vale lo que valen las relaciones registradas.

## Para seguir

- Agrega un sistema más del mapa (por ejemplo `acs` o `gestor_olt`) con sus servidores y súmalo a los flujos que lo usan.
- Pon `srv-orq-2` en la sala B y cambia el orquestador a dos servidores: `--todos` deja de marcarlo.
- En producción, este trabajo lo hacen CMDB de código abierto como i-doit o GLPI, con interfaz, base de datos, descubrimiento automático e historial de cambios.
