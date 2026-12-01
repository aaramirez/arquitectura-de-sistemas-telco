"""Un sistema de Fibra Ejemplo que escucha `pedido.creado` con su propio grupo de consumidores.

Uso (una terminal por sistema):
    python consumidor.py facturacion
    python consumidor.py ordenes
    python consumidor.py crm

Cada uno reacciona a su manera al mismo aviso. Ctrl+C lo apaga; al volver a encenderlo recibe lo que se publicó
mientras estaba apagado, porque el bus guarda la posición de cada grupo.

Como en el mapa completo, quien escucha el pedido por el lado de la operación es el gestor de órdenes (`ordenes`):
crea la orden de servicio y se la pasa al orquestador, que hace los pasos técnicos.
"""
import sys
import time

from comun import abrir_bus

REACCIONES = {
    "facturacion": lambda d: (f"prepara la cuenta de {d['cliente']}: {' '.join(d['productos'])}. "
                              "No factura todavía: espera el aviso servicio.activado para saber desde qué día cobrar."),
    "ordenes": lambda d: (f"crea la orden de servicio del {d['tipo_pedido']} {d['pedido']} para {d['direccion']} "
                          "y se la pasa al orquestador: "
                          + ("inventario, visita, OLT, RADIUS y ACS." if d["tipo_pedido"] == "alta"
                             else "el perfil de la ONT en la OLT, el de la cuenta en RADIUS y un CoA al BNG.")),
    "crm": lambda d: (f"agrega a la historia de {d['cliente']}: pedido {d['pedido']} registrado "
                      f"por {d['canal']}."),
}


def main() -> None:
    if len(sys.argv) < 2 or sys.argv[1] not in REACCIONES:
        sys.exit(f"uso: python consumidor.py {{{'|'.join(REACCIONES)}}}")
    sistema = sys.argv[1]
    bus = abrir_bus()
    pendientes = bus.pendientes("pedido.creado", sistema)
    print(f"[{sistema}] encendido. Mensajes que me esperaban en el bus: {pendientes}. (Ctrl+C para apagar)",
          flush=True)

    def al_recibir(m):
        espera = time.time() - _segundos(m.fecha)
        nota = f" (esperó {espera:.0f} s en el bus)" if espera >= 2 else ""
        print(f"[{sistema}] #{m.posicion} {REACCIONES[sistema](m.datos)}{nota}", flush=True)

    bus.consumir("pedido.creado", sistema, al_recibir)
    print(f"[{sistema}] apagado. El bus recuerda que llegué hasta la posición "
          f"{_posicion(bus, sistema)}.", flush=True)


def _segundos(fecha_iso: str) -> float:
    from datetime import datetime
    return datetime.fromisoformat(fecha_iso).timestamp()


def _posicion(bus, grupo: str) -> int:
    for g in bus.grupos():
        if g["tema"] == "pedido.creado" and g["grupo"] == grupo:
            return g["posicion"]
    return 0


if __name__ == "__main__":
    main()
