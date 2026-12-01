"""Análisis de impacto sobre la CMDB mínima de Fibra Ejemplo (capítulo 17).

Uso:
    python impacto.py SERVIDOR [SERVIDOR ...]   qué sistemas, flujos y clientes afecta apagar esos servidores
    python impacto.py --todos                    cada servidor por separado y los puntos únicos de falla
    python impacto.py --lista                    los servidores registrados
    python impacto.py --cmdb otro.yaml ...       usa otro archivo (por omisión, cmdb.yaml de esta carpeta)

Necesita PyYAML (pip install -r requirements.txt).
"""
import argparse
import sys
from pathlib import Path

import yaml

AQUI = Path(__file__).resolve().parent


def cargar(ruta):
    with open(ruta, encoding="utf-8") as f:
        cmdb = yaml.safe_load(f)
    servidores = cmdb.get("servidores") or {}
    sistemas = cmdb.get("sistemas") or {}
    flujos = cmdb.get("flujos") or {}
    # Validación mínima: toda referencia debe existir en la CMDB.
    errores = []
    for sid, s in sistemas.items():
        for srv in (s.get("servidores") or []) + (s.get("necesita") or []):
            if srv not in servidores:
                errores.append(f"El sistema {sid} nombra el servidor {srv}, que no está registrado.")
        for dep in s.get("depende_de") or []:
            if dep not in sistemas:
                errores.append(f"El sistema {sid} depende de {dep}, que no está registrado.")
    for fid, f in flujos.items():
        for sid in f.get("sistemas") or []:
            if sid not in sistemas:
                errores.append(f"El flujo {fid} usa el sistema {sid}, que no está registrado.")
    if errores:
        sys.exit("La CMDB tiene referencias rotas:\n  " + "\n  ".join(errores))
    return servidores, sistemas, flujos


def analizar(apagados, servidores, sistemas, flujos):
    """Devuelve (caidos, degradados, cortados). caidos: {sistema: motivo}."""
    apagados = set(apagados)
    caidos, degradados = {}, {}
    # 1. Lo que cae por sus propios servidores.
    for sid, s in sistemas.items():
        propios = s.get("servidores") or []
        vivos = [x for x in propios if x not in apagados]
        minimo = s.get("minimo", 1)
        faltan = [x for x in (s.get("necesita") or []) if x in apagados]
        if faltan:
            caidos[sid] = "necesita " + ", ".join(faltan)
        elif len(vivos) < minimo:
            caidos[sid] = f"le quedan {len(vivos)} de {len(propios)} servidores y necesita {minimo}"
        elif len(vivos) < len(propios):
            degradados[sid] = f"sigue con {len(vivos)} de {len(propios)} servidores, sin margen si cae otro" \
                if len(vivos) == minimo else f"sigue con {len(vivos)} de {len(propios)} servidores"
    # 2. Lo que cae arrastrado por sus dependencias, hasta que no cambie nada.
    cambio = True
    while cambio:
        cambio = False
        for sid, s in sistemas.items():
            if sid in caidos:
                continue
            deps = [d for d in (s.get("depende_de") or []) if d in caidos]
            if deps:
                caidos[sid] = "depende de " + ", ".join(sistemas[d].get("nombre", d) for d in deps)
                degradados.pop(sid, None)
                cambio = True
    cortados = {fid: [x for x in f.get("sistemas") or [] if x in caidos] for fid, f in flujos.items()}
    cortados = {fid: c for fid, c in cortados.items() if c}
    return caidos, degradados, cortados


def informe(apagados, servidores, sistemas, flujos):
    caidos, degradados, cortados = analizar(apagados, servidores, sistemas, flujos)
    print("Apagas: " + ", ".join(apagados))
    print()
    print(f"Sistemas que dejan de funcionar ({len(caidos)}):")
    for sid, motivo in caidos.items():
        s = sistemas[sid]
        print(f"  - {s.get('nombre', sid)}: {motivo}.")
        if s.get("si_cae"):
            print(f"      {s['si_cae']}")
    if not caidos:
        print("  - Ninguno.")
    if degradados:
        print(f"Sistemas que siguen, pero sin redundancia completa ({len(degradados)}):")
        for sid, motivo in degradados.items():
            print(f"  - {sistemas[sid].get('nombre', sid)}: {motivo}.")
    print()
    print(f"Flujos cortados ({len(cortados)} de {len(flujos)}):")
    for fid, culpables in cortados.items():
        nombres = ", ".join(sistemas[x].get("nombre", x) for x in culpables)
        print(f"  - {flujos[fid].get('nombre', fid)} (por {nombres})")
    if not cortados:
        print("  - Ninguno.")
    if cortados:
        print()
        print("Clientes afectados:")
        for fid in cortados:
            print(f"  - {flujos[fid].get('clientes', '(sin descripción)')}")
    return caidos


def main():
    ap = argparse.ArgumentParser(description="Impacto de apagar servidores según la CMDB de Fibra Ejemplo.")
    ap.add_argument("servidores", nargs="*", help="servidores que se apagan")
    ap.add_argument("--cmdb", default=str(AQUI / "cmdb.yaml"), help="archivo YAML de la CMDB")
    ap.add_argument("--todos", action="store_true", help="analiza cada servidor por separado")
    ap.add_argument("--lista", action="store_true", help="lista los servidores registrados")
    a = ap.parse_args()
    servidores, sistemas, flujos = cargar(a.cmdb)
    if a.lista:
        for nombre, d in servidores.items():
            print(f"{nombre:15} sala {d.get('sala', '?')}  {d.get('descripcion', '')}")
        return
    if a.todos:
        unicos = []
        for nombre in servidores:
            caidos, _, cortados = analizar([nombre], servidores, sistemas, flujos)
            marca = "PUNTO ÚNICO DE FALLA" if caidos else "sin impacto"
            print(f"{nombre:15} {marca:22} sistemas caídos: {len(caidos)}  flujos cortados: {len(cortados)}")
            if caidos:
                unicos.append(nombre)
        print()
        print("Puntos únicos de falla: " + (", ".join(unicos) if unicos else "ninguno"))
        return
    if not a.servidores:
        ap.error("nombra al menos un servidor, o usa --todos o --lista")
    desconocidos = [x for x in a.servidores if x not in servidores]
    if desconocidos:
        sys.exit("No están en la CMDB: " + ", ".join(desconocidos) + ". Mira la lista con --lista.")
    informe(a.servidores, servidores, sistemas, flujos)


if __name__ == "__main__":
    main()
