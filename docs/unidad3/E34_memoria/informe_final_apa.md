<div class="apa-portada">
<div class="apa-portada-tarjeta">
<div class="apa-portada-marca"><span class="apa-logo">R</span><span>ResumIA</span></div>
<p class="apa-portada-etiqueta">Informe final · APA 7</p>
<h1 class="apa-portada-titulo">ResumIA: desarrollo de una landing page con inteligencia artificial, auditoría de código y persistencia de datos</h1>
<p class="apa-portada-lema">Producto, proceso, auditoría y evidencia de una landing construida con IA.</p>
<div class="apa-portada-linea"></div>
<p class="apa-portada-autor">Juan Pablo Barrero</p>
<p class="apa-portada-dato">Universidad Pedagógica y Tecnológica de Colombia</p>
<p class="apa-portada-dato">Tecnología de Programación de Sistemas Informáticos</p>
<p class="apa-portada-dato">Electiva: Landing Pages. Desarrollo Web Acelerado con Google AI Studio y Gemini</p>
<p class="apa-portada-dato">Jorge Leonardo Barajas Mendivelso</p>
<p class="apa-portada-dato">30 de noviembre de 2026</p>
<div class="apa-portada-stats"><span>14 hallazgos</span><span>100 Lighthouse</span><span>0 errores</span><span>4 snippets</span></div>
</div>
</div>

<div class="apa-video-portada">
<h1 class="apa-video-titulo">Video de la presentación</h1>
<p class="apa-video-subtitulo">ResumIA · Presentación oral del proyecto · 11 min 21 s</p>
<a class="apa-video-enlace" href="https://youtu.be/RWPANQKzXgY">
<img class="apa-video-miniatura" src="media/video_presentacion.jpg" alt="Miniatura del video de la presentación oral de ResumIA">
<span class="apa-video-play" aria-hidden="true">▶</span>
</a>
<p class="apa-video-url"><a href="https://youtu.be/RWPANQKzXgY">https://youtu.be/RWPANQKzXgY</a></p>
<div class="apa-video-qr"><img src="media/qr_video.png" alt="Código QR con el enlace al video de la presentación"><p>Pulse la miniatura o el enlace, o escanee el código QR con el teléfono para abrir el video en YouTube.</p></div>
</div>

<div class="page-break"></div>

<div class="apa-toc">
<p class="apa-toc-etiqueta">Informe final · ResumIA</p>
<h1 class="apa-toc-titulo">Contenido</h1>
<div class="apa-toc-lista">
<p class="apa-toc-item"><span class="apa-toc-nombre">Video de la presentación</span><span class="apa-toc-puntos"></span><span class="apa-toc-pagina">2</span></p>
<p class="apa-toc-item"><span class="apa-toc-nombre">Resumen</span><span class="apa-toc-puntos"></span><span class="apa-toc-pagina">4</span></p>
<p class="apa-toc-item"><span class="apa-toc-nombre">Introducción</span><span class="apa-toc-puntos"></span><span class="apa-toc-pagina">5</span></p>
<p class="apa-toc-item"><span class="apa-toc-nombre">Marco referencial</span><span class="apa-toc-puntos"></span><span class="apa-toc-pagina">6</span></p>
<p class="apa-toc-item"><span class="apa-toc-nombre">Metodología</span><span class="apa-toc-puntos"></span><span class="apa-toc-pagina">8</span></p>
<p class="apa-toc-item"><span class="apa-toc-nombre">Desarrollo del producto</span><span class="apa-toc-puntos"></span><span class="apa-toc-pagina">10</span></p>
<p class="apa-toc-item"><span class="apa-toc-nombre">Auditoría crítica del código generado</span><span class="apa-toc-puntos"></span><span class="apa-toc-pagina">16</span></p>
<p class="apa-toc-item"><span class="apa-toc-nombre">Resultados</span><span class="apa-toc-puntos"></span><span class="apa-toc-pagina">19</span></p>
<p class="apa-toc-item"><span class="apa-toc-nombre">Decisiones técnicas</span><span class="apa-toc-puntos"></span><span class="apa-toc-pagina">22</span></p>
<p class="apa-toc-item"><span class="apa-toc-nombre">Discusión</span><span class="apa-toc-puntos"></span><span class="apa-toc-pagina">23</span></p>
<p class="apa-toc-item"><span class="apa-toc-nombre">Conclusiones</span><span class="apa-toc-puntos"></span><span class="apa-toc-pagina">26</span></p>
<p class="apa-toc-item"><span class="apa-toc-nombre">Recomendaciones</span><span class="apa-toc-puntos"></span><span class="apa-toc-pagina">26</span></p>
<p class="apa-toc-item"><span class="apa-toc-nombre">Referencias</span><span class="apa-toc-puntos"></span><span class="apa-toc-pagina">28</span></p>
<p class="apa-toc-item"><span class="apa-toc-nombre">Anexos</span><span class="apa-toc-puntos"></span><span class="apa-toc-pagina">29</span></p>
</div>
<div class="apa-stats">
<div class="apa-stat"><span class="apa-stat__valor">14</span><span class="apa-stat__etiqueta">hallazgos</span></div>
<div class="apa-stat"><span class="apa-stat__valor">100</span><span class="apa-stat__etiqueta">Lighthouse</span></div>
<div class="apa-stat"><span class="apa-stat__valor">0</span><span class="apa-stat__etiqueta">errores</span></div>
<div class="apa-stat"><span class="apa-stat__valor">4</span><span class="apa-stat__etiqueta">snippets</span></div>
</div>
</div>

<div class="page-break"></div>

# Resumen

Este informe documenta el diseño, la implementación, la auditoría y la publicación de ResumIA, una landing page académica para una beta ficticia que resume documentos PDF con inteligencia artificial. El proyecto se desarrolló con HTML5, CSS3 y JavaScript ES6+ sin frameworks, con Google AI Studio y Gemini como asistentes de generación y con revisión humana del código. La metodología combinó cinco fases de trabajo —exploración, definición, generación, refinamiento y consolidación— con dos instrumentos de control: el prompt CREDA para estructurar las solicitudes al modelo y el ciclo AVIA para analizar, verificar, iterar y ajustar cada salida. El producto final integra un sistema de diseño con 32 propiedades personalizadas, cuatro snippets funcionales, un formulario con validación, autoguardado, restauración, envío externo y lógica de usuario convertido, y un conjunto de evidencias verificables. La auditoría de la sección de mayor complejidad identificó catorce hallazgos, cuatro de ellos críticos, entre ellos una inyección de HTML, una petición sincrónica bloqueante y el uso de `document.write`. Las correcciones eliminaron los errores de consola y las respuestas 4xx. La verificación final en producción registró 100 puntos en las cuatro categorías de Lighthouse, cero errores de consola y cero respuestas 4xx. El trabajo concluye que la inteligencia artificial generativa acelera la producción de borradores, pero no sustituye el criterio humano: la calidad depende de la capacidad para formular restricciones, leer críticamente el código y verificar el resultado con evidencia.

