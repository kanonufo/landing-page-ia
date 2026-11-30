/* =====================================================================
   ResumIA — core.js
   Utilidades base de la página: tema claro/oscuro, cabecera al hacer
   scroll, animaciones de aparición y año del pie.
   Se ejecuta dentro de una IIFE para no contaminar el ámbito global.
   ===================================================================== */
(function () {
  "use strict";

  /* Marca que JavaScript está activo: habilita los estados iniciales
     de las animaciones definidas en CSS. */
  document.documentElement.classList.add("js");

  /* =====================  Año dinámico  ===================== */

  function actualizarAnio() {
    const anio = document.getElementById("anio");
    if (anio) {
      anio.textContent = String(new Date().getFullYear());
    }
  }

  /* =====================  Animaciones de aparición  ===================== */

  function iniciarObservadorScroll() {
    const secciones = document.querySelectorAll(".animate-on-scroll");

    // Sin soporte de IntersectionObserver: se muestran todas directamente.
    if (!("IntersectionObserver" in window)) {
      secciones.forEach((seccion) => seccion.classList.add("is-visible"));
      return;
    }

    const observador = new IntersectionObserver(
      (entradas, obs) => {
        entradas.forEach((entrada) => {
          if (entrada.isIntersecting) {
            entrada.target.classList.add("is-visible");
            obs.unobserve(entrada.target); // animar una sola vez
          }
        });
      },
      { threshold: 0.15 }
    );

    secciones.forEach((seccion) => observador.observe(seccion));
  }

  /* =====================  Cabecera con scroll  ===================== */

  function iniciarEfectoHeader() {
    const cabecera = document.querySelector(".cabecera");
    if (!cabecera) return;

    let pendiente = false;

    const aplicar = () => {
      cabecera.classList.toggle("cabecera--scrolled", window.scrollY > 80);
      pendiente = false;
    };

    const manejarScroll = () => {
      if (pendiente) return;
      pendiente = true;
      window.requestAnimationFrame(aplicar);
    };

    aplicar(); // estado correcto si se recarga con scroll
    window.addEventListener("scroll", manejarScroll, { passive: true });
  }

  /* =====================  Menú móvil  ===================== */

  function iniciarMenuMovil() {
    const boton = document.querySelector(".cabecera__menu-boton");
    const menu = document.getElementById("menu-principal");
    if (!boton || !menu) return;

    const cerrar = () => {
      menu.classList.remove("is-open");
      boton.setAttribute("aria-expanded", "false");
      boton.setAttribute("aria-label", "Abrir menú de navegación");
    };

    boton.addEventListener("click", () => {
      const abierto = menu.classList.toggle("is-open");
      boton.setAttribute("aria-expanded", abierto ? "true" : "false");
      boton.setAttribute("aria-label", abierto ? "Cerrar menú de navegación" : "Abrir menú de navegación");
    });

    // Cierra al elegir un enlace del menú.
    menu.addEventListener("click", (evento) => {
      if (evento.target.closest("a")) cerrar();
    });

    // Cierra con Escape y devuelve el foco al botón.
    document.addEventListener("keydown", (evento) => {
      if (evento.key === "Escape" && menu.classList.contains("is-open")) {
        cerrar();
        boton.focus();
      }
    });

    // Cierra al tocar fuera de la cabecera.
    document.addEventListener("click", (evento) => {
      if (!menu.classList.contains("is-open")) return;
      if (evento.target.closest(".cabecera__nav") || evento.target.closest(".cabecera__menu-boton")) return;
      cerrar();
    });
  }

  /* =====================  Tema claro / oscuro  ===================== */

  function aplicarTema(tema, boton) {
    document.documentElement.setAttribute("data-tema", tema);
    boton.setAttribute("aria-pressed", tema === "oscuro" ? "true" : "false");
    boton.setAttribute("aria-label", tema === "oscuro" ? "Activar modo claro" : "Activar modo oscuro");
    boton.textContent = tema === "oscuro" ? "☀️" : "🌙";
  }

  function obtenerTemaInicial() {
    let guardado = null;
    try {
      guardado = localStorage.getItem("resumia_tema");
    } catch (e) {
      guardado = null; // almacenamiento no disponible: se usa el sistema
    }
    if (guardado === "oscuro" || guardado === "claro") return guardado;
    return window.matchMedia("(prefers-color-scheme: dark)").matches ? "oscuro" : "claro";
  }

  function iniciarTema() {
    const boton = document.querySelector(".tema-toggle");
    if (!boton) return;

    aplicarTema(obtenerTemaInicial(), boton);

    boton.addEventListener("click", () => {
      const esOscuro = document.documentElement.getAttribute("data-tema") === "oscuro";
      const nuevoTema = esOscuro ? "claro" : "oscuro";
      aplicarTema(nuevoTema, boton);
      try {
        localStorage.setItem("resumia_tema", nuevoTema);
      } catch (e) {
        // Sin persistencia disponible: el tema se mantiene en la sesión.
      }
    });
  }

  /* =====================  Parallax del hero  ===================== */

  function iniciarParallaxHero() {
    const media = document.querySelector(".resumia-hero__media");
    if (!media) return;

    const reducido = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reducido.matches) return;

    let pendiente = false;

    function actualizar() {
      // En móvil no se aplica el efecto.
      if (window.innerWidth < 900) {
        media.style.transform = "";
        pendiente = false;
        return;
      }
      const desplazamiento = Math.min(window.scrollY, 600);
      media.style.transform = `translate3d(0, ${(-desplazamiento * 0.035).toFixed(2)}px, 0)`;
      pendiente = false;
    }

    function solicitar() {
      if (pendiente) return;
      pendiente = true;
      window.requestAnimationFrame(actualizar);
    }

    window.addEventListener("scroll", solicitar, { passive: true });
    window.addEventListener("resize", solicitar, { passive: true });
    actualizar();
  }

  /* =====================  Arranque  ===================== */

  actualizarAnio();
  iniciarObservadorScroll();
  iniciarEfectoHeader();
  iniciarMenuMovil();
  iniciarTema();
  iniciarParallaxHero();
})();
