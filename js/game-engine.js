/**
 * GAME-ENGINE.JS — Motor común para todos los juegos
 * ======================================================
 * Cada juego individual (js/juegos/*.js) sólo se ocupa de SU propia
 * mecánica: dibuja su tablero dentro de `#juego-area` y llama a las
 * funciones de este motor para sumar puntos, restar vidas, terminar
 * la partida, etc. El motor se encarga de: HUD, cronómetro, vidas,
 * sonido, vibración, guardado de resultados, XP, logros y pantalla
 * final.
 *
 * Uso típico dentro de un juego:
 *
 *   GameEngine.iniciar({
 *     juegoId: "memoria-clasica",
 *     vidas: 3,               // null = sin vidas
 *     tiempoSegundos: null,   // null = sin cronómetro
 *   });
 *   ...
 *   GameEngine.sumarPuntos(10);
 *   GameEngine.restarVida();
 *   GameEngine.terminar({ puntaje: 120, exito: true, mensaje: "¡Muy bien!" });
 *
 * Los botones de "volver"/"pausa: salir"/"otro juego" van a juegos.html
 * por defecto, pero algunos de estos mismos juegos (js/juegos/*.js) ahora
 * también se reproducen desde Mindfulness (mindfulness-item.html), que
 * setea `window.__geVolverA = "mindfulness.html"` ANTES de inyectar el
 * script del juego para que esos botones vuelvan al portal correcto.
 */

