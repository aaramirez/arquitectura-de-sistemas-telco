"""Piezas comunes de la práctica del capítulo 19: un servidor HTTP que habla JSON y un cliente, sin nada que instalar.

Lo usan viejo.py, nuevo.py, fachada.py, cliente.py y probar.py. Solo biblioteca estándar de Python.
"""
import json
import sys
import time
import unicodedata
import urllib.error
import urllib.request
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer

# En algunas consolas de Windows la salida no es UTF-8: que una tilde no detenga el programa.
try:
    sys.stdout.reconfigure(errors="replace")
except AttributeError:
    pass

VIEJO = "http://127.0.0.1:8101"
NUEVO = "http://127.0.0.1:8102"
FACHADA = "http://127.0.0.1:8100"

# Los planes en los dos formatos: el sistema viejo guarda un código; el nuevo y el contrato público, el nombre.
PLANES = {"H200": "Hogar 200", "H500": "Hogar 500", "H500V": "Hogar 500 + Voz", "H1000": "Hogar 1000"}
CODIGO_DE_PLAN = {v: k for k, v in PLANES.items()}


def sin_tildes(texto):
    """El sistema viejo solo guarda mayúsculas sin tildes: «Díaz» se vuelve «DIAZ»."""
    return "".join(c for c in unicodedata.normalize("NFD", texto) if unicodedata.category(c) != "Mn")


def pedir(metodo, url, cuerpo=None, timeout=3):
    """Hace un pedido HTTP con JSON. Devuelve (estado, cuerpo, cabeceras).

    Si el servicio no responde, lanza urllib.error.URLError: el que llama decide qué hacer.
    """
    datos = json.dumps(cuerpo, ensure_ascii=False).encode("utf-8") if cuerpo is not None else None
    req = urllib.request.Request(url, data=datos, method=metodo, headers={"Content-Type": "application/json"})
    try:
        with urllib.request.urlopen(req, timeout=timeout) as r:
            return r.status, _json(r.read()), dict(r.headers)
    except urllib.error.HTTPError as e:
        return e.code, _json(e.read()), dict(e.headers)


def _json(crudo):
    try:
        return json.loads(crudo.decode("utf-8")) if crudo else None
    except ValueError:
        return {"texto": crudo.decode("utf-8", "replace")}


def servir(nombre, puerto, atender):
    """Levanta un servidor HTTP en 127.0.0.1:puerto.

    atender(metodo, ruta, cuerpo) devuelve (estado, objeto) o (estado, objeto, cabeceras extra).
    """

    class Manejador(BaseHTTPRequestHandler):
        def _uno(self, metodo):
            t0 = time.perf_counter()
            largo = int(self.headers.get("Content-Length") or 0)
            cuerpo = None
            if largo:
                try:
                    cuerpo = json.loads(self.rfile.read(largo).decode("utf-8"))
                except ValueError:
                    self._responder(400, {"error": "el cuerpo no es JSON"}, {})
                    return
            try:
                r = atender(metodo, self.path, cuerpo)
            except Exception as e:  # un error del programa no debe tumbar el servidor
                r = (500, {"error": f"{type(e).__name__}: {e}"})
            extra = r[2] if len(r) > 2 else {}
            self._responder(r[0], r[1], extra)
            ms = (time.perf_counter() - t0) * 1000
            nota = f"  [{extra['X-Atendido-Por']}]" if "X-Atendido-Por" in extra else ""
            print(f"[{nombre}] {metodo} {self.path} -> {r[0]} ({ms:.0f} ms){nota}", flush=True)

        def _responder(self, estado, obj, extra):
            datos = json.dumps(obj, ensure_ascii=False, indent=2).encode("utf-8")
            self.send_response(estado)
            self.send_header("Content-Type", "application/json; charset=utf-8")
            self.send_header("Content-Length", str(len(datos)))
            for k, v in extra.items():
                self.send_header(k, v)
            self.end_headers()
            self.wfile.write(datos)

        def do_GET(self):
            self._uno("GET")

        def do_POST(self):
            self._uno("POST")

        def do_PUT(self):
            self._uno("PUT")

        def log_message(self, *args):  # el registro lo escribimos nosotros, más corto
            pass

    servidor = ThreadingHTTPServer(("127.0.0.1", puerto), Manejador)
    print(f"{nombre} escuchando en http://127.0.0.1:{puerto}  (Ctrl+C para detener)", flush=True)
    try:
        servidor.serve_forever()
    except KeyboardInterrupt:
        print(f"\n{nombre} detenido.")
    finally:
        servidor.server_close()
