"""La práctica del capítulo 9 de corrido, sin abrir varias terminales.

Enciende los tres consumidores como procesos separados, publica el pedido de Carmen, apaga el CRM, publica dos
pedidos más, muestra el estado del bus y vuelve a encender el CRM para que reciba lo que se perdió.

Uso: python demo.py
"""
import os
import subprocess
import sys
import time
from pathlib import Path

AQUI = Path(__file__).resolve().parent
PY = sys.executable
ENV = dict(os.environ, PYTHONUNBUFFERED="1", PYTHONIOENCODING="utf-8")


def paso(texto: str) -> None:
    print(f"\n=== {texto}", flush=True)


def correr(*args: str) -> None:
    subprocess.run([PY, *args], cwd=AQUI, env=ENV)


def encender(sistema: str) -> subprocess.Popen:
    return subprocess.Popen([PY, "consumidor.py", sistema], cwd=AQUI, env=ENV)


def apagar(proceso: subprocess.Popen) -> None:
    proceso.terminate()
    proceso.wait()


def main() -> None:
    for f in AQUI.glob("bus.db*"):
        f.unlink()
    paso("Se encienden facturación, gestor de órdenes y CRM (tres procesos)")
    consumidores = {s: encender(s) for s in ("facturacion", "ordenes", "crm")}
    time.sleep(1.5)

    paso("El pedido publica el alta de Carmen")
    correr("publicar_pedido.py", "carmen")
    time.sleep(1.5)

    paso("Se cae el CRM")
    apagar(consumidores.pop("crm"))
    print("[crm] apagado de golpe (sin despedirse del bus)", flush=True)
    time.sleep(0.5)

    paso("Mientras tanto, se publican dos pedidos más")
    correr("publicar_pedido.py", "casa219")
    correr("publicar_pedido.py", "elena")
    time.sleep(1.5)

    paso("Estado del bus: el CRM tiene mensajes pendientes")
    correr(str(AQUI.parent / "bus" / "bus.py"), "--db", "bus.db", "estado")

    paso("Vuelve el CRM (espera unos segundos a que el bus libere su grupo)")
    consumidores["crm"] = encender("crm")
    time.sleep(8)

    paso("Estado final: nadie tiene pendientes")
    correr(str(AQUI.parent / "bus" / "bus.py"), "--db", "bus.db", "estado")
    for p in consumidores.values():
        apagar(p)


if __name__ == "__main__":
    main()
