"""El FSM: agenda la visita, la despacha a Jorge y avisa cuando termina, con la serie y la potencia que cargó."""
from datetime import datetime

from comun import escuchar, publicar


def recibir(bus, m):
    cita = datetime(2025, 12, 5, 9, 0)  # la primera ventana libre: viernes de 9:00 a 12:00
    print(f"     FSM: cita el viernes 05/12 de 9:00 a 12:00 para la {m.datos['orden']} · técnico: Jorge")
    fin = cita.replace(hour=10, minute=58)  # Jorge llega a las 10:40 y cierra la visita a las 10:58
    publicar(bus, "fsm", "visita.terminada",
             {"orden": m.datos["orden"], "serie": "EJMP0002D214", "potencia_dbm": -21.4, "fotos": 3},
             fin, "persona", "la cita del viernes y la instalación de Jorge")


if __name__ == "__main__":
    escuchar("fsm", ["visita.solicitada"], recibir)
