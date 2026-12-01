"""Capítulo 14: el diagnóstico de una falla, consultando los sistemas en serie y en paralelo."""
import asyncio, time

# tiempo de respuesta (segundos) y respuesta de cada sistema para la casa 214
SISTEMAS = {
    "gestion de servicio": (0.5, "sin falla masiva en 0/5/3"),
    "gestor de OLT":       (1.8, "ONT 0/5/3/5 sin señal (pérdida de señal)"),
    "RADIUS":              (0.3, "sin sesión desde las 15:10"),
    "ACS":                 (4.0, "última conexión hace 2 h"),
}

async def consultar(nombre):
    espera, respuesta = SISTEMAS[nombre]
    await asyncio.sleep(espera)          # aquí iría la llamada a la API del sistema
    return nombre, respuesta

async def en_serie():
    return [await consultar(n) for n in SISTEMAS]

async def en_paralelo():
    primero = await consultar("gestion de servicio")
    if "sin falla masiva" not in primero[1]:
        return [primero]                 # hay falla masiva: se suma al ticket padre
    resto = await asyncio.gather(*(consultar(n) for n in ["gestor de OLT", "RADIUS", "ACS"]))
    return [primero, *resto]

for nombre, modo in [("En serie", en_serie), ("En paralelo", en_paralelo)]:
    t0 = time.perf_counter()
    respuestas = asyncio.run(modo())
    print(f"{nombre}: {time.perf_counter() - t0:.1f} s")
    for sistema, r in respuestas:
        print(f"   {sistema:20} {r}")
