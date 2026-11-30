# Incremento 0 — Brief, sitemap, flujo y objeciones

**Producto:** ResumIA.
**Fase:** diseño, sin backend.
**Objetivo del incremento:** definir qué construimos, para quién, con qué secciones, qué flujo y qué evidencia antes de dibujar wireframes.

## 0. Alcance

- **Producto:** demo interactiva con registro, 4 archivos gratis y paywall freemium.
- **Fase actual:** diseño y prototipo; no se implementa backend.
- **Fuera de alcance por ahora:** app móvil nativa, OCR perfecto, integraciones no validadas y precios definitivos.
- **Entrega académica:** se conserva en `master`; este trabajo vive en la rama `producto`.

## 1. Propuesta de valor

ResumIA convierte PDFs y DOCX extensos en resúmenes con **citas por página**, cobertura declarada y control de alucinaciones. No promete “leer por ti”: promete ayudarte a decidir qué leer y a volver a la fuente cuando lo necesites.

**Promesa central:** precisión académica verificable.
**Promesa secundaria:** velocidad y privacidad.

## 2. Perfiles objetivo

| Perfil | Situación | Necesidad | Objeción principal |
|---|---|---|---|
| Estudiante de posgrado | 10–20 PDFs por semana | Filtrar bibliografía y conservar citas | “¿Se inventa contenido?” |
| Docente e investigador | Prepara clases y revisa literatura | Resúmenes con matices y fuentes | “¿Pierde el argumento?” |
| Profesional | Lee informes y contratos | Extraer decisiones y próximos pasos | “¿Qué pasa con mis documentos?” |

El público es mixto, pero el diseño debe hablar primero al perfil académico y dejar que el profesional se reconozca en los casos de uso.

## 3. Sitemap

| # | Sección | Propósito | CTA / estado |
|---|---|---|---|
| 1 | Header fijo | Navegación y acceso | “Probar gratis”, “Iniciar sesión”, selector ES/EN |
| 2 | Hero | Promesa, demo y confianza | “Probar con mi PDF”, “Ver cómo funciona” |
| 3 | Demo interactiva | Probar el producto con un archivo | Subir PDF/DOCX; 4 archivos gratis |
| 4 | Precisión verificable | Demostrar citas y control de alucinaciones | “Ver metodología” |
| 5 | Cómo funciona | Reducir incertidumbre | “Empezar la demo” |
| 6 | Integraciones | Mostrar flujo de trabajo | Drive, Dropbox, Zotero, API |
| 7 | Seguridad y privacidad | Responder la objeción de confianza | “Leer la política” |
| 8 | Precios | Explicar el freemium y el paywall | Free / Pro / Teams |
| 9 | Métricas reales | Sustituir testimonios inventados | Datos en vivo o “Beta en curso” |
| 10 | FAQ | Resolver objeciones restantes | Acordeón accesible |
| 11 | Blog | Captar tráfico SEO | 3 artículos iniciales |
| 12 | Sobre nosotros | Dar rostro y propósito | “Conocer el proyecto” |
| 13 | CTA final + footer | Cerrar conversión y legal | “Probar gratis”, términos, privacidad, cookies |

### Contenido mínimo por sección

**Hero.** Etiqueta “Beta abierta · Precisión académica”. Titular orientado a conservar el argumento, no solo a resumir. Subtítulo con formatos, idiomas y citas. Dos CTA. Tres garantías: 4 archivos gratis, sin tarjeta, citas por página. Visual 3D de documentos y resumen. Franja de métricas solo si hay datos reales.

**Demo.** Zona de carga, selector de archivo de ejemplo, estados de validación, aviso de privacidad y contador “1 de 4”. Si no hay sesión, el CTA abre el registro. Si se alcanza el límite, aparece el paywall.

**Precisión.** Tres pilares: citas por página, cobertura declarada y control de alucinaciones. Explicar qué se mide y qué no. Incluir límites: documentos escaneados, tablas complejas, idiomas y revisión humana.

**Cómo funciona.** Cuatro pasos: subir, procesar, revisar citas, exportar. Un paso por tarjeta, con tiempo estimado y estado.

**Integraciones.** Google Drive, Dropbox, Zotero y API. Cada tarjeta debe indicar “Disponible”, “Beta” o “Próximamente”; no insinuar integraciones que no existen.

**Seguridad.** Cifrado en tránsito y en reposo, retención, eliminación, no entrenamiento con documentos, subencargados y derechos del usuario. Enlaces a política y términos. Marco legal: Ley 1581 de 2012 (Colombia) y GDPR cuando haya usuarios en la Unión Europea.

**Precios.** Free (4 archivos), Pro y Teams. Comparativa de límites, historial, exportación, integraciones y soporte. Preguntas de facturación y cancelación.

**Métricas.** Documentos procesados, tiempo medio, páginas cubiertas, idiomas detectados y satisfacción. Si no se alcanza un umbral mínimo, mostrar “Beta en curso” y la metodología, nunca cifras inventadas.

**FAQ.** Privacidad, precisión, alucinaciones, idioma, formatos, OCR, cancelación y soporte.

**Blog.** Tres artículos: “Cómo leer un PDF académico sin perder el argumento”, “Citas y alucinaciones en resúmenes con IA” y “PDF escaneado vs PDF con texto”.