<p class="apa-palabras"><em>Palabras clave:</em> landing page, inteligencia artificial generativa, auditoría de código, persistencia de datos, accesibilidad web, diseño de sistemas</p>

<div class="page-break"></div>

# ResumIA: desarrollo de una landing page con inteligencia artificial, auditoría de código y persistencia de datos

# Introducción

Una landing page no es una colección de secciones decorativas: es un artefacto de comunicación y conversión que debe responder a un propósito concreto, sostener una identidad visual coherente y funcionar en las condiciones reales de uso. En el contexto de la electiva Landing Pages, el reto no consistió únicamente en publicar una página, sino en demostrar que el proceso de producción asistida por inteligencia artificial podía ser gobernado con criterios técnicos verificables. El producto elegido, ResumIA, es una beta ficticia que convierte documentos PDF extensos en resúmenes claros para estudiantes de posgrado, docentes e investigadores. La página tiene un objetivo único: capturar correos para el acceso anticipado.

El problema que motiva este trabajo tiene tres dimensiones. La primera es de producto: una página estática que olvida al visitante en cada recarga pierde oportunidades de conversión y no reconoce al usuario que ya completó el formulario. La segunda es de calidad: el código generado por modelos de lenguaje puede parecer correcto y, sin embargo, contener prácticas riesgosas como la inserción de datos del usuario mediante `innerHTML`, peticiones sincrónicas o el registro de datos personales en la consola. La tercera es de sistema: cuando los fragmentos se generan de forma aislada, la página resultante pierde coherencia visual y técnica. El proyecto aborda las tres dimensiones con un enfoque integrado: persistencia de datos, auditoría crítica y un sistema de diseño que guía cada generación.

El objetivo general fue diseñar, implementar, auditar y publicar una landing page completa para ResumIA, con persistencia de datos, componentes reutilizables y evidencia verificable de calidad. Los objetivos específicos fueron: (a) construir el repositorio y el despliegue públicos del proyecto; (b) auditar la sección de mayor complejidad generada por Gemini y corregir sus hallazgos; (c) implementar una estrategia de persistencia coherente con el propósito de la página; (d) definir un sistema de diseño y cuatro snippets funcionalmente distintos; y (e) documentar el proceso, las decisiones y los resultados en una memoria reflexiva.

El alcance del trabajo es académico y demostrativo. El producto es ficticio, el formulario se envía a un servicio HTTP de prueba y no se recolectan datos reales de usuarios. Esta delimitación permite concentrar el esfuerzo en las competencias de diseño, auditoría y documentación sin incurrir en obligaciones de tratamiento de datos personales. Las limitaciones se discuten al final del informe.

# Marco referencial

## Landing pages, usabilidad y conversión

Una landing page efectiva reduce la fricción entre la promesa y la acción. Krug (2014) insiste en que el usuario no lee la página, la escanea, y que cada elemento debe responder a una pregunta inmediata: qué es esto, qué puedo hacer y por qué debería hacerlo. Esa idea guió la jerarquía del hero, la redacción de los beneficios y la ubicación de los llamados a la acción. Budiu (2026) define la usabilidad como la facilidad con la que los usuarios pueden aprender, usar y recordar una interfaz, y destaca la importancia de la prevención de errores y la retroalimentación clara. En ResumIA, la usabilidad se tradujo en validación con mensajes asociados a cada campo, estados de carga y error anunciados con `aria-live`, y un flujo de conversión que conserva el borrador del formulario.

La conversión no depende solo del copy. Depende de la confianza: prueba social, transparencia sobre el tratamiento de datos y coherencia visual. Por eso la página incluye tres testimonios, un aviso de privacidad y un formulario que explica qué ocurre con la información. La propuesta de valor se redactó para un público académico específico, no para “todo el mundo”, y se evitó el lenguaje absoluto que promete reemplazar el criterio del lector.

## Desarrollo asistido por inteligencia artificial

Los modelos de lenguaje han transformado la producción de interfaces: permiten pasar de una idea a un prototipo funcional en minutos. Google (n.d.-a) documenta Google AI Studio como un entorno para experimentar con Gemini y generar contenido, código y estructuras de aplicación. Sin embargo, la facilidad de generación no elimina la necesidad de verificación. OWASP Foundation (n.d.) advierte que la inyección de HTML es una de las vulnerabilidades más comunes y que la validación y la codificación de la salida son controles esenciales. En el código generado para este proyecto apareció exactamente ese patrón: un saludo construido con `innerHTML` a partir del nombre del usuario. El hallazgo confirma que la revisión humana no es un trámite: es el control que separa un borrador de un producto.

La literatura de ingeniería de software ofrece un marco para gobernar ese proceso. Sommerville (2016) distingue entre la especificación, el diseño, la implementación, la verificación y la evolución; el proyecto aplicó esa lógica a una escala pequeña mediante cinco fases, un protocolo de auditoría y un historial de cambios legible. La IA se utilizó como generadora de borradores y la persona como responsable de la especificación, la verificación y la decisión final.

## Estándares web, accesibilidad y rendimiento

La página se construyó sobre estándares abiertos. WHATWG (n.d.) define el HTML como un lenguaje vivo que evoluciona con la web; W3C (2018) establece en WCAG 2.1 los criterios de accesibilidad que se tomaron como referencia: contraste, foco visible, etiquetas asociadas, jerarquía de encabezados y regiones de estado. La accesibilidad no se trató como un añadido: los formularios usan `label for`, `aria-describedby`, `role="alert"` y regiones `aria-live`; los componentes interactivos se operan con teclado; y las animaciones respetan `prefers-reduced-motion`.

El rendimiento se midió con Lighthouse (Google, n.d.-b) y PageSpeed Insights (Google, n.d.-c). La decisión de cargar las tipografías con `preload` y `media="print" onload`, de declarar dimensiones en las imágenes y de evitar librerías externas respondió a las métricas de LCP, CLS y TBT. La verificación final en producción obtuvo 100 puntos en las cuatro categorías, lo que confirma que la simplicidad técnica y el cuidado de los recursos tienen un efecto medible.

