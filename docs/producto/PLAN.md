# ResumIA Producto — Plan de diseño y auditoría

**Estado:** fase de diseño, sin implementación de backend.
**Rama:** `producto`.
**Entrega académica:** `master` queda intacta; GitHub Pages sigue publicando la versión evaluada.

## 1. Visión

Convertir ResumIA en un producto freemium creíble: una landing con demo interactiva, cuatro archivos de prueba, registro, panel y suscripción. La promesa no es “resumir rápido”, sino **resumir con precisión académica y evidencia verificable**.

## 2. Decisiones tomadas

| Dimensión | Decisión |
|---|---|
| Alcance | Demo interactiva real |
| Conversión | Registro → 4 archivos gratis → suscripción |
| Público | Mixto: posgrado, docentes, investigadores y profesionales |
| Modelo | Freemium |
| Promesa | Precisión académica |
| Prueba social | Métricas reales, no testimonios inventados |
| Tono | Técnico y preciso |
| Marca | Evolución de ResumIA |
| Referencias | Stripe + Perplexity |
| Imágenes | 3D estático optimizado |
| Tipografía | Lora + Inter; claro/oscuro |
| Formatos | PDF con texto, PDF escaneado/OCR, DOCX, varios idiomas |
| Post-registro | Email, onboarding, panel, prueba gratis |
| Infraestructura futura | Vercel + Supabase |
| Email/CRM | Formspree para marketing; Supabase Auth para cuentas |
| Analítica | Plausible + banner de consentimiento |
| Ritmo | Solo diseño en esta fase |

## 3. Principios de diseño

1. **La precisión se demuestra, no se declara:** citas por página, páginas cubiertas, idioma detectado y límites visibles.
2. **Ningún dato inventado:** las métricas aparecen solo cuando existe una fuente real; si no, se muestra “beta en curso”.
3. **El producto es el protagonista:** demo, capturas y 3D del flujo real antes que ilustraciones decorativas.
4. **Tono técnico:** especificaciones, metodología y estados; nada de superlativos.
5. **Mobile-first y accesible:** WCAG 2.2 AA, foco visible, contraste y movimiento reducido.
6. **Un paso, un oráculo:** no se avanza sin evidencia de que el incremento cumple sus criterios.

## 4. Fases e incrementos

| Incremento | Artefacto | Oráculos | Estado |
|---|---|---|---|
| 0 | Brief, sitemap, flujo y mapa de objeciones | O0.1–O0.8 | Pasa con observaciones |
| 1 | Wireframes desktop y móvil | O1.1–O1.6 | Pendiente |
| 2 | Dirección visual, tokens v2 y 3D | O2.1–O2.6 | Pendiente |
| 3 | UI alta fidelidad y estados | O3.1–O3.8 | Pendiente |
| 4 | Prototipo navegable y prueba con usuarios | O4.1–O4.6 | Pendiente |
| 5 | Handoff y especificación técnica | O5.1–O5.5 | Pendiente |

## 5. Entregables de la fase de diseño

- Sitemap y flujo completo.
- Wireframes desktop y móvil.
- Sistema de diseño v2 con tokens y componentes.
- Tres renders 3D y su art direction.
- UI alta fidelidad en claro y oscuro.
- Prototipo navegable del flujo demo/paywall.
- Copy deck técnico y microcopy de estados.
- Checklist de accesibilidad y handoff.

## 6. Riesgos y decisiones abiertas

| Riesgo o decisión | Impacto | Siguiente acción |
|---|---|---|
| Precios Free/Pro/Teams | Afecta la sección de precios y el paywall | Validar costos de Gemini y definir rangos |
| 4 archivos: ¿para siempre o por mes? | Afecta el copy y la lógica de límites | Decidir antes del wireframe de demo |
| Métricas sin usuarios | No se pueden mostrar cifras reales todavía | Diseñar estado vacío y umbral mínimo |
| Retención y eliminación de archivos | Legal y confianza | Definir política antes de la sección de seguridad |
| Integraciones reales vs “próximamente” | Credibilidad | Marcar estado real en cada tarjeta |
| OCR y DOCX | Complejidad técnica y costos | Validar proveedor y límites |
| 3D pesado | Rendimiento móvil | Renders estáticos AVIF/WebP y fallback |
| Formspree vs Supabase Auth | No mezclar marketing con cuentas | Formspree para newsletter; Supabase para login |

## 7. Control de cambios

Cada incremento se cierra con:

1. Artefacto publicado en `docs/producto/`.
2. Tabla de oráculos con evidencia y resultado.
3. Decisión de pasar o no al siguiente incremento.
4. Registro de decisiones abiertas.

La entrega académica no se modifica en esta rama.
