export type Equipo = { id: string; nombre: string }

export type Partido = {
  id: number
  fecha: number
  local: string
  visitante: string
  golesLocal: number | null
  golesVisitante: number | null
}