const GameEngine = (() => {
  /* ── Reloj pausable ─────────────────────────────────────────────
   * Muchos juegos usan sus propios setTimeout/setInterval/rAF (círculos
   * que escapan, burbujas, obstáculos que caen, barras de tiempo). Antes,
   * "Pausa" sólo frenaba el cronómetro del HUD: debajo del cartel de
   * pausa los obstáculos seguían cayendo y se perdían vidas sin poder
   * jugar. En vez de tocar cada juego, el motor envuelve esas funciones
   * para que el tiempo del juego NO avance mientras está en pausa (ni con
   * la pestaña oculta, que pausa sola). El motor usa siempre los nativos. */
  const nativo = {
    setTimeout: window.setTimeout.bind(window),
    clearTimeout: window.clearTimeout.bind(window),
    setInterval: window.setInterval.bind(window),
    clearInterval: window.clearInterval.bind(window),
    raf: window.requestAnimationFrame.bind(window),
    cancelRaf: window.cancelAnimationFrame.bind(window),
  };
  let enPausa = false, pausaDesde = 0, pausaAcumulada = 0;
  const ahoraJuego = () => performance.now() - pausaAcumulada - (enPausa ? performance.now() - pausaDesde : 0);
  let sigId = 1;
  const timers = new Map(); // id propio → id nativo vigente
  const rafPendientes = [];
  function programar(fn, ms, args, repetir) {
    const id = sigId++;
    ms = Math.max(0, Number(ms) || 0);
    let objetivo = ahoraJuego() + ms;
    const revisar = () => {
      if (!timers.has(id)) return;
      const falta = objetivo - ahoraJuego();
      if (enPausa || falta > 1) { timers.set(id, nativo.setTimeout(revisar, enPausa ? 120 : falta)); return; }
      if (repetir) { objetivo += Math.max(ms, 4); timers.set(id, nativo.setTimeout(revisar, Math.max(0, objetivo - ahoraJuego()))); }
      else timers.delete(id);
      if (typeof fn === "function") fn(...args);
    };
    timers.set(id, nativo.setTimeout(revisar, ms));
    return id;
  }
  function cancelar(id) {
    if (timers.has(id)) { nativo.clearTimeout(timers.get(id)); timers.delete(id); }
    else nativo.clearTimeout(id); // ids creados antes del envoltorio
  }
  window.setTimeout = (fn, ms, ...args) => programar(fn, ms, args, false);
  window.setInterval = (fn, ms, ...args) => programar(fn, ms, args, true);
  window.clearTimeout = cancelar;
  window.clearInterval = cancelar;
  window.requestAnimationFrame = (fn) => {
    if (!enPausa) return nativo.raf(fn);
    const id = -(sigId++); rafPendientes.push({ id, fn }); return id;
  };
  window.cancelAnimationFrame = (id) => {
    const i = rafPendientes.findIndex((r) => r.id === id);
    if (i >= 0) rafPendientes.splice(i, 1); else nativo.cancelRaf(id);
  };
  function congelarReloj(pausar) {
    if (pausar === enPausa) return;
    if (pausar) { enPausa = true; pausaDesde = performance.now(); document.documentElement.classList.add("ge-en-pausa"); }
    else {
      pausaAcumulada += performance.now() - pausaDesde; enPausa = false;
      document.documentElement.classList.remove("ge-en-pausa");
      rafPendientes.splice(0).forEach((r) => nativo.raf(r.fn));
    }
  }

  /** Recarga para otra partida salteando la ficha previa de juego.html. */
  function reintentar() {
    try { sessionStorage.setItem("jg-directo", new URLSearchParams(location.search).get("id") || "1"); } catch (e) {}
    window.location.reload();
  }
  let estado = null;
  let alFinalizarCallback = null;

  // beep() vive en js/beep.js (compartido con exercise-engine.js).

  function vibrar(patron = 30) {
    if (navigator.vibrate) navigator.vibrate(patron);
  }

  function crearHUD() {
    const hud = document.createElement("div");
    hud.className = "ge-hud";
    hud.innerHTML = `
      <button class="ge-volver" id="geVolver" aria-label="Volver al portal">←</button>
      <div class="ge-hud-centro">
        <div class="ge-hud-item" id="geTiempo" hidden>⏱ <span>--</span></div>
        <div class="ge-hud-item" id="gePuntos">⭐ <span>0</span></div>
        <div class="ge-hud-item" id="geVidas" hidden></div>
      </div>
      <button class="ge-pausa" id="gePausa" aria-label="Pausar">⏸</button>
    `;
    document.body.prepend(hud);
    document.getElementById("geVolver").addEventListener("click", () => {
      window.location.href = window.__geVolverA || "juegos.html";
    });
    document.getElementById("gePausa").addEventListener("click", () => GameEngine.alternarPausa());
    return hud;
  }

  /**
   * Región aria-live compartida por todos los juegos: sin esto, sumar
   * puntos, perder una vida o terminar la partida son cambios 100%
   * visuales (el HUD se actualiza, pero nadie que use lector de pantalla
   * se entera — no hay foco ahí para que lo lea). "polite" espera a que
   * el lector termine de leer lo que esté leyendo antes de anunciar esto,
   * para no interrumpir a mitad de frase.
   */
  function crearAnunciador() {
    let el = document.getElementById("geAnunciador");
    if (el) return el;
    el = document.createElement("div");
    el.id = "geAnunciador";
    el.setAttribute("aria-live", "polite");
    el.setAttribute("role", "status");
    el.style.cssText = "position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;";
    document.body.appendChild(el);
    return el;
  }

  function anunciar(texto) {
    const el = crearAnunciador();
    el.textContent = "";
    // fuerza que el lector detecte el cambio aunque el texto sea igual al anterior
    nativo.setTimeout(() => { el.textContent = texto; }, 30);
  }

  function actualizarVidasHUD(perdida = false) {
    const el = document.getElementById("geVidas");
    if (estado.vidas == null) { el.hidden = true; return; }
    el.hidden = false;
    const corazones = el.querySelectorAll(".ge-corazon");
    if (!perdida || corazones.length === 0) {
      el.innerHTML = "";
      for (let i = 0; i < Math.max(0, estado.vidas); i++) {
        const span = document.createElement("span");
        span.className = "ge-corazon";
        span.textContent = "❤️";
        el.appendChild(span);
      }
      return;
    }
    const ultimo = corazones[corazones.length - 1];
    ultimo.classList.add("ge-corazon-perdida");
    nativo.setTimeout(() => ultimo.remove(), 220);
  }

  function actualizarTiempoHUD() {
    const el = document.getElementById("geTiempo");
    if (estado.tiempoSegundos == null) { el.hidden = true; return; }
    el.hidden = false;
    const s = Math.max(0, estado.tiempoRestante);
    el.querySelector("span").textContent = `${s}s`;
  }

  function tickTimer() {
    if (estado.pausado) return;
    estado.tiempoRestante -= 1;
    actualizarTiempoHUD();
    if (estado.tiempoRestante <= 0) {
      nativo.clearInterval(estado.timerId);
      GameEngine.terminar({ puntaje: estado.puntos, exito: estado.puntos > 0, mensaje: "¡Se acabó el tiempo!" });
    }
  }

  /** Pausa automática al salir de la pestaña/app y atajos Esc o P. */
  let atajosListos = false;
  function registrarAtajos() {
    if (atajosListos) return;
    atajosListos = true;
    document.addEventListener("visibilitychange", () => {
      if (document.hidden && estado && !estado.terminado && !estado.pausado) GameEngine.alternarPausa();
    });
    document.addEventListener("keydown", (e) => {
      if (!estado || estado.terminado || e.altKey || e.ctrlKey || e.metaKey) return;
      const t = e.target;
      const escribiendo = t && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName));
      if (e.key === "Escape" || (!escribiendo && (e.key === "p" || e.key === "P"))) {
        e.preventDefault();
        GameEngine.alternarPausa();
      }
    });
  }

  /* ── Anti doble toque ───────────────────────────────────────────
   * En casi todos los juegos de preguntas, después de responder hay
   * medio segundo de "feedback" antes de la pregunta siguiente; durante
   * ese lapso los botones seguían activos: un doble toque sumaba puntos
   * dos veces, restaba dos vidas o salteaba preguntas. El motor bloquea
   * esos toques extra sin tocar cada juego:
   *  - .jg-opcion: al primer toque se bloquean las opciones de ese grupo
   *    hasta que el juego dibuje las nuevas;
   *  - cualquier otro elemento que sumó o restó y sigue en pantalla: se
   *    bloquea él (y sus botones hermanos un instante), así un error no
   *    cuesta dos vidas ni un acierto cuenta doble.
   * Los bloqueos son por elemento: lo que el juego dibuja después nace libre. */
  const bloqueos = new WeakMap();
  let clicActual = null;
  const SEL_INTERACTIVO = "button,[role=button],.jg-opcion,.jg-simbolo,[data-v],[data-i],[data-idx]";
  const SEL_FICHA = ".jg-simbolo,[data-v],[data-i],[data-idx],[data-n],[data-e],[data-b],[data-a]";
  function bloquear(el, ms) { bloqueos.set(el, performance.now() + ms); }
  function estaBloqueado(t, cont) {
    for (let n = t; n && n !== cont; n = n.parentNode) {
      const hasta = bloqueos.get(n);
      if (hasta && hasta > performance.now()) return true;
    }
    return false;
  }
  function bloquearGrupo(objetivo, cont, ms) {
    const grupo = objetivo.closest(".jg-opciones") || objetivo.parentElement || cont;
    grupo.querySelectorAll(SEL_INTERACTIVO).forEach((b) => bloquear(b, ms));
  }
  // El bloqueo se aplica en el mismo instante (no al terminar el toque),
  // así también se frenan toques encadenados dentro de una misma tarea.
  function bloquearPorPuntaje() {
    const cont = document.getElementById("jgContenedor");
    const objetivo = clicActual;
    if (!cont || !objetivo || objetivo === cont || !objetivo.matches(SEL_FICHA)) return;
    bloquear(objetivo, 3000);
    bloquearGrupo(objetivo, cont, 650);
  }
  document.addEventListener("click", (e) => {
    const cont = document.getElementById("jgContenedor");
    if (!estado || estado.terminado || !cont || !cont.contains(e.target)) return;
    if (estaBloqueado(e.target, cont)) { e.stopImmediatePropagation(); e.preventDefault(); return; }
    const objetivo = e.target.closest(SEL_INTERACTIVO) || e.target;
    // Preguntas con opciones: una sola respuesta por grupo hasta que aparezcan las nuevas.
    if (objetivo.matches(".jg-opcion")) bloquearGrupo(objetivo, cont, 3000);
    clicActual = objetivo;
    nativo.setTimeout(() => { if (clicActual === objetivo) clicActual = null; }, 0);
  }, true);

  function crearOverlayFin() {
    let overlay = document.getElementById("geFin");
    if (overlay) return overlay;
    overlay = document.createElement("div");
    overlay.id = "geFin";
    overlay.className = "ge-overlay";
    overlay.setAttribute("role", "dialog");
    overlay.setAttribute("aria-modal", "true");
    overlay.setAttribute("aria-labelledby", "geFinTitulo");
    overlay.hidden = true;
    document.body.appendChild(overlay);
    return overlay;
  }

  function crearOverlayPausa() {
    let overlay = document.getElementById("gePausaOverlay");
    if (overlay) return overlay;
    overlay = document.createElement("div");
    overlay.id = "gePausaOverlay";
    overlay.className = "ge-overlay";
    overlay.setAttribute("role", "dialog");
    overlay.setAttribute("aria-modal", "true");
    overlay.setAttribute("aria-labelledby", "gePausaTitulo");
    overlay.hidden = true;
    overlay.innerHTML = `
      <div class="ge-card">
        <h2 id="gePausaTitulo" tabindex="-1">Pausa</h2>
        <p>Tomate el tiempo que necesites.</p>
        <button class="ge-btn ge-btn-principal" id="geReanudar">Continuar</button>
        <button class="ge-btn ge-btn-secundario" id="geSalirPausa">Volver al portal</button>
        <button class="ge-btn ge-btn-secundario" id="geAccesible" aria-pressed="false">♿ Modo accesible</button>
        <p class="ge-atajos">Atajo: <kbd>Esc</kbd> o <kbd>P</kbd> pausa y reanuda.</p>
        <button class="compartir-btn" id="gePausaCompartir">🔗 Compartir este juego</button>
      </div>`;
    document.body.appendChild(overlay);
    document.getElementById("geReanudar").addEventListener("click", () => GameEngine.alternarPausa());
    const btnAcc = document.getElementById("geAccesible");
    const syncAcc = () => btnAcc.setAttribute("aria-pressed", String(document.documentElement.classList.contains("modo-accesible")));
    syncAcc();
    btnAcc.addEventListener("click", () => {
      const flotante = document.getElementById("btnAccesibilidad");
      if (flotante) flotante.click();
      else {
        document.documentElement.classList.toggle("modo-accesible");
        try { localStorage.setItem("sinapsis_modo_accesible", document.documentElement.classList.contains("modo-accesible") ? "1" : "0"); } catch (e) {}
      }
      syncAcc();
    });
    document.getElementById("geSalirPausa").addEventListener("click", () => window.location.href = window.__geVolverA || "juegos.html");
    document.getElementById("gePausaCompartir").addEventListener("click", () => {
      const juego = (typeof CatalogoJuegos !== "undefined" && CatalogoJuegos.porId(estado.juegoId))
        || (typeof CatalogoMindfulness !== "undefined" && CatalogoMindfulness.porId(estado.juegoId))
        || (typeof CatalogoCreatividad !== "undefined" && CatalogoCreatividad.porId(estado.juegoId))
        || null;
      const nombreJuego = (juego && (juego.titulo || juego.nombre)) || "Este juego";
      Compartir.compartir({
        titulo: nombreJuego,
        texto: `${nombreJuego} — un recurso gratuito de Centro Sinapsis.`,
        url: window.location.href,
      });
    });
    return overlay;
  }

  /**
   * Puente discreto entre el juego y el centro: quien juega a memoria o
   * atención suele buscar eso para alguien de la familia. Un solo enlace,
   * según la categoría, al final de la partida (nunca durante el juego).
   */
  const PUENTES = {
    memoria: ["estimulacion-cognitiva-berazategui.html", "¿Notás olvidos o dificultades de atención en el día a día?", "Conocé la estimulación cognitiva"],
    atencion: ["estimulacion-cognitiva-berazategui.html", "¿Cuesta sostener la atención en casa o en la escuela?", "Conocé la estimulación cognitiva"],
    reflejos: ["estimulacion-cognitiva-berazategui.html", "La velocidad y la atención también se entrenan con acompañamiento.", "Conocé la estimulación cognitiva"],
    logica: ["estimulacion-cognitiva-berazategui.html", "Planificar y resolver problemas se puede trabajar con un profesional.", "Conocé la estimulación cognitiva"],
    flexibilidad: ["estimulacion-cognitiva-berazategui.html", "Adaptarse a los cambios es una habilidad que se puede trabajar.", "Conocé la estimulación cognitiva"],
    numeros: ["psicopedagogia-dificultades-aprendizaje.html", "¿Los números cuestan más de lo esperable en la escuela?", "Conocé la psicopedagogía"],
    palabras: ["fonoaudiologia-berazategui.html", "¿Dudas con el lenguaje, el vocabulario o el habla?", "Conocé la fonoaudiología"],
    emociones: ["psicologia-berazategui.html", "Si las emociones se hacen difíciles de manejar, podés hablarlo con alguien.", "Conocé la psicología en el centro"],
    vinculos: ["psicologia-berazategui.html", "Los vínculos también se trabajan en terapia.", "Conocé la psicología en el centro"],
    ninos: ["talleres.html", "¿Buscás algo presencial para tu hijo o hija?", "Mirá los talleres para chicos"],
  };
  function puenteServicio(juego) {
    const p = juego && PUENTES[juego.categoria];
    if (!p) return "";
    const [url, texto, cta] = p;
    return `<p class="ge-puente">${texto} <a href="${url}" data-puente="${juego.categoria}">${cta} →</a><br><small>Centro Sinapsis · Berazategui</small></p>`;
  }
  document.addEventListener("click", (e) => {
    const a = e.target.closest && e.target.closest(".ge-puente a");
    if (a && window.gtag) window.gtag("event", "juego_puente_servicio", { categoria: a.dataset.puente, destino: a.getAttribute("href") });
  });

  return {
    /** Inicializa una partida nueva. */
    iniciar({ juegoId, vidas = null, tiempoSegundos = null }) {
      document.querySelectorAll(".ge-hud").forEach(h => h.remove());
      alFinalizarCallback = null;
      estado = {
        juegoId, vidas, tiempoSegundos,
        tiempoRestante: tiempoSegundos,
        puntos: 0, pausado: false, terminado: false, timerId: null,
        inicio: Date.now(),
      };
      crearHUD();
      crearOverlayFin();
      crearOverlayPausa();
      crearAnunciador();
      registrarAtajos();
      actualizarVidasHUD();
      actualizarTiempoHUD();
      if (tiempoSegundos != null) {
        estado.timerId = nativo.setInterval(tickTimer, 1000);
      }
      document.getElementById("gePuntos").querySelector("span").textContent = "0";
      return estado;
    },

    sumarPuntos(n = 1) {
      if (!estado || estado.terminado) return;
      estado.puntos += n;
      bloquearPorPuntaje();
      const el = document.getElementById("gePuntos");
      el.querySelector("span").textContent = estado.puntos;
      el.classList.remove("ge-bump");
      void el.offsetWidth; // reinicia la animación si se suman puntos rápido seguido
      el.classList.add("ge-bump");
      SFX.acierto();
      anunciar(`Correcto. ${estado.puntos} puntos.`);
    },

    restarVida() {
      if (!estado || estado.terminado || estado.vidas == null) return;
      estado.vidas -= 1;
      bloquearPorPuntaje();
      actualizarVidasHUD(true);
      vibrar(40);
      SFX.error();
      if (estado.vidas <= 0) {
        GameEngine.terminar({ puntaje: estado.puntos, exito: false, mensaje: "Se acabaron las vidas. ¡Probá de nuevo!" });
      } else {
        anunciar(`Incorrecto. Quedan ${estado.vidas} vida${estado.vidas === 1 ? "" : "s"}.`);
      }
    },

    puntosActuales: () => (estado ? estado.puntos : 0),

    /** Escapa texto escrito por la persona antes de meterlo en innerHTML. */
    escapar: (t) => String(t).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c])),

    /** Reloj del juego en ms: no avanza durante la pausa (para medir tiempos de reacción). */
    ahora: () => ahoraJuego(),

    alternarPausa() {
      if (!estado || estado.terminado) return;
      estado.pausado = !estado.pausado;
      congelarReloj(estado.pausado);
      const overlay = document.getElementById("gePausaOverlay");
      overlay.hidden = !estado.pausado;
      if (estado.pausado) {
        // sin esto, un lector de pantalla no se entera de que se abrió el
        // diálogo de pausa: el foco se queda en el botón ⏸ de atrás.
        overlay.querySelector("h2")?.focus();
        anunciar("Juego en pausa.");
      } else {
        document.getElementById("gePausa")?.focus();
        anunciar("Juego reanudado.");
      }
    },

    /**
     * Cierra la partida: guarda progreso, calcula XP, evalúa logros
     * y muestra la pantalla final.
     */
    terminar({ puntaje = 0, exito = true, mensaje = "" } = {}) {
      if (!estado || estado.terminado) return;
      estado.terminado = true;
      if (estado.timerId) nativo.clearInterval(estado.timerId);
      congelarReloj(false);
      // Medición de uso (solo qué juego y si se completó; nunca respuestas ni puntajes).
      if (window.gtag) window.gtag("event", "juego_completado", { juego_id: estado.juegoId, exito: !!exito });
      if (alFinalizarCallback) alFinalizarCallback();

      // Igual que en logros.js/storage.js: algunos de estos juegos ahora
      // también se reproducen desde Mindfulness o Creatividad
      // (mindfulness-item.html/creatividad-item.html), que no cargan
      // data/juegos-catalogo.js — sin esta guarda, CatalogoJuegos
      // quedaría indefinido ahí y esto cortaría en seco antes de
      // llegar a mostrar la pantalla final.
      const juego = (typeof CatalogoJuegos !== "undefined" && CatalogoJuegos.porId(estado.juegoId))
        || (typeof CatalogoMindfulness !== "undefined" && CatalogoMindfulness.porId(estado.juegoId))
        || (typeof CatalogoCreatividad !== "undefined" && CatalogoCreatividad.porId(estado.juegoId))
        || null;
      const progresoAnterior = Storage.getProgreso(estado.juegoId);
      const mejoroRecord = puntaje > (progresoAnterior.mejorPuntaje || 0) && puntaje > 0;

      Storage.guardarProgreso(estado.juegoId, { puntaje });
      const racha = Storage.registrarActividadHoy();

      const xpGanada = Math.max(5, Math.round(puntaje / 2) + (exito ? 10 : 3));
      const perfil = Storage.sumarXP(xpGanada);

      if (juego && juego.puntuable && puntaje > 0) {
        Storage.registrarPuntaje(estado.juegoId, puntaje, perfil.nombre);
      }

      const logrosNuevos = Logros.evaluarTrasPartida({ mejoroRecordEnEstaPartida: mejoroRecord });
      const ranking = (juego && juego.puntuable) ? Storage.getRankingLocal(estado.juegoId) : [];

      mostrarPantallaFin({ juego, puntaje, exito, mensaje, xpGanada, perfil, racha, mejoroRecord, logrosNuevos, ranking });
      vibrar(exito ? [30, 40, 30] : 60);
      exito ? SFX.logro() : SFX.finSinExito();
    },

    reiniciar() {
      reintentar();
    },

    /**
     * Registra una función que se ejecuta justo antes de que termine
     * la partida (por ejemplo, para limpiar setInterval/requestAnimationFrame
     * propios de un juego). Reemplaza la necesidad de sobreescribir
     * GameEngine.terminar manualmente desde cada juego.
     */
    alFinalizar(fn) {
      alFinalizarCallback = fn;
    },
  };

  function mostrarPantallaFin({ juego, puntaje, exito, mensaje, xpGanada, perfil, racha, mejoroRecord, logrosNuevos, ranking = [] }) {
    const overlay = document.getElementById("geFin");
    overlay.hidden = false;
    overlay.innerHTML = `
      <div class="ge-card">
        <div class="ge-fin-icono">${exito ? "🎉" : "💛"}</div>
        <h2 id="geFinTitulo" tabindex="-1">${mensaje || (exito ? "¡Buen trabajo!" : "Fin de la partida")}</h2>
        ${puntaje > 0 ? `<p class="ge-puntaje-final">${puntaje} puntos</p>` : ""}
        ${mejoroRecord ? `<p class="ge-record">📈 ¡Superaste tu récord!</p>` : ""}
        <p class="ge-xp">+${xpGanada} XP · Nivel ${perfil.nivel} · Racha 🔥 ${racha.dias} día${racha.dias === 1 ? "" : "s"}</p>
        ${logrosNuevos.length ? `
          <div class="ge-logros-nuevos">
            ${logrosNuevos.map((l, i) => `<div class="ge-logro-chip" style="animation-delay:${0.3 + i * 0.1}s">${l.icono} ${l.nombre}</div>`).join("")}
          </div>` : ""}
        ${ranking.length ? `
          <div class="ge-ranking">
            <p class="ge-ranking-titulo">🏆 Tus mejores puntajes en este juego</p>
            <ol class="ge-ranking-lista">
              ${ranking.slice(0, 5).map((r, i) => `<li class="${r.puntaje === puntaje && mejoroRecord && i === 0 ? "actual" : ""}">${i + 1}. ${r.puntaje} pts</li>`).join("")}
            </ol>
          </div>` : ""}
        <div class="ge-fin-botones">
          <button class="ge-btn ge-btn-principal" id="geJugarDeNuevo">Jugar de nuevo</button>
          <button class="ge-btn ge-btn-secundario" id="geOtroJuego">Otro juego</button>
        </div>
        <button class="compartir-btn" id="geCompartir">🔗 Compartir este juego</button>
        ${puenteServicio(juego)}
      </div>`;
    // sin mover el foco acá, alguien navegando con teclado o lector de
    // pantalla se queda "atrás" en el tablero ya cerrado — nunca se
    // entera de que la partida terminó ni encuentra los botones nuevos.
    document.getElementById("geFinTitulo")?.focus();
    document.getElementById("geJugarDeNuevo").addEventListener("click", () => reintentar());
    document.getElementById("geOtroJuego").addEventListener("click", () => window.location.href = window.__geVolverA || "juegos.html");
    document.getElementById("geCompartir").addEventListener("click", () => {
      const nombreJuego = (juego && (juego.titulo || juego.nombre)) || "Este juego";
      Compartir.compartir({
        titulo: nombreJuego,
        texto: `${nombreJuego} — un recurso gratuito de Centro Sinapsis.`,
        url: window.location.href,
      });
    });
  }
})();
