import { render, screen, within } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { TarjetaPartido } from './TarjetaPartido'
import type { Partido } from '../types'

const partido: Partido = {
  id: 1,
  fecha: 1,
  local: 'camba-cua',
  visitante: 'river',
  golesLocal: 2,
  golesVisitante: 1,
}

const local = 'Camba Cuá FC'
const visitante = 'River Plate'

describe('TarjetaPartido', () => {
  it('CA1_muestra_fecha_nombres_y_marcador', () => {
    render(<TarjetaPartido partido={partido} local={local} visitante={visitante} />)

    expect(screen.getByText('Fecha 1')).toBeInTheDocument()
    const grupo = screen.getByRole('group', { name: 'Marcador' })
    expect(within(grupo).getByText(local)).toBeInTheDocument()
    expect(within(grupo).getByText('2 - 1')).toBeInTheDocument()
    expect(within(grupo).getByText(visitante)).toBeInTheDocument()
  })

  it.each([
    { golesLocal: 2, golesVisitante: 1, esperado: 'Gana Camba Cuá FC' },
    { golesLocal: 0, golesVisitante: 3, esperado: 'Gana River Plate' },
    { golesLocal: 1, golesVisitante: 1, esperado: 'Empate' },
  ])('CA2_muestra_el_resultado_correcto: $esperado', ({ golesLocal, golesVisitante, esperado }) => {
    render(
      <TarjetaPartido
        partido={{ ...partido, golesLocal, golesVisitante }}
        local={local}
        visitante={visitante}
      />,
    )

    expect(screen.getByText(/Gana|Empate/)).toHaveTextContent(esperado)
  })

  it('CA3_marca_la_etiqueta_del_ganador_con_la_clase', () => {
    render(<TarjetaPartido partido={partido} local={local} visitante={visitante} />)

    expect(screen.getByText(/Gana/)).toHaveClass('tarjeta-ganador')
  })

  it('CA4_muestra_vs_sin_etiqueta_cuando_no_se_jugo', () => {
    const pendiente: Partido = { ...partido, golesLocal: null, golesVisitante: null }

    render(<TarjetaPartido partido={pendiente} local={local} visitante={visitante} />)

    expect(screen.getByText('vs')).toBeInTheDocument()
    expect(screen.queryByText(/Gana |Empate/)).not.toBeInTheDocument()
  })

  it('empate_no_lleva_la_clase_de_ganador', () => {
    render(
      <TarjetaPartido
        partido={{ ...partido, golesLocal: 1, golesVisitante: 1 }}
        local={local}
        visitante={visitante}
      />,
    )

    expect(screen.getByText('Empate')).not.toHaveClass('tarjeta-ganador')
  })
})
