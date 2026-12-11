# .NET: resultados y partidos

**Pedido:** "Quiero cargar resultados y consultar los partidos de un equipo."

## Los 2 endpoints

| Endpoint | Para qué |
|---|---|
| `POST /partidos` | Cargar el resultado de un partido |
| `GET /equipos/{id}/partidos` | Ver los partidos de un equipo |

Forma de un partido:

```json
{ "id": 1, "fecha": 1, "local": "camba-cua", "visitante": "river", "golesLocal": 2, "golesVisitante": 1 }
```

Los datos se guardan en memoria.

- Dónde: los dos endpoints en `src/Liga.Api/Program.cs`.
- Ejemplo a seguir: `GET /equipos` y `tests/Liga.Api.Tests/EquiposTests.cs`.
- E2E: un test con `[Trait("Category", "E2E")]`. Una sola prueba: cargar un resultado y verlo al consultar el equipo.

El pedido está incompleto a propósito: descubrí qué falta decidir.

Probar a mano: `dotnet run --project src/Liga.Api` (puerto 5080)

## Implementado: resultados y partidos (spec: `specs/resultados-y-partidos/`)

- `POST /partidos` → `201` con el partido; `404` si no existe el equipo, `400` si hay goles negativos o fecha ≤ 0, `409` si el id ya existe.
- `GET /equipos/{id}/partidos` → `200` con los partidos del equipo (local o visitante) en orden de inserción; `404` con `{"error": ...}` si no existe el equipo.
- Código en `src/Liga.Api/Endpoints/PartidosEndpoints.cs` + DTO `SolicitudCargarPartido.cs` (1 línea de registro en `Program.cs`).
- Probar: `dotnet test --filter "Category!=E2E"` (unitarios) y `dotnet test --filter "Category=E2E"` (E2E).
