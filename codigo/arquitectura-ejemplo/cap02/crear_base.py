"""Crea fibra_ejemplo.db: tres tablas que imitan el CRM, la facturación y el gestor de OLT de Fibra Ejemplo.

Cada sistema guarda solo lo suyo y la referencia a los demás por identificador:
  crm          numero_cliente (dueño), nombre, direccion
  facturacion  cuenta (dueña), numero_cliente, id_servicio, plan, cargo_mensual, estado
  gestor_olt   serie (dueño), puerto, id_servicio, direccion_texto, estado

Hay diferencias sembradas a propósito; las encuentra cruces.py.
Uso: python crear_base.py
"""
import sqlite3
from pathlib import Path

BASE = Path(__file__).with_name("fibra_ejemplo.db")

CRM = [
    # numero_cliente, nombre, direccion (como la escribió el CRM)
    ("48211", "Elena Paredes", "Calle Los Sauces 14, Las Acacias"),
    ("48214", "Carmen Díaz", "Casa 214, manzana 14, Las Acacias"),
    ("48052", "Ana Torres", "Casa 52, manzana 4, Las Acacias"),
    ("48037", "Marcos Ibáñez", "Casa 37, manzana 3, Las Acacias"),
    ("48355", "Raquel Montes", "Casa 143, manzana 9, Las Acacias"),
    ("48402", "Óscar Villalba", "Casa 282, manzana 18, Las Acacias"),
    ("48221", "Diego Fuentes", "Casa 221, manzana 14, Las Acacias"),
    ("48203", "Nora Vidal", "Casa 203, manzana 13, Las Acacias"),
]

FACTURACION = [
    # cuenta, numero_cliente, id_servicio, plan, cargo_mensual, estado
    ("CF-48211", "48211", "SRV-48211-01", "Hogar 500", 45.00, "activa"),
    ("CF-48214", "48214", "SRV-48214-01", "Hogar 500 + Voz", 52.00, "activa"),
    ("CF-48052", "48052", "SRV-48052-01", "Hogar 500", 45.00, "activa"),
    ("CF-48037", "48037", "SRV-48037-01", "Hogar 200", 30.00, "suspendida"),
    ("CF-48355", "48355", "SRV-48355-01", "Hogar 200", 30.00, "activa"),
    ("CF-48402", "48402", "SRV-48402-01", "Hogar 200", 30.00, "activa"),
    # Diego (48221) navega, pero su servicio nunca abrió la facturación.
    # Nora (48203) se dio de baja en la red el mes pasado; la facturación no se enteró.
    ("CF-48203", "48203", "SRV-48203-01", "Hogar 200", 30.00, "activa"),
]

GESTOR_OLT = [
    # serie, puerto, id_servicio, direccion_texto, estado
    ("EJMP0001A2B3", "0/5/3/1", "SRV-48211-01", None, "activa"),
    ("EJMP0002D214", "0/5/3/5", "SRV-48214-01", None, "activa"),
    ("EJMP0001C37A", "0/5/0/27", "SRV-48037-01", None, "activa"),
    ("EJMP0001B143", "0/5/2/7", "SRV-48355-01", None, "activa"),
    ("EJMP0001D282", "0/5/4/3", "SRV-48402-01", None, "activa"),
    ("EJMP0002D221", "0/5/3/30", "SRV-48221-01", None, "activa"),
    # Ana (48052) se dio de alta a mano por consola: el gestor guardó la dirección, no el servicio.
    ("EJMP0001A052", "0/5/0/26", None, "Acacias mz 4 cs 52", "activa"),
    # La casa 231: la ONT instalada es la E531, pero la orden se cargó con la E351.
    ("EJMP0002E531", "0/5/3/6", None, None, "activa"),
]


def crear(ruta: Path = BASE) -> Path:
    if ruta.exists():
        ruta.unlink()
    con = sqlite3.connect(ruta)
    con.executescript(
        """
        CREATE TABLE crm (
            numero_cliente TEXT PRIMARY KEY,
            nombre         TEXT NOT NULL,
            direccion      TEXT NOT NULL
        );
        CREATE TABLE facturacion (
            cuenta         TEXT PRIMARY KEY,
            numero_cliente TEXT NOT NULL REFERENCES crm(numero_cliente),
            id_servicio    TEXT NOT NULL,
            plan           TEXT NOT NULL,
            cargo_mensual  REAL NOT NULL,
            estado         TEXT NOT NULL
        );
        CREATE TABLE gestor_olt (
            serie           TEXT PRIMARY KEY,
            puerto          TEXT NOT NULL,
            id_servicio     TEXT,
            direccion_texto TEXT,
            estado          TEXT NOT NULL
        );
        """
    )
    con.executemany("INSERT INTO crm VALUES (?, ?, ?)", CRM)
    con.executemany("INSERT INTO facturacion VALUES (?, ?, ?, ?, ?, ?)", FACTURACION)
    con.executemany("INSERT INTO gestor_olt VALUES (?, ?, ?, ?, ?)", GESTOR_OLT)
    con.commit()
    con.close()
    return ruta


if __name__ == "__main__":
    ruta = crear()
    print(f"Base creada: {ruta.name}")
    print(f"  crm: {len(CRM)} clientes · facturacion: {len(FACTURACION)} cuentas · gestor_olt: {len(GESTOR_OLT)} ONT")
