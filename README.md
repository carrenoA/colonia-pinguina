# Colonia Pingüina

Un asistente educativo en español de Colombia sobre pingüinos para aficionados, colegios y zoológicos. La idea de negocio contempla una versión gratuita para aficionados, planes pagos para instituciones y contenidos de conservación. Esta entrega no cobra ni ofrece suscripciones activas.

## Estado de esta entrega

El chat y la comparación están conectados a OpenRouter desde el servidor. Nemotron y Flint redactan con fichas de la base local; Toolcall Fast, que no redacta, elige la ficha. Salud, rescate, temas legales y temas ajenos se resuelven con reglas locales, sin llamar a un modelo. No se simula autenticación, envío de correos ni confirmación de WhatsApp.

- `/`: chat, sugerencias, modelos seleccionables, fuentes, opiniones, historial local, renombrar y eliminar, modo oscuro y chat temporal.
- `/comparar`: la misma pregunta a los tres modelos, con tiempo, tokens y costo recibidos, y descarga CSV. Si un dato no llega, muestra «sin dato».
- `/conocimiento`: 22 entradas educativas y búsqueda.
- Derivación: razones de alto impacto, resumen editable, enmascaramiento de datos y enlaces a correo y WhatsApp. Los contactos son ejemplos y los borradores solo se guardan localmente.
- Inicio de sesión: aviso de servicio no conectado; el asistente se puede explorar sin cuenta.

## Decisiones

No se suministraron capturas Ribbonflora; se aplicó la estructura descrita sin copiar una marca. Se eligieron superficies claras de hielo, verde salvia, tipografía Lora y DM Sans, y un pingüino SVG propio. No se usan fotografías ni emojis. Las fuentes se identifican como «verificar» hasta una revisión documental real. «Generado por IA» aparece solo cuando un modelo redactó el texto; «Ficha elegida por IA», cuando solo eligió la ficha.

La persistencia pasa exclusivamente por `src/lib/almacenamiento.ts`. Los chats temporales no se añaden a este almacenamiento y desaparecen al recargar. Activar o desactivar el modo temporal abre un chat nuevo y conserva el historial previo. `maskPII()` se aplica antes de procesar o guardar texto y antes de abrir enlaces de contacto. Las reglas locales no dependen del nombre, género ni acento de quien pregunta.

## Los tres modelos

Se configuran en `src/lib/modelos.ts`:

| Modelo | Desarrollador | Identificador OpenRouter |
| --- | --- | --- |
| Toolcall Fast (free) \| ScaleDown | ScaleDown | `scaledown/toolcall-fast:free` |
| Nemotron 3.5 Super VL (free) | NVIDIA | `nvidia/nemotron-3.5-super-vl:free` |
| Flint Latest (free) \| Recursive | Recursive | `~recursive/flint-latest:free` |

El primero es la selección inicial. Cambiar de selección conserva los mensajes y sus etiquetas. El servidor solo acepta estos tres y comprueba que su precio siga en cero antes de usarlos. Lo averiguado sobre sus políticas de datos está en `BITACORA.md`.

## Configurar la clave

1. Crear una clave en <https://openrouter.ai/settings/keys>.
2. Copiar `.env.example` como `.env` y pegar ahí la clave.
3. Reiniciar la aplicación.

El `.env` está en `.gitignore`: nunca debe subirse al repositorio. Para publicar, la clave va en los secretos del servicio (en Lovable, **Project Settings → Secrets**).

Siguen pendientes las respuestas en tiempo real, las cuentas, la sincronización en la nube y la tabla `solicitudes`.

## Desarrollo

```sh
npm install
npm run dev
```

## Evaluar los modelos

```sh
npm run evaluar
```

Hace cuatro preguntas a los tres modelos con la clave del `.env` (nueve llamadas, porque la pregunta legal se resuelve con una regla) y anota los resultados en `BITACORA.md`.

## Pruebas

```sh
npm test
```

Las pruebas cubren datos personales, lista de modelos, precios, derivación, herramientas, límites y errores con respuestas simuladas. No son pruebas de proveedores reales. El enmascaramiento por patrones reduce exposición, pero no es una garantía de anonimización completa; nombres y datos sensibles en texto libre requieren que cada persona evite escribirlos.

## Estructura

```text
src/routes/                 chat, comparación y biblioteca
src/components/colonia/     navegación e identidad
src/components/ai-elements/ fundamentos del chat
src/lib/ia.server.ts        llamada a OpenRouter, reglas y errores
src/lib/ia.functions.ts     funciones que usa el navegador
src/lib/modelos.ts          selección y métricas
src/lib/conocimiento-pinguinos.ts  base educativa
src/lib/seguridad.ts        enmascaramiento y derivación
src/lib/almacenamiento.ts   persistencia local única
src/test/                  pruebas
evaluacion/evaluar.ts       prueba con modelos reales
src/styles.css             diseño y adaptación móvil
BITACORA.md                evaluación de los modelos
```

## Uso responsable y limitaciones

No reemplaza a un veterinario, una autoridad ambiental ni asesoría legal. Los temas de rescate, salud y gestión legal se derivan sin tratamientos, diagnósticos ni indicaciones de manipulación. Los enlaces de contacto tienen **datos de ejemplo**: `correo@ejemplo.com` y `+57 300 000 0000`. Deben sustituirse antes de un uso público real.

Aplica la Ley 1581 de 2012 en Colombia. El historial queda en el navegador y se puede conocer, actualizar o borrar. Las preguntas que responde un modelo se envían a OpenRouter y a su proveedor; NVIDIA informa que registra las solicitudes gratuitas para mejorar sus productos. Antes de un uso público real falta definir el responsable del tratamiento y cómo ejercer los derechos ante él.
