# Tarjeta de resultado de un partido

**Módulo:** react
**Estado:** implementada

## Problema
La portada solo lista los equipos: no se ven los partidos ni quién ganó cada uno.

## Decisiones
- `src/components/TarjetaPartido.tsx` recibe `{ partido, local, visitante }`; los nombres los resuelve `App` desde `equipos.json`.
- Etiqueta de texto `Gana {equipo}` / `Empate` + clase CSS `tarjeta-ganador` para el color (estándar de Accesibilidad: texto, no solo color).
- Partidos sin jugar (goles `null`): se muestran con marcador `vs` y sin etiqueta de resultado.
- Todos los partidos, en el orden del JSON (fecha 1 → 3).
- Lógica pura en `src/resultado.ts`: `resultadoDe(partido)` → `'local' | 'visitante' | 'empate' | 'pendiente'`, con su test al lado.
- 1 E2E principal en `e2e/tarjetas.spec.ts` (según `general.md`: "uno solo por tarea").
- Supuesto: la clase `tarjeta-ganador` solo cuando hay ganador; en empate va solo el texto.
- Feedback de T3 (prueba humana): nombres y marcador separados con la clase `.tarjeta-equipos` (flex + gap); en la etiqueta, el nombre del ganador va en negrita (`<strong>`).

## Historias de usuario

| ID | Como | Quiero | Para |
|---|---|---|---|
| HU-1 | Espectador | ver cada partido en una tarjeta con sus datos | seguir los resultados de la fecha |
| HU-2 | Espectador | que se note quién ganó | saber el resultado de un vistazo |

## Criterios de aceptación

| ID | Historia | Dado | Cuando | Entonces |
|---|---|---|---|---|
| CA-1 | HU-1 | un partido jugado | se renderiza la tarjeta | muestra fecha, nombres de equipos y marcador |
| CA-2 | HU-2 | un partido con ganador local, ganador visitante o empate | se renderiza la tarjeta | muestra `Gana {equipo}` o `Empate` según el marcador |
| CA-3 | HU-2 | un partido jugado con ganador | se renderiza la tarjeta | la etiqueta tiene la clase `tarjeta-ganador` |
| CA-4 | HU-1 | un partido sin jugar (`goles: null`) | se renderiza la tarjeta | muestra `vs` y sin etiqueta de resultado |

## Fuera de alcance
- Filtrar por fecha, equipo o cualquier control de navegación.
- Modificar `ListaEquipos`, `inicio.spec.ts` o los JSON de datos.
- Persistencia, fetch o librerías nuevas (estilos: CSS puro).
