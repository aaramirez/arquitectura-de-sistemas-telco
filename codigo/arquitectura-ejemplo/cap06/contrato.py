"""Lee una especificación pública de una Open API del TM Forum y muestra lo esencial del contrato.

Uso:
    python contrato.py URL-del-archivo-swagger.json

Muestra el título y la versión, las rutas (las «puertas» de la API, entre ellas los avisos /listener/...)
y las listas cerradas de valores (enum), como los estados posibles de una orden o de un ticket.
Solo lee: no se conecta a ningún sistema de ningún operador.
"""
import json
import sys
import urllib.request

url = sys.argv[1]
with urllib.request.urlopen(url, timeout=30) as r:
    spec = json.loads(r.read())

info = spec.get("info", {})
print(f"{info.get('title')} · versión {info.get('version')} · base {spec.get('basePath', '')}")
print("\nRutas:")
for ruta, metodos in spec.get("paths", {}).items():
    print(f"  {', '.join(m.upper() for m in metodos if m != 'parameters'):<28} {ruta}")
print("\nListas cerradas de valores (enum):")
for nombre, definicion in spec.get("definitions", spec.get("components", {}).get("schemas", {})).items():
    if "enum" in definicion:
        print(f"  {nombre}: {', '.join(definicion['enum'])}")
