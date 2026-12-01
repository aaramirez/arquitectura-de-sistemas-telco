"""El sistema nuevo de clientes y pedidos de Fibra Ejemplo (puerto 8102).

Guarda los datos con otra forma (nombre y dirección por partes, el plan por su nombre) y numera a sus clientes
desde el 60001 y sus pedidos desde el PC-70001, rangos distintos de los del viejo para que los números no choquen mientras los dos dan altas.

Al arrancar migra los clientes del viejo (si el viejo está corriendo). Cada alta que recibe la copia al viejo
(POST /replica), porque mientras conviven hay procesos que todavía leen del viejo; si el viejo no contesta, la
copia queda pendiente y se reintenta con la siguiente alta.

Rutas:
  GET  /v2/clientes/<numero>   consulta un cliente (en el formato nuevo)
  POST /v2/altas               {"nombre": {"pila", "apellido"}, "direccion": {"barrio", "casa"}, "producto"}
  POST /v2/migrar              trae del viejo los clientes que todavía no tiene (limpia y mapea cada uno)
  GET  /v2/estado              clientes, rechazados por la migración y réplicas pendientes

Uso: python nuevo.py
"""
import re
import threading
import urllib.error

from comun import CODIGO_DE_PLAN, PLANES, VIEJO, pedir, servir, sin_tildes

PUERTO = 8102

CLIENTES = {}
rechazados = {}   # número del viejo -> por qué no se pudo migrar
pendientes = []   # altas que todavía no llegaron al viejo
siguiente = {"cliente": 60001, "pedido": 70001}
candado = threading.Lock()


def desde_viejo(c):
    """Limpia y mapea un cliente del formato viejo al nuevo. Lanza ValueError si no se puede."""
    m = re.fullmatch(r"(.+?) CASA (\d+)", c.get("dir", ""))
    if not m:
        raise ValueError(f"dirección sin número de casa: {c.get('dir')!r}")
    if c.get("plan") not in PLANES:
        raise ValueError(f"código de plan desconocido: {c.get('plan')!r}")
    apellido, _, pila = c["nom"].partition(" ")
    return {
        "id_cliente": c["cod"],
        "nombre": {"pila": pila.title(), "apellido": apellido.title()},
        "direccion": {"barrio": m.group(1).title(), "casa": int(m.group(2))},
        "producto": PLANES[c["plan"]],
        "origen": "migrado",
    }


def hacia_viejo(c):
    """El camino de vuelta: del formato nuevo al viejo (en mayúsculas y sin tildes)."""
    return {
        "cod": c["id_cliente"],
        "nom": sin_tildes(f"{c['nombre']['apellido']} {c['nombre']['pila']}").upper(),
        "dir": sin_tildes(f"{c['direccion']['barrio']} CASA {c['direccion']['casa']}").upper(),
        "plan": CODIGO_DE_PLAN[c["producto"]],
    }


def migrar():
    try:
        _, viejos, _ = pedir("GET", VIEJO + "/exportar")
    except urllib.error.URLError:
        return 503, {"error": "el sistema viejo no responde: no se pudo migrar"}
    nuevos = []
    with candado:
        for c in viejos:
            if c["cod"] in CLIENTES or c.get("origen") == "nuevo":
                continue  # ya está, o nació aquí y el viejo solo tiene la copia
            try:
                CLIENTES[c["cod"]] = desde_viejo(c)
                rechazados.pop(c["cod"], None)
                nuevos.append(c["cod"])
            except ValueError as e:
                rechazados[c["cod"]] = str(e)
        return 200, {"migrados": nuevos, "rechazados": dict(rechazados), "total_en_el_nuevo": len(CLIENTES)}


def replicar(cliente):
    """Copia un alta al viejo. Primero reintenta las que quedaron pendientes."""
    with candado:
        cola = pendientes[:] + [cliente]
        pendientes.clear()
    for c in cola:
        try:
            estado, _, _ = pedir("POST", VIEJO + "/replica", hacia_viejo(c))
            if estado != 200:
                raise urllib.error.URLError(f"el viejo contestó {estado}")
        except urllib.error.URLError:
            with candado:
                pendientes.append(c)
    return [c["id_cliente"] for c in pendientes]


def atender(metodo, ruta, cuerpo):
    partes = ruta.strip("/").split("/")
    if metodo == "GET" and len(partes) == 3 and partes[:2] == ["v2", "clientes"]:
        c = CLIENTES.get(partes[2])
        return (200, c) if c else (404, {"error": f"el cliente {partes[2]} no está en el sistema nuevo"})

    if metodo == "POST" and ruta == "/v2/altas":
        try:
            nombre, direccion, producto = cuerpo["nombre"], cuerpo["direccion"], cuerpo["producto"]
            assert nombre["pila"] and nombre["apellido"] and direccion["barrio"] and int(direccion["casa"])
        except (KeyError, TypeError, ValueError, AssertionError):
            return 400, {"error": "faltan nombre (pila, apellido), dirección (barrio, casa) o producto"}
        if producto not in CODIGO_DE_PLAN:
            return 400, {"error": f"producto desconocido: {producto}"}
        with candado:
            numero = str(siguiente["cliente"])
            pedido = f"PC-{siguiente['pedido']}"
            siguiente["cliente"] += 1
            siguiente["pedido"] += 1
            c = {"id_cliente": numero, "nombre": nombre, "direccion": {"barrio": direccion["barrio"], "casa": int(direccion["casa"])},
                 "producto": producto, "origen": "alta en el nuevo"}
            CLIENTES[numero] = c
        sin_copiar = replicar(c)
        return 201, {"id_cliente": numero, "pedido": pedido, "replicas_pendientes": sin_copiar}

    if metodo == "POST" and ruta == "/v2/migrar":
        return migrar()

    if metodo == "GET" and ruta == "/v2/estado":
        with candado:
            return 200, {"sistema": "nuevo", "clientes": len(CLIENTES), "rechazados_por_la_migracion": dict(rechazados),
                         "replicas_pendientes": [c["id_cliente"] for c in pendientes]}

    return 404, {"error": f"ruta desconocida: {metodo} {ruta}"}


if __name__ == "__main__":
    estado, r = migrar()
    if estado == 200:
        print(f"Migración inicial: {len(r['migrados'])} clientes migrados ({', '.join(r['migrados'])}).")
        for numero, motivo in r["rechazados"].items():
            print(f"  rechazado {numero}: {motivo}")
    else:
        print("El viejo no responde: arranco vacío. Cuando el viejo esté corriendo: python cliente.py migrar")
    servir("nuevo", PUERTO, atender)
