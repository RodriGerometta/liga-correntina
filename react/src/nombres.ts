import type { Equipo } from './types'

export function nombreDe(equipos: Equipo[], id: string) {
  return equipos.find((equipo) => equipo.id === id)?.nombre ?? id
}
