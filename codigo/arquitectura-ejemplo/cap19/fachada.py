"""La fachada de estrangulamiento (strangler fig) de Fibra Ejemplo (puerto 8100).

Los canales (la web, la app, el centro de contacto) le hablan solo a la fachada, siempre con el mismo contrato.
La fachada decide, con las reglas de reglas.json, qué sistema atiende cada tipo de pedido, y traduce la
respuesta al contrato público: así el cliente no nota qué sistema le contestó. En producción ese papel lo cumple
un proxy como nginx, Caddy o la pasarela de APIs; aquí son unas cien líneas de Python.

Las reglas se leen en cada pedido: cambiarlas no exige reiniciar nada.
  {"consultas": "viejo" | "nuevo", "altas": "viejo" | "nuevo", "respaldo": true | false}
Con "respaldo": true, una consulta que el nuevo no encuentra se repite en el viejo (y queda anotada).

Rutas (el contrato público):
  GET  /clientes/<numero>   ->  {"numero", "nombre", "direccion", "plan"}
  POST /altas               {"nombre": "Inés Rivas", "barrio": "Las Acacias", "casa": 225, "plan": "Hogar 500"}
                            ->  {"numero", "pedido", "plan"}
  GET  /estado              las reglas vigentes y cuántos pedidos atendió cada sistema

La cabecera X-Atendido-Por dice qué sistema contestó (para mirar la práctica; el cliente no la necesita).

Uso: python fachada.py    (otra ruta de reglas: variable de entorno REGLAS_FACHADA)
"""
import json
import os
import re
import threading
import urllib.error
from pathlib import Path

from comun import CODIGO_DE_PLAN, NUEVO, PLANES, VIEJO, pedir, servir, sin_tildes

PUERTO = 8100
REGLAS = Path(os.environ.get("REGLAS_FACHADA") or Path(__file__).with_name("reglas.json"))

atendidos = {"viejo": 0, "nuevo": 0, "respaldo_en_el_viejo": 0, "errores": 0}
candado = threading.Lock()


def reglas():
    r = json.loads(REGLAS.read_text(encoding="utf-8"))
    for clave in ("consultas", "altas"):
        if r.get(clave) not in ("viejo", "nuevo"):
            raise ValueError(f"reglas.json: «{clave}» debe ser «viejo» o «nuevo»")
    return r


def contar(clave):
    with candado:
        atendidos[clave] += 1


# --- Traductores: del formato de cada sistema al contrato público, y del contrato a cada sistema ---

def contrato_desde_viejo(c):
    m = re.fullmatch(r"(.+?) CASA (\d+)", c["dir"])
    direccion = f"{m.group(1).title()}, casa {m.group(2)}" if m else c["dir"].title()
    apellido, _, pila = c["nom"].partition(" ")
    return {"numero": c["cod"], "nombre": f"{pila.title()} {apellido.title()}", "direccion": direccion,
            "plan": PLANES.get(c["plan"], c["plan"])}


def contrato_desde_nuevo(c):
    n, d = c["nombre"], c["direccion"]
    return {"numero": c["id_cliente"], "nombre": f"{n['pila']} {n['apellido']}",
            "direccion": f"{d['barrio']}, casa {d['casa']}", "plan": c["producto"]}


def alta_para_viejo(a):
    pila, _, apellido = a["nombre"].partition(" ")
    return {"nom": sin_tildes(f"{apellido} {pila}").upper(), "dir": sin_tildes(f"{a['barrio']} CASA {a['casa']}").upper(),
            "plan": CODIGO_DE_PLAN[a["plan"]]}


def alta_para_nuevo(a):
    pila, _, apellido = a["nombre"].partition(" ")
    return {"nombre": {"pila": pila, "apellido": apellido}, "direccion": {"barrio": a["barrio"], "casa": int(a["casa"])},
            "producto": a["plan"]}


# --- Las dos operaciones ---

def consulta(numero):
    r = reglas()
    destino = r["consultas"]
    url = {"viejo": f"{VIEJO}/clientes/{numero}", "nuevo": f"{NUEVO}/v2/clientes/{numero}"}
    try:
        estado, c, _ = pedir("GET", url[destino])
        if estado == 404 and destino == "nuevo" and r.get("respaldo"):
            print(f"  respaldo: el nuevo no tiene al cliente {numero}; contesta el viejo", flush=True)
            contar("respaldo_en_el_viejo")
            destino = "viejo"
            estado, c, _ = pedir("GET", url["viejo"])
    except urllib.error.URLError:
        contar("errores")
        return 503, {"error": "el sistema no responde; intente en unos minutos"}, {"X-Atendido-Por": destino}
    if estado != 200:
        return estado, {"error": f"no existe el cliente {numero}"}, {"X-Atendido-Por": destino}
    contar(destino)
    traducir = contrato_desde_viejo if destino == "viejo" else contrato_desde_nuevo
    return 200, traducir(c), {"X-Atendido-Por": destino}


def alta(a):
    try:
        assert a["nombre"].strip() and " " in a["nombre"].strip() and a["barrio"] and int(a["casa"])
        assert a["plan"] in CODIGO_DE_PLAN
    except (KeyError, TypeError, ValueError, AssertionError):
        return 400, {"error": "hacen falta nombre y apellido, barrio, casa y un plan del catálogo: "
                              + ", ".join(CODIGO_DE_PLAN)}
    destino = reglas()["altas"]
    try:
        if destino == "viejo":
            estado, r, _ = pedir("POST", f"{VIEJO}/altas", alta_para_viejo(a))
            respuesta = {"numero": r.get("cod"), "pedido": r.get("pedido"), "plan": a["plan"]}
        else:
            estado, r, _ = pedir("POST", f"{NUEVO}/v2/altas", alta_para_nuevo(a))
            respuesta = {"numero": r.get("id_cliente"), "pedido": r.get("pedido"), "plan": a["plan"]}
            if r.get("replicas_pendientes"):
                print(f"  aviso: réplicas al viejo pendientes: {r['replicas_pendientes']}", flush=True)
    except urllib.error.URLError:
        contar("errores")
        return 503, {"error": "el sistema no responde; el alta no se hizo"}, {"X-Atendido-Por": destino}
    if estado != 201:
        return estado, r, {"X-Atendido-Por": destino}
    contar(destino)
    return 201, respuesta, {"X-Atendido-Por": destino}


def atender(metodo, ruta, cuerpo):
    partes = ruta.strip("/").split("/")
    if metodo == "GET" and len(partes) == 2 and partes[0] == "clientes":
        return consulta(partes[1])
    if metodo == "POST" and ruta == "/altas":
        return alta(cuerpo or {})
    if metodo == "GET" and ruta == "/estado":
        with candado:
            return 200, {"reglas": reglas(), "atendidos": dict(atendidos)}
    return 404, {"error": f"ruta desconocida: {metodo} {ruta}"}


if __name__ == "__main__":
    print(f"Reglas en {REGLAS}: {reglas()}")
    servir("fachada", PUERTO, atender)
