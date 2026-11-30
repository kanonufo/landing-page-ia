# Oráculos de auditoría — ResumIA Producto

Un **oráculo** es el criterio que permite decidir si un incremento de diseño está bien antes de avanzar. No es una opinión: es una pregunta con evidencia, un criterio de pasa/no pasa y un registro.

## Regla de avance

| Resultado | Qué significa |
|---|---|
| **Pasa** | La evidencia cubre el criterio; se puede avanzar |
| **Pasa con observaciones** | La evidencia cubre el criterio, pero queda un riesgo documentado |
| **No pasa** | Falta evidencia o hay contradicciones; se corrige antes de avanzar |

Un incremento no se cierra con oráculos en `No pasa`. Los `Pasa con observaciones` deben tener responsable y fecha.

## Incremento 0 — Brief, sitemap, flujo y objeciones

**Artefacto:** `01_brief_sitemap.md`.
**Fecha de auditoría:** 30 de noviembre de 2026.
**Tipo:** auditoría documental.

| ID | Pregunta del oráculo | Evidencia | Resultado |
|---|---|---|---|
| **O0.1** | ¿El alcance es explícito y coherente con “solo diseño”? | §0, §10 y `PLAN.md` fijan demo interactiva, freemium, 4 archivos y paywall; no se promete backend en esta fase | **Pasa** |
| **O0.2** | ¿Hay perfiles claros con necesidades y objeciones? | §2 define estudiante, docente/investigador y profesional con necesidad y objeción | **Pasa** |
| **O0.3** | ¿La promesa es medible y evita cifras inventadas? | §1, §7 y §8: precisión con citas; umbral de 50 documentos/20 usuarios/7 días; estado “Beta en curso” | **Pasa** |
| **O0.4** | ¿El sitemap cubre las decisiones y las secciones pedidas? | §3: 13 secciones, incluidas demo, precios, seguridad, integraciones, blog, sobre nosotros y footer | **Pasa** |
| **O0.5** | ¿El flujo y los estados están completos? | §4: 9 pasos; §5: 15 estados, desde anónimo hasta cancelación | **Pasa** |
| **O0.6** | ¿Cada objeción tiene una sección que la responde? | §6: privacidad, precisión, alucinaciones, idioma, formatos, soporte y cancelación | **Pasa** |
| **O0.7** | ¿La confianza y el marco legal están cubiertos? | §3 seguridad, §6 y §9: cifrado, retención, no entrenamiento, Ley 1581/2012 y GDPR | **Pasa** |
| **O0.8** | ¿El flujo es viable con la infraestructura elegida? | §9: Supabase Auth/DB/Storage, Gemini server-side, OCR, DOCX y pagos por definir; Formspree separado de cuentas | **Pasa con observaciones** |

### Observaciones de O0.8

- **OCR y DOCX** son los puntos de mayor costo e incertidumbre; deben validarse antes de prometer “cualquier PDF”.
- **Pagos** aún no tienen proveedor; el diseño puede usar un checkout genérico, pero no debe afirmar precios definitivos.
- **Formspree** no debe usarse para autenticación; solo para newsletter y contacto.

### Gate del incremento 0

**Resultado:** **Pasa con observaciones**. Se puede avanzar a wireframes, con las observaciones de O0.8 documentadas y las decisiones abiertas de §10 marcadas para resolver antes de la UI final.

**Evidencia reproducible:** `auditoria_incremento0.json`.

## Incremento 1 — Wireframes

| ID | Pregunta | Evidencia esperada |
|---|---|---|
| O1.1 | ¿Cada sección tiene wireframe desktop y móvil? | 13 secciones × 2 tamaños |
| O1.2 | ¿El flujo del brief se reproduce sin pasos faltantes? | 9 pasos y 15 estados mapeados |
| O1.3 | ¿Cada pantalla tiene un CTA principal claro? | Anotación por pantalla |
| O1.4 | ¿La jerarquía y la accesibilidad están anotadas? | Encabezados, landmarks, foco, alt text |
| O1.5 | ¿Funciona a 375, 768 y 1280 sin scroll horizontal? | Capturas o frames |
| O1.6 | ¿Existe inventario de componentes reutilizables? | Nav, hero, uploader, pricing, FAQ, footer |

## Incremento 2 — Dirección visual, tokens y 3D

| ID | Pregunta | Evidencia esperada |
|---|---|---|
| O2.1 | ¿Hay 12+ tokens con valores y uso? | Tabla de tokens |
| O2.2 | ¿Los 3D pesan menos de 200 KB y tienen alt text? | Archivos y ficha |
| O2.3 | ¿Claro y oscuro tienen paridad visual? | Capturas comparadas |
| O2.4 | ¿La escala tipográfica y el espaciado son consistentes? | Especificación |
| O2.5 | ¿Se referencian Stripe/Perplexity sin copiar? | Moodboard y decisión |
| O2.6 | ¿Los recursos caben en el presupuesto de rendimiento? | Peso total de la página |

## Incremento 3 — UI alta fidelidad

| ID | Pregunta | Evidencia esperada |
|---|---|---|
| O3.1 | ¿Están todos los estados del flujo? | 15 estados |
| O3.2 | ¿Responsive verificado en tres tamaños? | Capturas |
| O3.3 | ¿Contraste, foco, etiquetas y teclado cumplen WCAG 2.2 AA? | Checklist + axe/Lighthouse |
| O3.4 | ¿El copy no contradice la precisión ni las métricas? | Revisión de claims |
| O3.5 | ¿Paywall y checkout son comprensibles? | Flujo y microcopy |
| O3.6 | ¿Vacío, carga y error están resueltos? | Pantallas |
| O3.7 | ¿No hay lorem ipsum ni placeholders sin marcar? | Búsqueda |
| O3.8 | ¿Un revisor externo entiende la propuesta en 30 segundos? | Prueba rápida |

## Incremento 4 — Prototipo y prueba

| ID | Pregunta | Evidencia esperada |
|---|---|---|
| O4.1 | ¿5 usuarios completan “subir un archivo y ver un resumen”? | Registro de tareas |
| O4.2 | ¿Entienden los 4 archivos gratis y el paywall? | Preguntas de comprensión |
| O4.3 | ¿Entienden qué pasa con sus documentos? | Preguntas de privacidad |
| O4.4 | ¿Encuentran precios, seguridad y soporte? | Tareas de navegación |
| O4.5 | ¿No hay callejones sin salida? | Recorrido completo |
| O4.6 | ¿Se puede completar con teclado? | Prueba manual |

## Incremento 5 — Handoff

| ID | Pregunta | Evidencia esperada |
|---|---|---|
| O5.1 | ¿Están tokens, componentes y medidas? | Especificación |
| O5.2 | ¿Está el copy final y los estados? | Copy deck |
| O5.3 | ¿Están los flujos y excepciones? | Diagramas |
| O5.4 | ¿Están las restricciones técnicas? | Notas para desarrollo |
| O5.5 | ¿Hay criterios de aceptación por pantalla? | Checklist |

## Registro

| Fecha | Incremento | Resultado | Auditor |
|---|---|---|---|
| 2026-11-30 | 0 | Pasa con observaciones en O0.8 | Auditoría documental |
