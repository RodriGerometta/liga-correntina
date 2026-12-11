import { describe, expect, it } from 'vitest'
import { resultadoDe } from './resultado'
import type { Partido } from './types'

const partido: Partido = {
  id: 1,
  fecha: 1,
  local: 'camba-cua',
  visitante: 'river',
  golesLocal: 2,
  golesVisitante: 1,
}

describe('resultadoDe', () => {
  it('devuelve local cuando gana el local', () => {
    expect(resultadoDe(partido)).toBe('local')
  })

  it('devuelve visitante cuando gana el visitante', () => {
    expect(resultadoDe({ ...partido, golesLocal: 0, golesVisitante: 1 })).toBe('visitante')
  })

  it('devuelve empate con goles iguales', () => {
    expect(resultadoDe({ ...partido, golesLocal: 1, golesVisitante: 1 })).toBe('empate')
  })

  it('devuelve pendiente cuando los goles son null', () => {
    expect(resultadoDe({ ...partido, golesLocal: null, golesVisitante: null })).toBe('pendiente')
  })

  it('devuelve pendiente con goles mixtos', () => {
    expect(resultadoDe({ ...partido, golesLocal: null, golesVisitante: 2 })).toBe('pendiente')
  })
})
