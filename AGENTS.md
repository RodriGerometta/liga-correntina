# Liga Correntina

Repo de práctica de SDD. Resultados **inventados**.

## Módulos (independientes, no se integran)

| Carpeta | Stack | Tests | E2E |
|---|---|---|---|
| `react/` | React, TypeScript, Vite, Vitest | `npm test` | `npm run e2e` |
| `node/` | Express, TypeScript, Vitest | `npm test` | `npm run e2e` |
| `dotnet/` | ASP.NET Core 10, xUnit | `dotnet test --filter "Category!=E2E"` | `dotnet test --filter "Category=E2E"` |
| `datos/` | Python, SQL (SQLite), pytest | `python -m pytest -m "not e2e"` | `python -m pytest -m e2e` |

Los comandos se corren dentro de la carpeta del módulo.

## Reglas

- Trabajá **solo en un módulo**. No toques las otras carpetas.
- Si cambia algo que un usuario nota, usá la skill `sdd-mini`.
- Si no cambia el comportamiento (texto, estilo, renombre), hacelo directo.
- Sin spec aprobada no se escribe código. Sin test en rojo tampoco.
- Nunca cambies un test para que pase. Si parece mal, preguntá.
- Cambios chicos: un archivo de código por tarea, más sus tests. El agente tiene 5 minutos.
- Sin dependencias nuevas.
- Sin subagentes, salvo los de `.claude/agents/` (`planificador`, `testeador`, `codeador`) y solo si la persona los pide. Se usan de a uno, en ese orden.
- Estándares de nombres, límites y arquitectura: `docs/estandares/general.md` y el del módulo. Leé solo esos dos.
- No hagas commits: git lo maneja la persona.
- Respondé en español y corto.
