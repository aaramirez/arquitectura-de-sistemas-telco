"""La activación: primero la OLT; después, a la vez, RADIUS y el ACS; al final, la verificación."""
from comun import escuchar, hora, mas, publicar


def recibir(bus, m):
    d = m.datos
    print(f"     activación: gestor de OLT autoriza {d['serie']} en {d['posicion']} (acceso-500-250)")
    print("     activación: RADIUS crea la cuenta OLT-NORTE-1 xpon 0/5/3:5 con PLAN-500")
    print("     activación: el ACS configura el Wi-Fi y la voz (02) 555-0148; la ONT se reinicia y abre la sesión")
    publicar(bus, "activacion", "activacion.terminada", {"orden": d["orden"], "sesion": "100.64.12.142"},
             mas(hora(m), minutes=6, seconds=35))


if __name__ == "__main__":
    escuchar("activacion", ["activacion.solicitada"], recibir)
