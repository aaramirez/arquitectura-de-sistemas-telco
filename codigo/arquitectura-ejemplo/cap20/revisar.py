"""Revisa que el repositorio de arquitectura se sostenga solo. Sin dependencias.

Comprueba:
  1. La matriz de fuentes de verdad: cada dato tiene un solo dueño, y cada dueño aparece en workspace.dsl.
  2. Los ADR (menos la plantilla): tienen Estado, Contexto, Decisión y Consecuencias.
  3. Las secuencias Mermaid: empiezan con sequenceDiagram y cada mensaje usa participantes declarados.
  4. El DSL: las llaves cierran y cada relación usa identificadores declarados.

Los consultores (◇) que no están en el DSL salen como aviso, no como error.

Uso: python revisar.py [carpeta]     (por omisión, la carpeta de este archivo)
"""
import re
import sys
from pathlib import Path

try:
    sys.stdout.reconfigure(errors="replace")
except AttributeError:
    pass

raiz = Path(sys.argv[1]) if len(sys.argv) > 1 else Path(__file__).resolve().parent
errores, avisos = [], []


def leer(nombre):
    p = raiz / nombre
    if not p.exists():
        errores.append(f"falta {nombre}")
        return ""
    return p.read_text(encoding="utf-8")


# --- 4 (primero, porque la matriz usa los nombres): el DSL ---
dsl = leer("workspace.dsl")
sin_comentarios = re.sub(r"/\*.*?\*/", "", dsl, flags=re.S)
sin_comentarios = "\n".join(l for l in sin_comentarios.splitlines() if not l.strip().startswith(("#", "//")))
if sin_comentarios.count("{") != sin_comentarios.count("}"):
    errores.append("workspace.dsl: las llaves { } no cierran")
declarados = {}
padre = None
for linea in sin_comentarios.splitlines():
    m = re.match(r'\s*(\w+)\s*=\s*(person|softwareSystem|container)\s+"([^"]*)"', linea)
    if m:
        ident, tipo, nombre = m.groups()
        if tipo == "container" and padre:
            ident = f"{padre}.{ident}"
        elif tipo == "softwareSystem" and linea.rstrip().endswith("{"):
            padre = ident
        declarados[ident] = nombre
relaciones = re.findall(r"^\s*([\w.]+)\s*->\s*([\w.]+)\s", sin_comentarios, flags=re.M)
for de, a in relaciones:
    for ident in (de, a):
        if ident not in declarados:
            errores.append(f"workspace.dsl: la relación {de} -> {a} usa «{ident}», que no está declarado")
nombres_dsl = [n.lower() for n in declarados.values()]


def en_dsl(sistema):
    s = sistema.strip().lower()
    return any(s and s in n for n in nombres_dsl)


# --- 1: la matriz ---
matriz = leer("matriz-fuentes-de-verdad.md")
filas = [l for l in matriz.splitlines() if l.startswith("|")]
datos = 0
for fila in filas[2:]:  # salta el encabezado y la línea de guiones
    celdas = [c.strip() for c in fila.strip("|").split("|")]
    if len(celdas) < 4:
        continue
    datos += 1
    dato, duenio, consultan = celdas[0], celdas[1], celdas[3]
    if not duenio or duenio in ("—", "-"):
        errores.append(f"matriz: «{dato}» no tiene dueño")
    elif re.search(r",| y |/", duenio) and not en_dsl(duenio):
        errores.append(f"matriz: «{dato}» tiene más de un dueño ({duenio}); debe ser uno solo")
    elif not en_dsl(duenio):
        errores.append(f"matriz: el dueño de «{dato}» ({duenio}) no aparece en workspace.dsl")
    for c in (x.strip() for x in consultan.split(",")):
        if c and c != "—" and not en_dsl(c):
            avisos.append(f"matriz: «{c}» consulta «{dato}» pero no está en workspace.dsl")
if not datos:
    errores.append("matriz: no encontré filas de datos")

# --- 2: los ADR ---
adrs = sorted(p for p in (raiz / "adr").glob("*.md") if not p.name.startswith("0000"))
if not adrs:
    errores.append("adr/: no hay ninguna decisión escrita (además de la plantilla)")
for p in adrs:
    texto = p.read_text(encoding="utf-8")
    for seccion in ("Estado", "Contexto", "Decisión", "Consecuencias"):
        if not re.search(rf"^##\s+{seccion}\s*$", texto, flags=re.M):
            errores.append(f"adr/{p.name}: falta la sección «## {seccion}»")

# --- 3: las secuencias ---
secuencias = sorted((raiz / "secuencias").glob("*.mmd"))
if not secuencias:
    errores.append("secuencias/: no hay diagramas .mmd")
for p in secuencias:
    lineas = [l.strip() for l in p.read_text(encoding="utf-8").splitlines() if l.strip() and not l.strip().startswith("%%")]
    if not lineas or lineas[0] != "sequenceDiagram":
        errores.append(f"secuencias/{p.name}: debe empezar con «sequenceDiagram»")
        continue
    participantes = {m.group(2) for l in lineas if (m := re.match(r"(participant|actor)\s+(\w+)", l))}
    pasos = 0
    for l in lineas:
        m = re.match(r"(\w+)\s*(-->>|->>|--\)|-\)|-->|->|--x|-x)\s*(\w+)\s*:", l)
        if m:
            pasos += 1
            for ident in (m.group(1), m.group(3)):
                if ident not in participantes:
                    errores.append(f"secuencias/{p.name}: «{ident}» no está declarado como participante")
    if "TODO" in p.read_text(encoding="utf-8"):
        avisos.append(f"secuencias/{p.name}: todavía tiene un TODO ({pasos} pasos escritos)")

print(f"Revisé {raiz}")
print(f"  {len(declarados)} elementos y {len(relaciones)} relaciones en workspace.dsl")
print(f"  {datos} datos en la matriz, {len(adrs)} ADR y {len(secuencias)} secuencias")
for a in avisos:
    print("  aviso:", a)
for e in errores:
    print("  ERROR:", e)
print("Resultado:", "listo para revisar" if not errores else f"{len(errores)} errores")
sys.exit(1 if errores else 0)
