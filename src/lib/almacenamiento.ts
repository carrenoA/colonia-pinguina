import { maskPII, type TipoDerivacion } from './seguridad';
import type { ModeloId, Uso } from './modelos';
import type { Origen } from './ia';
export type Mensaje = { id: string; rol: 'user' | 'assistant'; texto: string; modelo: ModeloId; fuentes: string[]; regla: string; derivacion: { tipo: TipoDerivacion; motivo: string } | null; origen?: Origen; uso?: Uso | null; ms?: number | null; error?: boolean };
export type Chat = { id: string; titulo: string; mensajes: Mensaje[]; fecha: string };
export type Solicitud = { fecha: string; motivo: string; tipo: TipoDerivacion; resumen: string };
const CLAVE = 'colonia-pinguina:v1';
function leer<T>(key: string, fallback: T): T { try { const raw = localStorage.getItem(key); return raw ? JSON.parse(raw) as T : fallback; } catch { return fallback; } }
function escribir(key: string, value: unknown) { try { localStorage.setItem(key, maskPII(JSON.stringify(value))); return true; } catch { return false; } }
export const almacenamiento = {
 leerChats: () => leer<Chat[]>(CLAVE, []),
 guardarChats: (chats: Chat[]) => escribir(CLAVE, chats),
 borrarHistorial: () => { localStorage.removeItem(CLAVE); localStorage.removeItem(`${CLAVE}:solicitudes`); },
 guardarSolicitud: (solicitud: Solicitud) => escribir(`${CLAVE}:solicitudes`, [...leer<Solicitud[]>(`${CLAVE}:solicitudes`, []), solicitud]),
 leerTema: () => leer<boolean>(`${CLAVE}:oscuro`, false),
 guardarTema: (dark: boolean) => escribir(`${CLAVE}:oscuro`, dark),
};
