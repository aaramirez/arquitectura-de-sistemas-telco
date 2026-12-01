# Capítulo 19: la fachada de estrangulamiento

Práctica del capítulo 19 («Cambiar un sistema sin apagar el operador») del curso *Arquitectura de los sistemas de un telco*. Tres servicios mínimos en Python, sin nada que instalar (solo la biblioteca estándar) y sin Docker:

| Archivo | Puerto | Qué es |
|---|---|---|
| `viejo.py` | 8101 | El sistema viejo de clientes y pedidos: nombres en mayúsculas sin tildes, la dirección en un solo texto y el plan como código (`H500V`). Numera desde el 48403 |
| `nuevo.py` | 8102 | El sistema nuevo: los mismos datos con otra forma. Numera desde el 60001. Al arrancar migra los clientes del viejo y copia al viejo cada alta que recibe |
| `fachada.py` | 8100 | La fachada (*strangler fig*): el único punto al que le hablan los canales. Lee `reglas.json` en cada pedido y traduce cada respuesta al mismo contrato público |
| `reglas.json` | — | Qué sistema atiende las consultas y cuál las altas, y si hay respaldo en el viejo |
| `cliente.py` | — | El canal de prueba: consulta, da altas, cambia las reglas y muestra el estado |
| `probar.py` | — | La práctica completa, sola: levanta los tres servicios, recorre la migración y los detiene |
| `comun.py` | — | El servidor HTTP con JSON y el cliente que usan los demás |

En producción, la fachada es un proxy (nginx, Caddy, HAProxy) o la pasarela de APIs, y el viejo y el nuevo son sistemas enteros. Las ideas son las mismas.

## Requisitos

Python 3.8 o más nuevo. En Windows el comando es `python`; en macOS y Linux, `python3`.

## La práctica en cuatro terminales

Abre tres terminales en esta carpeta y arranca un servicio en cada una, en este orden:

```
python viejo.py
python nuevo.py
python fachada.py
```

`nuevo.py` dice al arrancar cuántos clientes migró y cuáles rechazó. En una cuarta terminal, el canal:

```
python cliente.py consulta 48214
python cliente.py regla consultas nuevo
python cliente.py consulta 48214
python cliente.py consulta 48211
python cliente.py alta "Inés Rivas" 225 "Hogar 500"
python cliente.py regla altas nuevo
python cliente.py alta "Inés Rivas" 226 "Hogar 500"
python cliente.py directo viejo 60001
python cliente.py estado
```

Para volver atrás, la misma regla al revés: `python cliente.py regla consultas viejo`. Para traer al nuevo los clientes que el viejo dio de alta después de la migración: `python cliente.py migrar`. Detén cada servicio con Ctrl+C.

## Todo de una vez

```
python probar.py
```

Usa una copia temporal de las reglas, así que no cambia tu `reglas.json`.

## Qué mirar

- El cuerpo de la respuesta es el mismo, atienda quien atienda; solo cambia la cabecera `X-Atendido-Por`.
- Elena (48211) no pasa la migración porque su dirección vieja no tiene número de casa: la fachada la pide al viejo (respaldo) y lo anota.
- Los dos sistemas numeran en rangos distintos (48… y 60…) para que dos altas no reciban el mismo número mientras conviven.
- Cada alta del nuevo llega al viejo por `/replica`. Si el viejo no contesta, la copia queda pendiente (`python cliente.py estado`).
- Carmen sale «Carmen Diaz», sin tilde: el viejo nunca la guardó y la migración no puede inventarla. Inés, dada de alta en el nuevo, vuelve del viejo como «Ines Rivas».
