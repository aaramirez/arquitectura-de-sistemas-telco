"""Tres servicios mínimos de Fibra Ejemplo instrumentados con OpenTelemetry.

- pedido       (puerto 8101): recibe el alta de un pedido comercial y se la pasa al orquestador.
- orquestador  (puerto 8102): ejecuta la orden de servicio paso a paso y llama a la activación.
- activacion   (puerto 8103): simula el gestor de OLT, RADIUS y el ACS.

Cada servicio tiene su propio TracerProvider (con su nombre de servicio) y escribe sus tramos
(spans) en la terminal, una línea por tramo. Entre servicios, el contexto de la traza viaja en la
cabecera HTTP `traceparent` (W3C Trace Context): quien llama la inyecta y quien recibe la extrae.

Este archivo no se ejecuta solo: lo usa alta.py, que levanta los tres servicios y lanza un alta.
"""
import json
import threading
import time
import urllib.request
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer

from opentelemetry import propagate
from opentelemetry.sdk.resources import Resource
from opentelemetry.sdk.trace import TracerProvider
from opentelemetry.sdk.trace.export import ConsoleSpanExporter, SimpleSpanProcessor

PUERTOS = {"pedido": 8101, "orquestador": 8102, "activacion": 8103}
_impresion = threading.Lock()


def _linea(span):
    """Una línea por tramo: servicio, traza, tramo, padre, nombre y duración."""
    ctx = span.get_span_context()
    padre = format(span.parent.span_id, "016x")[:8] if span.parent else "(raíz)  "
    ms = (span.end_time - span.start_time) / 1e6
    servicio = span.resource.attributes.get("service.name", "?")
    orden = span.attributes.get("fibra.orden", "")
    return (f"[{servicio:<11}] traza {format(ctx.trace_id, '032x')[:8]}…  "
            f"tramo {format(ctx.span_id, '016x')[:8]}  padre {padre}  "
            f"{span.name:<34} {ms:7.0f} ms  {orden}\n")


class _Exportador(ConsoleSpanExporter):
    """El exportador de consola de OpenTelemetry, con una línea por tramo y sin mezclar hilos."""

    def __init__(self):
        super().__init__(formatter=_linea)

    def export(self, spans):
        with _impresion:
            return super().export(spans)


def _tracer(nombre):
    proveedor = TracerProvider(resource=Resource.create({"service.name": nombre}))
    proveedor.add_span_processor(SimpleSpanProcessor(_Exportador()))
    return proveedor.get_tracer(nombre)


def _llamar(servicio, ruta, datos, propagar=True):
    """POST a otro servicio. Con propagar=True, inyecta el contexto de la traza en las cabeceras."""
    cabeceras = {"Content-Type": "application/json"}
    if propagar:
        propagate.inject(cabeceras)
    pedido = urllib.request.Request(
        f"http://127.0.0.1:{PUERTOS[servicio]}{ruta}",
        data=json.dumps(datos).encode(), headers=cabeceras, method="POST")
    with urllib.request.urlopen(pedido, timeout=10) as r:
        return json.loads(r.read())


class _Base(BaseHTTPRequestHandler):
    tracer = None
    propagar = True

    def log_message(self, *args):  # sin el registro de cada pedido HTTP
        pass

    def do_POST(self):
        datos = json.loads(self.rfile.read(int(self.headers.get("Content-Length", 0))) or b"{}")
        # La traza que trae el pedido, si la trae (urllib escribe «Traceparent»: se pasa a minúsculas)
        contexto = propagate.extract({k.lower(): v for k, v in self.headers.items()})
        respuesta = self.atender(self.path, datos, contexto)
        cuerpo = json.dumps(respuesta).encode()
        self.send_response(200)
        self.send_header("Content-Type", "application/json")
        self.send_header("Content-Length", str(len(cuerpo)))
        self.end_headers()
        self.wfile.write(cuerpo)


class Pedido(_Base):
    def atender(self, ruta, datos, contexto):
        with self.tracer.start_as_current_span("crear pedido comercial", context=contexto) as s:
            s.set_attribute("fibra.orden", datos["pedido"])
            time.sleep(0.03)  # validar y guardar el pedido
            orden = _llamar("orquestador", "/ordenes",
                            {"orden": "OS-77120", "pedido": datos["pedido"]})
            return {"pedido": datos["pedido"], "orden": orden}


class Orquestador(_Base):
    def atender(self, ruta, datos, contexto):
        with self.tracer.start_as_current_span("ejecutar orden de servicio", context=contexto) as s:
            s.set_attribute("fibra.orden", datos["orden"])
            with self.tracer.start_as_current_span("confirmar puerto 0/5/3 (inventario)"):
                time.sleep(0.02)
            pasos = [("/olt", "autorizar ONT"), ("/radius", "crear cuenta"), ("/acs", "perfil de la casa")]
            hechos = []
            for ruta_paso, nombre in pasos:
                with self.tracer.start_as_current_span(f"paso: {nombre}"):
                    hechos.append(_llamar("activacion", ruta_paso, {"orden": datos["orden"]},
                                          propagar=self.propagar))
            return {"orden": datos["orden"], "estado": "verificada", "pasos": hechos}


class Activacion(_Base):
    TAREAS = {
        "/olt": ("gestor de OLT: alta en OLT-NORTE-1", 0.25),
        "/radius": ("RADIUS: cuenta 0/5/3:5 PLAN-500", 0.05),
        "/acs": ("ACS: Wi-Fi y voz de EJMP0002D214", 0.12),
    }

    def atender(self, ruta, datos, contexto):
        nombre, demora = self.TAREAS[ruta]
        with self.tracer.start_as_current_span(nombre, context=contexto) as s:
            s.set_attribute("fibra.orden", datos["orden"])
            time.sleep(demora)
            return {"paso": nombre, "resultado": "ok"}


def levantar(propagar=True):
    """Levanta los tres servicios en hilos y devuelve sus servidores para apagarlos después."""
    servidores = []
    for nombre, clase in (("pedido", Pedido), ("orquestador", Orquestador), ("activacion", Activacion)):
        manejador = type(clase.__name__, (clase,), {"tracer": _tracer(nombre), "propagar": propagar})
        srv = ThreadingHTTPServer(("127.0.0.1", PUERTOS[nombre]), manejador)
        threading.Thread(target=srv.serve_forever, daemon=True).start()
        servidores.append(srv)
    return servidores
