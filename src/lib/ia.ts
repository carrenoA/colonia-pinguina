import { z } from 'zod';
import { modeloPermitido, type ModeloId, type Uso } from './modelos';
import type { TipoDerivacion } from './seguridad';

export const MAX_PREGUNTA = 500;
export const MAX_CONTEXTO = 8;
export const MAX_TEXTO_CONTEXTO = 2_000;

export const entradaIASchema = z.object({
  modelo: z.string().refine(modeloPermitido, 'Modelo no permitido.'),
  pregunta: z.string().trim().min(1).max(MAX_PREGUNTA),
  historial: z.array(z.object({ rol: z.enum(['user', 'assistant']), texto: z.string().max(MAX_TEXTO_CONTEXTO) })).max(MAX_CONTEXTO),
});
export type EntradaIA = { modelo: ModeloId; pregunta: string; historial: { rol: 'user' | 'assistant'; texto: string }[] };

// regla: respondió una regla local, sin llamar a ningún modelo.
// modelo: el texto lo redactó el modelo.
// seleccion: el modelo eligió una ficha y el texto es de la base local.
export type Origen = 'regla' | 'modelo' | 'seleccion';
export type CodigoError = 'sin_clave' | 'clave_rechazada' | 'limite' | 'tiempo' | 'no_disponible' | 'conexion' | 'respuesta_invalida';
export type ResultadoIA =
  | { ok: true; origen: Origen; texto: string; fuentes: string[]; regla: string; derivacion: { tipo: TipoDerivacion; motivo: string } | null; uso: Uso | null; costo: number | null; ms: number | null; modeloReal: string | null }
  | { ok: false; codigo: CodigoError; error: string };