## Persistencia en el cliente

La persistencia se resolvió con `localStorage`, documentado por Mozilla (2026b) como un almacenamiento clave-valor síncrono, con una cuota típica de varios megabytes y sin transmisión automática por la red. Se descartaron `sessionStorage`, porque se pierde al cerrar la pestaña, y las cookies, porque se envían en cada petición y añaden ruido de privacidad. El envío externo se implementó con `fetch` (Mozilla, 2026a), `AbortController` y comprobación de `response.ok`, y la integración con Formspree (n.d.) se documentó como ruta de producción. La demo académica utiliza `https://httpbin.org/post` para verificar el `POST` sin depender de una cuenta.

# Metodología

## Enfoque y diseño

El trabajo adoptó un enfoque cualitativo, aplicado y de estudio de caso. No se buscó medir una población, sino producir un artefacto y documentar con rigor las decisiones, los errores y las correcciones. El diseño metodológico combinó la metodología de cinco fases de la electiva con instrumentos propios de la ingeniería web: control de versiones, auditoría de código, pruebas en DevTools, medición con Lighthouse y verificación en el sitio publicado. El informe se redactó siguiendo las normas de la American Psychological Association (APA, 2020).

Las cinco fases fueron: exploración, centrada en el público y el problema; definición, centrada en la arquitectura de secciones y el copy; generación, centrada en la producción asistida por Gemini; refinamiento, centrada en accesibilidad, rendimiento y auditoría; y consolidación, centrada en persistencia, sistema de componentes, documentación y despliegue. Cada fase produjo un artefacto verificable y un registro de prompts.

## Instrumentos

Se utilizaron cuatro instrumentos principales. El primero fue el prompt CREDA, una plantilla que organiza cada solicitud en cinco elementos: Contexto, Rol, Ejemplos, Detalles y Acción. El segundo fue el ciclo AVIA, que obliga a Analizar el código antes de ejecutarlo, Verificar su comportamiento en el navegador, Iterar con correcciones manuales o prompts específicos y Ajustar el prompt base para prevenir la recurrencia. El tercero fue Chrome DevTools: consola, red, aplicación y auditorías de accesibilidad. El cuarto fue GitHub: repositorio, Issues, tablero Kanban, historial de commits y GitHub Pages.

La recolección de evidencia incluyó capturas de pantalla de la consola y del panel Application, el cuerpo de la respuesta del servicio externo, el reporte de Lighthouse, las vistas responsive en 375, 768 y 1280 píxeles, y el estado del repositorio. Esa evidencia se conserva en la carpeta `docs/unidad3` y se referencia a lo largo de este informe.

## Consideraciones éticas

El producto es ficticio y no recolecta datos reales. El formulario se envía a un servicio de prueba y el aviso de privacidad explica el carácter académico de la demostración. No se utilizaron imágenes de personas reales ni testimonios verificables; los testimonios son ilustrativos y se presentan como parte de la beta ficticia. Los prompts y las respuestas del modelo se documentaron sin incluir credenciales ni datos personales.

## Limitaciones

El estudio se basa en un solo proyecto y en una muestra pequeña de usuarios potenciales; no permite generalizar resultados de conversión. La integración con Formspree se documentó, pero la demostración usa un servicio HTTP genérico. La medición de Lighthouse corresponde a un entorno controlado y a una fecha determinada; los puntajes pueden variar con la red, el dispositivo y la versión del navegador. Estas limitaciones no afectan la validez de las decisiones técnicas, pero deben tenerse en cuenta al interpretar los resultados.

# Desarrollo del producto

## Propuesta de valor y arquitectura

ResumIA se dirige a estudiantes de posgrado, docentes e investigadores que leen entre diez y veinte documentos por semana y necesitan decidir cuáles merecen una lectura profunda. El problema no es la falta de información, sino el costo de filtrarla. La promesa es recuperar tiempo sin renunciar al criterio académico: la herramienta actúa como un mapa de navegación que resalta argumentos, conclusiones y próximos pasos, y deja la decisión final al lector.

La landing se organizó en ocho secciones: hero con propuesta de valor y dos llamados a la acción; beneficios (cinco tarjetas); cómo funciona (tres pasos); testimonios (tres); preguntas frecuentes (cuatro); contador de cohorte; formulario de captura; y privacidad y aviso legal, con un pie de página que repite el contacto y los enlaces principales. La estructura sigue el recorrido de una objeción, no un catálogo de características: primero la promesa, después la cuantificación del beneficio, luego la explicación del proceso, la prueba social, la respuesta a las dudas, la urgencia y, finalmente, la conversión.

El diseño visual se apoyó en una paleta azul y naranja. El azul transmite confianza y rigor; el naranja introduce urgencia y calidez en los puntos de conversión sin competir con el texto. La tipografía Lora, una serif editorial, da a los titulares un tono académico; Inter, una sans de interfaz, mantiene legible el cuerpo y los formularios. El copy evita promesas absolutas y prefiere formulaciones como “mapa de navegación”, “tú decides qué profundizar” y “tu criterio tiene la última palabra”.

## Sistema de diseño

El sistema declara 32 propiedades personalizadas en `:root`. Las dieciséis documentadas en el entregable E3.3 cubren color, tipografía, espaciado, radios, sombras y transiciones. La Tabla 1 resume los tokens principales.

<p class="apa-tabla-titulo"><strong>Tabla 1</strong><br><em>Tokens principales del sistema de diseño de ResumIA</em></p>

| Token | Valor | Uso |
|---|---|---|
| `--color-primario` | `#2563eb` | Acciones, enlaces y foco |
| `--color-primario-oscuro` | `#1d4ed8` | Hover y contraste AA |
| `--color-acento` | `#f59e0b` | Acentos, badges y degradados |
| `--color-texto` | `#334155` | Texto principal |
| `--color-texto-suave` | `#475569` | Texto secundario |
| `--color-fondo` | `#ffffff` | Superficie base |
| `--color-fondo-alt` | `#f8fafc` | Secciones alternas |
| `--color-borde` | `#e2e8f0` | Bordes y separadores |
| `--fuente-titulos` | `"Lora", Georgia, serif` | Titulares H1–H3 |
| `--fuente-cuerpo` | `"Inter", system-ui, …` | Párrafos y controles |
| `--espacio-md` | `1.25rem` | Separación interna |
| `--espacio-lg` | `2rem` | Separación entre bloques |
| `--espacio-xl` | `4rem` | Aire vertical de secciones |
| `--radio` | `14px` | Esquinas de tarjetas |
| `--radio-grande` | `24px` | Formulario y bloques destacados |
| `--sombra` | `0 10px 30px rgba(15,23,42,.08)` | Elevación suave |

