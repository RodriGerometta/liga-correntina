import { describe, expect, it } from 'vitest'
import { nombreDe } from './nombres'
import type { Equipo } from './types'

const equipos: Equipo[] = [{ id: 'river', nombre: 'River Plate' }]

describe('nombreDe', () => {
  it('devuelve el nombre del equipo', () => {
    expect(nombreDe(equipos, 'river')).toBe('River Plate')
  })

  it('devuelve el id si el equipo no existe', () => {
    expect(nombreDe(equipos, 'no-existe')).toBe('no-existe')
  })
})
