# Código de las prácticas: Arquitectura de los sistemas de un telco

Los programas de las prácticas del curso [Arquitectura de los sistemas de un telco](https://aaramirez.github.io/arquitectura-de-sistemas-telco/). Todo corre con Python 3.8 o más nuevo y el navegador, sin Docker ni servidores que instalar. En macOS y Linux, escribe `python3` donde dice `python`.

- `bus/`: el bus de eventos mínimo (un solo archivo, sin dependencias) que usan los capítulos 9, 10 y 13. Léelo primero.
- `capNN/`: una carpeta por capítulo, cada una con su `README.md` que dice qué instalar (si hace falta), cómo correrla y qué observar.

Los programas guardan su estado en archivos `*.db` (SQLite) dentro de su carpeta. Para empezar de cero, bórralos.

El operador, los clientes y los equipos son ficticios: Fibra Ejemplo, el barrio Las Acacias y la central Norte de la serie de cursos de Telco.
