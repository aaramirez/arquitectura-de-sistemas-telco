"""El canal de prueba de la práctica del capítulo 19: le habla a la fachada como lo haría la app.

Uso:
  python cliente.py consulta 48214
  python cliente.py alta "Inés Rivas" 225 "Hogar 500"        (barrio: Las Acacias; otro con --barrio)
  python cliente.py regla consultas nuevo                    (cambia reglas.json; la fachada la lee sola)
  python cliente.py regla altas viejo
  python cliente.py estado                                   (la fachada, el viejo y el nuevo)
  python cliente.py migrar                                   (el nuevo trae del viejo lo que le falta)
  python cliente.py directo viejo 48214                      (salta la fachada: lo que guarda cada sistema)
"""
import argparse
import json
import os
import urllib.error
from pathlib import Path

from comun import FACHADA, NUEVO, VIEJO, pedir

REGLAS = Path(os.environ.get("REGLAS_FACHADA") or Path(__file__).with_name("reglas.json"))


def mostrar(estado, cuerpo, cabeceras=None):
    quien = (cabeceras or {}).get("X-Atendido-Por")
    print(f"HTTP {estado}" + (f"  ·  atendido por: {quien}" if quien else ""))
    print(json.dumps(cuerpo, ensure_ascii=False, indent=2))


def main():
    p = argparse.ArgumentParser(description="Canal de prueba: le habla a la fachada de la práctica 19.")
    sub = p.add_subparsers(dest="orden", required=True)
    c = sub.add_parser("consulta", help="consulta un cliente por la fachada")
    c.add_argument("numero")
    a = sub.add_parser("alta", help="da de alta un cliente por la fachada")
    a.add_argument("nombre")
    a.add_argument("casa", type=int)
    a.add_argument("plan")
    a.add_argument("--barrio", default="Las Acacias")
    r = sub.add_parser("regla", help="cambia qué sistema atiende consultas o altas")
    r.add_argument("tipo", choices=["consultas", "altas"])
    r.add_argument("sistema", choices=["viejo", "nuevo"])
    sub.add_parser("estado", help="estado de la fachada y de los dos sistemas")
    sub.add_parser("migrar", help="el nuevo trae del viejo los clientes que le faltan")
    d = sub.add_parser("directo", help="consulta un sistema sin pasar por la fachada")
    d.add_argument("sistema", choices=["viejo", "nuevo"])
    d.add_argument("numero")
    args = p.parse_args()

    try:
        if args.orden == "consulta":
            mostrar(*pedir("GET", f"{FACHADA}/clientes/{args.numero}"))
        elif args.orden == "alta":
            cuerpo = {"nombre": args.nombre, "barrio": args.barrio, "casa": args.casa, "plan": args.plan}
            mostrar(*pedir("POST", f"{FACHADA}/altas", cuerpo))
        elif args.orden == "regla":
            reglas = json.loads(REGLAS.read_text(encoding="utf-8"))
            antes = reglas.get(args.tipo)
            reglas[args.tipo] = args.sistema
            REGLAS.write_text(json.dumps(reglas, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
            print(f"{args.tipo}: {antes} -> {args.sistema}   (reglas.json: {reglas})")
        elif args.orden == "estado":
            for nombre, url in (("fachada", FACHADA + "/estado"), ("viejo", VIEJO + "/estado"), ("nuevo", NUEVO + "/v2/estado")):
                try:
                    estado, cuerpo, _ = pedir("GET", url)
                    print(f"{nombre}: {json.dumps(cuerpo, ensure_ascii=False)}")
                except urllib.error.URLError:
                    print(f"{nombre}: no responde")
        elif args.orden == "migrar":
            mostrar(*pedir("POST", f"{NUEVO}/v2/migrar", {}, timeout=10))
        elif args.orden == "directo":
            url = f"{VIEJO}/clientes/{args.numero}" if args.sistema == "viejo" else f"{NUEVO}/v2/clientes/{args.numero}"
            mostrar(*pedir("GET", url))
    except urllib.error.URLError as e:
        print(f"No hay respuesta ({e.reason}). ¿Están corriendo viejo.py, nuevo.py y fachada.py?")
        raise SystemExit(1)


if __name__ == "__main__":
    main()
