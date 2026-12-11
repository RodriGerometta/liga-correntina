import type { Partido } from './types'

export function resultadoDe(partido: Partido) {
  if (partido.golesLocal === null || partido.golesVisitante === null) return 'pendiente'
  if (partido.golesLocal > partido.golesVisitante) return 'local'
  if (partido.golesLocal < partido.golesVisitante) return 'visitante'
  return 'empate'
}
