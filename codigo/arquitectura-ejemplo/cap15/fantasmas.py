"""Capítulo 15: puertos fantasma y ONT huérfanas después de cien bajas.

Crea en SQLite dos tablas que imitan el inventario y la OLT-NORTE-1 de Las Acacias (puerto PON 0/5/0 a 0/5/7,
64 posiciones por puerto), simula cien bajas en las que algunas pierden un paso y cruza las dos tablas con SQL.

Uso: python fantasmas.py [--fallas PORCENTAJE] [--semilla N]
"""
import argparse
import random
import sqlite3

p = argparse.ArgumentParser(description=__doc__.splitlines()[0])
p.add_argument("--fallas", type=float, default=8, help="porcentaje de bajas que pierde cada paso (8 por omisión)")
p.add_argument("--semilla", type=int, default=7, help="semilla del azar, para repetir la misma corrida")
a = p.parse_args()
azar = random.Random(a.semilla)

db = sqlite3.connect(":memory:")
db.executescript("""
CREATE TABLE inventario (posicion TEXT PRIMARY KEY, estado TEXT);   -- 'ocupado' o 'libre'
CREATE TABLE olt        (posicion TEXT PRIMARY KEY, serie TEXT);    -- solo las ONT autorizadas
""")

# Las Acacias al tercer año: unas 300 de las 512 posiciones con cliente
activos = []
for puerto in range(8):
    for onu in range(1, 65):
        pos = f"0/5/{puerto}/{onu}"
        if azar.random() < 0.6:
            activos.append(pos)
            db.execute("INSERT INTO inventario VALUES (?, 'ocupado')", (pos,))
            db.execute("INSERT INTO olt VALUES (?, ?)", (pos, f"EJMP0004{azar.randrange(16**4):04X}"))
        else:
            db.execute("INSERT INTO inventario VALUES (?, 'libre')", (pos,))

# Cien bajas: cada una debería liberar el puerto en el inventario y desautorizar la ONT en la OLT
perdidas = {"liberar": 0, "desautorizar": 0}
for pos in azar.sample(activos, 100):
    if azar.random() * 100 >= a.fallas:
        db.execute("UPDATE inventario SET estado = 'libre' WHERE posicion = ?", (pos,))
    else:
        perdidas["liberar"] += 1
    if azar.random() * 100 >= a.fallas:
        db.execute("DELETE FROM olt WHERE posicion = ?", (pos,))
    else:
        perdidas["desautorizar"] += 1

print(f"100 bajas; perdieron «liberar»: {perdidas['liberar']}, perdieron «desautorizar»: {perdidas['desautorizar']}")

# Puertos fantasma: el inventario dice ocupado y la OLT no tiene ninguna ONT ahí
fantasmas = db.execute("""
    SELECT i.posicion FROM inventario i
    LEFT JOIN olt o ON o.posicion = i.posicion
    WHERE i.estado = 'ocupado' AND o.posicion IS NULL
    ORDER BY i.posicion""").fetchall()

# ONT huérfanas: la OLT tiene una ONT autorizada en una posición que el inventario cree libre
huerfanas = db.execute("""
    SELECT o.posicion, o.serie FROM olt o
    LEFT JOIN inventario i ON i.posicion = o.posicion
    WHERE i.estado = 'libre'
    ORDER BY o.posicion""").fetchall()

print(f"\nPuertos fantasma ({len(fantasmas)}): figuran ocupados y no hay ONT")
for (pos,) in fantasmas:
    print("  ", pos)
print(f"\nONT huérfanas ({len(huerfanas)}): autorizadas en la OLT, libres en el inventario")
for pos, serie in huerfanas:
    print("  ", pos, serie)
ocupados = db.execute("SELECT COUNT(*) FROM inventario WHERE estado = 'ocupado'").fetchone()[0]
print(f"\nEl inventario dice {ocupados} ocupados; la OLT tiene {db.execute('SELECT COUNT(*) FROM olt').fetchone()[0]} ONT autorizadas.")
print("Las bajas que perdieron los dos pasos no aparecen: inventario y OLT coinciden. Para verlas hay que cruzar con la facturación.")
