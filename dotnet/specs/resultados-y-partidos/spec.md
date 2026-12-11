# Cargar resultado y consultar partidos de un equipo

**Módulo:** dotnet
**Estado:** implementada

## Problema
La API solo lista equipos: no se puede cargar el resultado de un partido ni consultar los partidos de un equipo.

## Decisiones
- Código en `Endpoints/PartidosEndpoints.cs` + 1 línea de registro en `Program.cs` (gana el estándar sobre el README).
- `POST /partidos`: equipo inexistente → 404; goles negativos o fecha ≤ 0 → 400; id duplicado → 409; válido → 201 con el partido en el cuerpo.
- `GET /equipos/{id}/partidos`: todos los partidos del equipo (local o visitante), incluidos sin jugar (`goles: null`), en orden de inserción; equipo inexistente → 404 con `{"error": ...}`; sin partidos → 200 con `[]`.
- 1 solo E2E combinado (POST + GET), como pide el README del módulo.

## Historias de usuario

| ID | Como | Quiero | Para |
|---|---|---|---|
| HU-1 | Organizador de la liga | cargar el resultado de un partido | que quede registrado en la API |
| HU-2 | Hincha de un equipo | ver los partidos de un equipo | seguir su campaña |

## Criterios de aceptación

| ID | Historia | Dado | Cuando | Entonces |
|---|---|---|---|---|
| CA-1 | HU-1 | un partido con equipos existentes y goles válidos | hago `POST /partidos` | 201 y el cuerpo es el partido enviado |
| CA-2 | HU-1 | un `POST` con equipo inexistente (→404), goles negativos o fecha ≤ 0 (→400), id duplicado (→409) | hago `POST /partidos` | recibo el código de error que corresponde |
| CA-3 | HU-2 | un equipo existente con partidos | hago `GET /equipos/{id}/partidos` | 200 con solo los partidos de ese equipo, en orden de inserción |
| CA-4 | HU-2 | un equipo inexistente | hago `GET /equipos/{id}/partidos` | 404 con `{"error": ...}` |

## Fuera de alcance
- Modificar o mover los endpoints existentes (`GET /equipos`).
- Persistencia en disco o base de datos (la lista en memoria ya existe).
- Validar que local ≠ visitante.
