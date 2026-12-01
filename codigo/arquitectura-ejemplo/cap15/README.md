# Capítulo 15: puertos fantasma

Práctica del capítulo [La vida del cliente después del alta](https://aaramirez.github.io/arquitectura-de-sistemas-telco/15-la-vida-del-cliente.html).

`fantasmas.py` crea en SQLite (en memoria, no deja archivos) dos tablas que imitan el inventario y la `OLT-NORTE-1` de Las Acacias, simula cien bajas en las que algunas pierden el paso de liberar el puerto o el de desautorizar la ONT, y cruza las dos tablas con dos `LEFT JOIN`. No necesita instalar nada: solo Python 3.8 o más nuevo.

```
python fantasmas.py
python fantasmas.py --fallas 20
```

Qué observar: un puerto fantasma es una posición ocupada en el inventario sin ONT en la OLT (la factibilidad rechaza ventas donde hay lugar); una ONT huérfana es lo contrario (un equipo autorizado que nadie paga). Las bajas que perdieron los dos pasos no aparecen en este cruce: hace falta un tercer listado, el de facturación.
