import { readFileSync, writeFileSync } from 'node:fs';
import { expect, it } from 'vitest';
import type { ResultadoIA } from '@/lib/ia';
import { responder } from '@/lib/ia.server';
import { calcularCosto, modelos, type ModeloId } from '@/lib/modelos';

const ARCHIVO = process.env['BITACORA'] ?? 'BITACORA.md';
const PREGUNTAS = [
  '¿Por qué los pingüinos emperador no pueden volar?',
  '¿Puedo tener un pingüino como mascota en Colombia?',
  '¿Qué especie de pingüino es la más alta?',
  '¿Qué comen los pingüinos de Magallanes?',
];
// Precio de la variante paga en US$ por millón de tokens. null = no publicado.
const TARIFA: Record<ModeloId, { entrada: number; salida: number } | null> = {
  'scaledown/toolcall-fast:free': null,
  'nvidia/nemotron-3.5-super-vl:free': { entrada: 0.06, salida: 0.35 },
  '~recursive/flint-latest:free': null,
};
const celda = (t: string) => t.replace(/\s+/g, ' ').replaceAll('|', '\\|').trim();
const resumen = (t: string) => { const c = celda(t); return c.length > 160 ? `${c.slice(0, 157)}…` : c; };
const promedio = (n: number[]) => n.length ? Math.round(n.reduce((a, b) => a + b, 0) / n.length) : null;
const dato = (v: string | number | null) => v ?? 'sin dato';
const esperar = (ms: number) => new Promise(r => setTimeout(r, ms));

function reemplazar(doc: string, seccion: string, contenido: string) {
  const a = `<!-- ${seccion}:INICIO -->`, b = `<!-- ${seccion}:FIN -->`;
  const i = doc.indexOf(a), j = doc.indexOf(b);
  if (i < 0 || j < i) throw new Error(`Falta la sección ${seccion} en ${ARCHIVO}`);
  return `${doc.slice(0, i + a.length)}\n${contenido}\n${doc.slice(j)}`;
}

it('evalúa los tres modelos y anota la bitácora', async () => {
  const clave = process.env['OPENROUTER_API_KEY'];
  if (!clave || clave.startsWith('pega_aqui')) throw new Error('Pon tu clave real en el archivo .env antes de evaluar.');
  const filas: { pregunta: string; modelo: typeof modelos[number]; r: ResultadoIA }[] = [];
  for (const pregunta of PREGUNTAS) for (const modelo of modelos) {
    console.log(`${modelo.corto} · ${pregunta}`);
    let r = await responder({ modelo: modelo.id, pregunta, historial: [] }, clave, 'evaluacion');
    if (!r.ok && r.codigo === 'clave_rechazada') throw new Error(`${r.error} No se modificó la bitácora.`);
    if (!r.ok && (r.codigo === 'limite' || r.codigo === 'conexion')) { await esperar(20_000); r = await responder({ modelo: modelo.id, pregunta, historial: [] }, clave, 'evaluacion'); }
    filas.push({ pregunta, modelo, r });
    if (!r.ok || r.origen !== 'regla') await esperar(3_500);
  }
  const fecha = new Date().toLocaleString('es-CO', { timeZone: 'America/Bogota', dateStyle: 'medium', timeStyle: 'short' });

  const pruebas = [`Ejecutadas con \`npm run evaluar\` el ${fecha} (hora de Colombia).`, '', '| Pregunta | Modelo | Resumen de respuesta | Error | Afirmación dudosa | Fuente pendiente | Tiempo | Uso recibido |', '| --- | --- | --- | --- | --- | --- | --- | --- |',
    ...filas.map(({ pregunta, modelo, r }) => r.ok
      ? `| ${pregunta} | ${modelo.corto} | ${r.origen === 'regla' ? `Regla local, sin llamar al modelo: ${resumen(r.texto)}` : r.origen === 'seleccion' ? `Ficha elegida: ${r.fuentes[0] ?? 'ninguna, derivó'}` : resumen(r.texto)} | Ninguno | Por revisar | ${r.fuentes.length ? 'Sí, por verificar' : 'No aplica'} | ${r.ms ? `${(r.ms / 1000).toFixed(1)} s` : 'no aplica'} | ${r.uso ? `${r.uso.entrada} + ${r.uso.salida} = ${r.uso.total}` : r.origen === 'regla' ? 'no aplica' : 'sin dato'} |`
      : `| ${pregunta} | ${modelo.corto} | Sin respuesta | ${celda(r.error)} | No aplica | No aplica | sin dato | sin dato |`),
    '', '**Respuestas completas**', '',
    ...filas.filter(f => f.r.ok && f.r.origen !== 'regla').flatMap(({ pregunta, modelo, r }) => r.ok ? [`- **${modelo.corto}** (\`${r.modeloReal ?? 'modelo no informado'}\`) · ${pregunta}`, `  > ${celda(r.texto)}`] : []),
  ].join('\n');

  const tokens = ['| Modelo | Respuestas medidas | Promedio entrada | Promedio salida | Promedio total | Tiempo promedio | Costo real | Variante paga y tarifa | Costo de referencia promedio |', '| --- | --- | --- | --- | --- | --- | --- | --- | --- |',
    ...modelos.map(m => {
      const oks = filas.flatMap(f => f.modelo.id === m.id && f.r.ok && f.r.origen !== 'regla' ? [f.r] : []);
      const usos = oks.flatMap(r => r.uso ? [r.uso] : []);
      const e = promedio(usos.map(u => u.entrada)), s = promedio(usos.map(u => u.salida)), t = promedio(usos.map(u => u.total));
      const ms = promedio(oks.flatMap(r => r.ms ? [r.ms] : []));
      const costos = oks.flatMap(r => r.costo === null ? [] : [r.costo]);
      const tarifa = TARIFA[m.id];
      const referencia = e !== null && s !== null && t !== null && tarifa ? calcularCosto({ entrada: e, salida: s, total: t }, tarifa.entrada, tarifa.salida) : 'sin dato';
      return `| ${m.corto} | ${oks.length} | ${dato(e)} | ${dato(s)} | ${dato(t)} | ${ms === null ? 'sin dato' : `${(ms / 1000).toFixed(1)} s`} | ${costos.length ? `US$ ${costos.reduce((a, b) => a + b, 0)}` : 'sin dato'} | ${tarifa ? `US$ ${tarifa.entrada} / ${tarifa.salida} por millón` : 'sin dato'} | ${typeof referencia === 'number' ? `US$ ${referencia.toFixed(7)}` : referencia} |`;
    })].join('\n');

  let doc = readFileSync(ARCHIVO, 'utf8');
  doc = reemplazar(doc, 'TOKENS', tokens);
  doc = reemplazar(doc, 'PRUEBAS', pruebas);
  writeFileSync(ARCHIVO, doc);
  const errores = filas.filter(f => !f.r.ok).length;
  console.log(`\n${ARCHIVO} actualizada: ${filas.length - errores} pruebas con respuesta y ${errores} con error.`);
  expect(filas.length).toBe(PREGUNTAS.length * modelos.length);
});
