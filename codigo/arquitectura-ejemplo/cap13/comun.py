"""Lo que comparten los programas del capítulo 13: el bus, el reloj simulado y la forma de publicar.

Cada sistema es un proceso que escucha unos temas del bus y publica otros. Los mensajes llevan dos horas:
la real (la del bus, cuando se publicó) y la simulada (`hora`), la del calendario de Fibra Ejemplo. Así el alta
de Carmen, que en la vida dura casi tres semanas entre el clic en «Contratar» y el cobro de la primera factura, se
corre en unos segundos.
"""
import sys
import time
from datetime import datetime, timedelta
from pathlib import Path

AQUI = Path(__file__).resolve().parent
sys.path.insert(0, str(AQUI.parent / "bus"))

from bus import Bus  # noqa: E402

RUTA_BUS = AQUI / "bus.db"
PAUSA = 0.3          # segundos reales que "trabaja" cada sistema antes de publicar
PEDIDO = "PC-48213"  # la correlación que viaja con todo el alta
ORDEN = "OS-77120"

for _flujo in (sys.stdout, sys.stderr):
    try:
        _flujo.reconfigure(errors="replace")
    except (AttributeError, ValueError):
        pass

DIAS = ["lun", "mar", "mié", "jue", "vie", "sáb", "dom"]


def fmt(h: datetime) -> str:
    return f"{DIAS[h.weekday()]} {h:%d/%m %H:%M}"


def hora(m) -> datetime:
    return datetime.fromisoformat(m.datos["hora"])


def abrir_bus() -> Bus:
    return Bus(RUTA_BUS)


def publicar(bus: Bus, de: str, tema: str, datos: dict, cuando: datetime, espera: str = "sistema",
             motivo: str = "") -> None:
    """Publica en nombre del sistema `de`. `espera` dice qué hizo esperar al pedido desde el mensaje anterior:
    'sistema' (un programa trabajando), 'persona' (alguien tiene que hacer algo) o 'calendario' (una fecha)."""
    time.sleep(PAUSA)
    d = dict(datos)
    d["hora"] = cuando.isoformat(timespec="seconds")
    d["espera"] = espera
    if motivo:
        d["motivo"] = motivo
    bus.publicar(tema, d, clave=PEDIDO, correlacion=PEDIDO, cabeceras={"de": de})
    print(f"  {fmt(cuando)}  {de} publica {tema}", flush=True)


def escuchar(grupo: str, temas: list, funcion) -> None:
    """Escucha los temas con el nombre del sistema como grupo, hasta Ctrl+C."""
    bus = abrir_bus()
    print(f"{grupo}: escuchando {', '.join(temas)} (Ctrl+C para salir)", flush=True)

    def recibir(m):
        print(f"  {fmt(hora(m))}  {grupo} recibe {m.tema}", flush=True)
        funcion(bus, m)

    bus.consumir(temas, grupo, recibir)


def mas(h: datetime, **kw) -> datetime:
    return h + timedelta(**kw)
