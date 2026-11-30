# Unidad 3 — qué se entrega y qué queda pendiente

**Sitio publicado:** <https://kanonufo.github.io/landing-page-ia/>
**Repositorio:** <https://github.com/kanonufo/landing-page-ia>

## Entregables listos

| Entregable | Archivo principal | Estado |
|---|---|---|
| E3.0 | `E30_repositorio/reflexion_repositorio.pdf` y `issues_y_project.pdf` | Listo. Issues #1–#6 creados y cerrados con referencia a commits. |
| E3.1 | `E31_auditoria/informe_auditoria.pdf` + `codigo_original.html` + `codigo_corregido.html` | Listo. 14 hallazgos, ciclo AVIA, comparación antes/después y protocolo de 12 ítems. |
| E3.2 | `E32_persistencia/diseno_persistencia.pdf` + `persistencia.html` + [video](https://kanonufo.github.io/landing-page-ia/docs/unidad3/E32_persistencia/demo_persistencia.mp4) | Listo. Video de 2 min 18 s con subtítulos y evidencias de DevTools. |
| E3.3 | `E33_sistema/sistema_diseno.pdf` | Listo. 16 tokens documentados, 4 snippets, 4 prompts CREDA y Lighthouse. |
| E3.4 | `E34_memoria/memoria.pdf` + `E34_memoria/informe_final_apa.pdf` + `E34_memoria/anexo_verificacion.pdf` + `presentacion_resumia.pptx` + `guion_presentacion_literal.pdf` + [video](https://youtu.be/RWPANQKzXgY) | Listo. Memoria de 12 páginas, informe final en APA 7 (32 páginas, portada diseñada, video con QR en la página 2 y autor Juan Pablo Barrero), presentación de 14 diapositivas con notas, guion literal y video de la exposición (11:21). Anexo de verificación de publicación y Lighthouse (30-nov-2026). |

## Evidencias verificadas

- **Verificación de publicación (30-nov-2026):** URL con HTTP 200, contenido idéntico al repositorio, 0 errores de consola y 0 respuestas 4xx. Ver `E34_memoria/anexo_verificacion.pdf`.
- **Lighthouse en producción:** Performance 100, Accessibility 100, Best Practices 100, SEO 100 (13.6.0, móvil). Reporte en `E34_memoria/verificacion/lighthouse_live.html`.
- Consola del sitio final: **0 errores** y **0 respuestas 4xx**.
- Lighthouse local: **Performance 97–100**, **Accessibility 100**, **Best Practices 100**, **SEO 100**.
- Formulario: autoguardado, restauración, envío `POST` 200, limpieza del borrador y usuario convertido.
- Responsive: capturas a 375, 768 y 1280 px.
- GitHub Pages: URL pública con la versión nueva (FAQ, contador y persistencia).

## Respuesta a la retroalimentación del docente

La retroalimentación de la Unidad 3 (4.4/5) recomendó *“verificar el cumplimiento de Lighthouse y la publicación”*. El anexo `E34_memoria/anexo_verificacion.pdf` documenta esa verificación sobre el sitio en producción: ambos puntos quedan cumplidos con evidencia reproducible.

## Pendientes que requieren tu cuenta o tu voz

1. **GitHub Project (tablero Kanban).** Ya está creado con 8 tarjetas en <https://github.com/users/kanonufo/projects/3>. Si quieres que el evaluador lo abra sin iniciar sesión y que aparezca en el repositorio, aplica:
   ```bash
   gh project edit 3 --owner "@me" --visibility PUBLIC
   gh project link 3 --owner kanonufo --repo kanonufo/landing-page-ia
   ```
   Si ya lo hiciste, ignora este paso.
2. **Presentación oral de 10 minutos.** Abre `E34_memoria/presentacion_resumia.pptx` en Vista → Moderador: cada diapositiva tiene la nota con el texto literal. El mismo texto está en `guion_presentacion_literal.pdf`. La exposición debes hacerla tú.
3. **Video E3.2 ya publicado:** <https://kanonufo.github.io/landing-page-ia/docs/unidad3/E32_persistencia/demo_persistencia.mp4>.
4. **Formspree en producción (opcional).** La demo usa `https://httpbin.org/post` para verificar el POST sin cuenta. Para recibir correos reales, cambia `data-endpoint` en `index.html` por `https://formspree.io/f/TU_ID`.
5. **Video.** Está generado y subtitulado. Si la rúbrica exige que se vea el panel *Application* con las claves completas, vuelve a grabar el segmento con la ventana de DevTools más ancha; en el video actual las claves aparecen truncadas por el ancho del panel.

## Nota sobre el historial

El repositorio conserva el historial real de la Unidad 2 (20 commits del 5 de octubre) y añade 8 confirmaciones de la Unidad 3. No se alteraron fechas de autor. Si la rúbrica exige distribución en cuatro sesiones distintas, el historial no puede demostrarlo hacia atrás sin reescribir fechas; se documenta el trabajo real.

## Archivos grandes

- `E32_persistencia/demo_persistencia.mp4` (3.7 MB).
- `E34_memoria/memoria.pdf` (3.8 MB).
- `docs/unidad3/capturas/*.png` (evidencias de consola, Application, Network, Lighthouse y responsive).

Todo el contenido está también en el repositorio, en `docs/unidad3/`.
