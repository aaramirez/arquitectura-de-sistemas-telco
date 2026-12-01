"""La práctica del capítulo 10 de corrido: tres escenarios de la saga de alta de Carmen (OS-77120).

1. Todo bien: los cuatro pasos y el aviso servicio.activado. El alta se pide dos veces y se hace una.
2. RADIUS rechaza el alta: la saga deshace la OLT y la reserva del puerto, y la orden va a la bandeja.
3. El ACS está apagado: la orden queda atascada en la bandeja; vuelve el ACS, procesa el comando que lo esperaba
   en el bus y la saga termina sola.

Cada escenario empieza de cero y corre el orquestador y los sistemas como procesos separados.

Uso: python demo.py [1|2|3]   (sin número, los tres)
"""
import os
import subprocess
import sys
import time
from pathlib import Path

AQUI = Path(__file__).resolve().parent
PY = sys.executable
ENV = dict(os.environ, PYTHONUNBUFFERED="1", PYTHONIOENCODING="utf-8")


def titulo(texto: str) -> None:
    print(f"\n{'=' * 78}\n{texto}\n{'=' * 78}", flush=True)


def nota(texto: str) -> None:
    print(f"\n--- {texto}", flush=True)


def correr(*args: str) -> None:
    subprocess.run([PY, *args], cwd=AQUI, env=ENV)


def lanzar(*args: str) -> subprocess.Popen:
    return subprocess.Popen([PY, *args], cwd=AQUI, env=ENV)


def apagar(*procesos: subprocess.Popen) -> None:
    for p in procesos:
        p.terminate()
        p.wait()


def limpiar() -> None:
    for patron in ("bus.db*", "sagas.db*", "participantes.db*"):
        for f in AQUI.glob(patron):
            f.unlink()


def escenario_1() -> None:
    titulo("1. Todo bien (y el mismo pedido llega dos veces)")
    limpiar()
    orq = lanzar("saga.py", "correr", "--plazo", "6")
    par = lanzar("participantes.py")
    time.sleep(1)
    correr("saga.py", "alta", "OS-77120")
    correr("saga.py", "alta", "OS-77120")
    time.sleep(5)
    apagar(orq, par)
    nota("Bandeja y lo que quedó hecho en cada sistema")
    correr("bandeja.py", "--todas")
    correr("bandeja.py", "recursos")


def escenario_2() -> None:
    titulo("2. RADIUS rechaza el alta: compensaciones")
    limpiar()
    orq = lanzar("saga.py", "correr", "--plazo", "6")
    par = lanzar("participantes.py", "--falla", "radius")
    time.sleep(1)
    correr("saga.py", "alta", "OS-77120")
    time.sleep(5)
    apagar(orq, par)
    nota("Bandeja de excepciones")
    correr("bandeja.py")
    nota("Qué quedó hecho en los sistemas (nada: todo se deshizo)")
    correr("bandeja.py", "recursos")


def escenario_3() -> None:
    titulo("3. El ACS está apagado: orden atascada y fallout")
    limpiar()
    orq = lanzar("saga.py", "correr", "--plazo", "4")
    par = lanzar("participantes.py", "--sin", "acs")
    time.sleep(1)
    correr("saga.py", "alta", "OS-77120")
    time.sleep(8)
    nota("Bandeja de excepciones mientras el ACS sigue apagado")
    correr("bandeja.py")
    correr("bandeja.py", "recursos")
    correr(str(AQUI.parent / "bus" / "bus.py"), "--db", "bus.db", "estado")
    nota("Vuelve el ACS: procesa el comando que lo esperaba en el bus")
    acs = lanzar("participantes.py", "--solo", "acs")
    time.sleep(4)
    apagar(orq, par, acs)
    nota("Historia de la orden")
    correr("bandeja.py", "historia", "OS-77120")


def main() -> None:
    cuales = sys.argv[1:] or ["1", "2", "3"]
    for c in cuales:
        {"1": escenario_1, "2": escenario_2, "3": escenario_3}[c]()
    limpiar()


if __name__ == "__main__":
    main()
