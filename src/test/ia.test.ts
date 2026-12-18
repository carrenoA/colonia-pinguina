import { afterEach, describe, expect, it, vi } from 'vitest';
import { entradaIASchema } from '@/lib/ia';
import { limpiarRespuesta, responder } from '@/lib/ia.server';
import { modelos, type ModeloId } from '@/lib/modelos';

const NEMOTRON: ModeloId = 'nvidia/nemotron-3.5-super-vl:free';
const TOOLCALL: ModeloId = 'scaledown/toolcall-fast:free';
const FLINT: ModeloId = '~recursive/flint-latest:free';
type Opciones = { precio?: string; estado?: number; mensaje?: unknown };
let cliente = 0;

function simular({ precio = '0', estado = 200, mensaje = { content: 'Comen peces.' } }: Opciones = {}) {
  const cuerpos: any[] = [];
  vi.stubGlobal('fetch', vi.fn(async (url: string, init?: RequestInit) => {
    if (url.includes('/model/')) return Response.json({ data: { id: url.split('/model/')[1], pricing: { prompt: precio, completion: precio } } });
    cuerpos.push(JSON.parse(String(init?.body)));
    return Response.json({ model: 'real', choices: [{ finish_reason: 'stop', message: mensaje }], usage: { prompt_tokens: 100, completion_tokens: 20, total_tokens: 120, cost: 0 } }, { status: estado });
  }));
  return cuerpos;
}
const pedir = (modelo: ModeloId, pregunta: string, historial: { rol: 'user' | 'assistant'; texto: string }[] = [], clave: string | undefined = 'prueba') => responder({ modelo, pregunta, historial }, clave, `c${cliente++}`);
afterEach(() => { vi.unstubAllGlobals(); vi.restoreAllMocks(); });

describe('reglas antes del modelo', () => {
  it.each(['Encontré un pingüino herido', '¿Puedo tener un pingüino como mascota en Colombia?', 'Hablar con una persona', '¿Quién ganó el mundial?', 'hola'])('resuelve «%s» sin llamar a un modelo', async pregunta => {
    simular();
    const r = await pedir(NEMOTRON, pregunta);
    expect(r).toMatchObject({ ok: true, origen: 'regla', uso: null });
    expect(fetch).not.toHaveBeenCalled();
  });
});

// Va primero entre las llamadas: un precio ya verificado queda en memoria diez minutos.
describe('precio', () => {
  it('no usa un modelo que deje de ser gratuito', async () => {
    const cuerpos = simular({ precio: '0.01' });
    expect(await pedir(NEMOTRON, '¿Qué comen los pingüinos?')).toMatchObject({ ok: false, codigo: 'no_disponible' });
    expect(cuerpos).toHaveLength(0);
  });
});

describe('llamadas al modelo', () => {
  it('redacta con las fichas y devuelve el uso real', async () => {
    const cuerpos = simular();
    const r = await pedir(NEMOTRON, '¿Qué comen los pingüinos?');
    expect(r).toMatchObject({ ok: true, origen: 'modelo', texto: 'Comen peces.', uso: { entrada: 100, salida: 20, total: 120 }, costo: 0 });
    expect(cuerpos[0].model).toBe(NEMOTRON);
    expect(cuerpos[0].messages[0].content).toContain('Los pingüinos son carnívoros');
  });
  it('no intenta apagar el razonamiento obligatorio de Flint', async () => {
    const cuerpos = simular();
    await pedir(FLINT, '¿Qué comen los pingüinos?');
    expect(cuerpos[0].reasoning).toEqual({ exclude: true });
  });
  it('usa Toolcall Fast para elegir una ficha', async () => {
    const cuerpos = simular({ mensaje: { content: null, tool_calls: [{ function: { name: 'buscar_conocimiento', arguments: '{"id":"altura"}' } }] } });
    const r = await pedir(TOOLCALL, '¿Qué especie de pingüino es la más alta?');
    expect(r).toMatchObject({ ok: true, origen: 'seleccion', fuentes: ['altura'] });
    expect(cuerpos[0].tool_choice).toBe('required');
  });
  it.each([[{ name: 'buscar_conocimiento', arguments: '{"id":"inventada"}' }], [{ name: 'buscar_conocimiento', arguments: '{roto' }], [undefined]])('rechaza una herramienta inválida', async funcion => {
    simular({ mensaje: { content: null, tool_calls: funcion ? [{ function: funcion }] : [] } });
    expect(await pedir(TOOLCALL, '¿Qué comen los pingüinos?')).toMatchObject({ ok: false, codigo: 'respuesta_invalida' });
  });
  it('oculta datos personales en la pregunta y en el historial', async () => {
    const cuerpos = simular();
    await pedir(NEMOTRON, '¿Qué comen los pingüinos? Escríbeme a ana@correo.com', [{ rol: 'user', texto: 'Mi número es 301 555 8899' }, { rol: 'assistant', texto: 'Hola' }]);
    expect(JSON.stringify(cuerpos)).not.toMatch(/ana@correo\.com|301 555 8899/);
  });
  it('entiende una pregunta que continúa la anterior', async () => {
    const cuerpos = simular();
    const r = await pedir(NEMOTRON, '¿Y por qué?', [{ rol: 'user', texto: '¿Los pingüinos pueden volar?' }, { rol: 'assistant', texto: 'No.' }]);
    expect(r).toMatchObject({ ok: true, origen: 'modelo' });
    expect(cuerpos[0].messages[0].content).toContain('natación');
  });
});

describe('errores', () => {
  it('avisa si falta la clave', async () => { simular(); expect(await pedir(NEMOTRON, '¿Qué comen los pingüinos?', [], '')).toMatchObject({ ok: false, codigo: 'sin_clave' }); });
  it.each([[401, 'clave_rechazada'], [429, 'limite'], [404, 'no_disponible'], [504, 'tiempo'], [500, 'conexion']])('traduce el estado %i', async (estado, codigo) => {
    vi.spyOn(console, 'error').mockImplementation(() => {});
    simular({ estado: estado as number });
    expect(await pedir(NEMOTRON, '¿Qué comen los pingüinos?')).toMatchObject({ ok: false, codigo });
  });
  it('rechaza respuestas vacías', async () => { simular({ mensaje: { content: '' } }); expect(await pedir(NEMOTRON, '¿Qué comen los pingüinos?')).toMatchObject({ ok: false, codigo: 'respuesta_invalida' }); });
  it('limita las solicitudes por cliente', async () => {
    simular();
    const una = () => responder({ modelo: NEMOTRON, pregunta: '¿Qué comen los pingüinos?', historial: [] }, 'prueba', 'insistente');
    for (let i = 0; i < 30; i++) expect((await una()).ok).toBe(true);
    expect(await una()).toMatchObject({ ok: false, codigo: 'limite' });
  });
});

describe('validación', () => {
  it('solo acepta los tres modelos', () => {
    for (const m of modelos) expect(entradaIASchema.safeParse({ modelo: m.id, pregunta: 'x', historial: [] }).success).toBe(true);
    expect(entradaIASchema.safeParse({ modelo: 'openai/otro', pregunta: 'x', historial: [] }).success).toBe(false);
  });
  it('quita enlaces e imágenes del texto del modelo', () => {
    expect(limpiarRespuesta('Mira [esto](https://x.co) ![i](https://y.co/p.png) https://z.co')).toBe('Mira esto  [enlace omitido]');
  });
});
