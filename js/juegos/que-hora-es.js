/**
 * ¿QUÉ HORA ES? — leer un reloj de agujas.
 * Nivel 1: en punto · Nivel 2: y media · Nivel 3: y cuarto / menos cuarto
 * · Nivel 4: cualquier múltiplo de 5 minutos. Cuatro opciones por pregunta.
 */
(function () {
  const contenedor = document.getElementById("jgContenedor");
  const TOTAL = 12;
  let i = 0;

  GameEngine.iniciar({ juegoId: "que-hora-es", vidas: 3, tiempoSegundos: null });

  const PALABRAS_MIN = { 0: "en punto", 15: "y cuarto", 30: "y media", 45: "menos cuarto" };
  function nombreHora(h, m) {
    if (m === 45) return `${h === 12 ? 1 : h + 1} menos cuarto`;
    if (PALABRAS_MIN[m] !== undefined) return `${h} ${PALABRAS_MIN[m]}`;
    return `${h}:${String(m).padStart(2, "0")}`;
  }

  function minutosNivel() {
    if (i < 3) return [0];
    if (i < 6) return [0, 30];
    if (i < 9) return [0, 15, 30, 45];
    return [5, 10, 20, 25, 35, 40, 50, 55, 15, 30];
  }

  function reloj(h, m) {
    const angM = m * 6, angH = (h % 12) * 30 + m * 0.5;
    const marcas = Array.from({ length: 12 }, (_, k) => {
      const a = (k + 1) * 30 * Math.PI / 180;
      return `<text x="${100 + 72 * Math.sin(a)}" y="${100 - 72 * Math.cos(a) + 7}" text-anchor="middle" font-size="19" font-weight="800" fill="#08202e">${k + 1}</text>`;
    }).join("");
    const rayitas = Array.from({ length: 60 }, (_, k) => {
      const a = k * 6 * Math.PI / 180, largo = k % 5 === 0 ? 7 : 3;
      return `<line x1="${100 + 90 * Math.sin(a)}" y1="${100 - 90 * Math.cos(a)}" x2="${100 + (90 - largo) * Math.sin(a)}" y2="${100 - (90 - largo) * Math.cos(a)}" stroke="#7a9aa8" stroke-width="${k % 5 === 0 ? 2 : 1}"/>`;
    }).join("");
    return `<svg viewBox="0 0 200 200" width="210" height="210" role="img" aria-label="Reloj de agujas">
      <circle cx="100" cy="100" r="96" fill="white" stroke="#1a7a8a" stroke-width="6"/>
      ${rayitas}${marcas}
      <line x1="100" y1="100" x2="${100 + 46 * Math.sin(angH * Math.PI / 180)}" y2="${100 - 46 * Math.cos(angH * Math.PI / 180)}" stroke="#08202e" stroke-width="7" stroke-linecap="round"/>
      <line x1="100" y1="100" x2="${100 + 70 * Math.sin(angM * Math.PI / 180)}" y2="${100 - 70 * Math.cos(angM * Math.PI / 180)}" stroke="#2aaec2" stroke-width="4.5" stroke-linecap="round"/>
      <circle cx="100" cy="100" r="6" fill="#08202e"/>
    </svg>`;
  }

  function ronda() {
    if (i >= TOTAL) {
      GameEngine.terminar({ puntaje: GameEngine.puntosActuales(), exito: true, mensaje: "¡Ya sabés leer el reloj de agujas! ⏰" });
      return;
    }
    const mins = minutosNivel();
    const h = 1 + Math.floor(Math.random() * 12);
    const m = mins[Math.floor(Math.random() * mins.length)];
    const correcta = nombreHora(h, m);
    // distractores típicos: confundir aguja corta y larga, o la hora de al lado
    const cand = new Set([correcta]);
    const otras = [
      [h === 12 ? 1 : h + 1, m], [h === 1 ? 12 : h - 1, m],
      [m === 0 ? 12 : Math.round(m / 5) || 12, (h % 12) * 5], [h, (m + 30) % 60],
    ];
    otras.sort(() => Math.random() - 0.5).forEach(([hh, mm]) => { if (cand.size < 4) cand.add(nombreHora(hh, mm)); });
    while (cand.size < 4) cand.add(nombreHora(1 + Math.floor(Math.random() * 12), mins[Math.floor(Math.random() * mins.length)]));
    const opciones = [...cand].sort(() => Math.random() - 0.5);

    contenedor.innerHTML = `
      <div style="text-align:center;">
        <p style="color:var(--text-soft);font-size:0.85rem;margin-bottom:6px;">${i + 1} / ${TOTAL}</p>
        <p style="color:var(--text-mid);font-size:0.9rem;margin-bottom:10px;">La aguja <b style="color:#08202e;">corta</b> marca la hora; la <b style="color:#1a8fa3;">larga</b>, los minutos.</p>
        <div style="margin-bottom:16px;">${reloj(h, m)}</div>
        <div class="jg-opciones" style="display:grid;grid-template-columns:1fr 1fr;">
          ${opciones.map(o => `<button class="jg-opcion" data-v="${o}" style="text-align:center;">${o}</button>`).join("")}
        </div>
      </div>`;
    contenedor.querySelectorAll(".jg-opcion").forEach(btn => btn.addEventListener("click", () => {
      if (btn.dataset.v === correcta) { btn.classList.add("correcta"); GameEngine.sumarPuntos(10); }
      else {
        btn.classList.add("incorrecta");
        contenedor.querySelector(`.jg-opcion[data-v="${correcta}"]`)?.classList.add("correcta");
        GameEngine.restarVida();
      }
      i += 1;
      setTimeout(ronda, 900);
    }));
  }

  ronda();
})();
