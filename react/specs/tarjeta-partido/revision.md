# Revisión: tarjeta-partido (react)

Contraste contra `spec.md`, `plan.md`, `tasks.md`, `docs/estandares/general.md` y `docs/estandares/react.md`. Batería: 11/11 unitarios + 2/2 E2E + `tsc --noEmit` sin errores.

- **HU-1** ✅ — probada por `e2e/tarjetas.spec.ts` (12 tarjetas) junto con CA-1 y CA-4.
- **HU-2** ✅ — probada por el mismo E2E (`Gana Camba Cuá FC` visible) junto con CA-2 y CA-3.
- **CA-1** ✅ `CA1_muestra_fecha_nombres_y_marcador` · **CA-2** ✅ `CA2_muestra_el_resultado_correcto` (3 casos: local / visitante / empate) · **CA-3** ✅ `CA3_marca_la_etiqueta_del_ganador_con_la_clase` · **CA-4** ✅ `CA4_muestra_vs_sin_etiqueta_cuando_no_se_jugo`.
- **T3** ✅ — OK de la persona, con una ronda de feedback (espacios y negrita, documentado en la spec) y **antes** de escribir el E2E.
- **tasks.md** — T1-T5 marcadas y coinciden con lo hecho; nota menor: T4 pide "una prueba por historia" y hay 1 E2E combinado (decisión de la spec, acorde a `general.md`: "uno solo por tarea").
- **Casos borde (corregido y re-verificado)** — se agregaron `empate_no_lleva_la_clase_de_ganador`, goles mixtos (uno `null`) → `pendiente`, y `nombreDe` se extrajo a `src/nombres.ts` con test del fallback `?? id` (saca lógica del componente, según `react.md`). Batería re-corrida: 15/15 + `tsc` limpio.
- **Código solo para pasar tests** — ninguno. **Fuera de alcance** — ninguno (`ListaEquipos`, `inicio.spec.ts` y los JSON intactos); `vite.config.ts` amplió el `include` de tests, fuera de la lista del plan pero documentado en Riesgos.
- **Estándares** — cumplidos: componente 26/70 líneas, props 3/5, `import type`, `key` = `id`, clases CSS kebab-case, búsqueda por rol/label, resultado en texto (accesibilidad), sin dependencias nuevas.
