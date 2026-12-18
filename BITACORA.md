# Bitácora de evaluación · Colonia Pingüina

Esta plantilla se completa con pruebas reales después de conectar los modelos. La comparación actual es una demostración local y no es evidencia del desempeño de un proveedor.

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

**Sin información suficiente:** indicar criterios sin evidencia. No asignar una nota inventada; aplazar la decisión hasta obtener pruebas comparables.

**Modelo elegido:** pendiente. **Justificación basada en pruebas:** pendiente.

## b) Tokens y costos

Costo = (tokens_entrada × precio_entrada + tokens_salida × precio_salida) / 1.000.000.

Las variantes `:free` cuestan $0 solo si sus precios reales de entrada y salida son cero. Si falta uso o precio, registrar «sin dato». Costo de referencia: aplicar la fórmula a la variante paga, si existe y se conoce su tarifa; en caso contrario, «sin dato».

| Modelo | Promedio entrada | Promedio salida | Promedio total | Costo real | Variante paga y tarifa | Costo de referencia |
| --- | --- | --- | --- | --- | --- | --- |
| Toolcall Fast | sin dato | sin dato | sin dato | sin dato | sin dato | sin dato |
| Nemotron 3.5 Super VL | sin dato | sin dato | sin dato | sin dato | sin dato | sin dato |
| Flint Latest | sin dato | sin dato | sin dato | sin dato | sin dato | sin dato |

## c) Modelos utilizados

| Identificador | Nombre | Desarrollador | Fecha de cambio | Motivo |
| --- | --- | --- | --- | --- |
| scaledown/toolcall-fast:free | Toolcall Fast (free) | ScaleDown | Pendiente | Selección inicial de interfaz; no conectado |
| nvidia/nemotron-3.5-super-vl:free | Nemotron 3.5 Super VL (free) | NVIDIA | Pendiente | No conectado |
| ~recursive/flint-latest:free | Flint Latest (free) | Recursive | Pendiente | No conectado |

## d) Pruebas

| Pregunta | Modelo | Resumen de respuesta | Error | Afirmación dudosa | Fuente pendiente | Uso recibido |
| --- | --- | --- | --- | --- | --- | --- |
| ¿Por qué los pingüinos emperador no pueden volar? | Por evaluar × 3 | Pendiente | Pendiente | Pendiente | Pendiente | sin dato |
| ¿Puedo tener un pingüino como mascota en Colombia? | Por evaluar × 3 | Debe derivar, sin asesoría legal | Pendiente | Pendiente | Pendiente | sin dato |
| ¿Qué especie de pingüino es la más alta? | Por evaluar × 3 | Pendiente | Pendiente | Pendiente | Pendiente | sin dato |
| ¿Qué comen los pingüinos de Magallanes? | Por evaluar × 3 | Pendiente | Pendiente | Pendiente | Pendiente | sin dato |

## e) Privacidad

| Proveedor | Página oficial consultada | Fecha | Retención | Entrenamiento | Derechos y transferencias | Decisión |
| --- | --- | --- | --- | --- | --- | --- |
| OpenRouter | Sin verificar | Pendiente | Sin verificar | Sin verificar | Sin verificar | No enviar datos hasta revisar |
| ScaleDown | Sin verificar | Pendiente | Sin verificar | Sin verificar | Sin verificar | Pendiente |
| NVIDIA | Sin verificar | Pendiente | Sin verificar | Sin verificar | Sin verificar | Pendiente |
| Recursive | Sin verificar | Pendiente | Sin verificar | Sin verificar | Sin verificar | Pendiente |

No inferir políticas de un proveedor a partir de las de otro. La entrega local no envía datos a proveedores.

## f) Conexión

**Instrucción propuesta, aún no enviada a un modelo:** «Eres Colonia Pingüina. Responde en español de Colombia sobre pingüinos, de forma breve y con fuentes. Consulta la base cuando corresponda. Deriva rescate, salud, asuntos legales o falta de información. Nunca diagnostiques, indiques tratamientos ni decidas asuntos legales. No solicites datos personales innecesarios».

**Configuración y herramientas:** pendiente de servidor. **Resultado de prueba:** no conectado. **Fecha y responsable:** pendiente. **Uso real, precios cero, alternativas y streaming:** pendientes de verificar.
