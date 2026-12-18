/**
 * INICIO-MOVIMIENTO.JS — movimiento de la home (estilos en css/inicio-movimiento.css).
 *  - Títulos que se revelan palabra por palabra al entrar en pantalla.
 *  - Fotos que se descubren con un recorte (clip-path).
 *  - Contadores numéricos ([data-contar]).
 *  - Trazo SVG que une los tres pasos y se dibuja con el scroll.
 *  - Cinta de servicios que se acelera, se invierte y se inclina según la
 *    velocidad del scroll, y se pausa fuera de pantalla.
 *  - Botones magnéticos y tarjetas con inclinación 3D (solo puntero fino).
 * Nada de esto corre con "reducir movimiento" ni con el modo accesible.
 */
(function () {
  "use strict";
  var mm = window.matchMedia;
  var reducir = (mm && mm("(prefers-reduced-motion: reduce)").matches) ||
    document.documentElement.classList.contains("modo-accesible");
  if (reducir || !("IntersectionObserver" in window)) return;
  var finoPuntero = mm && mm("(hover: hover) and (pointer: fine)").matches;

  function alEntrar(els, fn, opciones) {
    var o = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { fn(e.target); o.unobserve(e.target); } });
    }, opciones || { rootMargin: "0px 0px -12% 0px" });
    els.forEach(function (el) { o.observe(el); });
  }

  /* ── Títulos palabra por palabra ── */
  function partir(el) {
    var i = 0, nodos = [], w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
    while (w.nextNode()) nodos.push(w.currentNode);
    nodos.forEach(function (t) {
      var partes = t.nodeValue.split(/(\s+)/), frag = document.createDocumentFragment();
      partes.forEach(function (p) {
        if (!p) return;
        if (/^\s+$/.test(p)) { frag.appendChild(document.createTextNode(" ")); return; }
        var caja = document.createElement("span"), pal = document.createElement("span");
        caja.className = "pv"; pal.textContent = p; pal.style.setProperty("--i", i++);
        caja.appendChild(pal); frag.appendChild(caja);
      });
      t.parentNode.replaceChild(frag, t);
    });
    // el título deja de usar el revelado general (.rv) para no animar dos veces
    el.classList.remove("rv", "from-bottom", "d1", "d2", "visible");
    el.classList.add("pv-listo");
  }
  var titulos = [].slice.call(document.querySelectorAll("main .section-title, main .cta-final-title"));
  titulos.forEach(partir);
  alEntrar(titulos, function (el) { el.classList.add("pv-on"); });

  /* ── Fotos con recorte ── */
  var fotos = [].slice.call(document.querySelectorAll(".empatia-foto img, #espacio figure img"));
  fotos.forEach(function (img) { img.classList.add("clip-listo"); });
  alEntrar(fotos, function (img) { img.classList.add("clip-on"); }, { rootMargin: "0px 0px -8% 0px" });

  /* ── Contadores ── */
  var cifras = [].slice.call(document.querySelectorAll("[data-contar]"));
  alEntrar(cifras, function (el) {
    var fin = +el.getAttribute("data-contar"), ini = fin > 1000 ? fin - 30 : 0, t0 = null, dur = 1400;
    function paso(t) {
      if (t0 === null) t0 = t;
      var k = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - k, 4);
      el.textContent = Math.round(ini + (fin - ini) * e);
      if (k < 1) requestAnimationFrame(paso);
    }
    el.textContent = ini;
    requestAnimationFrame(paso);
  });

  /* ── Trazo de los tres pasos ── */
  var grilla = document.querySelector(".steps-grid");
  if (grilla) {
    grilla.insertAdjacentHTML("afterbegin",
      '<svg class="pasos-trazo" viewBox="0 0 600 4" preserveAspectRatio="none" aria-hidden="true">' +
      '<defs><linearGradient id="pasosGrad" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="600" y2="0"><stop offset="0" stop-color="#2aaec2"/><stop offset=".5" stop-color="#7ed6e4"/><stop offset="1" stop-color="#2aaec2"/></linearGradient></defs>' +
      '<path class="pt-base" d="M0 2 L600 2"/>' +
      '<path class="pt-luz" pathLength="1" stroke-dasharray="1" stroke-dashoffset="1" d="M0 2 L600 2"/></svg>');
    grilla.classList.add("con-trazo");
    var luz = grilla.querySelector(".pt-luz"), pend = false;
    var dibujar = function () {
      pend = false;
      var r = grilla.getBoundingClientRect(), vh = innerHeight;
      var k = Math.max(0, Math.min(1, (vh * 0.9 - r.top) / (vh * 0.55)));
      luz.setAttribute("stroke-dashoffset", (1 - k).toFixed(3));
    };
    addEventListener("scroll", function () { if (!pend) { pend = true; requestAnimationFrame(dibujar); } }, { passive: true });
    dibujar();
  }

  /* ── Cinta de servicios ── */
  var cinta = document.querySelector(".cinta");
  if (cinta) {
    var pista = cinta.querySelector(".cinta-pista"), grupo = pista.querySelector(".cinta-grupo");
    pista.appendChild(grupo.cloneNode(true)); // copia para que el bucle no tenga cortes
    var x = 0, dir = -1, vel = 0, inclin = 0, ultY = scrollY, ultT = performance.now(), activa = false, raf = 0;
    var BASE = 40; // px por segundo
    addEventListener("scroll", function () {
      var t = performance.now(), dy = scrollY - ultY, dt = Math.max(16, t - ultT);
      if (dy) dir = dy > 0 ? -1 : 1; // bajar: hacia la izquierda; subir: se invierte
      vel = Math.max(-3000, Math.min(3000, dy / dt * 1000));
      ultY = scrollY; ultT = t;
    }, { passive: true });
    var previo = 0;
    var cuadro = function (t) {
      if (!activa) return;
      var dt = Math.min(0.05, (t - (previo || t)) / 1000); previo = t;
      vel *= 0.9; // la velocidad del scroll se disipa
      var extra = Math.abs(vel) * 0.35;
      x += dir * (BASE + extra) * dt;
      var ancho = grupo.offsetWidth;
      if (ancho) { if (x <= -ancho) x += ancho; if (x > 0) x -= ancho; }
      var objetivo = Math.max(-8, Math.min(8, -vel / 120));
      inclin += (objetivo - inclin) * 0.12;
      pista.style.transform = "translate3d(" + x.toFixed(2) + "px,0,0) skewX(" + inclin.toFixed(2) + "deg)";
      raf = requestAnimationFrame(cuadro);
    };
    new IntersectionObserver(function (es) {
      activa = es[0].isIntersecting;
      if (activa) { previo = 0; cancelAnimationFrame(raf); raf = requestAnimationFrame(cuadro); }
      else cancelAnimationFrame(raf);
    }).observe(cinta);
  }

  /* ── Microinteracciones con puntero fino ── */
  if (!finoPuntero) return;
  [].slice.call(document.querySelectorAll(".btn-hero-main, .btn-hero-ghost, .nav-cta, .fab, .cta-final .btn-hero-main")).forEach(function (b) {
    b.classList.add("magnetico");
    b.addEventListener("pointermove", function (e) {
      var r = b.getBoundingClientRect();
      var dx = (e.clientX - r.left - r.width / 2) / r.width, dy = (e.clientY - r.top - r.height / 2) / r.height;
      b.style.translate = (dx * 10).toFixed(1) + "px " + (dy * 8).toFixed(1) + "px";
    });
    b.addEventListener("pointerleave", function () { b.style.translate = ""; });
  });
  [].slice.call(document.querySelectorAll(".pain-card, .step-card, .trust-card, .persona-card")).forEach(function (c) {
    c.classList.add("inclina");
    c.addEventListener("pointermove", function (e) {
      var r = c.getBoundingClientRect();
      var px = (e.clientX - r.left) / r.width - .5, py = (e.clientY - r.top) / r.height - .5;
      c.classList.add("inclinando");
      c.style.transform = "perspective(900px) rotateX(" + (-py * 6).toFixed(2) + "deg) rotateY(" + (px * 8).toFixed(2) + "deg) translateY(-4px)";
    });
    c.addEventListener("pointerleave", function () { c.classList.remove("inclinando"); c.style.transform = ""; });
  });
})();
