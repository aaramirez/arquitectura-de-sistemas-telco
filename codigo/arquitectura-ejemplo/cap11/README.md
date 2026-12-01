# Capítulo 11: un pedido TMF622 contra un servidor simulado

Práctica del capítulo 11, «El idioma común: TM Forum, eTOM, SID, ODA y las Open APIs». Se envía el pedido de Carmen Díaz (`PC-48213`, Hogar 500 + Voz en la casa 214) a un servidor simulado que conoce el contrato público de **TMF622 Product Ordering**, la Open API de pedidos de productos de TM Forum.

Necesitas Python 3.8 o más nuevo y **Node.js** (18 o más nuevo), que trae `npx`. El simulador es **Prism** (`@stoplight/prism-cli`), de código abierto: lee una especificación OpenAPI, responde con datos de ejemplo y revisa que cada pedido cumpla el contrato. Nada se instala en el sistema ni hace falta Docker.

| Archivo | Qué es |
|---|---|
| `pedido-carmen.json` | El pedido de Carmen en el formato de TMF622 v4: cliente (`relatedParty`), dos líneas (`productOrderItem`), la oferta de cada una (`productOffering`) y el lugar de instalación (`place`) |
| `enviar_pedido.py` | Envía el pedido bueno y cuatro rotos, y muestra el código HTTP y las violaciones del contrato que encontró Prism |

## 1. Descargar la especificación

La especificación pública está en el repositorio de TM Forum en GitHub: <https://github.com/tmforum-apis/TMF622_ProductOrder>. Se usa la versión 4 (`TMF622-ProductOrder-v4.0.0.swagger.json`), porque declara con claridad qué campos son obligatorios. El repositorio también trae la versión 5 en OpenAPI 3 (`TMF622-ProductOrdering-v5.0.0.oas.yaml`), que puedes abrir para comparar.

```
# Windows (PowerShell)
curl.exe -L -o TMF622-ProductOrder-v4.0.0.swagger.json https://raw.githubusercontent.com/tmforum-apis/TMF622_ProductOrder/main/TMF622-ProductOrder-v4.0.0.swagger.json

# macOS y Linux
curl -L -o TMF622-ProductOrder-v4.0.0.swagger.json https://raw.githubusercontent.com/tmforum-apis/TMF622_ProductOrder/main/TMF622-ProductOrder-v4.0.0.swagger.json
```

## 2. Levantar el simulador

En una terminal, en esta carpeta (la primera vez `npx` descarga Prism; puede tardar uno o dos minutos):

```
npx -y @stoplight/prism-cli@5.14.2 mock TMF622-ProductOrder-v4.0.0.swagger.json
```

Cuando diga `Prism is listening on http://127.0.0.1:4010`, el simulador está listo. Déjalo corriendo.

## 3. Enviar el pedido

En otra terminal, en esta carpeta:

```
python enviar_pedido.py
```

O a mano, con `curl` (en PowerShell, escribe `curl.exe`):

```
curl -i -X POST http://127.0.0.1:4010/productOrder -H "Content-Type: application/json" -d @pedido-carmen.json
```

Al terminar, detén Prism con Ctrl+C.

## Qué observar

- El pedido completo recibe `201 Created` y una respuesta inventada con la forma del contrato (`id`, `href`, `state`…). Prism no guarda nada: cada consulta devuelve otro ejemplo.
- Lo obligatorio en TMF622 v4 es poco: al menos una línea (`productOrderItem`), y en cada línea un `id` y una `action` (`add`, `modify`, `delete` o `noChange`). La oferta se nombra por referencia (`productOffering` con su `id`), no se copia del catálogo.
- El lugar de instalación va dentro del producto de la línea (`product.place`, con el rol `installationAddress`) como una referencia a una dirección, que es de otro sistema (TMF673).
- Cada pedido roto recibe `400` y, en la cabecera `sl-violations`, el campo exacto que no cumple el contrato. Prism a veces se queja también de su propia respuesta inventada: esos avisos dicen `response` y no son errores tuyos.
