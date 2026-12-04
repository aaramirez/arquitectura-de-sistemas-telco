"""El CRM: reconoce al prospecto, valida a la clienta, abre su cuenta y guarda la historia. (La factibilidad, el
catálogo y la validación de identidad se consultan por API; aquí se simulan dentro del CRM.)"""
from comun import escuchar, hora, mas, publicar


def recibir(bus, m):
    if m.tema == "web.contratar":
        print("     CRM: el correo coincide con el prospecto de noviembre · clienta 48214, cuenta CF-48214 (ciclo del 8)")
        print("     CRM: identidad verificada con el código al celular · crédito: riesgo bajo")
        publicar(bus, "crm", "pedido.solicitado",
                 {"cliente": "48214", "cuenta": "CF-48214", "casa": 214, "plan": m.datos["plan"],
                  "puerto": m.datos["puerto"], "canal": "web"},
                 mas(hora(m), seconds=40))
    elif m.tema == "pedido.completado":
        print(f"     CRM: historia de Carmen · pedido {m.datos['pedido']} completado")
    elif m.tema == "pago.recibido":
        print(f"     CRM: historia de Carmen · débito de la factura {m.datos['factura']}")


if __name__ == "__main__":
    escuchar("crm", ["web.contratar", "pedido.completado", "pago.recibido"], recibir)
