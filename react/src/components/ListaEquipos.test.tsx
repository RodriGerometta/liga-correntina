import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { ListaEquipos } from './ListaEquipos'

describe('ListaEquipos', () => {
  it('muestra el nombre de cada equipo', () => {
    render(<ListaEquipos equipos={[{ id: 'mandiyu', nombre: 'Deportivo Mandiyú' }]} />)

    expect(screen.getByText('Deportivo Mandiyú')).toBeInTheDocument()
  })
})
