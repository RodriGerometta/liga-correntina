# Plan: Tarjeta de resultado de un partido

**Módulo:** react
**Spec:** `spec.md`

## Archivo de código
- `src/components/TarjetaPartido.tsx` (nuevo) + `src/components/TarjetaPartido.test.tsx`
- `src/resultado.ts` (nuevo: lógica pura) + `src/resultado.test.ts`
- `src/App.tsx`: arma la lista de tarjetas resolviendo nombres desde `equipos.json`
- `src/estilos.css`: clase `.tarjeta-ganador`

## Enfoque
`resultadoDe(partido)` clasifica el partido (local / visitante / empate / pendiente) sin tocar React. `TarjetaPartido` solo renderiza: fecha, nombres, marcador (`vs` si es `null`) y la etiqueta que devuelva la lógica. `App` mapea `partidos.json` pasando `{ partido, local, visitante }`.

## Estándares que aplican
- `react.md`: componente `TarjetaPartido.tsx` con test al lado; utilidad `resultado.ts`; props `camelCase` (máx. 5); componente ≤ 70 líneas; `strict` sin `any`; `import type`; `key` = `id`; clase CSS kebab-case; buscar por rol/label; accesibilidad: texto, no solo color.
- `general.md`: un test por criterio con su ID; Dado/Cuando/Entonces; lógica pura testeable; sin números mágicos; funciones ≤ 20 líneas.

## Riesgos y casos borde
- `goles: null` → `resultadoDe` devuelve `'pendiente'`; el marcador muestra `vs`.
- JSON inferido por TypeScript: `golesLocal: number | null` ya está en `types.ts`.
- CA-2 cubre 3 resultados → se implementa con `it.each` (una fila por caso).
- Los tests existentes (`ListaEquipos`, `inicio.spec.ts`) deben seguir verdes: solo se agrega debajo.
- Decisión T1: `vite.config.ts` amplió `test.include` a `*.{ts,tsx}` — con solo `.tsx`, `resultado.test.ts` quedaba omitido del runner (tests que no corren sin aviso).
- Post-revisión: `nombreDe` extraído de `App.tsx` a `src/nombres.ts` con su test — cubre el fallback `?? id` y saca lógica del componente (estándar `react.md`).
