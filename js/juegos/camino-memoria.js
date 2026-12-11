(function () {
  const contenedor = document.getElementById("jgContenedor");
  const N = 4;
  const MAX_CAMINO = 10; // antes no había final: al llegar a 16 celdas el sorteo quedaba en un bucle infinito
  let camino = [], entrada = [], mostrando = true;

  GameEngine.iniciar({ juegoId: "camino-memoria", vidas: 3, tiempoSegundos: null });

  function grid(activos = [], clase = "") {
    let html = `<div style="display:grid;grid-template-columns:repeat(${N},1fr);gap:6px;width:min(80vw,280px);margin:0 auto;">`;
    for (let i = 0; i < N * N; i++) {
      const on = activos.includes(i);
      html += `<button data-i="${i}" style="aspect-ratio:1;border-radius:8px;border:2px solid var(--teal-pale);background:${on ? "var(--teal-mid)" : "white"};cursor:pointer;" ${clase}></button>`;
    }
    return html + "</div>";
  }

  function render(activos = [], habilitado = false) {
    contenedor.innerHTML = `<p style="text-align:center;color:var(--text-mid);font-size:0.85rem;margin-bottom:14px;">${mostrando ? "Memorizá el camino…" : "Repetilo tocando las celdas en orden"}</p>${grid(activos)}`;
    if (habilitado) {
      contenedor.querySelectorAll("[data-i]").forEach(btn => btn.addEventListener("click", () => {
        if (mostrando) return;
        const i = Number(btn.dataset.i);
        entrada.push(i);
        btn.style.background = "var(--teal-soft)";
        const pos = entrada.length - 1;
        if (camino[pos] !== i) { mostrando = true; btn.style.background = "#f3c4c4"; GameEngine.restarVida(); camino = []; setTimeout(siguienteNivel, 700); return; }
        if (entrada.length === camino.length) {
          mostrando = true;
          GameEngine.sumarPuntos(camino.length * 5);
          if (camino.length >= MAX_CAMINO) {
            setTimeout(() => GameEngine.terminar({ puntaje: GameEngine.puntosActuales(), exito: true, mensaje: `¡Recordaste un camino de ${MAX_CAMINO} pasos!` }), 500);
            return;
          }
          setTimeout(siguienteNivel, 500);
        }
      }));
    }
  }

  function siguienteNivel() {
    entrada = [];
    if (camino.length === 0) camino = [];
    let nuevo;
    do { nuevo = Math.floor(Math.random() * N * N); } while (camino.includes(nuevo));
    camino.push(nuevo);
    mostrando = true;
    // Antes se encendía todo el camino junto y se pedía repetirlo "en
    // orden" sin mostrar cuál era el orden. Ahora se recorre paso a paso.
    render([]);
    camino.forEach((celda, paso) => {
      setTimeout(() => render([celda]), 450 + paso * 650);
      setTimeout(() => render([]), 450 + paso * 650 + 450);
    });
    setTimeout(() => { mostrando = false; entrada = []; render([], true); }, 450 + camino.length * 650 + 250);
  }

  siguienteNivel();
})();
