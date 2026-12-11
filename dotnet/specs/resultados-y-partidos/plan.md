# Plan: Cargar resultado y consultar partidos de un equipo

**Módulo:** dotnet
**Spec:** `spec.md`

## Archivo de código
- `src/Liga.Api/Endpoints/PartidosEndpoints.cs` (nuevo: `MapPartidos`)
- `src/Liga.Api/SolicitudCargarPartido.cs` (nuevo: DTO que exige el estándar)
- `src/Liga.Api/Program.cs`: solo 1 línea, `app.MapPartidos(equipos, partidos);`
- Tests: `tests/Liga.Api.Tests/PartidosEndpointsTests.cs`

## Enfoque
`MapPartidos(equipos, partidos)` agrega `POST /partidos` (binda `SolicitudCargarPartido`, valida según la spec y agrega a la lista en memoria) y `GET /equipos/{id}/partidos` (filtra por equipo). Las validaciones viven en helpers privados para respetar el límite de 20 líneas por endpoint.

## Estándares que aplican
- `dotnet.md`: DTO `SolicitudCargarPartido`; clase de tests `PartidosEndpointsTests`; métodos `CA1_...`; endpoint ≤ 20 líneas; un archivo por recurso en `Endpoints/`; respuestas 201/404/400/409/200.
- `general.md`: un test por criterio con su ID; Dado/Cuando/Entonces; sin números mágicos (constante con nombre); funciones ≤ 20 líneas; dominio en español.

## Riesgos y casos borde
- `POST` sin body o mal formado → 400 (lo falla el binding).
- `GET` de equipo existente sin partidos → 200 `[]` (definido en el estándar).
- CA-2 agrupa 4 casos de error → se implementa como `[Theory]` con `InlineData`, un caso por fila.
