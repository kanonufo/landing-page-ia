# Entrega — Unidad 4

**Proyecto:** ResumIA — landing page de captura para una beta de IA.
**Autor:** Juan Pablo Barrero.
**Curso:** Electiva Landing Pages. Desarrollo Web Acelerado con Google AI Studio y Gemini.
**Docente:** Jorge Leonardo Barajas Mendivelso.
**Universidad:** Universidad Pedagógica y Tecnológica de Colombia.
**Fecha:** 30 de noviembre de 2026.
**Guía de referencia:** `Electiva_Unidad_3_4_Entregable` (cinco componentes E3.0–E3.4).

## Enlaces

- **Sitio publicado:** https://kanonufo.github.io/landing-page-ia/
- **Repositorio:** https://github.com/kanonufo/landing-page-ia
- **Video de la presentación:** https://youtu.be/RWPANQKzXgY
- **Video de persistencia:** https://kanonufo.github.io/landing-page-ia/docs/unidad3/E32_persistencia/demo_persistencia.mp4

## Contenido del ZIP

| Archivo o carpeta | Contenido |
|---|---|
| `index.html`, `styles.css`, `assets/` | Landing completa, estilos, JavaScript y recursos |
| `README.md` | Portada del proyecto, tecnologías, proceso y créditos |
| `ENTREGA.md` | Esta guía de entrega |
| `docs/unidad3/E30_repositorio/` | Reflexión del portafolio, Issues y tablero Kanban |
| `docs/unidad3/E31_auditoria/` | Informe de auditoría, código original y código corregido |
| `docs/unidad3/E32_persistencia/` | Diseño de persistencia, `persistencia.html`, video y guion |
| `docs/unidad3/E33_sistema/` | Sistema de diseño, tokens, prompts CREDA y evidencias |
| `docs/unidad3/E34_memoria/` | Memoria, **informe final APA**, anexo de verificación, presentación y guion |
| `docs/unidad3/capturas/` | Capturas de consola, Application, Network, Lighthouse y responsive |
| `docs/unidad3/E34_memoria/verificacion/` | Reporte Lighthouse y verificación del sitio publicado |

## Verificación rápida

1. **Sitio:** abrir la URL publicada o `index.html`.
2. **Formulario:** escribir en los campos y comprobar el autoguardado en DevTools → Application; recargar y verificar la restauración; enviar y comprobar el estado de usuario convertido.
3. **Consola:** 0 errores y 0 respuestas 4xx.
4. **Lighthouse:** 100 en Performance, Accessibility, Best Practices y SEO.
5. **Informe APA:** abrir `docs/unidad3/E34_memoria/informe_final_apa.pdf`; el video está en la **página 2** con miniatura, enlace y código QR.
6. **Anexo:** `docs/unidad3/E34_memoria/anexo_verificacion.pdf` contiene la verificación de publicación y Lighthouse.

## Nota sobre el formulario

La demo envía el formulario a `https://httpbin.org/post` para verificar el `POST` sin depender de una cuenta. La ruta de producción con Formspree está documentada en el README y en el diseño de persistencia; para activarla basta cambiar el atributo `data-endpoint` del formulario.
