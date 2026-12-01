"""El FSM: agenda la visita, la despacha a Jorge y avisa cuando termina, con la serie y la potencia que cargó."""
from datetime import datetime

from comun import escuchar, publicar


def recibir(bus, m):
    cita = datetime(2026, 3, 5, 9, 0)  # la primera ventana libre: jueves de 9:00 a 12:00
    print(f"     FSM: cita el jueves 05/03 de 9:00 a 12:00 para la {m.datos['orden']} · técnico: Jorge")
    fin = cita.replace(hour=11, minute=0)  # Jorge llega a las 10:40 y termina a las 11:00
    publicar(bus, "fsm", "visita.terminada",
             {"orden": m.datos["orden"], "serie": "EJMP0002D214", "potencia_dbm": -21.4, "fotos": 3},
             fin, "persona", "la cita del jueves y la instalación de Jorge")


if __name__ == "__main__":
    escuchar("fsm", ["visita.solicitada"], recibir)
