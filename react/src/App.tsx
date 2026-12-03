import { ListaEquipos } from './components/ListaEquipos'
import equipos from './data/equipos.json'

export function App() {
  return (
    <main>
      <h1>Liga Correntina</h1>
      <ListaEquipos equipos={equipos} />
    </main>
  )
}
