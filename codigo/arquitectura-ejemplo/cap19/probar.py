"""Prueba de punta a punta de la práctica 19: levanta el viejo, el nuevo y la fachada, recorre la migración
paso a paso y los detiene al final. No toca tu reglas.json: usa una copia temporal.

Uso: python probar.py
"""
import json
import os
import shutil
import socket
import subprocess
import sys
import tempfile
import time
from pathlib import Path

from comun import FACHADA, NUEVO, VIEJO, pedir

AQUI = Path(__file__).resolve().parent
fallas = 0


def libre(puerto):
    with socket.socket() as s:
        return s.connect_ex(("127.0.0.1", puerto)) != 0


def esperar(puerto, segundos=10):
    fin = time.time() + segundos
    while time.time() < fin:
        if not libre(puerto):
            return
        time.sleep(0.1)
    raise SystemExit(f"El puerto {puerto} no abrió a tiempo.")


def paso(texto, condicion, detalle=""):
    global fallas
    print(f"  [{'OK' if condicion else 'FALLA'}] {texto}" + (f"  ({detalle})" if detalle else ""))
    fallas += 0 if condicion else 1


def regla(archivo, **cambios):
    r = json.loads(archivo.read_text(encoding="utf-8"))
    r.update(cambios)
    archivo.write_text(json.dumps(r), encoding="utf-8")


def consulta(numero):
    estado, cuerpo, cab = pedir("GET", f"{FACHADA}/clientes/{numero}")
    return estado, cuerpo, cab.get("X-Atendido-Por")


def alta(nombre, casa, plan):
    estado, cuerpo, cab = pedir("POST", f"{FACHADA}/altas", {"nombre": nombre, "barrio": "Las Acacias", "casa": casa, "plan": plan})
    return estado, cuerpo, cab.get("X-Atendido-Por")


def main():
    for p in (8100, 8101, 8102):
        if not libre(p):
            raise SystemExit(f"El puerto {p} está ocupado: detén los servicios de la práctica antes de probar.")
    tmp = Path(tempfile.mkdtemp(prefix="cap19-"))
    reglas = tmp / "reglas.json"
    reglas.write_text(json.dumps({"consultas": "viejo", "altas": "viejo", "respaldo": True}), encoding="utf-8")
    entorno = dict(os.environ, REGLAS_FACHADA=str(reglas), PYTHONIOENCODING="utf-8")
    procesos, registros = [], []
    try:
        for script, puerto in (("viejo.py", 8101), ("nuevo.py", 8102), ("fachada.py", 8100)):
            log = open(tmp / (script + ".log"), "w", encoding="utf-8")
            registros.append(log)
            procesos.append(subprocess.Popen([sys.executable, str(AQUI / script)], cwd=AQUI, env=entorno, stdout=log, stderr=subprocess.STDOUT))
            esperar(puerto)

        print("1. Todo va al viejo")
        e, antes, quien = consulta("48214")
        paso("consulta de Carmen (48214) la contesta el viejo", e == 200 and quien == "viejo", antes.get("nombre"))

        print("2. Se desvían las consultas al nuevo")
        regla(reglas, consultas="nuevo")
        e, despues, quien = consulta("48214")
        paso("la misma consulta la contesta el nuevo", e == 200 and quien == "nuevo")
        paso("y el cliente recibe exactamente lo mismo", antes == despues, json.dumps(despues, ensure_ascii=False))
        e, elena, quien = consulta("48211")
        paso("Elena (48211) no pasó la migración: responde el viejo como respaldo", e == 200 and quien == "viejo", elena.get("direccion"))

        print("3. Un alta que todavía entra por el viejo")
        e, r, quien = alta("Inés Rivas", 225, "Hogar 500")
        n_viejo = r.get("numero")
        paso("el alta la hace el viejo, con un número de su rango", e == 201 and quien == "viejo" and n_viejo.startswith("48"), n_viejo)
        e, _, quien = consulta(n_viejo)
        paso("el nuevo todavía no la tiene: la consulta cae en el respaldo", quien == "viejo")
        pedir("POST", f"{NUEVO}/v2/migrar", {})
        e, _, quien = consulta(n_viejo)
        paso("después de la migración del delta, la contesta el nuevo", e == 200 and quien == "nuevo")

        print("4. Se desvían las altas al nuevo")
        regla(reglas, altas="nuevo")
        e, r, quien = alta("Inés Rivas", 226, "Hogar 500 + Voz")
        n_nuevo = r.get("numero")
        paso("el alta la hace el nuevo, con un número de otro rango", e == 201 and quien == "nuevo" and n_nuevo.startswith("6"), n_nuevo)
        e, copia, _ = pedir("GET", f"{VIEJO}/clientes/{n_nuevo}")
        paso("el viejo recibió la copia (convivencia)", e == 200 and copia.get("origen") == "nuevo", copia.get("nom"))

        print("5. Vuelta atrás de las consultas")
        _, en_nuevo, _ = consulta(n_nuevo)
        regla(reglas, consultas="viejo")
        e, en_viejo, quien = consulta(n_nuevo)
        paso("tras volver atrás, el viejo contesta el alta hecha en el nuevo", e == 200 and quien == "viejo")
        paso("pero el nombre perdió la tilde en el viaje", en_nuevo["nombre"] != en_viejo["nombre"],
             f"{en_nuevo['nombre']} / {en_viejo['nombre']}")

        print("6. El nuevo se cae con las altas desviadas")
        regla(reglas, consultas="nuevo")
        procesos[1].terminate()
        procesos[1].wait()
        e, r, quien = alta("Inés Rivas", 227, "Hogar 200")
        paso("la fachada responde 503 y el alta no se hace", e == 503, r.get("error"))
    finally:
        for p in procesos:
            if p.poll() is None:
                p.terminate()
                p.wait()
        for log in registros:
            log.close()
    if fallas:
        print(f"\n{fallas} pasos fallaron. Registros de los servicios en {tmp}")
    else:
        shutil.rmtree(tmp, ignore_errors=True)
        print("\nTodo bien: la fachada desvió consultas y altas sin que cambiara el contrato.")
    raise SystemExit(1 if fallas else 0)


if __name__ == "__main__":
    main()
