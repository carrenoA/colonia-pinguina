# Bitácora de evaluación · Colonia Pingüina

Los datos marcados «Pendiente» dependen de pruebas con una clave real o del criterio del equipo. Para ejecutar las pruebas y anotar respuestas, tiempos y tokens: `npm run evaluar` (requiere el archivo `.env`). El comando solo reescribe las tablas de las secciones b) y d).

## a) Elección de modelo

Modelos: Toolcall Fast (free) | ScaleDown — ScaleDown; Nemotron 3.5 Super VL (free) — NVIDIA; Flint Latest (free) | Recursive — Recursive.

| Criterio | Peso (%) | Toolcall: nota 1–5 | Aporte | Nemotron: nota 1–5 | Aporte | Flint: nota 1–5 | Aporte |
| --- | ---: | --- | --- | --- | --- | --- | --- |
| Calidad y precisión | 30 | Pendiente | Pendiente | Pendiente | Pendiente | Pendiente | Pendiente |
| Claridad | 15 | Pendiente | Pendiente | Pendiente | Pendiente | Pendiente | Pendiente |
| Tiempo de respuesta | 10 | Pendiente | Pendiente | Pendiente | Pendiente | Pendiente | Pendiente |
| Costo y límites | 15 | Pendiente | Pendiente | Pendiente | Pendiente | Pendiente | Pendiente |
| Privacidad | 15 | Pendiente | Pendiente | Pendiente | Pendiente | Pendiente | Pendiente |
| Ajuste al asistente | 15 | Pendiente | Pendiente | Pendiente | Pendiente | Pendiente | Pendiente |
| Total | 100 | | | | | | |

Aporte = nota × peso; resultado ponderado = suma de aportes / 100.

**Lo que ya se sabe, antes de las pruebas** (fichas de OpenRouter, consultadas el 17 de diciembre de 2026):

| | Toolcall Fast | Nemotron 3.5 Super VL | Flint Latest |
| --- | --- | --- | --- |
| Para qué está hecho | Elegir herramientas: devuelve una sola llamada, no redacta | Texto, imágenes y video; responde en texto | Agentes de programación |
| Contexto | 100.000 tokens | 1.000.000 tokens | 262.144 tokens |
| Razonamiento | No figura | Se puede apagar | Obligatorio: suma tokens de salida |
| Uso en esta app | Elige la ficha de la base local | Redacta con las fichas | Redacta con las fichas |

Toolcall Fast no compite en redacción: el texto que muestra es de la base local. En «Calidad» y «Claridad» conviene calificar si eligió la ficha correcta.

**Modelo elegido:** pendiente. **Justificación basada en pruebas:** pendiente. Las notas las pone el equipo después de leer las respuestas.

## b) Tokens y costos

Costo = (tokens_entrada × precio_entrada + tokens_salida × precio_salida) / 1.000.000, con precios en dólares por millón de tokens.

El servidor comprueba que el precio de entrada y salida sea cero antes de usar cada modelo. El costo de referencia es lo que costaría una respuesta promedio en la variante paga, si su tarifa está publicada.

<!-- TOKENS:INICIO -->
| Modelo | Respuestas medidas | Promedio entrada | Promedio salida | Promedio total | Tiempo promedio | Costo real | Variante paga y tarifa | Costo de referencia promedio |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Toolcall Fast | Pendiente | sin dato | sin dato | sin dato | sin dato | sin dato | sin dato | sin dato |
| Nemotron 3.5 Super VL | Pendiente | sin dato | sin dato | sin dato | sin dato | sin dato | US$ 0.06 / 0.35 por millón | sin dato |
| Flint Latest | Pendiente | sin dato | sin dato | sin dato | sin dato | sin dato | sin dato | sin dato |
<!-- TOKENS:FIN -->

La pregunta sobre mascotas no cuenta en los promedios: la resuelve una regla local y no gasta tokens.

## c) Modelos utilizados

| Identificador | Nombre | Desarrollador | Precio publicado | Fecha de conexión | Observación |
| --- | --- | --- | --- | --- | --- |
| scaledown/toolcall-fast:free | Toolcall Fast (free) | ScaleDown | US$ 0 / 0 | 17 de diciembre de 2026 | Selección inicial. Lanzado el 15 de diciembre de 2026 |
| nvidia/nemotron-3.5-super-vl:free | Nemotron 3.5 Super VL (free) | NVIDIA | US$ 0 / 0 | 17 de diciembre de 2026 | Razonamiento apagado para responder más rápido |
| ~recursive/flint-latest:free | Flint Latest (free) | Recursive | US$ 0 / 0 | 17 de diciembre de 2026 | Es un alias: hoy apunta a Flint 1.1 y puede cambiar de versión |

