"""Lo que comparten los programas del capítulo 9: dónde está el bus y el archivo que usan todos."""
import sys
from pathlib import Path

AQUI = Path(__file__).resolve().parent
sys.path.insert(0, str(AQUI.parent / "bus"))

from bus import Bus  # noqa: E402

RUTA_BUS = AQUI / "bus.db"   # todos los programas de esta carpeta usan el mismo bus

for _flujo in (sys.stdout, sys.stderr):
    try:
        _flujo.reconfigure(errors="replace")
    except (AttributeError, ValueError):
        pass


def abrir_bus() -> Bus:
    return Bus(RUTA_BUS)