<p class="apa-nota"><em>Nota.</em> Los valores son los reales del proyecto y se consumen mediante `var(--token)` en todos los componentes. El tema oscuro redefine los tokens de color sin duplicar reglas por componente.</p>

La convención de nomenclatura es `resumia-[componente]__[elemento]--[estado]`. El prefijo identifica el sistema y evita colisiones; el bloque y el elemento siguen una lógica BEM simplificada; los estados semánticos usan `--abierto` o `--finalizado`, y los estados dinámicos usan clases `is-*`. Esa convención se aplicó a los cuatro snippets y a los componentes nuevos. Las secciones heredadas de la Unidad 2 conservan BEM sin prefijo, una decisión deliberada para no reescribir código estable.

## Componentes y snippets

El proyecto integra cuatro snippets funcionalmente distintos. El hero es un componente de presentación con dos columnas, etiqueta, titular, subtítulo, dos llamados a la acción, garantías visuales e ilustración vectorial. El FAQ es un acordeón accesible con `aria-expanded`, `aria-controls`, navegación por teclado y cierre exclusivo. El contador de cohorte persiste la fecha de cierre en `localStorage`, pausa cuando la pestaña se oculta y respeta `prefers-reduced-motion`. El progreso de lectura y el botón “volver arriba” usan `transform: scaleX()`, `requestAnimationFrame` y `{ passive: true }` para evitar trabajo de layout en cada evento de scroll.

Cada snippet se encapsula en una IIFE, se carga al final del `body` y usa una clase contenedora única. El formulario de persistencia es un quinto módulo, también encapsulado, que concentra la lógica de guardado, restauración, validación y envío. La separación en módulos permite explicar cada cambio en un commit y aislar responsabilidades; la alternativa —un único `script.js`— se descartó porque dificultaba la auditoría y la trazabilidad.

## Persistencia de datos

La estrategia de persistencia se diseñó a partir de seis requerimientos del producto, no de una lista genérica de claves. La Tabla 2 los resume.

<p class="apa-tabla-titulo"><strong>Tabla 2</strong><br><em>Requerimientos de persistencia y claves del proyecto</em></p>

| Dato | Mecanismo | Clave | Justificación |
|---|---|---|---|
| Nombre | localStorage | `resumia_form_nombre` | Evita reescribir y personaliza la experiencia |
| Correo | localStorage | `resumia_form_email` | Es el dato de conversión; no debe perderse |
| Perfil | localStorage | `resumia_form_rol` | Segmenta la beta y personaliza la comunicación |
| Consentimiento | localStorage | `resumia_form_consentimiento` | Distingue “no aceptó” de “no se preguntó” |
| Conversión | localStorage | `resumia_usuario_convertido` | Evita mostrar el formulario a quien ya se registró |
| Fecha de cohorte | localStorage | `resumia_countdown_fin` | La urgencia debe ser creíble y persistente |

<p class="apa-nota"><em>Nota.</em> Se descartaron `sessionStorage` y las cookies por las razones expuestas en el marco referencial. Todas las operaciones de almacenamiento se envuelven en `try/catch` para que el formulario siga funcionando en modo privado o con la cuota llena.</p>

El flujo de una visita típica es el siguiente: al cargar, el módulo comprueba si existe la marca de conversión; si no existe, restaura el borrador y muestra un aviso; mientras el usuario escribe, el evento `input` guarda cada campo y `change` cubre el `select` y el `checkbox`; al enviar, valida, compone un JSON y hace `POST` con `fetch`; si la respuesta es correcta, guarda la marca de conversión, elimina las claves del borrador y muestra el agradecimiento personalizado; en la siguiente visita, la marca evita el formulario. La Figura 1 muestra el diagrama de flujo del entregable E3.2.

<figure class="apa-figura">
  <p class="apa-figura-titulo"><strong>Figura 1</strong><br><em>Flujo de persistencia de una visita típica</em></p>
  <img src="../media/diagrama_persistencia.svg" alt="Diagrama de flujo de la persistencia del formulario">
  <figcaption><em>Nota.</em> El diagrama distingue la restauración del borrador, el autoguardado, el envío y el estado de usuario convertido. Adaptado de los archivos del proyecto.</figcaption>
</figure>

La elección del servicio externo se argumentó en una tabla comparativa. Formspree se eligió para producción porque funciona en GitHub Pages sin backend, acepta JSON, ofrece panel de envíos y honeypot, y su plan gratuito es suficiente para una beta académica. Netlify Forms se descartó porque obligaría a cambiar de hosting; EmailJS se descartó porque expone una clave pública y añade un SDK externo. La demo usa `https://httpbin.org/post` para verificar el `POST`, el estado 200 y el cuerpo enviado sin depender de una cuenta; la ruta de migración a Formspree está documentada.

## Formulario y experiencia de conversión

El formulario implementa cinco funciones: validación de campos con mensajes asociados, autoguardado en tiempo real, restauración al cargar, envío externo con `fetch` y lógica de usuario ya convertido. La validación se ejecuta en vivo y al enviar; los errores se anuncian con `role="alert"` y `aria-describedby`; el estado del envío se anuncia con `aria-live="polite"`. El campo trampa `_gotcha` reduce el spam y se excluye del autoguardado. Tras un envío exitoso, el formulario se oculta, se muestra un mensaje personalizado y el almacenamiento conserva únicamente la marca de conversión y el nombre.

La interfaz del formulario se refinó en la versión final: en escritorio se presenta en una tarjeta de 620 píxeles con nombre y correo en dos columnas; la sección de registro se divide en una columna editorial con beneficios y una cita de prueba social, y la tarjeta del formulario. En móvil, las columnas se apilan y los campos ocupan todo el ancho. Esa decisión reduce la altura del formulario, mejora la legibilidad y mantiene el foco en la conversión.

## Proceso de generación con inteligencia artificial

El proceso se documentó con cinco prompts principales, uno por fase. En la exploración se pidió un buyer persona con dolores, deseos, objeciones y criterios de decisión. En la definición se solicitó la arquitectura de secciones y el copy del hero con límites de longitud. En la generación se pidió el HTML semántico con BEM, ARIA, dimensiones de imagen y formulario accesible. En el refinamiento se revisó el HTML contra WCAG 2.1 AA. En la consolidación se pidió la documentación del proyecto con propósito, stack, ejecución, personalización y créditos.

