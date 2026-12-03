import type { Equipo } from '../types'

export function ListaEquipos({ equipos }: { equipos: Equipo[] }) {
  return (
    <ul aria-label="Equipos">
      {equipos.map((equipo) => (
        <li key={equipo.id}>{equipo.nombre}</li>
      ))}
    </ul>
  )
}
