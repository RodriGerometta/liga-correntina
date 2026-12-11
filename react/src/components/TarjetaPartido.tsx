import type { Partido } from '../types'
import { resultadoDe } from '../resultado'

type Props = { partido: Partido; local: string; visitante: string }

export function TarjetaPartido({ partido, local, visitante }: Props) {
  const resultado = resultadoDe(partido)
  const marcador =
    partido.golesLocal === null ? 'vs' : `${partido.golesLocal} - ${partido.golesVisitante}`

  return (
    <article>
      <p>{`Fecha ${partido.fecha}`}</p>
      <div role="group" aria-label="Marcador" className="tarjeta-equipos">
        <span>{local}</span>
        <strong>{marcador}</strong>
        <span>{visitante}</span>
      </div>
      {resultado !== 'pendiente' && (
        <p className={resultado === 'empate' ? undefined : 'tarjeta-ganador'}>
          {resultado === 'empate' ? 'Empate' : <>Gana <strong>{resultado === 'local' ? local : visitante}</strong></>}
        </p>
      )}
    </article>
  )
}
