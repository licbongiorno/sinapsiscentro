/**
 * UNO ATRÁS — memoria de trabajo (tarea tipo "n-back", versión recreativa).
 * Aparecen letras de a una; hay que decir si la letra es IGUAL a la que
 * apareció N pasos antes. Empieza con N = 1 y, si va bien, pasa a N = 2.
 */
(function () {
  const contenedor = document.getElementById("jgContenedor");
  const LETRAS = ["B", "F", "K", "M", "P", "R", "S", "T"];
  const POR_BLOQUE = 14;
  const BLOQUES = [1, 2, 2];
  let bloque = 0, paso = 0, serie = [], aciertosBloque = 0, respondio = false, timer = null;

  GameEngine.iniciar({ juegoId: "uno-atras", vidas: null, tiempoSegundos: null });

  function armarSerie(n) {
    const s = [];
    for (let i = 0; i < POR_BLOQUE + n; i++) {
      // ~1 de cada 3 es coincidencia, para que valga la pena estar atento
      if (i >= n && Math.random() < 0.33) s.push(s[i - n]);
      else {
        let l;
        do { l = LETRAS[Math.floor(Math.random() * LETRAS.length)]; } while (i >= n && l === s[i - n]);
        s.push(l);
      }
    }
    return s;
  }

  function intro() {
    const n = BLOQUES[bloque];
    contenedor.innerHTML = `
      <div style="text-align:center;max-width:380px;margin:0 auto;padding:0 16px;">
        <p style="color:var(--text-soft);font-size:0.85rem;margin-bottom:8px;">Bloque ${bloque + 1} de ${BLOQUES.length}</p>
        <p style="font-weight:800;color:var(--navy);font-size:1.15rem;margin-bottom:10px;">${n === 1 ? "¿Es igual a la anterior?" : "¿Es igual a la de dos pasos atrás?"}</p>
        <p style="color:var(--text-mid);line-height:1.6;margin-bottom:20px;">${n === 1
          ? "Van a aparecer letras de a una. Tocá <b>Igual</b> si la letra es la misma que la que acabás de ver, y <b>Distinta</b> si no."
          : "Ahora más difícil: compará cada letra con la que apareció <b>dos letras antes</b> (no con la última)."}</p>
        <button class="ge-btn ge-btn-principal" id="btnEmpezarBloque">Empezar</button>
      </div>`;
    document.getElementById("btnEmpezarBloque").addEventListener("click", () => {
      serie = armarSerie(n); paso = 0; aciertosBloque = 0; mostrar();
    });
  }

  function mostrar() {
    const n = BLOQUES[bloque];
    if (paso >= serie.length) return finBloque();
    respondio = false;
    const puedeResponder = paso >= n;
    contenedor.innerHTML = `
      <div style="text-align:center;">
        <p style="color:var(--text-soft);font-size:0.85rem;margin-bottom:12px;">${puedeResponder ? `${paso - n + 1} / ${POR_BLOQUE}` : "Memorizá…"}</p>
        <div id="letraNB" aria-live="assertive" style="width:150px;height:150px;margin:0 auto 26px;border-radius:28px;background:white;border:3px solid var(--teal-pale);display:flex;align-items:center;justify-content:center;font-size:4.2rem;font-weight:800;color:var(--navy);box-shadow:0 10px 26px rgba(8,32,46,0.08);">${serie[paso]}</div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;width:min(90vw,340px);margin:0 auto;">
          <button class="jg-opcion" data-v="igual" style="text-align:center;" ${puedeResponder ? "" : "disabled"}>Igual</button>
          <button class="jg-opcion" data-v="distinta" style="text-align:center;" ${puedeResponder ? "" : "disabled"}>Distinta</button>
        </div>
      </div>`;
    if (!puedeResponder) { timer = setTimeout(() => { paso += 1; mostrar(); }, 1500); return; }
    contenedor.querySelectorAll("[data-v]").forEach(btn => btn.addEventListener("click", () => responder(btn)));
    // si no responde en 3,5 s, cuenta como "distinta" sin restar (no es un juego de velocidad)
    timer = setTimeout(() => { if (!respondio) { respondio = true; paso += 1; mostrar(); } }, 3500);
  }

  function responder(btn) {
    if (respondio) return;
    respondio = true;
    clearTimeout(timer);
    const n = BLOQUES[bloque];
    const esIgual = serie[paso] === serie[paso - n];
    const ok = (btn.dataset.v === "igual") === esIgual;
    btn.classList.add(ok ? "correcta" : "incorrecta");
    if (ok) { aciertosBloque += 1; GameEngine.sumarPuntos(n * 5); }
    setTimeout(() => { paso += 1; mostrar(); }, 450);
  }

  function finBloque() {
    const n = BLOQUES[bloque];
    bloque += 1;
    const pct = Math.round((aciertosBloque / POR_BLOQUE) * 100);
    if (bloque >= BLOQUES.length) {
      GameEngine.terminar({ puntaje: GameEngine.puntosActuales(), exito: true, mensaje: `¡Terminaste! Último bloque: ${pct}% de respuestas correctas.` });
      return;
    }
    contenedor.innerHTML = `
      <div style="text-align:center;padding:20px;">
        <p style="font-size:2rem;margin-bottom:8px;">${pct >= 70 ? "🎯" : "💪"}</p>
        <p style="font-weight:800;color:var(--navy);margin-bottom:6px;">Bloque de ${n === 1 ? "una letra atrás" : "dos letras atrás"}: ${pct}% correctas</p>
        <p style="color:var(--text-mid);margin-bottom:18px;">${pct >= 70 ? "¡Muy bien! Vamos con el siguiente." : "Es normal que cueste: tomate un respiro y seguimos."}</p>
        <button class="ge-btn ge-btn-principal" id="btnSeguirNB">Seguir</button>
      </div>`;
    document.getElementById("btnSeguirNB").addEventListener("click", intro);
  }

  intro();
})();
