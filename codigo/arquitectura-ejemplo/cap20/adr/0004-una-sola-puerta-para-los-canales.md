# 0004. Los canales le hablan solo a la pasarela de APIs

## Estado

Aceptada. La pidió Fernando, gerente de tecnología; la escribió Silvana Ocampo, arquitecta de sistemas.

## Contexto

La web, la app y la pantalla de Contacto Uno muestran lo mismo (saldo, plan, estado del servicio, clave del Wi-Fi), pero cada una lo pedía a su manera: la app iba directo a la facturación, la web a una copia nocturna del lago de datos y el centro de contacto a la base del CRM. El resultado eran tres saldos distintos para la misma clienta y tres lugares donde cambiar una regla. Además, para pasar de Las Acacias a tres barrios habrá que reemplazar sistemas detrás de los canales sin que la app cambie.

Opciones miradas:

1. Que cada canal siga hablando con cada sistema (punto a punto).
2. Una pasarela de APIs con un BFF (*Backend for Frontend*) por tipo de pantalla, delante de todos los sistemas.
3. Que los canales lean del lago de datos.

## Decisión

Los canales (web, app y la pantalla del centro de contacto) le piden todo a la pasarela de APIs. Ningún canal habla directo con un sistema de negocio ni de operación, ni lee del lago para operar. Los contratos se publican en OpenAPI y la identidad se valida en la pasarela.

## Consecuencias

- Una regla (por ejemplo, cómo se calcula la deuda) vive en un solo sistema y llega igual a los tres canales.
- La pasarela es el lugar natural para la fachada de estrangulamiento cuando se reemplace la facturación (capítulo 19): los canales no se enteran.
- La pasarela se vuelve crítica: si se cae, ningún canal propio funciona. Se despliega en dos copias, con monitoreo propio y un aviso de mantenimiento en la app. El centro de contacto conserva la consulta de solo lectura del CRM para la historia del cliente.
- Cada pantalla nueva necesita su contrato publicado antes de construirse: el equipo de canales depende del de integración.
