# Revisión general — Liga Correntina

Agente revisor con contexto limpio, contra las specs de cada tarea y los estándares (`docs/estandares/general.md` + el del módulo). El detalle de cada tarea está también en `dotnet/specs/resultados-y-partidos/revision.md` y `react/specs/tarjeta-partido/revision.md`.

## dotnet: resultados-y-partidos

- **HU-1** ✅ — probada por `E2E_carga_un_resultado_y_lo_ve_al_consultar_el_equipo` (parte POST).
- **HU-2** ✅ — probada por el mismo E2E combinado (parte GET), decisión registrada en la spec.
- **CA-1** ✅ `CA1_devuelve_201_con_el_partido_enviado` · **CA-2** ✅ `CA2_rechaza_un_post_invalido` (4 casos) · **CA-3** ✅ `CA3_devuelve_los_partidos_del_equipo_en_orden_de_insercion` · **CA-4** ✅ `CA4_devuelve_404_con_error_si_no_existe_el_equipo`.
- **T3** ✅ — marcada tras el OK de la persona y antes de escribir el E2E.
- **Hallazgo corregido y re-verificado** — CA1 y CA3 compartían estado en memoria y pasaban solo por el orden de ejecución; se independizaron los datos de CA1. 10/10 en verde.
- **Casos borde sin test** — `POST` con body mal formado (400 del binding) y `GET` de equipo existente sin partidos → `200 []`.
- **Estándares** — cumplidos: DTO `SolicitudCargarPartido`, clase `PartidosEndpointsTests`, endpoints ≤ 20 líneas, `Program.cs` solo registra, respuestas 201/404/400/409/200, sin dependencias nuevas.

## react: tarjeta-partido

- **HU-1** ✅ — probada por `e2e/tarjetas.spec.ts` (12 tarjetas) junto con CA-1 y CA-4.
- **HU-2** ✅ — probada por el mismo E2E (`Gana Camba Cuá FC` visible) junto con CA-2 y CA-3.
- **CA-1** ✅ `CA1_muestra_fecha_nombres_y_marcador` · **CA-2** ✅ `CA2_muestra_el_resultado_correcto` (3 casos) · **CA-3** ✅ `CA3_marca_la_etiqueta_del_ganador_con_la_clase` · **CA-4** ✅ `CA4_muestra_vs_sin_etiqueta_cuando_no_se_jugo`.
- **T3** ✅ — OK de la persona, con una ronda de feedback (espacios y negrita, documentado en la spec) y **antes** de escribir el E2E.
- **Hallazgos corregidos y re-verificados** — casos borde cerrados: empate sin clase, goles mixtos, fallback de `nombreDe` (extraído a `src/nombres.ts` con test). 15/15 + `tsc` limpio.
- **Estándares** — cumplidos: componente 26/70 líneas, props 3/5, `import type`, `key` = `id`, clases kebab-case, búsqueda por rol/label, resultado en texto (accesibilidad), sin dependencias nuevas.

## Comentarios para la clase

- Lo que más me cambió la cabeza fue **escribir el test antes que el código**: ver los tests caer en rojo *por la razón correcta* (falta la funcionalidad) y después pasar en verde da una confianza que "codear y rezar" no me daba.
- **La prueba humana (T3) es insustituible.** Los tests no vieron que los nombres estaban pegados al marcador ni que el ganador pedía negrita — eso lo detectó solo la persona mirando la pantalla. El sensor humano tiene un alcance que el automatizado no cubre.
- **El revisor encontró lo que yo no vi** (y yo era el que escribió el código): en dotnet, `CA1` y `CA3` compartían estado y pasaban únicamente por el orden de ejecución. Estaba "verde" y era frágil igual — por eso conviene que revise alguien distinto de quien implementa.
- Trampa que me comí: la config de vitest solo corría tests `.tsx` y mi test `.ts` quedaba **omitido en silencio** con el suite en verde. Lo atrapó `tsc --noEmit`, que es otro sensor distinto. **Un sensor que no mide es peor que no tener sensor.**
- La regla "sin spec aprobada no hay código" parecía burocracia al principio; en la práctica es **decidir las cosas antes de que sean caras**. La mitad del trabajo real estuvo en el grill y en revisar la spec, no en escribir funciones.
- Dificultad honesta: el código en sí (dotnet y react) lo venía manejando del bootcamp; lo difícil fue **frenar al agente** cuando quería avanzar, y revisar con ojo crítico lo que producía. SDD evalúa disciplina de proceso, no cantidad de líneas.
- Un detalle de flujo: el repo está pensado para Claude Code (skills en `.claude/`); usé OpenCode y seguí las skills leyéndolas y ejecutando el flujo a mano — el flujo y las reglas se respetaron igual.
