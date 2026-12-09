/**
 * ROMPECABEZAS DESLIZANTE — planificación.
 * Grilla 3×3 con un hueco: tocá una ficha vecina al hueco para moverla y
 * ordená del 1 al 8. Se mezcla haciendo movimientos válidos desde el
 * tablero resuelto, así SIEMPRE tiene solución (al mezclar al azar puro,
 * la mitad de los tableros no se pueden resolver).
 */
(function () {
  const contenedor = document.getElementById("jgContenedor");
  const N = 3;
  const MEZCLAS = [12, 24, 40];
  let ronda = 0, tablero, movs = 0, resuelto = false;

  GameEngine.iniciar({ juegoId: "deslizante", vidas: null, tiempoSegundos: null });

  const vecinos = (k) => {
    const r = Math.floor(k / N), c = k % N, v = [];
    if (r > 0) v.push(k - N); if (r < N - 1) v.push(k + N);
    if (c > 0) v.push(k - 1); if (c < N - 1) v.push(k + 1);
    return v;
  };

  function mezclar(pasos) {
    const t = [1, 2, 3, 4, 5, 6, 7, 8, 0];
    let hueco = 8, anterior = -1;
    for (let p = 0; p < pasos; p++) {
      const opciones = vecinos(hueco).filter(v => v !== anterior);
      const elegido = opciones[Math.floor(Math.random() * opciones.length)];
      [t[hueco], t[elegido]] = [t[elegido], t[hueco]];
      anterior = hueco; hueco = elegido;
    }
    return estaResuelto(t) ? mezclar(pasos) : t;
  }
  const estaResuelto = (t) => t.every((v, k) => v === (k === 8 ? 0 : k + 1));

  function nuevaRonda() {
    if (ronda >= MEZCLAS.length) {
      GameEngine.terminar({ puntaje: GameEngine.puntosActuales(), exito: true, mensaje: "¡Resolviste los tres rompecabezas! 🧩" });
      return;
    }
    tablero = mezclar(MEZCLAS[ronda]);
    movs = 0; resuelto = false;
    render();
  }

  function render() {
    contenedor.innerHTML = `
      <div style="text-align:center;">
        <p style="color:var(--text-soft);font-size:0.85rem;margin-bottom:4px;">Ronda ${ronda + 1} de ${MEZCLAS.length} · ${movs} movimiento${movs === 1 ? "" : "s"}</p>
        <p style="color:var(--text-mid);font-size:0.88rem;margin-bottom:14px;">Tocá una ficha al lado del hueco para moverla. Ordená del 1 al 8.</p>
        <div style="display:grid;grid-template-columns:repeat(${N},1fr);gap:8px;width:min(78vw,280px);margin:0 auto;padding:8px;background:var(--teal-pale);border-radius:18px;">
          ${tablero.map((v, k) => v === 0
            ? `<div aria-hidden="true" style="aspect-ratio:1;"></div>`
            : `<button type="button" data-pos="${k}" aria-label="Ficha ${v}" style="aspect-ratio:1;border-radius:12px;border:none;font-size:1.7rem;font-weight:800;cursor:pointer;touch-action:manipulation;background:${v === k + 1 ? "linear-gradient(135deg,var(--teal),var(--teal-mid))" : "white"};color:${v === k + 1 ? "white" : "var(--navy)"};box-shadow:0 4px 10px rgba(8,32,46,0.12);">${v}</button>`).join("")}
        </div>
      </div>`;
    contenedor.querySelectorAll("[data-pos]").forEach(b => b.addEventListener("click", () => mover(Number(b.dataset.pos))));
  }

  function mover(k) {
    if (resuelto) return;
    const hueco = tablero.indexOf(0);
    if (!vecinos(hueco).includes(k)) return;
    [tablero[hueco], tablero[k]] = [tablero[k], tablero[hueco]];
    movs += 1;
    render();
    if (estaResuelto(tablero)) {
      resuelto = true;
      GameEngine.sumarPuntos(Math.max(15, 50 + ronda * 20 - movs));
      ronda += 1;
      setTimeout(nuevaRonda, 900);
    }
  }

  // también con flechas: mueven la ficha que está del lado opuesto hacia el hueco
  document.addEventListener("keydown", (e) => {
    const d = { ArrowUp: N, ArrowDown: -N, ArrowLeft: 1, ArrowRight: -1 }[e.key];
    if (d === undefined || !tablero || resuelto) return;
    e.preventDefault();
    const hueco = tablero.indexOf(0), k = hueco + d;
    if (k >= 0 && k < N * N && vecinos(hueco).includes(k)) mover(k);
  });

  nuevaRonda();
})();