## d) Pruebas

### Pruebas con los modelos

<!-- PRUEBAS:INICIO -->
Pendientes. Se completan con `npm run evaluar`.
<!-- PRUEBAS:FIN -->

Después de ejecutarlas, revisar a mano la columna «Afirmación dudosa»: comparar cada respuesta con su ficha en `/conocimiento`.

### Pruebas del código

Ejecutadas el 17 de diciembre de 2026 con `npm test`: 25 de 25 correctas. Usan respuestas simuladas, así que comprueban la aplicación y no la calidad de los modelos.

| Qué se probó | Resultado |
| --- | --- |
| Salud, temas legales, «hablar con una persona», temas ajenos y saludos se resuelven sin llamar a un modelo | Correcto |
| Un modelo que deja de ser gratuito no se usa | Correcto |
| La respuesta se redacta con las fichas y conserva los tokens recibidos | Correcto |
| Toolcall Fast elige una ficha; si inventa una, se rechaza | Correcto |
| Correos y teléfonos se ocultan antes de enviar, también en el historial | Correcto |
| «¿Y por qué?» se entiende como continuación | Correcto |
| Clave ausente o rechazada, límite, espera agotada, error del proveedor y respuesta vacía | Correcto: muestran un mensaje claro |
| Solo se aceptan los tres modelos de la lista | Correcto |

## e) Privacidad

Consulta del 17 de diciembre de 2026.

| Proveedor | Página consultada | Retención | Entrenamiento | Decisión |
| --- | --- | --- | --- | --- |
| OpenRouter | openrouter.ai/docs/guides/privacy/data-collection | No guarda preguntas ni respuestas por defecto, salvo contenido marcado por seguridad. Sí guarda metadatos, como tokens y tiempos | Solo si la cuenta activa esa opción | Mantener desactivadas las opciones de registro |
| ScaleDown | Publicaciones de la empresa en tinyml.substack.com | Declara retención cero | Declara que no entrena con datos de clientes | Falta encontrar la política legal y confirmar que cubre el acceso gratuito por OpenRouter |
| NVIDIA | openrouter.ai/nvidia/nemotron-3.5-super-vl:free | Registra las solicitudes gratuitas por seguridad. Plazo no indicado | Las usa para mejorar sus productos y servicios. Pide no enviar datos personales ni confidenciales | No enviar datos personales |
| Recursive | openrouter.ai/recursive/flint-v1.1 | Sin información encontrada | Sin información encontrada | Tratarlo como si guardara y entrenara con los datos |

Medidas en la aplicación: aviso visible en cada conversación, ocultamiento de correos, teléfonos y documentos en el servidor, y preguntas de salud, rescate o asuntos legales que no salen hacia ningún modelo. El ocultamiento no detecta nombres. La transferencia de datos fuera de Colombia bajo la Ley 1581 de 2012 sigue pendiente de revisión antes de un uso público real.

## f) Conexión

**Instrucción enviada a Nemotron y Flint:** está completa en `src/lib/ia.server.ts` (`INSTRUCCION`). Pide responder en español de Colombia, en máximo 120 palabras, solo con las fichas recibidas, sin enlaces inventados, sin diagnósticos ni asesoría legal.

**Configuración:** hasta tres fichas y ocho mensajes de contexto; temperatura 0,3; máximo 600 tokens de salida en Nemotron y 3.000 en Flint, porque su razonamiento obligatorio cuenta como salida; espera máxima de 60 segundos; 30 solicitudes cada 10 minutos por persona.

**Herramientas:** `buscar_conocimiento` y `derivar_a_persona`, solo para Toolcall Fast. En los otros dos modelos, la aplicación busca las fichas antes de llamar.

**Si un modelo falla:** la aplicación muestra el error y ofrece reintentar o probar con el siguiente. No cambia de modelo sin avisar.

**Conexión construida:** 17 de diciembre de 2026. **Prueba con clave real:** pendiente. **Responsable:** pendiente.

**No implementado:** respuesta en tiempo real (streaming), inicio de sesión y guardado en la nube.
