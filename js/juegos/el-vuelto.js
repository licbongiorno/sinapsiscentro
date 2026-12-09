/**
 * EL VUELTO JUSTO — cálculo mental de la vida cotidiana.
 * Comprás algo, pagás con un billete y elegís cuánto te tienen que dar de
 * vuelto. Los montos crecen de a poco; las opciones incorrectas son los
 * errores más comunes (equivocarse en una centena, sumar en vez de restar).
 */
(function () {
  const contenedor = document.getElementById("jgContenedor");
  const TOTAL = 10;
  const PRODUCTOS = ["🥖 Pan", "🥛 Leche", "🍎 Manzanas", "🧀 Queso", "☕ Café", "🧴 Shampoo", "📰 Revista", "🍪 Galletitas", "🧃 Jugo", "🥚 Huevos", "💊 Farmacia", "🚌 Carga de SUBE"];
  let i = 0;

  GameEngine.iniciar({ juegoId: "el-vuelto", vidas: 3, tiempoSegundos: null });

  const fmt = (n) => "$" + n.toLocaleString("es-AR");

  function generar() {
    const al = (arr) => arr[Math.floor(Math.random() * arr.length)];
    // primero billetes chicos y precios en centenas; al final, montos grandes con $50
    const billete = i < 3 ? al([1000, 2000]) : i < 7 ? al([2000, 10000]) : al([10000, 20000]);
    const paso = i < 7 ? 100 : 50;
    const precio = paso * (1 + Math.floor(Math.random() * (billete / paso - 1)));
    return { precio, billete };
  }

  function ronda() {
    if (i >= TOTAL) {
      GameEngine.terminar({ puntaje: GameEngine.puntosActuales(), exito: true, mensaje: "¡Nadie te va a dar mal el vuelto! 💵" });
      return;
    }
    const { precio, billete } = generar();
    const vuelto = billete - precio;
    const producto = PRODUCTOS[Math.floor(Math.random() * PRODUCTOS.length)];
    const ops = new Set([vuelto]);
    [vuelto + 100, vuelto - 100, vuelto + 1000, vuelto - 1000, vuelto + 50, vuelto - 50, vuelto + 500]
      .filter(v => v > 0 && v !== vuelto).sort(() => Math.random() - 0.5)
      .forEach(v => { if (ops.size < 4) ops.add(v); });
    const opciones = [...ops].sort(() => Math.random() - 0.5);

    contenedor.innerHTML = `
      <div style="text-align:center;max-width:420px;margin:0 auto;">
        <p style="color:var(--text-soft);font-size:0.85rem;margin-bottom:10px;">${i + 1} / ${TOTAL}</p>
        <div style="background:white;border-radius:var(--r-lg);padding:18px 16px;margin:0 12px 18px;box-shadow:0 8px 22px rgba(8,32,46,0.07);border:1px solid var(--teal-pale);">
          <p style="font-size:1.1rem;font-weight:800;color:var(--navy);margin-bottom:6px;">${producto}: ${fmt(precio)}</p>
          <p style="color:var(--text-mid);">Pagás con <b style="color:#2f7d4f;">${fmt(billete)}</b>. ¿Cuánto te tienen que dar de vuelto?</p>
        </div>
        <div class="jg-opciones" style="display:grid;grid-template-columns:1fr 1fr;">
          ${opciones.map(o => `<button class="jg-opcion" data-v="${o}" style="text-align:center;font-weight:800;">${fmt(o)}</button>`).join("")}
        </div>
        <p id="ayudaVuelto" style="min-height:1.4em;margin-top:14px;color:var(--text-mid);font-size:0.85rem;"></p>
      </div>`;
    contenedor.querySelectorAll(".jg-opcion").forEach(btn => btn.addEventListener("click", () => {
      if (Number(btn.dataset.v) === vuelto) { btn.classList.add("correcta"); GameEngine.sumarPuntos(10); }
      else {
        btn.classList.add("incorrecta");
        contenedor.querySelector(`.jg-opcion[data-v="${vuelto}"]`)?.classList.add("correcta");
        document.getElementById("ayudaVuelto").textContent = `${fmt(billete)} − ${fmt(precio)} = ${fmt(vuelto)}`;
        GameEngine.restarVida();
      }
      i += 1;
      setTimeout(ronda, Number(btn.dataset.v) === vuelto ? 600 : 1600);
    }));
  }

  ronda();
})();
