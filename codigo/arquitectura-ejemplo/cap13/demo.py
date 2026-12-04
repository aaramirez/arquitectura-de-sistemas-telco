"""Corre el alta de Carmen de punta a punta: arranca un proceso por sistema, Carmen contrata por la web, espera el
cobro del débito automático y genera el diagrama de secuencia.

Uso: python demo.py [--sin SISTEMA]
  --sin fsm   deja apagado un sistema (crm, pedido, orquestador, fsm, activacion, facturacion,
              pagos o cliente) para ver
              dónde se queda el pedido y qué mensajes quedan en cola
"""
import argparse
import subprocess
import sys
import time

from comun import AQUI, RUTA_BUS, abrir_bus

SISTEMAS = ["crm", "pedido", "orquestador", "fsm", "activacion", "facturacion", "pagos", "cliente"]


def main() -> None:
    p = argparse.ArgumentParser(description="El alta de Carmen con un proceso por sistema")
    p.add_argument("--sin", choices=SISTEMAS, help="sistema que se deja apagado")
    a = p.parse_args()

    for sufijo in ("", "-wal", "-shm"):
        ruta = RUTA_BUS.with_name(RUTA_BUS.name + sufijo)
        if ruta.exists():
            ruta.unlink()

    procesos = []
    for s in SISTEMAS:
        if s == a.sin:
            print(f"{s}: apagado")
            continue
        procesos.append(subprocess.Popen([sys.executable, str(AQUI / f"{s}.py")], cwd=str(AQUI)))
    time.sleep(1.5)
    subprocess.run([sys.executable, str(AQUI / "cliente.py"), "empezar"], cwd=str(AQUI))

    bus = abrir_bus()
    limite = time.time() + (20 if a.sin else 60)
    while time.time() < limite:
        if any(t == "pago.recibido" for t, _ in bus.temas()):
            time.sleep(1.5)   # que el CRM alcance a leer el último aviso
            break
        time.sleep(0.5)
    else:
        print("\nEl alta no llegó al cobro: algo quedó esperando.")
    for pr in procesos:
        pr.terminate()
    for pr in procesos:
        pr.wait()
    print()
    subprocess.run([sys.executable, str(AQUI / "secuencia.py")], cwd=str(AQUI))


if __name__ == "__main__":
    main()
