"""Genera el diagrama de secuencia del alta en Mermaid a partir del registro del bus.

Quién publicó cada mensaje sale de su cabecera `de`; quién lo recibió, de los grupos del bus que ya lo confirmaron.
El orden es el de la hora simulada. Escribe `alta.mmd` y lo muestra; pégalo en https://mermaid.live para verlo.

Uso: python secuencia.py
"""
from datetime import datetime

from comun import AQUI, abrir_bus, fmt

PARTICIPANTES = [("cliente", "Carmen"), ("crm", "CRM"), ("pedido", "Pedido"), ("orquestador", "Órdenes y orquestador"),
                 ("fsm", "FSM"), ("activacion", "Activación"), ("facturacion", "Facturación"),
                 ("pagos", "Pagos y cobranza")]


def duracion(seg: float) -> str:
    d, r = divmod(int(seg), 86400)
    h, r = divmod(r, 3600)
    m, s = divmod(r, 60)
    partes = [f"{d} d"] * bool(d) + [f"{h} h"] * bool(h) + [f"{m} min"] * bool(m)
    return " ".join(partes) or f"{s} s"


def main() -> None:
    bus = abrir_bus()
    grupos = bus.grupos()
    msgs = []
    for tema, _n in bus.temas():
        if tema.endswith(".fallidos"):
            continue
        msgs += bus.historial(tema, 0, 1000)
    if not msgs:
        print("El bus está vacío: corre primero demo.py (o los sistemas y cliente.py empezar).")
        return
    msgs.sort(key=lambda m: (m.datos.get("hora", ""), m.fecha, m.posicion))

    lineas = ["sequenceDiagram", "    autonumber"]
    lineas += [f"    participant {i} as {n}" for i, n in PARTICIPANTES]
    esperas = {"persona": 0.0, "calendario": 0.0, "sistema": 0.0}
    anterior = None
    sin_receptor = []
    for m in msgs:
        de = m.cabeceras.get("de", "?")
        h = datetime.fromisoformat(m.datos["hora"])
        receptores = [g["grupo"] for g in grupos if g["tema"] == m.tema and g["posicion"] >= m.posicion]
        pendientes = [g["grupo"] for g in grupos if g["tema"] == m.tema and g["posicion"] < m.posicion]
        if anterior is not None:
            seg = (h - anterior).total_seconds()
            tipo = m.datos.get("espera", "sistema")
            esperas[tipo] += seg
            if tipo != "sistema":
                quien = "a una persona" if tipo == "persona" else "al calendario"
                lineas.append(f"    Note over {de}: espera {quien}: {duracion(seg)} ({m.datos.get('motivo', '')})")
        anterior = h
        if not receptores and not pendientes:
            sin_receptor.append(m.tema)
            lineas.append(f"    Note over {de}: {m.tema} quedó guardado en el bus: nadie lo leyó todavía")
        for r in receptores:
            lineas.append(f"    {de}--){r}: {m.tema} ({fmt(h)})")
        for r in pendientes:
            lineas.append(f"    Note over {r}: {m.tema} en cola: {r} no lo leyó")

    texto = "\n".join(lineas) + "\n"
    (AQUI / "alta.mmd").write_text(texto, encoding="utf-8")
    print(texto)
    total = sum(esperas.values())
    print(f"Del clic en «Contratar» al cobro: {duracion(total)}")
    for tipo, seg in esperas.items():
        if total:
            print(f"  esperando a {tipo:10} {duracion(seg):>18}  ({100 * seg / total:4.1f} %)")
    atrasados = [g for g in grupos if g["pendientes"]]
    for g in atrasados:
        print(f"  ! {g['grupo']} tiene {g['pendientes']} mensaje(s) sin leer en {g['tema']}")
    print(f"\nDiagrama guardado en {AQUI / 'alta.mmd'}: pégalo en https://mermaid.live")


if __name__ == "__main__":
    main()