El caso antes/después más claro ocurrió en el titular. La primera versión produjo “La mejor IA para tus documentos”, una frase genérica y sin restricciones. La segunda incorporó la objeción del público y límites de longitud: “Resume PDFs complejos en minutos, no horas”. La restricción no limitó la creatividad; la enfocó. Ese aprendizaje se aplicó después a los prompts de los snippets: mientras más explícito era el contexto, el rol, los ejemplos, los detalles y la acción, más cerca estaba la salida de lo que el proyecto necesitaba.

La fase más difícil fue el refinamiento. No por la redacción, sino porque obliga a distinguir entre “funciona” y “es correcto”. Un formulario puede verse bien y perder datos; un contador puede funcionar y reiniciarse; un enlace puede ser legible para quien lo escribió y tener un contraste insuficiente para el resto. Esa fase convierte a la IA en asistente y no en autoridad.

# Auditoría crítica del código generado

## Selección y contexto

La sección auditada fue el formulario de registro con validación, persistencia y envío externo, por ser la de mayor complejidad JavaScript y la de mayor impacto sobre la conversión y la privacidad. El código se generó en una sesión nueva de Google AI Studio, sin refinamientos previos, con un prompt que pedía el formulario completo, validación, autoguardado, restauración, envío y mensaje de éxito. La configuración fue Gemini 2.5 Pro, temperatura 1.0 y una sola ejecución. El código original completo se conserva en `codigo_original.html` y el corregido en `codigo_corregido.html`.

## Hallazgos

La auditoría identificó catorce hallazgos: cuatro críticos, seis moderados y cuatro menores. La Tabla 3 resume los seis más relevantes; el inventario completo se incluye en el Anexo C.

<div class="callout callout--alerta"><p class="callout__titulo">Cuatro hallazgos críticos</p><p class="callout__texto">XSS por <code>innerHTML</code>, XHR sincrónico, <code>document.write</code> y datos personales en consola.</p></div>

<p class="apa-tabla-titulo"><strong>Tabla 3</strong><br><em>Hallazgos principales de la auditoría</em></p>

| N.º | Línea | Fragmento | Tipología | Severidad | Impacto |
|---|---|---|---|---|---|
| 1 | 49 | `saludo.innerHTML = "Hola " + nombre.value` | Seguridad | Crítico | XSS: el nombre se interpreta como HTML |
| 2 | 73 | `xhr.open("POST", url, false)` | Desactualizado / Rendimiento | Crítico | Bloquea el hilo principal y congela la interfaz |
| 3 | 81-83 | `document.write(...)` y `form.reset()` | Desactualizado / Lógica | Crítico | Reemplaza el documento y lanza `TypeError` |
| 4 | 65 | `console.log("... " + email.value)` | Seguridad | Crítico | Expone correo y consentimiento en consola |
| 5 | 42-44 | `localStorage.setItem(...)` sin `try/catch` | Calidad | Moderado | Falla en modo privado o cuota llena |
| 6 | 50 | `addEventListener` dentro de `render()` | Rendimiento / Lógica | Moderado | Acumula listeners en cada pulsación |

<p class="apa-nota"><em>Nota.</em> El inventario completo, con la línea, el fragmento textual, la clasificación y el impacto, se presenta en el Anexo C y en el informe E3.1.</p>

## Ciclo AVIA aplicado

En la etapa Analizar se detectaron los catorce hallazgos antes de ejecutar el código. El análisis se centró en cuatro preguntas: qué datos del usuario entran al DOM, qué llamadas de red bloquean o fallan en silencio, qué estado sobrevive a la recarga y qué eventos se registran más de una vez. En la etapa Verificar, el archivo se ejecutó en Chrome con DevTools abierto. La consola registró un 404 de `favicon.ico`, el correo del usuario impreso en consola, un `TypeError` por `form.reset()` después de `document.write` y una advertencia de envío cancelado. El saludo con un nombre que contenía `<b>` se renderizó con negrita, evidencia visible de la inyección de marcado.

En la etapa Iterar se combinaron correcciones manuales y prompts de corrección. El primer prompt pidió reemplazar `innerHTML` por `textContent` y explicar por qué esa sustitución elimina el XSS. El segundo pidió sustituir el XHR sincrónico por `fetch` asíncrono con `await`, `AbortController` y comprobación de `response.ok`, sin `document.write` y conservando el borrador si falla la red. El tercer prompt pidió claves con namespace `resumia_form_*`, `try/catch` en el almacenamiento, restauración solo si el valor existe y una marca `resumia_usuario_convertido`. Las correcciones manuales completaron lo que el modelo no resolvió: etiquetas asociadas, `aria-describedby`, región `aria-live`, honeypot y eliminación de listeners duplicados.

En la etapa Ajustar se reescribió el prompt base con restricciones obligatorias: nada de `innerHTML` con datos de usuario, nada de XHR sincrónico ni `document.write`, `localStorage` dentro de `try/catch` y con claves namespaced, prohibición de registrar datos personales, etiquetas y regiones accesibles, script al final del `body` dentro de una IIFE y comprobación de `response.ok`. Ese prompt se convirtió en el contrato de las generaciones posteriores.

## Comparación antes/después

La Tabla 4 compara los tres hallazgos más críticos.

<p class="apa-tabla-titulo"><strong>Tabla 4</strong><br><em>Comparación de los tres hallazgos críticos</em></p>

| N.º | Antes | Después | Razón técnica |
|---|---|---|---|
| 1 | `saludo.innerHTML = "Hola " + nombre.value` | `exitoTexto.textContent = "Gracias, " + nombre` | `textContent` inserta texto y no analiza etiquetas; elimina la superficie de XSS |
| 2 | XHR con `false` y `send` sin control | `await fetch(...)` con `AbortController` y `response.ok` | `fetch` no bloquea; `await` ordena el flujo; `response.ok` distingue éxito de error |
| 3 | `document.write(...)` y `reset()` posterior | Ocultar el formulario, mostrar el bloque de éxito y persistir la conversión | No se destruye el documento ni se pierde la referencia al formulario |

<p class="apa-nota"><em>Nota.</em> La comparación completa, con el código corregido, se encuentra en el informe E3.1 y en `codigo_corregido.html`.</p>

## Protocolo personal de auditoría

