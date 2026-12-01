# Preguntas para revisar una arquitectura

Para el comité que aprueba y para el proveedor que ofrece. Una arquitectura pasa la revisión cuando cada pregunta tiene una respuesta escrita en este repositorio, con el archivo donde está.

## Funciones y dueños

1. Elija diez funciones del negocio al azar (cambiar la clave del Wi-Fi, emitir la factura, saber si una casa tiene cobertura…). ¿Qué sistema es el dueño de cada una? ¿Está en la matriz?
2. ¿Cada dato tiene un solo dueño? ¿Qué sistema guarda una copia y cómo se entera de los cambios?
3. ¿Qué identificador cruza de un sistema a otro (cliente, pedido, orden, serie de la ONT, puerto, cuenta RADIUS, IP)? ¿Alguno usa la dirección escrita en lugar de un número?

## Flujos

4. ¿Están dibujados el alta, la falla, el cambio de plan, el corte, la reconexión, el traslado y la baja? ¿Qué sistema empieza y cuál termina cada uno?
5. En cada flecha, ¿es una API (pide y espera), un evento (avisa) o un lote? ¿Por qué esa y no otra?
6. ¿Qué paso deshace cada paso si el flujo se corta a la mitad (compensación)?

## Fallas

7. Para cada sistema: si se cae una hora, ¿qué flujos se cortan, cuáles quedan en cola y qué nota el cliente?
8. Si se pierde un evento, ¿quién se da cuenta y cuándo? ¿Hay una reconciliación que lo encuentre?
9. ¿Qué sistemas no tienen respaldo? ¿Cuánto tarda en volver cada uno y cuánto dato se puede perder?

## Decisiones y evolución

10. ¿Cada decisión importante tiene su ADR con contexto, opciones, decisión y consecuencias?
11. ¿Qué se compra, qué se construye y en qué orden? ¿Qué depende de qué?
12. ¿Cómo se reemplaza cada sistema sin apagar el operador (fachada, convivencia, migración de datos y vuelta atrás)?

## Para el proveedor

13. ¿De qué datos será dueño su sistema y cuáles solo consultará?
14. ¿Qué APIs y eventos publica, con qué contrato (OpenAPI, AsyncAPI, TM Forum Open API) y con qué versión?
15. ¿Cómo se sacan todos los datos si dejamos de usarlo, en qué formato y en cuánto tiempo?
16. ¿Qué pasa con nuestros flujos cuando su sistema se actualiza o se cae?
