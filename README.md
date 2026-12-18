# Colonia Pingüina

Un asistente educativo en español de Colombia sobre pingüinos para aficionados, colegios y zoológicos. La idea de negocio contempla una versión gratuita para aficionados, planes pagos para instituciones y contenidos de conservación. Esta entrega no cobra ni ofrece suscripciones activas.

## Estado de esta entrega

Es una aplicación de interfaz completa, sin conexión a modelos ni a servicios de cuentas. Las respuestas son lecturas deterministas de una base local y se identifican como demostración. No se envían preguntas a OpenRouter. No se simula autenticación, envío de correos, confirmación de WhatsApp ni medición de tokens.

- `/`: chat, sugerencias, modelos seleccionables, fuentes, opiniones, historial local, renombrar y eliminar, modo oscuro y chat temporal.
- `/comparar`: formato de comparación para tres modelos, cuatro preguntas de ejemplo y descarga CSV. La vista previa usa la misma respuesta local y muestra «sin dato» para todas las métricas.
- `/conocimiento`: 22 entradas educativas y búsqueda.
- Derivación: razones de alto impacto, resumen editable, enmascaramiento de datos y enlaces a correo y WhatsApp. Los contactos son ejemplos y los borradores solo se guardan localmente.
- Inicio de sesión: aviso de servicio no conectado; el asistente se puede explorar sin cuenta.

## Decisiones

No se suministraron capturas Ribbonflora; se aplicó la estructura descrita sin copiar una marca. Se eligieron superficies claras de hielo, verde salvia, tipografía Lora y DM Sans, y un pingüino SVG propio. No se usan fotografías ni emojis. Las fuentes se identifican como «verificar» hasta una revisión documental real. La atribución «Generado por IA» se muestra solo como etiqueta de vista previa, no como afirmación de una llamada ejecutada.

La persistencia pasa exclusivamente por `src/lib/almacenamiento.ts`. Los chats temporales no se añaden a este almacenamiento y desaparecen al recargar. Activar o desactivar el modo temporal abre un chat nuevo y conserva el historial previo. `maskPII()` se aplica antes de procesar o guardar texto y antes de abrir enlaces de contacto. Las respuestas locales no dependen del nombre, género ni acento de quien pregunta.

## Los tres modelos

Se configuran en `src/lib/modelos.ts`:

| Modelo | Desarrollador | Identificador OpenRouter |
| --- | --- | --- |
| Toolcall Fast (free) \| ScaleDown | ScaleDown | `scaledown/toolcall-fast:free` |
| Nemotron 3.5 Super VL (free) | NVIDIA | `nvidia/nemotron-3.5-super-vl:free` |
| Flint Latest (free) \| Recursive | Recursive | `~recursive/flint-latest:free` |

El primero es la selección inicial. Cambiar de selección conserva los mensajes y sus etiquetas. No se ha confirmado su disponibilidad, precio, política de datos o vigencia. La lista permitida y la validación de precios cero son funciones preparadas y probadas, no controles de un servidor activo.

## Conexión pendiente

En una etapa posterior, habilitar Lovable Cloud para Google, cuentas, conversaciones y la tabla `solicitudes`. Agregar `OPENROUTER_API_KEY` en **Project Settings → Secrets**; nunca incluir su valor en el código, el navegador o los registros. Esta entrega no lee dicha variable y no necesita una clave para funcionar.

La conexión debe verificar los precios de entrada y salida, rechazar modelos fuera de la lista, transmitir la respuesta y solicitar el uso real a OpenRouter. Debe implementar `buscar_conocimiento` y `derivar_a_persona`, un máximo de tres pasos, contexto de ocho mensajes, hasta tres entradas, 600 tokens de salida y respuesta breve. Validar los cuatro casos de comparación con los tres proveedores antes de presentar métricas. Las políticas de privacidad de proveedores siguen sin revisar; no se debe afirmar que no entrenan con datos hasta comprobarlo.

## Desarrollo

Clonar este repositorio, entrar en su carpeta y ejecutar:

```sh
npm i
npm run dev
```

## Pruebas

```sh
npm test -- --maxWorkers=2
```

Las pruebas cubren datos personales, lista de modelos, precios, orden de alternativa, recuperación por palabras clave, derivación, costos y contacto. No son pruebas de proveedores reales. El enmascaramiento por patrones reduce exposición, pero no es una garantía de anonimización completa; nombres y datos sensibles en texto libre requieren revisión adicional antes de conectar servicios.

## Estructura

```text
src/routes/                 chat, comparación y biblioteca
src/components/colonia/     navegación e identidad
src/components/ai-elements/ fundamentos del chat
src/lib/modelos.ts          selección y métricas
src/lib/conocimiento-pinguinos.ts  base educativa
src/lib/seguridad.ts        enmascaramiento y derivación
src/lib/almacenamiento.ts   persistencia local única
src/test/                  pruebas
src/styles.css             diseño y adaptación móvil
BITACORA.md                plantilla de evaluación
```

## Uso responsable y limitaciones

No reemplaza a un veterinario, una autoridad ambiental ni asesoría legal. Los temas de rescate, salud y gestión legal se derivan sin tratamientos, diagnósticos ni indicaciones de manipulación. Los enlaces de contacto tienen **datos de ejemplo**: `correo@ejemplo.com` y `+57 300 000 0000`. Deben sustituirse antes de un uso público real.

Aplica la Ley 1581 de 2012 en Colombia. En esta etapa, los datos permanecen en el navegador: se pueden conocer, actualizar o borrar desde el historial. No se usan para entrenar modelos porque no hay llamadas de inferencia. La etapa conectada deberá explicar quién recibe los datos y cómo ejercer los derechos ante el responsable real.
