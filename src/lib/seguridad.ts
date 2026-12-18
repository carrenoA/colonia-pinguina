import { buscarConocimiento, normalizar } from './conocimiento-pinguinos';
export type TipoDerivacion = 'sin_informacion' | 'fuera_de_alcance' | 'rescate_o_salud' | 'legal_o_gestion' | 'pedido_del_cliente';
export function maskPII(text: string): string {
 return text.replace(/[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/gi, '[DATO_PERSONAL]')
 .replace(/\b(?:c[eé]dula|cc|documento|identificaci[oó]n)\s*[:#]?\s*[\d. -]{5,}/gi, '[DATO_PERSONAL]')
 .replace(/\+?\d[\d\s().-]{5,}\d/g, '[DATO_PERSONAL]');
}
export function detectarDerivacion(text: string): { tipo: TipoDerivacion; motivo: string } | null {
 const q = normalizar(text);
 if (/\b(herid[oa]s?|lastimad[oa]s?|atrapad[oa]s?|varad[oa]s?|enferm[oa]s?|sangr\w*|salud|veterinari\w*|medic\w*|dosis|tratamiento|rescat\w*|lesion\w*|diagnostic\w*)\b/.test(q)) return { tipo:'rescate_o_salud', motivo:'La salud y el rescate de fauna requieren personal especializado. Contacta a la autoridad ambiental local o a un centro de rescate de fauna. No intentes manipular al animal ni administrarle tratamientos.' };
 if (/\b(mascota|mascotas|legal|ley|permiso|permisos|comprar|vender|comercio|tramite|tramites|tener un pinguino)\b/.test(q)) return { tipo:'legal_o_gestion', motivo:'La tenencia, el comercio y los permisos de fauna silvestre requieren orientación de la autoridad ambiental. Este asistente no ofrece asesoría legal.' };
 if (/\b(persona|humano|humana|asesor|asesora)\b/.test(q)) return { tipo:'pedido_del_cliente', motivo:'Quieres hablar con una persona. Puedes preparar un mensaje y elegir cómo contactarla.' };
 if (/^(hola|buenas|buenos dias|gracias|buenas tardes)[!. ]*$/.test(q)) return null;
 if (buscarConocimiento(q).length) return null;
 if (!/pinguin|antart|kril/.test(q)) return { tipo:'fuera_de_alcance', motivo:'Me especializo en pingüinos. Para otros temas, una persona puede orientarte mejor.' };
 return { tipo:'sin_informacion', motivo:'No tengo información suficiente en mi base local para responder con una fuente. Es mejor consultar con una persona.' };
}
export function respuestaLocal(text: string) {
 const derivacion = detectarDerivacion(text);
 if (derivacion) return { texto: derivacion.tipo === 'fuera_de_alcance' ? 'Mi especialidad son los pingüinos. Podemos hablar de su alimentación, hábitat o conservación. Si prefieres, contacta a una persona.' : 'Para esta pregunta, lo más responsable es orientarte hacia una persona especializada.', entradas: [], derivacion, regla: derivacion.tipo };
 const entradas = buscarConocimiento(text);
 return { texto: entradas[0]?.texto ?? '¡Hola! Soy Colonia Pingüina. ¿Qué te gustaría aprender sobre los pingüinos?', entradas, derivacion: null, regla: entradas.length ? 'Consulta de la base local' : 'Saludo breve' };
}
export function enlacesContacto(resumen: string) {
 const seguro = encodeURIComponent(maskPII(resumen));
 return { correo: `mailto:correo@ejemplo.com?subject=${encodeURIComponent('Consulta · Colonia Pingüina')}&body=${seguro}`, whatsapp: `https://wa.me/573000000000?text=${seguro}` };
}
