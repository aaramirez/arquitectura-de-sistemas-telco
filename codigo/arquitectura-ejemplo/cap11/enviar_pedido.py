"""Envía el pedido de Carmen (TMF622) al servidor simulado de Prism, y después cuatro pedidos rotos.

Antes, en otra terminal, levanta Prism con la especificación pública de TMF622 (ver README.md):
    npx -y @stoplight/prism-cli@5.14.2 mock TMF622-ProductOrder-v4.0.0.swagger.json

Uso:
    python enviar_pedido.py                  # el pedido bueno y los rotos
    python enviar_pedido.py --url http://127.0.0.1:4010

Solo usa la biblioteca estándar de Python. Por cada envío muestra el código HTTP y, si Prism encontró problemas,
la lista de violaciones del contrato (Prism las manda en la cabecera `sl-violations`).
"""
import argparse
import copy
import json
import sys
import urllib.error
import urllib.request
from pathlib import Path

AQUI = Path(__file__).resolve().parent

for _flujo in (sys.stdout, sys.stderr):
    try:
        _flujo.reconfigure(errors="replace")
    except (AttributeError, ValueError):
        pass


def enviar(url: str, cuerpo: dict) -> None:
    datos = json.dumps(cuerpo, ensure_ascii=False).encode("utf-8")
    pedido = urllib.request.Request(url + "/productOrder", data=datos, method="POST",
                                    headers={"Content-Type": "application/json"})
    try:
        with urllib.request.urlopen(pedido, timeout=15) as r:
            codigo, cabeceras, texto = r.status, r.headers, r.read()
    except urllib.error.HTTPError as e:
        codigo, cabeceras, texto = e.code, e.headers, e.read()
    except urllib.error.URLError as e:
        sys.exit(f"No hay nadie en {url}: ¿está corriendo Prism? ({e.reason})")
    print(f"  HTTP {codigo}")
    violaciones = json.loads(cabeceras.get("sl-violations") or "[]")
    del_pedido = [v for v in violaciones if v["location"][:1] == ["request"]]
    for v in del_pedido:
        print(f"  - {'.'.join(str(x) for x in v['location'][1:])}: {v['message']}")
    if len(violaciones) > len(del_pedido):
        print(f"  (Prism avisa además {len(violaciones) - len(del_pedido)} detalles de la respuesta que él mismo "
              "inventó; no son errores de tu pedido)")
    if codigo < 300:
        respuesta = json.loads(texto or b"{}")
        print(f"  El simulador inventa una respuesta con la forma del contrato: campos {', '.join(list(respuesta)[:8])}...")


def main() -> None:
    p = argparse.ArgumentParser(description="Envía pedidos TMF622 al simulador de Prism.")
    p.add_argument("--url", default="http://127.0.0.1:4010")
    url = p.parse_args().url.rstrip("/")
    bueno = json.loads((AQUI / "pedido-carmen.json").read_text(encoding="utf-8"))

    sin_items = copy.deepcopy(bueno)
    del sin_items["productOrderItem"]
    accion_mal = copy.deepcopy(bueno)
    accion_mal["productOrderItem"][0]["action"] = "alta"
    sin_id = copy.deepcopy(bueno)
    del sin_id["productOrderItem"][1]["id"]
    oferta_sin_id = copy.deepcopy(bueno)
    del oferta_sin_id["productOrderItem"][0]["productOffering"]["id"]

    for titulo, cuerpo in [
        ("1. El pedido de Carmen (PC-48213), completo", bueno),
        ("2. Sin productOrderItem (las líneas del pedido)", sin_items),
        ("3. Con action = \"alta\" en lugar de \"add\"", accion_mal),
        ("4. La línea de + Voz sin id", sin_id),
        ("5. La oferta Hogar 500 solo con el nombre, sin id", oferta_sin_id),
    ]:
        print(titulo)
        enviar(url, cuerpo)


if __name__ == "__main__":
    main()
