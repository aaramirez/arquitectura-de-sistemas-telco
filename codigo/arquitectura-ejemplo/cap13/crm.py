"""El CRM: registra el prospecto, consulta factibilidad y oferta, crea el pedido cuando Carmen firma y guarda la
historia. (La factibilidad y el catálogo se consultan por API; aquí se simulan dentro del CRM.)"""
from comun import escuchar, hora, mas, publicar


def recibir(bus, m):
    if m.tema == "cliente.mensaje":
        print("     CRM: prospecto Carmen Díaz, casa 214 · factibilidad: puerto 6 de NAP-ACA-14 (0/5/3) reservado")
        print("     CRM: el catálogo ofrece Hogar 200, 500 y 1000 · Carmen elige Hogar 500 + Voz")
        publicar(bus, "crm", "pedido.solicitado",
                 {"cliente": "Carmen Díaz", "casa": 214, "plan": "Hogar 500 + Voz", "puerto": "0/5/3"},
                 mas(hora(m), minutes=25), "persona", "Carmen lee y firma el contrato")
    elif m.tema == "pedido.completado":
        print(f"     CRM: historia de Carmen · pedido {m.datos['pedido']} completado")
    elif m.tema == "pago.recibido":
        print(f"     CRM: historia de Carmen · pagó la factura {m.datos['factura']}")


if __name__ == "__main__":
    escuchar("crm", ["cliente.mensaje", "pedido.completado", "pago.recibido"], recibir)