El protocolo se organizó en tres categorías: seguridad, calidad del código y rendimiento. La categoría de seguridad verifica el uso de `innerHTML` con datos de usuario, la presencia de datos personales en consola o URLs, las credenciales en el código y la validación solo en cliente. La categoría de calidad revisa APIs obsoletas (`var`, `==`, `keyCode`, XHR sincrónico), el manejo de errores, el almacenamiento seguro y la accesibilidad del formulario. La categoría de rendimiento revisa imágenes sin dimensiones, fuentes bloqueantes, listeners duplicados y trabajo de layout en scroll. Cada ítem especifica qué se verifica, cómo se verifica y cuál es la corrección estándar. El protocolo completo se incluye en el Anexo D.

# Resultados

## Calidad técnica y rendimiento

La verificación final se ejecutó sobre el sitio publicado, no sobre una copia local. La Tabla 5 resume los resultados.

<div class="callout callout--exito"><p class="callout__titulo">Verificación en producción</p><p class="callout__texto">100 en Performance, Accessibility, Best Practices y SEO · 0 errores de consola · 0 respuestas 4xx.</p></div>

<p class="apa-tabla-titulo"><strong>Tabla 5</strong><br><em>Resultados de la verificación en producción</em></p>

| Indicador | Resultado |
|---|---|
| Disponibilidad de la URL | HTTP 200 |
| Versión desplegada | Idéntica al repositorio en los siete archivos principales |
| Consola del navegador | 0 errores, 0 excepciones |
| Recursos | 0 respuestas 4xx/5xx |
| Lighthouse Performance | 100 |
| Lighthouse Accessibility | 100 |
| Lighthouse Best Practices | 100 |
| Lighthouse SEO | 100 |
| Largest Contentful Paint | 1.0 s |
| Total Blocking Time | 60 ms |
| Cumulative Layout Shift | 0.001 |
| Responsive | 375, 768 y 1280 px verificados |

<p class="apa-nota"><em>Nota.</em> Medición con Lighthouse 13.6.0, emulación móvil y throttling simulado, el 30 de noviembre de 2026. El reporte completo se conserva en `docs/unidad3/E34_memoria/verificacion/`.</p>

<figure class="apa-figura">
  <p class="apa-figura-titulo"><strong>Figura 2</strong><br><em>Reporte Lighthouse del sitio publicado</em></p>
  <img src="verificacion/lighthouse_live.png" alt="Reporte Lighthouse con 100 en las cuatro categorías">
  <figcaption><em>Nota.</em> La captura corresponde a la verificación del 30 de noviembre de 2026 sobre GitHub Pages.</figcaption>
</figure>

<figure class="apa-figura">
  <p class="apa-figura-titulo"><strong>Figura 3</strong><br><em>Vista de la landing publicada</em></p>
  <img src="verificacion/sitio_publicado.png" alt="Vista superior de la landing de ResumIA publicada">
  <figcaption><em>Nota.</em> La versión final incluye hero con garantías, beneficios en rejilla 3 + 2, testimonios en tres columnas, FAQ partido, contador y formulario en dos columnas. Adaptado de la captura de producción.</figcaption>
</figure>

## Funcionalidad del formulario

Las pruebas automatizadas y manuales confirmaron el flujo completo. El autoguardado registró las cuatro claves `resumia_form_*`; la recarga restauró nombre, correo, perfil y consentimiento, y mostró el aviso de borrador recuperado. El envío devolvió un `POST` 200 con el JSON esperado. Tras el envío, el formulario se ocultó, el borrador se eliminó y el almacenamiento conservó `resumia_usuario_convertido` y `resumia_usuario_nombre`. La recarga posterior mantuvo el mensaje de usuario convertido. La evidencia se conserva en capturas del panel Application y de la pestaña Network.

## Repositorio y gestión

El repositorio público se organizó con Conventional Commits (Conventional Commits, n.d.), un README profesional, seis Issues etiquetados y cerrados con referencia al commit de resolución, y un tablero Kanban con ocho tarjetas (GitHub, n.d.-a). El historial permite reconstruir la evolución del producto: identidad visual, copy, accesibilidad, validación, modo oscuro, persistencia, snippets y documentación. GitHub Pages publica la rama `master` y la URL responde públicamente (GitHub, n.d.-b). La verificación de publicación comparó los archivos servidos con el repositorio y confirmó que la versión desplegada es la versión final, no una copia anterior.

## Videos del proyecto

<p class="apa-video">La demostración del módulo de persistencia (2 min 18 s) está disponible en <https://kanonufo.github.io/landing-page-ia/docs/unidad3/E32_persistencia/demo_persistencia.mp4>.</p>

<p class="apa-video">La presentación oral del proyecto (11 min 21 s) está disponible en <https://youtu.be/RWPANQKzXgY>.</p>


# Decisiones técnicas

La Tabla 6 resume las cinco decisiones que podrían haber sido distintas y que tuvieron mayor impacto.

<p class="apa-tabla-titulo"><strong>Tabla 6</strong><br><em>Decisiones técnicas y alternativas consideradas</em></p>

| Decisión | Alternativa | Elección | Justificación |
|---|---|---|---|
| Persistencia | Cookies o sessionStorage | localStorage con namespace | Sobrevive al cierre de pestaña, no viaja en cada petición y reduce la exposición |
| Servicio de captura | Netlify Forms o EmailJS | Formspree (demo con httpbin) | Funciona en GitHub Pages sin backend y acepta JSON |
| Arquitectura JS | Un único `script.js` | Cinco módulos IIFE | Aísla responsabilidades, evita colisiones y facilita la auditoría |
| Animaciones | Mostrar todo o animar con JS pesado | IntersectionObserver + CSS | Bajo costo, respeta `prefers-reduced-motion` y no bloquea el render |
| Tipografías | Autoalojar o `@import` | Google Fonts con `preload` y carga no bloqueante | Mantiene Lora/Inter sin bloquear el primer pintado |

<p class="apa-nota"><em>Nota.</em> La sexta decisión, el contador con fecha persistida, se describe en el apartado de persistencia. Todas las alternativas se evaluaron con criterios de rendimiento, privacidad, mantenibilidad y coherencia con GitHub Pages.</p>

La decisión de usar tokens en lugar de un framework de utilidades respondió a una restricción del curso —sin frameworks ni librerías— y a una razón técnica: los tokens permiten cambiar el tema completo redefiniendo valores, sin tocar la estructura de los componentes. La decisión de separar el JavaScript en módulos IIFE respondió a la necesidad de auditar y explicar cada snippet por separado; un solo archivo habría funcionado, pero habría ocultado las responsabilidades. La decisión de mantener `httpbin` en la demo, en lugar de simular un envío, respondió a la honestidad de la evidencia: el evaluador puede abrir Network y ver un `POST` real, un estado 200 y el cuerpo enviado.

