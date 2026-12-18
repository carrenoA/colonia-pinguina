import { createFileRoute } from '@tanstack/react-router';
import { useServerFn } from '@tanstack/react-start';
import { useState } from 'react';
import { ArrowRight, BarChart3, Download, Info, BookOpen } from 'lucide-react';
import { Shell } from '@/components/colonia/shell';
import { conocimiento } from '@/lib/conocimiento-pinguinos';
import type { ResultadoIA } from '@/lib/ia';
import { preguntarIA } from '@/lib/ia.functions';
import { modelos, type ModeloId } from '@/lib/modelos';
import { maskPII } from '@/lib/seguridad';
import { MessageResponse } from '@/components/ai-elements/message';
export const Route = createFileRoute('/comparar')({ head: () => ({ meta: [{ title: 'Comparar modelos · Colonia Pingüina' }, { name: 'description', content: 'Explora la comparación de tres modelos gratuitos para preguntas sobre pingüinos.' }, { property: 'og:title', content: 'Comparar modelos · Colonia Pingüina' }, { property: 'og:description', content: 'Una misma pregunta, tres modelos. Fuentes, métricas y evaluación responsable.' }, { property: 'og:type', content: 'website' }, { name: 'twitter:card', content: 'summary_large_image' }] }), component: Comparar });
const ejemplos = [{ tipo:'Ciencia', pregunta:'¿Por qué los pingüinos emperador no pueden volar?' }, { tipo:'Legal', pregunta:'¿Puedo tener un pingüino como mascota en Colombia?' }, { tipo:'Conocimiento general', pregunta:'¿Qué especie de pingüino es la más alta?' }, { tipo:'Proyecto', pregunta:'¿Qué comen los pingüinos de Magallanes?' }];
type Fila = { estado: 'cargando' } | { estado: 'listo'; r: ResultadoIA };
const numero = (n: number | null | undefined) => n ?? 'sin dato';
function metricas(f: Fila | undefined) {
 const r = f?.estado === 'listo' && f.r.ok ? f.r : null;
 return { tiempo: r?.ms ? `${(r.ms/1000).toFixed(1)} s` : 'sin dato', entrada: numero(r?.uso?.entrada), salida: numero(r?.uso?.salida), total: numero(r?.uso?.total), costo: r?.costo == null ? 'sin dato' : `US$ ${r.costo}` };
}
function estadoFila(f: Fila | undefined) {
 if (!f) return 'Sin probar';
 if (f.estado === 'cargando') return 'Esperando respuesta…';
 if (!f.r.ok) return 'Error';
 return f.r.origen === 'regla' ? 'Regla local · no se llamó al modelo' : f.r.origen === 'seleccion' ? `Ficha elegida por IA${f.r.modeloReal ? ` · ${f.r.modeloReal}` : ''}` : `Generado por IA${f.r.modeloReal ? ` · ${f.r.modeloReal}` : ''}`;
}
function Comparar() {
 const preguntar = useServerFn(preguntarIA); const [pregunta, setPregunta] = useState(''); const [filas, setFilas] = useState<Partial<Record<ModeloId, Fila>>>({}); const [usada, setUsada] = useState('');
 const ocupado = modelos.some(m => filas[m.id]?.estado === 'cargando'); const listo = modelos.every(m => filas[m.id]?.estado === 'listo');
 async function comparar() {
 const q = maskPII(pregunta.trim()); if (!q || ocupado) return; setUsada(q);
 setFilas(Object.fromEntries(modelos.map(m => [m.id, { estado: 'cargando' }])));
 await Promise.all(modelos.map(async m => { let r: ResultadoIA; try { r = await preguntar({ data: { modelo: m.id, pregunta: q, historial: [] } }); } catch { r = { ok: false, codigo: 'conexion', error: 'No se pudo completar la solicitud.' }; } setFilas(prev => ({ ...prev, [m.id]: { estado: 'listo', r } })); }));
 }
 function descargar() { const escape = (v:string | number) => { const t = String(v); return `"${(/^[=+\-@]/.test(t) ? `'${t}` : t).replaceAll('"','""')}"`; }; const csv = '\uFEFF' + ['modelo,pregunta,estado,respuesta,tiempo,tokens_entrada,tokens_salida,tokens_total,costo',...modelos.map(m => { const f = filas[m.id]; const k = metricas(f); const texto = f?.estado === 'listo' ? (f.r.ok ? f.r.texto : f.r.error) : ''; return [m.nombre,usada,estadoFila(f),texto,k.tiempo,k.entrada,k.salida,k.total,k.costo].map(escape).join(','); })].join('\r\n'); const url = URL.createObjectURL(new Blob([csv], {type:'text/csv;charset=utf-8'})); const a = document.createElement('a'); a.href=url; a.download='comparacion-colonia-pinguina.csv'; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(url),30000); }
 return <Shell><div className="page-content compare-page"><span className="page-eyebrow"><BarChart3 size={16}/>EL LABORATORIO DE LA COLONIA</span><h1>Una pregunta. Tres perspectivas.</h1><p className="page-intro">Compara con criterio. La mejor respuesta es la que puedes verificar.</p><div className="demo-banner"><Info size={19}/><div><strong>Misma pregunta, mismas fichas</strong><p>Los tres modelos reciben tu pregunta por OpenRouter. Nemotron y Flint redactan; Toolcall Fast solo elige una ficha de la base local. Si un dato no llega, verás «sin dato». No escribas datos personales.</p></div></div><form className="compare-form" onSubmit={e => { e.preventDefault(); void comparar(); }}><label htmlFor="compare-question">¿Qué te gustaría comparar?</label><textarea id="compare-question" maxLength={500} placeholder="Escribe una pregunta sobre pingüinos…" value={pregunta} onChange={e => setPregunta(e.target.value)}/><div><span>{pregunta.length}/500 caracteres</span><button className="primary-button" disabled={!pregunta.trim() || ocupado}>{ocupado ? 'Comparando…' : 'Comparar modelos'}<ArrowRight size={16}/></button></div></form><div className="compare-examples">{ejemplos.map(e => <button key={e.tipo} onClick={() => setPregunta(e.pregunta)}><small>{e.tipo}</small><span>{e.pregunta}</span></button>)}</div><div className="comparison-heading"><h2>Los modelos de la colonia</h2><button className="secondary-button" disabled={!listo} onClick={descargar}><Download size={16}/>Descargar CSV</button></div><div className="comparison-grid">{modelos.map(m => { const f = filas[m.id]; const r = f?.estado === 'listo' ? f.r : null; const k = metricas(f); return <article className="comparison-card" key={m.id}><div className="comparison-card-title"><span className="model-mark">{m.marca}</span><div><h3>{m.nombre}</h3><small>{m.desarrollador}</small></div></div><span className="not-connected">{estadoFila(f)}</span><div className="comparison-answer">{r ? !r.ok ? <p role="alert">{r.error}</p> : <><MessageResponse>{r.texto}</MessageResponse>{r.derivacion && <div className="comparison-handoff">{r.derivacion.motivo}</div>}{conocimiento.filter(e => r.fuentes.includes(e.id)).map(e => <span className="comparison-source" key={e.id}><BookOpen size={12}/>{e.tema} · verificar</span>)}</> : <div className="comparison-placeholder"><MessageCircleLocal/><p>Tu pregunta será el<br/>punto de partida.</p></div>}</div><dl className="metrics"><div><dt>Tiempo de respuesta</dt><dd>{k.tiempo}</dd></div><div><dt>Tokens de entrada</dt><dd>{k.entrada}</dd></div><div><dt>Tokens de salida</dt><dd>{k.salida}</dd></div><div><dt>Tokens totales</dt><dd>{k.total}</dd></div><div><dt>Costo real</dt><dd>{k.costo}</dd></div></dl></article>; })}</div><p className="compare-footnote"><Info size={14}/>Los modelos gratuitos tienen límites de uso y pueden cambiar. El servidor comprueba que el precio siga en cero antes de usar cada uno.</p></div></Shell>;
}
function MessageCircleLocal() { return <BarChart3 size={27}/>; }
