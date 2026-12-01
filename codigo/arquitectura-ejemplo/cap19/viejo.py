"""El sistema viejo de clientes y pedidos de Fibra Ejemplo (puerto 8101).

Imita un sistema de hace quince años: guarda los nombres en mayúsculas y sin tildes, la dirección en un solo
texto y el plan como un código (H200, H500, H500V). Numera a sus clientes desde el 48403 y sus pedidos desde el PC-52001.

Rutas:
  GET  /clientes/<numero>   consulta un cliente (en su formato viejo)
  POST /altas               da de alta un cliente: {"nom", "dir", "plan"}
  POST /replica             recibe la copia de un alta que se hizo en el sistema nuevo (convivencia)
  GET  /exportar            todos los clientes, para la migración
  GET  /estado              cuántos clientes tiene y cuántos le llegaron por réplica

Uso: python viejo.py
"""
import threading

from comun import servir

PUERTO = 8101

CLIENTES = {
    "48214": {"cod": "48214", "nom": "DIAZ CARMEN", "dir": "LAS ACACIAS CASA 214", "plan": "H500V"},
    "48211": {"cod": "48211", "nom": "PAREDES ELENA", "dir": "CALLE LOS SAUCES 14", "plan": "H500"},
    "48037": {"cod": "48037", "nom": "IBANEZ MARCOS", "dir": "LAS ACACIAS CASA 37", "plan": "H200"},
}
siguiente = {"cliente": 48403, "pedido": 52001}
candado = threading.Lock()


def atender(metodo, ruta, cuerpo):
    partes = ruta.strip("/").split("/")
    if metodo == "GET" and len(partes) == 2 and partes[0] == "clientes":
        c = CLIENTES.get(partes[1])
        return (200, c) if c else (404, {"error": f"el cliente {partes[1]} no existe"})

    if metodo == "POST" and ruta == "/altas":
        falta = [k for k in ("nom", "dir", "plan") if not (cuerpo or {}).get(k)]
        if falta:
            return 400, {"error": "faltan campos: " + ", ".join(falta)}
        with candado:
            cod = str(siguiente["cliente"])
            pedido = f"PC-{siguiente['pedido']}"
            siguiente["cliente"] += 1
            siguiente["pedido"] += 1
            CLIENTES[cod] = {"cod": cod, "nom": cuerpo["nom"], "dir": cuerpo["dir"], "plan": cuerpo["plan"]}
        return 201, {"cod": cod, "pedido": pedido}

    if metodo == "POST" and ruta == "/replica":
        c = dict(cuerpo or {})
        if not c.get("cod"):
            return 400, {"error": "falta el número de cliente"}
        c["origen"] = "nuevo"  # se marca para saber que no nació aquí
        with candado:
            CLIENTES[c["cod"]] = c
        return 200, {"replicado": c["cod"]}

    if metodo == "GET" and ruta == "/exportar":
        with candado:
            return 200, list(CLIENTES.values())

    if metodo == "GET" and ruta == "/estado":
        with candado:
            replicados = sum(1 for c in CLIENTES.values() if c.get("origen") == "nuevo")
            return 200, {"sistema": "viejo", "clientes": len(CLIENTES), "llegados_por_replica": replicados}

    return 404, {"error": f"ruta desconocida: {metodo} {ruta}"}


if __name__ == "__main__":
    servir("viejo", PUERTO, atender)
