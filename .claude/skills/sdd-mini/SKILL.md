---
name: sdd-mini
description: Flujo SDD corto con TDD para la tarea de un módulo. Usar cuando piden una feature o un cambio de comportamiento, o dicen "sdd", "arranquemos" o "hacer la tarea".
---

# SDD mini

Tu trabajo, sin contar la espera de la persona, tiene que entrar en **5 minutos**.
Hay solo dos pausas: las preguntas y la aprobación de la spec.

## Para no tardar

- Leé solo el README del módulo y los archivos que nombra. No recorras el repo.
- Las dependencias ya están instaladas: no instales ni actualices nada.
- Máximo 4 criterios de aceptación y un test por criterio.
- Un solo archivo de código, más los tests. Sin refactors, capas ni documentación extra.
- Sin subagentes, salvo que la persona pida `planificador`, `testeador` o `codeador`.
- Leé `docs/estandares/general.md` y el del módulo antes de escribir test o código. Nada más de `docs/`.

## Pasos

1. **Grill.** Si no sabés el módulo, preguntalo junto con lo demás. Usá la skill `grill-me`.
   **PARAR.**
2. **Spec.** Copiá `docs/spec-plantilla.md` a `<modulo>/specs/<nombre>.md` y completala en menos
   de media página. Pedí el OK. **PARAR.** Desde acá no vuelvas a frenar.
3. **Rojo.** Un test por criterio, con su ID en el nombre (`CA-1`). Corré los tests una vez: tienen
   que fallar porque falta la funcionalidad.
4. **Verde.** Código mínimo para que pasen. Corré los tests.
5. **E2E.** Una sola prueba de punta a punta del caso principal. Correla.
6. **Cierre.** En menos de 8 líneas: criterios que pasan y cómo probarlo a mano.

Si un test falla dos veces por la misma causa, explicá el problema y preguntá.
