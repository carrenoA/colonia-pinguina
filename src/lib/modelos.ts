export const modelos = [
  { id: 'scaledown/toolcall-fast:free', nombre: 'Toolcall Fast (free) | ScaleDown', desarrollador: 'ScaleDown', corto: 'Toolcall Fast', marca: 'S' },
  { id: 'nvidia/nemotron-3.5-super-vl:free', nombre: 'Nemotron 3.5 Super VL (free)', desarrollador: 'NVIDIA', corto: 'Nemotron 3.5 Super VL', marca: 'N' },
  { id: '~recursive/flint-latest:free', nombre: 'Flint Latest (free) | Recursive', desarrollador: 'Recursive', corto: 'Flint Latest', marca: 'R' },
] as const;
export type ModeloId = typeof modelos[number]['id'];
export function modeloPermitido(id: string): id is ModeloId { return modelos.some(m => m.id === id); }
export function varianteGratuita(precios: { prompt: string | number; completion: string | number } | null) {
  return precios !== null && String(precios.prompt).trim() !== '' && String(precios.completion).trim() !== '' && Number(precios.prompt) === 0 && Number(precios.completion) === 0;
}
export function siguienteModelo(id: ModeloId): ModeloId | null {
  const index = modelos.findIndex(m => m.id === id);
  return modelos[index + 1]?.id ?? null;
}
export type Uso = { entrada: number; salida: number; total: number };
export function calcularCosto(uso: Uso | null, entrada: number | null, salida: number | null): number | 'sin dato' {
  if (!uso || entrada === null || salida === null) return 'sin dato';
  return (uso.entrada * entrada + uso.salida * salida) / 1_000_000;
}
