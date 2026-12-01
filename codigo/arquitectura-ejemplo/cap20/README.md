# Capítulo 20: la arquitectura como repositorio (plantilla)

Plantilla mínima del proyecto final del curso *Arquitectura de los sistemas de un telco*. Copia esta carpeta, conviértela en un repositorio de Git y complétala con la arquitectura de Fibra Ejemplo de tres barrios, con televisión y voz para todos. Todo es texto: se revisa con un *pull request*, se compara con `git diff` y se lee en cualquier editor.

```
cap20/
├── README.md                       este archivo: qué hay y cómo se lee
├── workspace.dsl                   C4 en Structurizr DSL: contexto y contenedores
├── matriz-fuentes-de-verdad.md     un dato, un dueño (★), su identificador y quién lo consulta (◇)
├── secuencias/                     los flujos en Mermaid (sequenceDiagram)
│   ├── alta.mmd                    completa: el alta de Carmen, del mensaje por WhatsApp al primer pago
│   ├── corte.mmd                   completa: el corte por mora de Marcos
│   ├── falla.mmd                   para completar: la luz roja de Carmen
│   ├── cambio-de-plan.mmd          para completar: Elena, de 200 a 500 megas
│   └── baja.mmd                    para completar: la baja de Carmen
├── adr/                            decisiones de arquitectura (plantilla de Michael Nygard)
│   ├── 0000-plantilla.md
│   └── 0004-una-sola-puerta-para-los-canales.md   (los 0001 a 0003 son los tuyos del capítulo 18)
├── preguntas-de-revision.md        lo que preguntará el comité, y el proveedor
└── revisar.py                      revisa que todo se sostenga (sin dependencias)
```

Las secuencias completas salen de los flujos del mapa interactivo del curso, con los mismos sistemas, datos e identificadores.

## Cómo se ve cada pieza

- **`workspace.dsl`**: pégalo en el editor en línea de Structurizr, https://playground.structurizr.com, y elige la vista «Contexto» o «Contenedores». Sin conexión, Structurizr Lite (necesita Java) lo abre desde la carpeta.
- **Secuencias**: pega un `.mmd` en https://mermaid.live. GitHub y GitLab dibujan Mermaid dentro de un `.md` si lo pones en un bloque que empiece con tres comillas invertidas y la palabra `mermaid`.
- **Matriz y ADR**: Markdown; cualquier visor sirve.

## Revisar

Con Python 3.8 o más nuevo (en macOS y Linux, `python3`):

```
python revisar.py
```

Comprueba que cada dato tenga un solo dueño y que ese dueño exista en el DSL, que cada ADR tenga Estado, Contexto, Decisión y Consecuencias, que las secuencias usen solo participantes declarados y que las relaciones del DSL apunten a elementos que existen. Los avisos (un consultor que no está en el DSL, un `TODO` pendiente) son tareas, no errores.

## La prueba de fuego

Dale el repositorio a una persona de otra área (finanzas, atención, ventas) y pídele que conteste solo con estos archivos:

1. ¿Qué sistema es dueño del saldo de Carmen? ¿Y de su dirección?
2. Si se cae el sistema de órdenes un viernes a las 18:00, ¿qué flujos se detienen y cuáles quedan en cola?
3. ¿Por qué los canales no hablan directo con la facturación?

Si tiene que preguntarte a ti, al repositorio le falta algo.
