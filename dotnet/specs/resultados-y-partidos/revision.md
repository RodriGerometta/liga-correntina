# Revisión: resultados-y-partidos (dotnet)

Contraste contra `spec.md`, `plan.md`, `tasks.md`, `docs/estandares/general.md` y `docs/estandares/dotnet.md`. Batería final: 10/10 tests en verde.

- **HU-1** ✅ — probada por `E2E_carga_un_resultado_y_lo_ve_al_consultar_el_equipo` (parte POST).
- **HU-2** ✅ — probada por el mismo E2E combinado (parte GET), decisión registrada en la spec.
- **CA-1** ✅ `CA1_devuelve_201_con_el_partido_enviado` · **CA-2** ✅ `CA2_rechaza_un_post_invalido` (4 casos) · **CA-3** ✅ `CA3_devuelve_los_partidos_del_equipo_en_orden_de_insercion` · **CA-4** ✅ `CA4_devuelve_404_con_error_si_no_existe_el_equipo`.
- **T3** ✅ — marcada tras el OK de la persona y antes de escribir el E2E (quedaron en el mismo commit porque la persona commiteó al final del flujo).
- **tasks.md** — T1-T5 marcadas y coinciden con lo hecho; nota menor: T4 pide "una prueba por historia" y hay 1 E2E combinado (decisión explícita de la spec, acorde al README del módulo).
- **Casos borde sin test** — `POST` con body mal formado (400 del binding) y `GET` de equipo existente sin partidos → `200 []` (comportamiento definido en el estándar propio, sin test).
- **Orden-dependencia (hallazgo, corregido y re-verificado)** — CA1 y CA3 comparten el estado en memoria del mismo `WebApplicationFactory`: si CA1 corría antes que CA3, CA3 fallaba (CA1 cargaba un partido de river, el equipo que CA3 verifica exacto). Se independizaron los datos de CA1 (`alvear` vs `curupay`); batería completa re-corrida: 10/10 en verde.
- **Código solo para pasar tests** — ninguno. **Fuera de alcance** — ninguno (el ruido de `.vs/` era de git, eliminado en `3c2d946`).
- **Estándares** — cumplidos: DTO `SolicitudCargarPartido`, clase `PartidosEndpointsTests`, métodos `CA1_…`, endpoints ≤ 20 líneas, `Program.cs` solo registra, respuestas 201/404/400/409/200, sin dependencias nuevas.
