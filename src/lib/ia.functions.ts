import { createServerFn } from '@tanstack/react-start';
import { getRequestIP } from '@tanstack/react-start/server';
import { entradaIASchema, type EntradaIA } from './ia';

export const estadoIA = createServerFn({ method: 'GET' }).handler(async () => ({ configurada: Boolean(process.env['OPENROUTER_API_KEY']?.trim()) }));

export const preguntarIA = createServerFn({ method: 'POST' })
  .validator((data: EntradaIA) => entradaIASchema.parse(data) as EntradaIA)
  .handler(async ({ data }) => {
    const { responder } = await import('./ia.server');
    return responder(data, process.env['OPENROUTER_API_KEY'], getRequestIP() ?? 'anonimo');
  });
