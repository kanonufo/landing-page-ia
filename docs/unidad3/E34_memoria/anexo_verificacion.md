<div class="portada"><img src="../media/portada_e34.svg" alt="Portada del anexo de verificación del Proyecto Final"></div>

# Anexo de verificación — Publicación y Lighthouse

**Proyecto:** ResumIA — landing page de captura para una beta de IA.
**Sitio publicado:** <https://kanonufo.github.io/landing-page-ia/>
**Repositorio:** <https://github.com/kanonufo/landing-page-ia>
**Fecha de verificación:** 30 de noviembre de 2026.
**Commit de referencia:** `f041bff`.
**Nivel:** DoK 4 — Pensamiento extendido.

## 1. Motivo de este anexo

La retroalimentación de la Unidad 3 calificó la entrega con 4.4/5 y dejó una recomendación textual: *“Se recomienda verificar el cumplimiento de Lighthouse y la publicación”*. Este anexo responde a esa recomendación con una verificación ejecutada sobre el sitio en producción, no sobre una copia local: mismas URLs que recibe el evaluador, medición con Lighthouse 13.6.0 y comparación byte a byte entre lo publicado y el repositorio.

## 2. Verificación de la publicación

| Comprobación | Método | Resultado |
|---|---|---|
| Disponibilidad de la URL | `GET` a la URL pública desde un cliente sin sesión | **HTTP 200** |
| Versión desplegada | Descarga de los 7 archivos principales y comparación con el repositorio, normalizando el fin de línea (CRLF/LF) | **7 de 7 idénticos** |
| Contenido de la versión final | Inspección del DOM de la página publicada | Hero con garantías y etiquetas flotantes, beneficios 3 + 2, 3 testimonios, FAQ partido, contador, formulario en dos columnas, menú móvil, 8 `article` y 1 `aside` |
| Snippets desplegados | Búsqueda de las clases y scripts en el DOM | `resumia-faq`, `resumia-countdown`, `resumia-progress` y formulario con persistencia activos |
| Scripts al final del `body` | Inspección del orden de `<script src>` | Los 5 módulos se cargan al final del documento |
| Consola del navegador | Chromium headless con `console`, `pageerror` y `response` monitoreados | **0 errores, 0 excepciones** |
| Recursos | Registro de todas las respuestas de red | **0 respuestas 4xx/5xx** |
| Tiempo de carga de red | `networkidle` desde el cliente de verificación | **865 ms** |

La comparación de archivos cubrió `index.html`, `styles.css` y los cinco módulos JavaScript (`core.js`, `form-persistence.js`, `faq.js`, `countdown.js`, `scroll-progress.js`). Las diferencias de tamaño corresponden únicamente a los saltos de línea del repositorio en Windows; al normalizarlos, el contenido es idéntico. La conclusión es que **GitHub Pages publica exactamente la versión final del repositorio**, no una versión anterior. La versión verificada incluye el rediseño final: garantías y etiquetas flotantes en el hero, beneficios en rejilla 3 + 2, testimonios en tres columnas, FAQ partido en dos columnas (1040 px), formulario de 620 px con nombre y correo en dos columnas y menú móvil accesible. La estructura semántica contiene 8 `article` y 1 `aside`.

## 3. Verificación de Lighthouse

Medición ejecutada sobre `https://kanonufo.github.io/landing-page-ia/` con Lighthouse 13.6.0, emulación móvil, *throttling* simulado y Chrome headless. El reporte completo se conserva en `lighthouse_live.html` y su datos crudos en `lighthouse_live.json`.

| Categoría | Puntaje | Umbral del curso | Estado |
|---|---|---|---|
| Performance | **100** | ≥ 70 (E3.4) y ≥ 65 (E3.3) | Cumple |
| Accessibility | **100** | WCAG 2.1 AA | Cumple |
| Best Practices | **100** | — | Cumple |
| SEO | **100** | — | Cumple |

| Métrica | Valor |
|---|---|
| First Contentful Paint | 1.1 s |
| Largest Contentful Paint | 1.7 s |
| Total Blocking Time | 0 ms |
| Cumulative Layout Shift | 0 |
| Speed Index | 1.3 s |
| Time to Interactive | 1.7 s |

El puntaje de 100 en Performance supera en 30 puntos el mínimo de E3.4 y en 35 el de E3.3; el CLS de 0 confirma que las imágenes y las fuentes declaradas con dimensiones no provocan desplazamientos.

<div style="page-break-before: always;"></div>

## 4. Evidencias

**Reporte Lighthouse del sitio publicado.** Cuatro categorías en 100, con la URL de GitHub Pages en el encabezado del reporte.

![Reporte Lighthouse del sitio publicado](verificacion/lighthouse_live.png)

<div style="page-break-before: always;"></div>

**Sitio publicado.** Vista superior de la landing en la URL de GitHub Pages; el resto de secciones y la persistencia se verificaron en el DOM y en `verificacion_live.json`.

![Landing page publicada en GitHub Pages](verificacion/sitio_publicado.png)

Los archivos de respaldo están en `docs/unidad3/E34_memoria/verificacion/`: `lighthouse_live.html` (reporte interactivo), `lighthouse_live.json` (datos crudos) y `verificacion_live.json` (resultado de las comprobaciones de publicación).

## 5. Correspondencia con los requisitos

| Requisito | Evidencia | Estado |
|---|---|---|
| E3.3 — Lighthouse Performance ≥ 65 | 100 en el reporte del sitio publicado | Cumple |
| E3.4 — Lighthouse Performance ≥ 70 | 100 en el reporte del sitio publicado | Cumple |
| E3.0/E3.4 — GitHub Pages funcional y público | URL con HTTP 200 y contenido idéntico al repositorio | Cumple |
| E3.3/E3.4 — Cero errores en consola | 0 errores, 0 excepciones y 0 respuestas 4xx | Cumple |

## 6. Conclusión

Las dos verificaciones recomendadas en la retroalimentación quedan resueltas con evidencia reproducible: el sitio responde públicamente, publica la versión final del repositorio y obtiene 100 en las cuatro categorías de Lighthouse. La verificación se hizo sobre producción y puede repetirse en cualquier momento con las URLs y los archivos de este anexo.