# Discusión

La IA generativa no reemplaza al desarrollador: desplaza el valor del trabajo. Cuando el código se produce en segundos, lo escaso deja de ser escribirlo y pasa a ser decidir qué construir, verificarlo y responder por él. Esa es la transformación central de este proyecto. Al principio usaba Gemini como una máquina de respuestas; al final lo usaba como una máquina de borradores que exigía revisión. El cambio no fue técnico, fue de posición: dejé de preguntar “¿funciona?” y empecé a preguntar “¿qué pasa si falla?”.

Las competencias que se vuelven más valiosas son las que la IA no puede garantizar: formular un problema con restricciones claras, leer código ajeno con sospecha metódica, diseñar pruebas que revelen lo que la mirada no ve, decidir con criterios de producto y comunicar el proceso. Las que se pueden delegar son las mecánicas: la primera versión de una maqueta, la traducción de una idea a estructura HTML, la generación de variantes de copy y la documentación repetitiva. La frontera no está entre “creativo” y “técnico”, sino entre “reversible” y “crítico”. Un degradado se puede delegar; una validación que decide si un correo se guarda, no.

Los límites de Gemini aparecieron en los lugares previsibles y en otros que no esperaba. Fue fuerte en estructura, copy y patrones conocidos; fue débil en contexto acumulado —olvidaba restricciones dadas tres prompts antes—, en seguridad —usaba `innerHTML` sin señalarlo— y en verificación —afirmaba que algo funcionaba sin poder ejecutarlo—. Los superé con tres prácticas: prompts con restricciones explícitas y ejemplos, revisión estática antes de ejecutar y evidencia real de DevTools después. La consola fue la jueza: si decía “No issues”, la discusión terminaba.

El rediseño visual final confirma la misma lección en otro plano. La primera versión era funcional, pero las rejillas asimétricas, el formulario demasiado ancho y la falta de jerarquía en el hero hacían que la página pareciera un ejercicio y no un producto. La mejora no consistió en añadir efectos, sino en tomar decisiones de composición: centrar la última fila de beneficios, usar tres columnas para los testimonios, partir el FAQ y el formulario en dos columnas, convertir el contador en una tarjeta oscura y añadir un menú móvil accesible. Esas decisiones se verificaron con capturas y con Lighthouse; la estética no se evaluó por gusto, sino por su efecto sobre la claridad y la conversión.

Volveré a usar este flujo en proyectos reales, con dos condiciones. Primero, nunca en rutas que toquen datos personales, autenticación o pagos sin una revisión humana y pruebas específicas. Segundo, siempre con un sistema de diseño y un protocolo de auditoría escritos antes de generar, porque la IA rinde mejor cuando hereda reglas y peor cuando improvisa. La experiencia concreta de este proyecto lo demuestra: los cuatro snippets solo fueron coherentes cuando existieron tokens, convención y protocolo; el formulario solo fue confiable cuando el autoguardado, la limpieza y el estado convertido se probaron con evidencia.

<div class="page-break"></div>

# Conclusiones

El proyecto cumplió los objetivos propuestos. La landing page está publicada, responde públicamente y obtiene 100 puntos en las cuatro categorías de Lighthouse. El formulario implementa las cinco funciones exigidas y su comportamiento se verificó con evidencia de DevTools y de la red. La auditoría identificó catorce hallazgos y corrigió los cuatro críticos; el código final no registra errores de consola ni respuestas 4xx. El sistema de diseño, los cuatro snippets y la documentación permiten que otra persona entienda, reproduzca y continúe el trabajo.

La conclusión que me llevo no es que la IA sea buena o mala, sino que amplifica. Amplifica la velocidad de quien sabe qué quiere y la deuda de quien no revisa. En ResumIA, esa diferencia se ve en una línea: `innerHTML` habría bastado para que el saludo se viera bien; `textContent` es lo que hace que el saludo sea seguro. Elegir la segunda no fue una decisión estética. Fue la prueba de que el criterio humano sigue siendo el componente no delegable del desarrollo.

<div class="callout callout--cita"><p>“<code>innerHTML</code> habría bastado para que el saludo se viera bien; <code>textContent</code> es lo que hace que el saludo sea seguro.”</p></div>

# Recomendaciones

Para una versión de producción se recomienda sustituir `httpbin` por un endpoint real de Formspree, añadir validación y límites de tasa en el servidor, y definir una política de retención de datos. También se recomienda ampliar las pruebas automatizadas con Playwright para cubrir validación, restauración y envío en varios navegadores, y mantener el protocolo de auditoría como lista de verificación obligatoria antes de cada despliegue. En el plano visual, el siguiente paso sería medir el efecto del rediseño sobre la conversión con pruebas A/B y analizar el comportamiento en dispositivos de gama baja.

<div class="page-break"></div>

# Referencias

<div class="apa-referencias">

American Psychological Association. (2020). *Publication manual of the American Psychological Association* (7th ed.). https://doi.org/10.1037/0000165-000

Budiu, R. (2026, November 6). *Usability 101: Introduction to usability*. Nielsen Norman Group. https://www.nngroup.com/articles/usability-101-introduction-to-usability/

Conventional Commits. (n.d.). *Conventional Commits 1.0.0*. https://www.conventionalcommits.org/en/v1.0.0/

Formspree. (n.d.). *Formspree Docs*. https://help.formspree.io/

GitHub. (n.d.-a). *About Projects*. https://docs.github.com/en/issues/planning-and-tracking-with-projects/learning-about-projects/about-projects

GitHub. (n.d.-b). *What is GitHub Pages?* https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages

Google. (n.d.-a). *Google AI Studio*. https://aistudio.google.com/

Google. (n.d.-b). *Introduction to Lighthouse*. https://developer.chrome.com/docs/lighthouse/overview

Google. (n.d.-c). *PageSpeed Insights*. https://pagespeed.web.dev/

Krug, S. (2014). *Don't make me think, revisited: A common sense approach to web usability* (3rd ed.). New Riders.

Mozilla. (2026a, June 8). *Fetch API*. MDN Web Docs. https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API

Mozilla. (2026b, October 12). *Window: localStorage property*. MDN Web Docs. https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage

OWASP Foundation. (n.d.). *Cross Site Scripting (XSS)*. https://community.owasp.org/attacks/xss/

