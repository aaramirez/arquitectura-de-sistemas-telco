"""Lo que comparten los programas del capítulo 10: el bus, los archivos de estado y los cuatro pasos del alta."""
import sqlite3
import sys
from datetime import datetime
from pathlib import Path

AQUI = Path(__file__).resolve().parent
sys.path.insert(0, str(AQUI.parent / "bus"))

from bus import Bus  # noqa: E402

RUTA_BUS = AQUI / "bus.db"                 # el bus que comparten todos los procesos
RUTA_SAGAS = AQUI / "sagas.db"             # el estado de cada saga y su bandeja de salida (outbox)
RUTA_PARTICIPANTES = AQUI / "participantes.db"   # lo que cada sistema tiene hecho (y las claves ya vistas)

for _flujo in (sys.stdout, sys.stderr):
    try:
        _flujo.reconfigure(errors="replace")
    except (AttributeError, ValueError):
        pass

# Los cuatro pasos del alta, en orden: primero el puerto, después la OLT, después RADIUS y el ACS.
# Cada paso tiene lo que hace y su compensación (lo que lo deshace si un paso posterior falla).
PASOS = [
    {"sistema": "inventario", "hacer": "reservar el puerto 6 de NAP-ACA-14 (0/5/3, ONT 5)",
     "deshacer": "liberar la reserva del puerto"},
    {"sistema": "gestor_olt", "hacer": "autorizar EJMP0002D214 en 0/5/3/5 con acceso-500-250",
     "deshacer": "desautorizar la ONT"},
    {"sistema": "radius", "hacer": "crear la cuenta OLT-NORTE-1 xpon 0/5/3:5 con PLAN-500",
     "deshacer": "borrar la cuenta de la línea"},
    {"sistema": "acs", "hacer": "aplicar el perfil hogar-500-voz a EJMP0002D214",
     "deshacer": "volver el equipo a la configuración de fábrica"},
]
SISTEMAS = [p["sistema"] for p in PASOS]
NOMBRES = {"inventario": "Inventario", "gestor_olt": "Gestor de OLT", "radius": "RADIUS", "acs": "ACS"}

# Temas del bus
T_ALTA = "orden.alta"               # alguien pide una alta (lo publica `saga.py alta`)
T_RESPUESTAS = "saga.respuestas"    # los sistemas contestan cada comando
T_BANDEJA = "orden.bandeja"         # una persona pide reintentar o compensar desde la bandeja
T_EXCEPCION = "orden.excepcion"     # la saga avisa que una orden necesita a una persona
T_ACTIVADO = "servicio.activado"    # la saga avisa que el alta terminó bien


def tema_comandos(sistema: str) -> str:
    return f"{sistema}.comandos"


def abrir_bus() -> Bus:
    return Bus(RUTA_BUS)


def conectar(ruta: Path) -> sqlite3.Connection:
    con = sqlite3.connect(str(ruta), timeout=30, isolation_level=None)
    con.row_factory = sqlite3.Row
    con.execute("PRAGMA journal_mode=WAL")
    return con


def hora() -> str:
    return datetime.now().strftime("%H:%M:%S")