**Sobre nosotros.** Historia real del fundador, propósito y contacto. Sin equipo ficticio.

**Footer.** Producto, recursos, legal, estado del servicio, contacto y consentimiento de cookies.

## 4. Flujo principal

1. El visitante llega al hero y pulsa **“Probar con mi PDF”**.
2. Si no tiene sesión, se abre un registro con email y enlace mágico; acepta privacidad y cookies.
3. Entra al onboarding de tres pasos: subir, revisar citas, exportar.
4. Sube un PDF o DOCX; el sistema valida formato, tamaño, páginas e idioma.
5. Ve el estado de procesamiento y luego el resumen con citas por página.
6. El contador muestra “1 de 4 archivos gratis”.
7. Al llegar a 4, aparece el paywall con Free, Pro y Teams.
8. Si paga, accede al panel y conserva historial; si no, puede descargar o eliminar sus archivos.
9. En la siguiente visita, el panel muestra historial y límites.

## 5. Estados que el diseño debe cubrir

| Estado | Dónde | Qué debe mostrar |
|---|---|---|
| Anónimo | Demo | CTA de registro y explicación de los 4 archivos |
| Sesión iniciada | Demo | Contador, historial y límites |
| Vacío | Demo/panel | Zona de carga y archivo de ejemplo |
| Subiendo | Demo | Progreso, cancelar y peso del archivo |
| Formato inválido | Demo | Error específico y formatos aceptados |
| Archivo grande | Demo | Límite y opción de comprimir |
| OCR necesario | Demo | Aviso de escaneado y tiempo adicional |
| Procesando | Demo | Etapas: extraer, resumir, citar |
| Éxito | Demo | Resumen, citas, exportar y siguiente archivo |
| Parcial | Demo | Qué se pudo procesar y qué no |
| Error | Demo | Reintentar y contacto de soporte |
| Límite alcanzado | Demo | Paywall y comparación de planes |
| Pago exitoso | Checkout | Confirmación y acceso al panel |
| Pago fallido | Checkout | Motivo y reintento |
| Cancelación | Panel | Retención, eliminación y estado de la cuenta |

## 6. Mapa de objeciones

| Objeción | Sección que responde | Evidencia |
|---|---|---|
| Privacidad | Seguridad + nota en demo | Cifrado, retención, no entrenamiento |
| Precisión | Precisión verificable | Citas por página y metodología |
| Alucinaciones | Precisión + FAQ | Control, límites y revisión humana |
| Idioma | Demo + FAQ | Idiomas soportados y detección |
| Formatos | Demo + FAQ | PDF, DOCX, OCR y límites |
| Soporte | FAQ + footer | Canal, horario y tiempo de respuesta |
| Cancelación | Precios + FAQ | Condiciones y retención |

## 7. Métricas y eventos

**Eventos mínimos:** `demo_start`, `signup_start`, `signup_complete`, `upload_start`, `upload_error`, `summary_ready`, `paywall_view`, `checkout_start`, `subscription_active`, `cancel`, `support_contact`.

**Datos por resumen:** tiempo de procesamiento, páginas, idioma, número de citas, caracteres de entrada y salida, estado.

**Evaluación de precisión:** muestra dorada de 20 documentos con revisión humana; se miden citas conservadas, cobertura de páginas y valoración 1–5. Hasta completar la muestra, no se publica un porcentaje de precisión.

**Umbral de publicación:** al menos 50 documentos procesados, 20 usuarios y 7 días de datos. Si no se cumple, la sección muestra “Beta en curso” y la metodología.

## 8. Reglas de contenido

- No usar “100 % preciso”, “sin errores” ni “la mejor IA”.
- Toda cifra debe tener fuente, fecha y método.
- Los testimonios solo aparecen con consentimiento y nombre real.
- Las integraciones deben mostrar su estado real.
- La privacidad se explica en lenguaje claro, no solo en la política.
- El tono es técnico, pero no frío: frases cortas, ejemplos concretos.

## 9. Dependencias técnicas para validar en diseño

- **Autenticación:** Supabase Auth con enlace mágico.
- **Base de datos y almacenamiento:** Supabase.
- **IA:** Gemini API desde una función de servidor; nunca desde el navegador.
- **OCR:** Google Document AI o visión por computador; validar costo y precisión.
- **DOCX:** conversión a texto antes de resumir.
- **Pagos:** proveedor por definir; el diseño debe soportar checkout y cancelación.
- **Marketing:** Formspree para newsletter y contacto; las cuentas no pasan por Formspree.

## 10. Decisiones abiertas

1. Precio de Pro y Teams.
2. Los 4 archivos son para siempre o por mes.
3. Tamaño máximo y páginas por archivo.
4. Retención de documentos y resúmenes.
5. Integraciones reales vs “próximamente”.
6. Idioma de la interfaz: español primero, inglés después.
7. Proveedor de pagos.
8. Producción de los renders 3D.
9. Dominio definitivo y disponibilidad.
10. Si el blog se publica en la misma landing o en subdominio.

## 11. Criterio de salida del incremento

Este incremento se considera cerrado cuando O0.1–O0.7 están en `Pasa` y O0.8 en `Pasa con observaciones` documentadas, y las decisiones abiertas críticas tienen responsable y fecha.