Sommerville, I. (2016). *Software engineering* (10th ed.). Pearson.

W3C. (2018). *Web Content Accessibility Guidelines (WCAG) 2.1*. https://www.w3.org/TR/WCAG21/

WHATWG. (n.d.). *HTML Standard*. https://html.spec.whatwg.org/

</div>

<div class="page-break"></div>

# Anexos

## Anexo A. Entregables y evidencias

<p class="apa-tabla-titulo"><strong>Tabla A1</strong><br><em>Entregables de la Unidad 3 y evidencia principal</em></p>

| Entregable | Artefacto | Evidencia |
|---|---|---|
| E3.0 | Repositorio, GitHub Pages y reflexión | URL pública, Issues #1–#6, tablero Kanban y PDF de reflexión |
| E3.1 | Informe de auditoría y código corregido | 14 hallazgos, ciclo AVIA, comparación y protocolo de 12 ítems |
| E3.2 | Diseño de persistencia y video | PDF de diseño, `persistencia.html`, video de 2:18 y capturas de DevTools |
| E3.3 | Sistema de diseño y snippets | 16 tokens documentados, 4 prompts CREDA, 4 snippets y Lighthouse |
| E3.4 | Landing completa y memoria | Sitio publicado, memoria de 12 páginas, informe APA, anexo de verificación, video de presentación y video de persistencia |

<p class="apa-nota"><em>Nota.</em> Los archivos se conservan en `docs/unidad3/` y las URLs se repiten en el README del repositorio.</p>

## Anexo B. Prompts principales del proceso

<div class="apa-prompt">

**Prompt 1. Exploración.** Actúa como estratega de producto. Define el buyer persona de una landing para un asistente de IA que resume PDFs académicos: dolores, deseos, objeciones y criterios de decisión. Devuelve una tabla y tres implicaciones para el copy.

**Prompt 2. Definición.** Con el buyer persona anterior, propón la estructura de secciones y el copy del hero. Una sola idea por sección, tono académico y claro, sin superlativos. Incluye un titular de máximo 9 palabras y un subtítulo de máximo 35.

**Prompt 3. Generación.** Genera el HTML semántico de la landing con las secciones acordadas. Usa BEM, atributos ARIA donde aporten significado, imágenes con dimensiones y un formulario accesible. Sin frameworks.

**Prompt 4. Refinamiento.** Revisa el HTML contra WCAG 2.1 AA: contraste, foco visible, etiquetas, jerarquía de encabezados y regiones de error. Devuelve solo los cambios necesarios, con la razón técnica de cada uno.

**Prompt 5. Consolidación.** Documenta el proyecto para otra persona: README con propósito, stack, cómo ejecutar, cómo personalizar y créditos. Añade el diario de prompts y las decisiones técnicas con su alternativa descartada.

</div>

<p class="apa-nota"><em>Nota.</em> Los prompts de corrección de la auditoría se documentan en el informe E3.1 y en el Anexo C de este informe.</p>

## Anexo C. Inventario completo de hallazgos

<p class="apa-tabla-titulo"><strong>Tabla C1</strong><br><em>Inventario de los catorce hallazgos de la auditoría</em></p>

| N.º | Línea | Tipología | Severidad | Impacto |
|---|---|---|---|---|
| 1 | 49 | Seguridad | Crítico | XSS por `innerHTML` con el nombre |
| 2 | 73 | Desactualizado / Rendimiento | Crítico | XHR sincrónico bloquea la interfaz |
| 3 | 81-83 | Desactualizado / Lógica | Crítico | `document.write` destruye el documento |
| 4 | 65 | Seguridad | Crítico | Correo y consentimiento en consola |
| 5 | 42-44 | Calidad | Moderado | `localStorage` sin `try/catch` ni namespace |
| 6 | 50 | Rendimiento / Lógica | Moderado | Listeners duplicados en `render()` |
| 7 | 35-38, 54 | Desactualizado | Menor | `var`, `==` y `keyCode` obsoletos |
| 8 | 8 | Rendimiento | Moderado | `@import` de fuentes bloquea el render |
| 9 | 68 | Calidad | Menor | `alert` bloqueante y no accesible |
| 10 | 72-83 | Calidad | Moderado | `xhr.send` sin `try/catch` ni `onerror` |
| 11 | 20-28 | Lógica / Accesibilidad | Moderado | Campos sin `label` ni `aria-describedby` |
| 12 | 94-96 | Lógica | Menor | Restauración devuelve la cadena `"null"` |
| 13 | 19 | Calidad / Seguridad | Menor | `onsubmit` inline impide una CSP estricta |
| 14 | 87-90 | Rendimiento | Menor | Lectura de layout en cada `scroll` |

<p class="apa-nota"><em>Nota.</em> El fragmento textual y la explicación de cada hallazgo se encuentran en el informe E3.1.</p>

## Anexo D. Protocolo personal de auditoría

<p class="apa-tabla-titulo"><strong>Tabla D1</strong><br><em>Protocolo de 12 ítems en tres categorías</em></p>

| Categoría | Ítem | Verificación | Corrección estándar |
|---|---|---|---|
| Seguridad | S1 | Uso de `innerHTML` con datos de usuario | `textContent` o `createElement` |
| Seguridad | S2 | Datos personales en consola o URLs | Eliminar el log y usar mensajes sin PII |
| Seguridad | S3 | Credenciales o claves en el código | Variables de entorno o endpoint público |
| Seguridad | S4 | Validación solo en cliente | Revalidar en el servidor |
| Calidad | C1 | APIs obsoletas (`var`, `==`, `keyCode`) | `const`/`let`, `===`, `key` |
| Calidad | C2 | Manejo de errores | `try/catch`, `response.ok` y rutas de fallo |
| Calidad | C3 | Almacenamiento seguro | `try/catch` y claves namespaced |
| Calidad | C4 | Accesibilidad del formulario | `label`, `aria-describedby`, `role="alert"` |
| Rendimiento | R1 | Imágenes sin dimensiones | `width`, `height`, `loading`, `decoding` |
| Rendimiento | R2 | Fuentes bloqueantes | `preconnect`, `preload`, carga no bloqueante |
| Rendimiento | R3 | Listeners duplicados | Registrar una vez fuera del render |
| Rendimiento | R4 | Trabajo en scroll | `requestAnimationFrame` y `{ passive: true }` |

<p class="apa-nota"><em>Nota.</em> El protocolo se aplicó a la auditoría de este proyecto y se propone como lista de verificación para proyectos futuros.</p>
