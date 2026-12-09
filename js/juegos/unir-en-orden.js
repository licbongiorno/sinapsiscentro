/**
 * UNIR EN ORDEN — atención y flexibilidad.
 * Ronda 1: tocar los números del 1 al 10 en orden.
 * Ronda 2: alternar número y letra (1 → A → 2 → B → 3 → C …), que obliga
 * a cambiar de serie en cada paso. Se juega contra el propio tiempo.
 */
(function () {
  const contenedor = document.getElementById("jgContenedor");
  const RONDAS = [
    { titulo: "Del 1 al 10", consigna: "Tocá los números en orden, lo más rápido que puedas.", items: ["1","2","3","4","5","6","7","8","9","10"] },
    { titulo: "Número y letra", consigna: "Alterná: 1 → A → 2 → B → 3 → C… hasta el 6 y la F.", items: ["1","A","2","B","3","C","4","D","5","E","6","F"] },
  ];
  let ronda = 0, siguiente = 0, inicio = 0, errores = 0, tiempos = [];

  GameEngine.iniciar({ juegoId: "unir-en-orden", vidas: null, tiempoSegundos: null });

  function posiciones(n, ancho, alto, r) {
    // ubicaciones al azar sin superponerse (con margen); si no entra, achica la distancia mínima
    const pts = [];
    let minDist = r * 2.6, intentos = 0;
    while (pts.length < n) {
      const p = { x: r + Math.random() * (ancho - 2 * r), y: r + Math.random() * (alto - 2 * r) };
      if (pts.every(q => Math.hypot(q.x - p.x, q.y - p.y) >= minDist)) pts.push(p);
      if (++intentos > 4000) { minDist *= 0.9; intentos = 0; }
    }
    return pts;
  }

  function intro() {
    const r = RONDAS[ronda];
    contenedor.innerHTML = `
      <div style="text-align:center;max-width:380px;margin:0 auto;padding:0 16px;">
        <p style="color:var(--text-soft);font-size:0.85rem;margin-bottom:8px;">Ronda ${ronda + 1} de ${RONDAS.length}</p>
        <p style="font-weight:800;color:var(--navy);font-size:1.15rem;margin-bottom:10px;">${r.titulo}</p>
        <p style="color:var(--text-mid);line-height:1.6;margin-bottom:20px;">${r.consigna}</p>
        <button class="ge-btn ge-btn-principal" id="btnEmpezarUnir">¡Listo!</button>
      </div>`;
    document.getElementById("btnEmpezarUnir").addEventListener("click", jugar);
  }

  function jugar() {
    const r = RONDAS[ronda];
    siguiente = 0; errores = 0;
    contenedor.innerHTML = `
      <p id="pistaUnir" style="text-align:center;color:var(--text-mid);font-size:0.9rem;margin-bottom:10px;">Buscá el <b>${r.items[0]}</b></p>
      <div id="zonaUnir" style="position:relative;width:min(92vw,420px);height:min(110vw,460px);margin:0 auto;background:var(--bg);border:2px solid var(--teal-pale);border-radius:var(--r-lg);overflow:hidden;">
        <svg id="trazoUnir" width="100%" height="100%" style="position:absolute;inset:0;pointer-events:none;"></svg>
      </div>`;
    const zona = document.getElementById("zonaUnir");
    const radio = 23;
    const pts = posiciones(r.items.length, zona.clientWidth, zona.clientHeight, radio);
    const orden = r.items.map((t, i) => ({ t, i })).sort(() => Math.random() - 0.5);
    orden.forEach(({ t, i }, k) => {
      const b = document.createElement("button");
      b.type = "button";
      b.textContent = t;
      b.dataset.i = i;
      b.setAttribute("aria-label", t);
      const p = pts[k];
      b.style.cssText = `position:absolute;left:${p.x - radio}px;top:${p.y - radio}px;width:${radio * 2}px;height:${radio * 2}px;border-radius:50%;border:2px solid var(--teal-mid);background:white;color:var(--navy);font-weight:800;font-size:1.05rem;cursor:pointer;touch-action:manipulation;transition:background .15s,transform .15s;`;
      b.addEventListener("click", () => tocar(b, p));
      zona.appendChild(b);
    });
    inicio = GameEngine.ahora();
    zona._ultimo = null;
  }

  function tocar(b, p) {
    const r = RONDAS[ronda];
    const i = Number(b.dataset.i);
    if (i < siguiente) return; // ya marcado
    const zona = document.getElementById("zonaUnir");
    if (i !== siguiente) {
      errores += 1;
      b.style.background = "#ffe0e0";
      setTimeout(() => { if (Number(b.dataset.i) >= siguiente) b.style.background = "white"; }, 400);
      if (window.navigator.vibrate) navigator.vibrate(30);
      return;
    }
    b.style.background = "var(--teal-mid)";
    b.style.color = "white";
    if (zona._ultimo) {
      const svg = document.getElementById("trazoUnir");
      const l = document.createElementNS("http://www.w3.org/2000/svg", "line");
      l.setAttribute("x1", zona._ultimo.x); l.setAttribute("y1", zona._ultimo.y);
      l.setAttribute("x2", p.x); l.setAttribute("y2", p.y);
      l.setAttribute("stroke", "var(--teal-mid)"); l.setAttribute("stroke-width", "3"); l.setAttribute("stroke-linecap", "round");
      svg.appendChild(l);
    }
    zona._ultimo = p;
    siguiente += 1;
    if (siguiente < r.items.length) {
      document.getElementById("pistaUnir").innerHTML = `Ahora: <b>${r.items[siguiente]}</b>`;
      return;
    }
    const seg = (GameEngine.ahora() - inicio) / 1000;
    tiempos.push(seg);
    const puntos = Math.max(10, Math.round(120 - seg * 3 - errores * 5));
    GameEngine.sumarPuntos(puntos);
    document.getElementById("pistaUnir").innerHTML = `✔ ${seg.toFixed(1)} segundos${errores ? ` · ${errores} toque${errores === 1 ? "" : "s"} de más` : ""}`;
    ronda += 1;
    setTimeout(() => {
      if (ronda >= RONDAS.length) {
        GameEngine.terminar({ puntaje: GameEngine.puntosActuales(), exito: true, mensaje: `Tiempos: ${tiempos.map(t => t.toFixed(1) + " s").join(" y ")}. ¡Probá superarte!` });
      } else intro();
    }, 1300);
  }

  intro();
})();
