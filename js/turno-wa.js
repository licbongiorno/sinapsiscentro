/**
 * TURNO-WA.JS — Barra inferior (celular) + asistente "Pedí tu turno por WhatsApp"
 * ==============================================================================
 * 1) BARRA INFERIOR (solo pantallas de hasta 900 px): Servicios · Recursos ·
 *    Nosotros y, a la derecha, el botón verde "Turno". El menú de arriba sigue
 *    igual; la barra es un atajo siempre a mano para el pulgar. Con la barra
 *    visible se oculta el botón flotante de WhatsApp (.fab) para no duplicarlo.
 *
 * 2) ASISTENTE DE TURNO: en 5 pasos cortos (para quién, área, días, horario y
 *    datos opcionales) va armando el mensaje de WhatsApp a la vista, como una
 *    burbuja de chat. Al final, un solo toque abre WhatsApp con todo escrito.
 *    Lo abren: el botón "Turno" de la barra, el botón flotante (.fab), los
 *    enlaces con [data-wa-selector] (vía consulta.js) y cualquier [data-turno].
 *    En las páginas de un servicio, el área ya viene elegida (se puede cambiar).
 *
 * Privacidad: no guarda ni envía nada a ningún servidor. A Google Analytics
 * solo llega el área de servicio elegida (dato institucional, mediante
 * data-especialidad en el enlace final, ver analytics-eventos.js); nunca días,
 * horarios, nombre, edad ni obra social.
 *
 * Sin dependencias; estilos inyectados acá para no sumar otra hoja de estilos.
 */
(function () {
  if (window.SinapsisTurno) return;
  var TEL = "5491168567160";
  var PAGINA = location.pathname.split("/").pop() || "index.html";
  var EN_INICIO = PAGINA === "index.html" || PAGINA === "";

  var WA_SVG = '<svg viewBox="0 0 448 512" aria-hidden="true" focusable="false"><path fill="currentColor" d="M380.9 97.1C339 55.1 283.2 32 223.9 32c-122.4 0-222 99.6-222 222 0 39.1 10.2 77.3 29.6 111L0 480l117.7-30.9c32.4 17.7 68.9 27 106.1 27h.1c122.3 0 224.1-99.6 224.1-222 0-59.3-25.2-115-67.1-157zm-157 341.6c-33.2 0-65.7-8.9-94-25.7l-6.7-4-69.8 18.3L72 359.2l-4.4-7c-18.5-29.4-28.2-63.3-28.2-98.2 0-101.7 82.8-184.5 184.6-184.5 49.3 0 95.6 19.2 130.4 54.1 34.8 34.9 56.2 81.2 56.1 130.5 0 101.8-84.9 184.6-186.6 184.6zm101.2-138.2c-5.5-2.8-32.8-16.2-37.9-18-5.1-1.9-8.8-2.8-12.5 2.8-3.7 5.6-14.3 18-17.6 21.8-3.2 3.7-6.5 4.2-12 1.4-32.6-16.3-54-29.1-75.5-66-5.7-9.8 5.7-9.1 16.3-30.3 1.8-3.7.9-6.9-.5-9.7-1.4-2.8-12.5-30.1-17.1-41.2-4.5-10.8-9.1-9.3-12.5-9.5-3.2-.2-6.9-.2-10.6-.2-3.7 0-9.7 1.4-14.8 6.9-5.1 5.6-19.4 19-19.4 46.3 0 27.3 19.9 53.7 22.6 57.4 2.8 3.7 39.1 59.7 94.8 83.8 35.2 15.2 49 16.5 66.6 13.9 10.7-1.6 32.8-13.4 37.4-26.4 4.6-13 4.6-24.1 3.2-26.4-1.3-2.5-5-3.9-10.5-6.6z"/></svg>';

  var PARA = [
    ["mi", "Para mí", "para mí"],
    ["hijo", "Mi hijo o hija", "para mi hijo/a"],
    ["familiar", "Otro familiar", "para un familiar"]
  ];
  var AREAS = [
    ["psicologia", "Psicología"],
    ["psicopedagogia", "Psicopedagogía"],
    ["fonoaudiologia", "Fonoaudiología"],
    ["terapia-ocupacional", "Terapia ocupacional"],
    ["evaluaciones", "Evaluación (TEA, neurocognitiva, psicodiagnóstico)"],
    ["estimulacion", "Estimulación temprana o cognitiva"],
    ["kinesiologia", "Kinesiología para adultos mayores"],
    ["vocacional", "Orientación vocacional"],
    ["cud", "Atención con CUD"],
    ["orientacion", "No sé qué área necesito"]
  ];
  var DIAS = [["lun", "Lun", "lunes"], ["mar", "Mar", "martes"], ["mie", "Mié", "miércoles"], ["jue", "Jue", "jueves"], ["vie", "Vie", "viernes"], ["sab", "Sáb", "sábado"], ["cualquiera", "Cualquier día", "cualquier día"]];
  var HORAS = [
    ["manana", "Mañana", "9 a 12", "a la mañana (9 a 12)"],
    ["mediodia", "Mediodía", "12 a 14", "al mediodía (12 a 14)"],
    ["siesta", "Siesta", "14 a 16", "a la siesta (14 a 16)"],
    ["tarde", "Tarde", "16 a 20", "a la tarde (16 a 20)"],
    ["cualquiera", "Me da igual", "", "en cualquier horario"]
  ];

  /* Área sugerida según la página donde está la persona. */
  var AREA_POR_PAGINA = [
    [/^(psicologia|psicoanalisis|terapia-(cognitivo|gestalt|junguiana|sistemica)|ansiedad|primera-consulta|cuando-llevar|rabietas|tdah-en-adultos)/, "psicologia"],
    [/^(psicopedagogia|que-hace-un-psicopedagogo|dislexia|discalculia|dificultades-escritura|no-presta-atencion|alfabetizacion)/, "psicopedagogia"],
    [/^(fonoaudiologia|retraso-lenguaje|problemas-pronunciacion|tartamudez)/, "fonoaudiologia"],
    [/^(terapia-ocupacional|que-hace-terapia-ocupacional|integracion-sensorial|motricidad-fina|selectividad-alimentaria)/, "terapia-ocupacional"],
    [/^(evaluacion|psicodiagnostico|autismo-tea|senales-autismo|aptos-psicologicos|tdah-berazategui)/, "evaluaciones"],
    [/^(estimulacion|senales-alerta-desarrollo|olvidos-memoria)/, "estimulacion"],
    [/^(kinesiologia|prevencion-caidas|ejercicio-adultos-mayores)/, "kinesiologia"],
    [/^orientacion-vocacional/, "vocacional"],
    [/^(como-tramitar-cud|prestaciones-discapacidad|centro-discapacidad)/, "cud"]
  ];
  function areaDePagina() {
    for (var i = 0; i < AREA_POR_PAGINA.length; i++) if (AREA_POR_PAGINA[i][0].test(PAGINA)) return AREA_POR_PAGINA[i][1];
    return "";
  }

  function buscar(lista, id) { for (var i = 0; i < lista.length; i++) if (lista[i][0] === id) return lista[i]; return null; }
  function unirO(xs) { return xs.length < 2 ? xs.join("") : xs.slice(0, -1).join(", ") + " o " + xs[xs.length - 1]; }
  function esc(t) { return String(t).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function waUrl(texto) { return "https://wa.me/" + TEL + "?text=" + encodeURIComponent(texto); }
  // Zona del barrio que escribió la familia, para Analytics. Solo se envía
  // la zona (berazategui, quilmes, florencio-varela, almirante-brown, otra),
  // nunca el texto escrito. Misma lista en js/consulta.js y js/turno-wa.js.
  function zonaDe(texto) {
    var t = (texto || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").trim();
    if (!t) return "sin-dato";
    var Z = [
      ["florencio-varela", /varela|bosques|zeballos|allan|vatteone|la capilla|gobernador costa/],
      ["berazategui", /beraz|ranelagh|platanos|hudson|gutierrez|sourigues|villa espana|el pato|pereyra|villa mitre/],
      ["quilmes", /quilmes|bernal|ezpeleta|don bosco|solano|la florida/],
      ["almirante-brown", /almirante brown|adrogue|burzaco|longchamps|glew|claypole|calzada|marmol/]
    ];
    for (var i = 0; i < Z.length; i++) if (Z[i][1].test(t)) return Z[i][0];
    return "otra";
  }

  /* ── Estilos ─────────────────────────────────────────────────────── */
  function estilos() {
    if (document.getElementById("turno-wa-css")) return;
    var s = document.createElement("style");
    s.id = "turno-wa-css";
    s.textContent = [
      /* Barra inferior */
      ".bi-barra{display:none}",
      "@media (max-width:900px){",
      " .bi-barra{position:fixed;left:0;right:0;bottom:0;z-index:9995;display:flex;align-items:center;gap:4px;",
      "  padding:8px 10px calc(8px + env(safe-area-inset-bottom));background:rgba(255,255,255,.94);",
      "  -webkit-backdrop-filter:saturate(1.6) blur(14px);backdrop-filter:saturate(1.6) blur(14px);",
      "  border-top:1px solid rgba(14,77,92,.1);box-shadow:0 -8px 28px -14px rgba(8,32,46,.35);",
      "  font-family:Nunito,system-ui,-apple-system,'Segoe UI',Roboto,sans-serif;transition:transform .35s cubic-bezier(.22,1,.36,1)}",
      " .bi-item{flex:1 1 0;min-width:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3px;min-height:52px;",
      "  border-radius:14px;color:#0e4d5c;text-decoration:none;font-weight:700;font-size:.74rem;letter-spacing:.01em;-webkit-tap-highlight-color:transparent;transition:background .15s,transform .15s}",
      " .bi-item svg{width:24px;height:24px;stroke:currentColor;fill:none;stroke-width:1.9;stroke-linecap:round;stroke-linejoin:round}",
      " .bi-item:active{transform:scale(.94);background:#e6f4f6}",
      " .bi-item[aria-current=page]{color:#1a7a8a;background:#eaf6f8}",
      " .bi-item:focus-visible,.bi-turno:focus-visible{outline:3px solid #2aaec2;outline-offset:2px}",
      " .bi-turno{flex:0 0 auto;display:flex;align-items:center;gap:9px;min-height:52px;padding:0 18px 0 15px;margin-left:4px;border:0;border-radius:18px;",
      "  background:#25D366;color:#073b1d;font:800 1rem/1 Nunito,system-ui,sans-serif;cursor:pointer;-webkit-tap-highlight-color:transparent;",
      "  box-shadow:0 6px 18px -6px rgba(14,122,53,.55),inset 0 -2px 0 rgba(0,0,0,.08);transition:transform .15s,background .15s}",
      " .bi-turno svg{width:26px;height:26px;flex:none}",
      " .bi-turno:active{transform:scale(.95);background:#1fbe5b}",
      " .bi-turno small{display:block;font-size:.68rem;font-weight:700;opacity:.8;margin-top:2px}",
      " body.con-barra{padding-bottom:calc(70px + env(safe-area-inset-bottom))}",
      " body.con-barra .fab{display:none!important}",
      " body.con-barra #btnAccesibilidad{display:none!important}",
      " .bi-acc{border:0;background:none;font-family:inherit;cursor:pointer}",
      " .bi-acc[aria-pressed=true]{color:#1a7a8a;background:#eaf6f8}",
      " body.con-barra .fab-recursos{bottom:calc(140px + env(safe-area-inset-bottom))!important}",
      " body.con-barra .go-top{bottom:calc(82px + env(safe-area-inset-bottom))!important}",
      " body.menu-open .bi-barra,body.tw-abierto .bi-barra,.bi-barra.bi-oculta{transform:translateY(110%)}",
      "}",
      /* con el ítem Accesible son cinco: en pantallas angostas "Turno" va sin
         el renglón "por WhatsApp" (el ícono ya lo dice) para que los rótulos no se pisen */
      "@media (max-width:440px){.bi-barra{gap:2px;padding-left:6px;padding-right:6px}.bi-turno{padding:0 14px 0 12px;gap:7px;margin-left:2px}.bi-turno small{display:none}",
      " .bi-item span{max-width:100%;overflow:hidden;white-space:nowrap}}",
      "@media (max-width:360px){.bi-turno{padding:0 10px}.bi-item{font-size:.66rem}}",
      ".modo-accesible .bi-item{font-size:12px!important}",
      /* Asistente */
      ".tw-fondo{position:fixed;inset:0;z-index:100000;background:rgba(8,32,46,.45);animation:twFade .2s ease both}",
      ".tw{position:fixed;z-index:100001;right:20px;bottom:20px;width:min(420px,calc(100vw - 32px));max-height:calc(100dvh - 40px);display:flex;flex-direction:column;",
      " background:#fff;color:#0d2535;border-radius:24px;box-shadow:0 30px 80px -20px rgba(8,32,46,.55);overflow:hidden;",
      " font-family:Nunito,system-ui,-apple-system,'Segoe UI',Roboto,sans-serif;animation:twIn .3s cubic-bezier(.22,1,.36,1) both}",
      "@media (max-width:600px){.tw{left:0;right:0;bottom:0;width:auto;max-height:92dvh;border-radius:24px 24px 0 0;animation-name:twSube}",
      " .tw::before{content:'';display:block;width:40px;height:4px;border-radius:4px;background:#d5e3e7;margin:8px auto 0}}",
      ".tw-cab{display:flex;align-items:center;gap:10px;padding:14px 14px 10px 18px}",
      ".tw-cab .tw-ico{width:36px;height:36px;border-radius:50%;background:#25D366;color:#fff;display:grid;place-items:center;flex:none}",
      ".tw-cab .tw-ico svg{width:20px;height:20px}",
      ".tw-cab h2{margin:0;font:600 1.08rem/1.2 'Playfair Display',Georgia,serif;color:#08202e;flex:1}",
      ".tw-cab h2 small{display:block;font:600 .74rem/1.3 Nunito,system-ui,sans-serif;color:#5a7583;margin-top:2px}",
      ".tw-x{width:40px;height:40px;border:0;border-radius:50%;background:#f1f7f9;color:#0d2535;font-size:1.3rem;cursor:pointer;flex:none}",
      ".tw-prog{height:4px;margin:0 18px;border-radius:4px;background:#e6eff2;overflow:hidden}",
      ".tw-prog i{display:block;height:100%;background:linear-gradient(90deg,#2aaec2,#25D366);border-radius:4px;transition:width .35s cubic-bezier(.22,1,.36,1)}",
      ".tw-cuerpo{flex:1;overflow:auto;padding:16px 18px 6px;overscroll-behavior:contain}",
      ".tw-paso{animation:twPaso .28s cubic-bezier(.22,1,.36,1) both}",
      ".tw-paso.atras{animation-name:twPasoAtras}",
      ".tw-paso h3{margin:0 0 4px;font:800 1.12rem/1.3 Nunito,system-ui,sans-serif;color:#08202e;outline:none}",
      ".tw-paso .tw-ayuda{margin:0 0 12px;font-size:.84rem;color:#5a7583;line-height:1.45}",
      ".tw-ops{display:grid;gap:8px}",
      ".tw-ops.chips{display:flex;flex-wrap:wrap}",
      ".tw-op{display:flex;align-items:center;justify-content:space-between;gap:10px;width:100%;min-height:50px;padding:10px 16px;border:1.5px solid #dbe8ec;border-radius:14px;",
      " background:#f7fbfc;color:#0d2535;font:700 .95rem/1.25 Nunito,system-ui,sans-serif;text-align:left;cursor:pointer;-webkit-tap-highlight-color:transparent;",
      " transition:background .15s,border-color .15s,transform .12s,color .15s}",
      ".tw-op small{font-weight:600;color:#5a7583;font-size:.8rem}",
      ".chips .tw-op{width:auto;min-height:46px;padding:8px 16px;border-radius:999px;justify-content:center}",
      ".tw-op:hover{border-color:#9fd6df}.tw-op:active{transform:scale(.97)}",
      ".tw-op[aria-pressed=true]{background:#0e4d5c;border-color:#0e4d5c;color:#fff}",
      ".tw-op[aria-pressed=true] small{color:#bfe9f0}",
      ".tw-op[aria-pressed=true]::after{content:'✓';font-weight:900}",
      ".chips .tw-op[aria-pressed=true]::after{margin-left:6px}",
      ".tw-op:focus-visible,.tw-btn:focus-visible,.tw-x:focus-visible,.tw-campo input:focus-visible{outline:3px solid #2aaec2;outline-offset:2px}",
      ".tw-campos{display:grid;gap:10px}",
      ".tw-campo label{display:block;font-weight:700;font-size:.85rem;margin:0 0 4px;color:#0d2535}",
      ".tw-campo input{width:100%;box-sizing:border-box;min-height:48px;padding:10px 14px;border:1.5px solid #dbe8ec;border-radius:12px;font:600 16px Nunito,system-ui,sans-serif;color:#0d2535;background:#f7fbfc}",
      ".tw-nota{font-size:.78rem;color:#5a7583;margin:10px 0 0;line-height:1.45}",
      ".tw-nota a{color:#1a5f6b}",
      /* Vista previa tipo chat */
      ".tw-chat{margin:0 18px;padding:10px 12px 12px;border-radius:16px;background:#efeae2 radial-gradient(circle at 1px 1px,rgba(0,0,0,.05) 1px,transparent 1.5px) 0 0/14px 14px}",
      ".tw-chat-t{font-size:.7rem;font-weight:800;letter-spacing:.06em;text-transform:uppercase;color:#6b7a73;margin:0 0 6px;display:flex;justify-content:space-between}",
      ".tw-burbuja{position:relative;margin-left:auto;max-width:92%;width:fit-content;padding:8px 10px 6px 11px;border-radius:12px 4px 12px 12px;background:#d9fdd3;color:#111b21;",
      " font:500 .86rem/1.4 system-ui,-apple-system,'Segoe UI',Roboto,sans-serif;white-space:pre-wrap;word-break:break-word;box-shadow:0 1px 1px rgba(0,0,0,.08);max-height:24dvh;overflow:auto}",
      ".tw-burbuja b{font-weight:700}",
      ".tw-burbuja mark{background:#ffe58a;color:inherit;border-radius:3px;animation:twMarca 1.2s ease forwards}",
      ".tw-hora{display:block;text-align:right;font-size:.66rem;color:#667781;margin-top:2px}",
      ".tw-pie{display:flex;gap:10px;padding:12px 18px calc(14px + env(safe-area-inset-bottom))}",
      ".tw-btn{display:inline-flex;align-items:center;justify-content:center;gap:9px;min-height:52px;padding:0 18px;border:0;border-radius:16px;font:800 1rem/1 Nunito,system-ui,sans-serif;cursor:pointer;text-decoration:none;-webkit-tap-highlight-color:transparent;transition:background .15s,transform .12s,opacity .15s}",
      ".tw-btn:active{transform:scale(.97)}",
      ".tw-atras{background:#f1f7f9;color:#0d2535}",
      ".tw-sig{flex:1;background:#0e4d5c;color:#fff}.tw-sig:hover{background:#08202e}",
      ".tw-enviar{flex:1;background:#25D366;color:#073b1d;box-shadow:0 8px 20px -8px rgba(14,122,53,.6)}.tw-enviar:hover{background:#1fbe5b}",
      ".tw-enviar svg{width:22px;height:22px}",
      ".tw-saltar{display:block;margin:12px auto 0;background:none;border:0;color:#1a5f6b;font:700 .86rem Nunito,system-ui,sans-serif;text-decoration:underline;cursor:pointer;padding:6px}",
      "@keyframes twFade{from{opacity:0}}",
      "@keyframes twIn{from{opacity:0;transform:translateY(14px) scale(.97)}}",
      "@keyframes twSube{from{transform:translateY(100%)}}",
      "@keyframes twPaso{from{opacity:0;transform:translateX(18px)}}",
      "@keyframes twPasoAtras{from{opacity:0;transform:translateX(-18px)}}",
      "@keyframes twMarca{to{background:transparent}}",
      "@media (prefers-reduced-motion:reduce){.tw,.tw-fondo,.tw-paso,.tw-burbuja mark{animation:none!important}.bi-barra,.tw-prog i{transition:none}}",
      "html.modo-accesible .tw-op,html.modo-accesible .tw-burbuja{font-size:1.05rem}"
    ].join("\n");
    document.head.appendChild(s);
  }

  /* ── Mensaje ─────────────────────────────────────────────────────── */
  function lineas(st) {
    var L = [];
    var hola = "Hola, Centro Sinapsis!" + (st.nombre ? " Soy " + st.nombre + "." : "");
    var p = buscar(PARA, st.para);
    var busco = "Busco turno" + (p ? " " + p[2] : "") + (st.edad && st.para !== "mi" ? " (" + st.edad + ")" : "") + ".";
    L.push(["hola", hola + " " + busco]);
    var a = buscar(AREAS, st.area);
    if (a) L.push(["area", a[0] === "orientacion" ? "No sé qué área necesito: quisiera que me orienten." : "Área: " + a[1] + "."]);
    if (st.dias.length) L.push(["dias", "Días: " + (st.dias[0] === "cualquiera" ? "cualquier día" : unirO(st.dias.map(function (d) { return buscar(DIAS, d)[2]; }))) + "."]);
    if (st.horas.length) L.push(["horas", "Horario: " + (st.horas[0] === "cualquiera" ? "cualquier horario" : unirO(st.horas.map(function (h) { return buscar(HORAS, h)[3]; }))) + "."]);
    if (st.obra) L.push(["obra", "Obra social / prepaga: " + st.obra + "."]);
    if (st.barrio) L.push(["barrio", "Barrio / localidad: " + st.barrio + "."]);
    L.push(["fin", "¿Qué disponibilidad tienen? ¡Gracias!"]);
    return L;
  }
  function textoMensaje(st) { return lineas(st).map(function (l) { return l[1]; }).join("\n"); }

  /* ── Asistente ───────────────────────────────────────────────────── */
  var abierto = null;

  function abrir(origen, opciones) {
    if (abierto) return;
    opciones = opciones || {};
    estilos();
    var ubicacion = opciones.ubicacion || (origen && (origen.getAttribute("data-wa-selector") || origen.getAttribute("data-turno"))) || (origen && origen.classList && origen.classList.contains("fab") ? "boton-flotante" : "asistente");
    var st = { para: "", area: opciones.area || areaDePagina(), dias: [], horas: [], nombre: "", edad: "", obra: "", barrio: "" };
    var paso = 0, cambio = "";
    var TOTAL = 5;

    var fondo = document.createElement("div");
    fondo.className = "tw-fondo";
    var caja = document.createElement("div");
    caja.className = "tw";
    caja.setAttribute("role", "dialog");
    caja.setAttribute("aria-modal", "true");
    caja.setAttribute("aria-labelledby", "tw-titulo");
    caja.innerHTML =
      '<div class="tw-cab"><span class="tw-ico">' + WA_SVG + '</span><h2 id="tw-titulo">Pedí tu turno<small>Armamos el mensaje juntos, en 5 toques</small></h2>' +
      '<button type="button" class="tw-x" aria-label="Cerrar">×</button></div>' +
      '<div class="tw-prog" aria-hidden="true"><i></i></div>' +
      '<div class="tw-cuerpo"></div>' +
      '<div class="tw-chat"><p class="tw-chat-t"><span>Tu mensaje</span><span class="tw-paso-n"></span></p><div class="tw-burbuja"></div></div>' +
      '<div class="tw-pie"></div>';
    var cuerpo = caja.querySelector(".tw-cuerpo");
    var burbuja = caja.querySelector(".tw-burbuja");
    var pie = caja.querySelector(".tw-pie");
    var barraProg = caja.querySelector(".tw-prog i");
    var pasoN = caja.querySelector(".tw-paso-n");

    function hora() { var d = new Date(); return ("0" + d.getHours()).slice(-2) + ":" + ("0" + d.getMinutes()).slice(-2); }
    function vistaPrevia() {
      burbuja.innerHTML = lineas(st).map(function (l) {
        var t = esc(l[1]);
        return l[0] === cambio ? "<mark>" + t + "</mark>" : t;
      }).join("\n") + '<span class="tw-hora">' + hora() + " ✓✓</span>";
      cambio = "";
      burbuja.scrollTop = burbuja.scrollHeight;
    }

    function boton(id, texto, extra, presionado) {
      return '<button type="button" class="tw-op" data-v="' + id + '" aria-pressed="' + (presionado ? "true" : "false") + '"><span>' + texto + "</span>" + (extra ? "<small>" + extra + "</small>" : "") + "</button>";
    }

    var PASOS = [
      function () {
        return "<h3 tabindex='-1'>¿Para quién es el turno?</h3><p class='tw-ayuda'>Así sabemos a quién vamos a recibir.</p><div class='tw-ops' data-campo='para'>" +
          PARA.map(function (p) { return boton(p[0], p[1], "", st.para === p[0]); }).join("") + "</div>" +
          "<button type='button' class='tw-saltar'>Prefiero escribir mi propio mensaje</button>";
      },
      function () {
        return "<h3 tabindex='-1'>¿Qué área buscás?</h3><p class='tw-ayuda'>" + (st.area ? "Te dejamos marcada el área de esta página; podés cambiarla." : "Si no estás seguro, elegí la última opción y te orientamos.") + "</p><div class='tw-ops' data-campo='area'>" +
          AREAS.map(function (a) { return boton(a[0], a[1], "", st.area === a[0]); }).join("") + "</div>";
      },
      function () {
        return "<h3 tabindex='-1'>¿Qué días te quedan mejor?</h3><p class='tw-ayuda'>Podés marcar varios. Atendemos de lunes a sábado.</p><div class='tw-ops chips' data-campo='dias' data-multi='1'>" +
          DIAS.map(function (d) { return boton(d[0], d[1], "", st.dias.indexOf(d[0]) > -1); }).join("") + "</div>";
      },
      function () {
        return "<h3 tabindex='-1'>¿En qué horario?</h3><p class='tw-ayuda'>Podés marcar varios." + (st.dias.length === 1 && st.dias[0] === "sab" ? " Los sábados atendemos de 9 a 13." : " Lunes a viernes de 9 a 20; sábados de 9 a 13.") + "</p><div class='tw-ops' data-campo='horas' data-multi='1'>" +
          HORAS.map(function (h) {
            var soloSab = st.dias.length === 1 && st.dias[0] === "sab" && (h[0] === "siesta" || h[0] === "tarde");
            return soloSab ? "" : boton(h[0], h[1], h[2], st.horas.indexOf(h[0]) > -1);
          }).join("") + "</div>";
      },
      function () {
        var conEdad = st.para && st.para !== "mi";
        return "<h3 tabindex='-1'>Últimos datos <span style='font-weight:600;color:#5a7583'>(opcionales)</span></h3><p class='tw-ayuda'>Nos ayudan a responderte más rápido. Podés dejarlos en blanco.</p><div class='tw-campos'>" +
          "<div class='tw-campo'><label for='tw-nombre'>Tu nombre</label><input id='tw-nombre' data-campo='nombre' autocomplete='given-name' maxlength='40' value='" + esc(st.nombre) + "'></div>" +
          (conEdad ? "<div class='tw-campo'><label for='tw-edad'>Edad de quien viene</label><input id='tw-edad' data-campo='edad' autocomplete='off' maxlength='20' placeholder='Ej: 4 años' value='" + esc(st.edad) + "'></div>" : "") +
          "<div class='tw-campo'><label for='tw-obra'>Obra social o prepaga</label><input id='tw-obra' data-campo='obra' autocomplete='off' maxlength='60' placeholder='Ej: OSDE, IOMA, particular' value='" + esc(st.obra) + "'></div>" +
          "<div class='tw-campo'><label for='tw-barrio'>Barrio o localidad</label><input id='tw-barrio' data-campo='barrio' autocomplete='address-level2' maxlength='40' placeholder='Ej: Ranelagh, Bosques, Bernal' value='" + esc(st.barrio) + "'></div></div>" +
          "<p class='tw-nota'>No guardamos estos datos: solo arman el mensaje, que vos revisás y enviás desde tu WhatsApp. No hace falta contar detalles de salud por acá. <a href='privacidad.html'>Privacidad</a>.</p>";
      }
    ];

    function pintarPie() {
      var html = "";
      if (paso > 0) html += "<button type='button' class='tw-btn tw-atras' aria-label='Paso anterior'>←</button>";
      if (paso < TOTAL - 1) {
        var listo = paso === 0 ? !!st.para : paso === 1 ? !!st.area : true;
        var txt = paso >= 2 && !(paso === 2 ? st.dias.length : st.horas.length) ? "Saltar este paso" : "Siguiente";
        html += "<button type='button' class='tw-btn tw-sig'" + (listo ? "" : " disabled style='opacity:.45;cursor:default'") + ">" + txt + " →</button>";
      } else {
        html += "<a class='tw-btn tw-enviar' target='_blank' rel='noopener' data-ubicacion='" + esc(ubicacion) + "'" + (st.area ? " data-especialidad='" + esc(st.area) + "'" : "") + " data-zona='" + zonaDe(st.barrio) + "' href='" + esc(waUrl(textoMensaje(st))) + "'>" + WA_SVG + "Enviar por WhatsApp</a>";
      }
      pie.innerHTML = html;
    }

    function ir(n, foco) {
      var atras = n < paso;
      paso = n;
      cuerpo.innerHTML = "<div class='tw-paso" + (atras ? " atras" : "") + "'>" + PASOS[paso]() + "</div>";
      barraProg.style.width = ((paso + 1) / TOTAL * 100) + "%";
      pasoN.textContent = "Paso " + (paso + 1) + " de " + TOTAL;
      cuerpo.scrollTop = 0;
      pintarPie();
      vistaPrevia();
      if (foco !== false) { var h = cuerpo.querySelector("h3"); if (h) h.focus({ preventScroll: true }); }
    }

    var avance;
    cuerpo.addEventListener("click", function (e) {
      if (e.target.closest(".tw-saltar")) {
        var url = waUrl("Hola, Centro Sinapsis! Quisiera pedir un turno.");
        var a = document.createElement("a");
        a.href = url; a.target = "_blank"; a.rel = "noopener"; a.setAttribute("data-ubicacion", ubicacion);
        a.style.display = "none"; caja.appendChild(a); a.click();
        cerrar();
        return;
      }
      var b = e.target.closest(".tw-op");
      if (!b) return;
      var grupo = b.parentNode, campo = grupo.getAttribute("data-campo"), v = b.getAttribute("data-v");
      if (grupo.getAttribute("data-multi")) {
        var arr = st[campo];
        if (v === "cualquiera") arr = arr[0] === "cualquiera" ? [] : ["cualquiera"];
        else {
          arr = arr.filter(function (x) { return x !== "cualquiera"; });
          var i = arr.indexOf(v);
          if (i > -1) arr.splice(i, 1); else arr.push(v);
          var orden = (campo === "dias" ? DIAS : HORAS).map(function (x) { return x[0]; });
          arr.sort(function (x, y) { return orden.indexOf(x) - orden.indexOf(y); });
        }
        st[campo] = arr;
        // Si quedó solo el sábado, se descartan los horarios que ese día no hay.
        if (campo === "dias" && arr.length === 1 && arr[0] === "sab") st.horas = st.horas.filter(function (h) { return h !== "siesta" && h !== "tarde"; });
        grupo.querySelectorAll(".tw-op").forEach(function (o) { o.setAttribute("aria-pressed", String(arr.indexOf(o.getAttribute("data-v")) > -1)); });
        cambio = campo;
        pintarPie();
        vistaPrevia();
      } else {
        st[campo] = v;
        grupo.querySelectorAll(".tw-op").forEach(function (o) { o.setAttribute("aria-pressed", String(o === b)); });
        cambio = campo === "para" ? "hola" : campo;
        vistaPrevia();
        pintarPie();
        // Elección única: avanza sola tras un instante para que se vea la marca.
        clearTimeout(avance);
        avance = setTimeout(function () { if (abierto) ir(paso + 1); }, 260);
      }
    });
    cuerpo.addEventListener("input", function (e) {
      var c = e.target.getAttribute("data-campo");
      if (!c) return;
      st[c] = e.target.value.replace(/\s+/g, " ").trim();
      cambio = c === "obra" ? "obra" : "hola";
      vistaPrevia();
      var env = pie.querySelector(".tw-enviar");
      if (env) { env.href = waUrl(textoMensaje(st)); env.setAttribute("data-zona", zonaDe(st.barrio)); }
    });
    cuerpo.addEventListener("keydown", function (e) {
      if (e.key === "Enter" && e.target.tagName === "INPUT") { e.preventDefault(); var env = pie.querySelector(".tw-enviar"); if (env) env.focus(); }
    });
    pie.addEventListener("click", function (e) {
      if (e.target.closest(".tw-atras")) { clearTimeout(avance); ir(paso - 1); }
      else if (e.target.closest(".tw-sig") && !e.target.closest("[disabled]")) { clearTimeout(avance); ir(paso + 1); }
      else if (e.target.closest(".tw-enviar")) setTimeout(cerrar, 0); // WhatsApp ya se abrió en otra pestaña
    });

    function teclas(e) {
      if (e.key === "Escape") { e.preventDefault(); cerrar(); return; }
      if (e.key !== "Tab") return;
      var f = Array.prototype.filter.call(caja.querySelectorAll("a[href],button:not([disabled]),input"), function (x) { return x.offsetParent !== null; });
      if (!f.length) return;
      if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
      else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
    }

    function cerrar() {
      if (!abierto) return;
      clearTimeout(avance);
      abierto = null;
      fondo.remove(); caja.remove();
      document.removeEventListener("keydown", teclas);
      document.body.classList.remove("tw-abierto");
      document.documentElement.style.overflow = prevOverflow;
      if (origen && origen.setAttribute) { origen.setAttribute("aria-expanded", "false"); if (origen.focus) origen.focus({ preventScroll: true }); }
    }

    fondo.addEventListener("click", cerrar);
    caja.querySelector(".tw-x").addEventListener("click", cerrar);
    document.addEventListener("keydown", teclas);
    var prevOverflow = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    document.body.classList.add("tw-abierto");
    document.body.appendChild(fondo);
    document.body.appendChild(caja);
    if (origen && origen.setAttribute) origen.setAttribute("aria-expanded", "true");
    abierto = { cerrar: cerrar };
    ir(0);
    if (window.gtag) window.gtag("event", "turno_asistente_abierto", { ubicacion: ubicacion });
  }

  /* ── Barra inferior ──────────────────────────────────────────────── */
  var ICONOS = {
    servicios: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3.5" y="3.5" width="7" height="7" rx="2"/><rect x="13.5" y="3.5" width="7" height="7" rx="2"/><rect x="3.5" y="13.5" width="7" height="7" rx="2"/><rect x="13.5" y="13.5" width="7" height="7" rx="3.5"/></svg>',
    recursos: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 6.5C10.3 5 7.8 4.5 4 4.6v13.6c3.8-.1 6.3.4 8 1.9 1.7-1.5 4.2-2 8-1.9V4.6c-3.8-.1-6.3.4-8 1.9z"/><path d="M12 6.5v13.6"/></svg>',
    accesible: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9.2"/><circle cx="12" cy="7.4" r="1.3"/><path d="M7.5 10.2c3 .7 6 .7 9 0M12 10.8v3.4M12 14.2l-2.3 4M12 14.2l2.3 4"/></svg>',
    nosotros: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="9" cy="8" r="3.2"/><path d="M3.5 19.5c.6-3.2 2.8-5 5.5-5s4.9 1.8 5.5 5"/><circle cx="16.8" cy="9" r="2.6"/><path d="M15.6 14.3c2.6-.2 4.4 1.4 4.9 4.6"/></svg>'
  };
  var RECURSOS = /^(guias|juegos|juego|ejercicios|ejercicio|sonidos|mindfulness|creatividad|infantil|ficha-|uso-de-recursos|buscar)/;

  function barra() {
    if (document.querySelector(".bi-barra") || document.body.hasAttribute("data-sin-barra")) return;
    var base = EN_INICIO ? "" : "index.html";
    // <div role="navigation"> y no <nav>: varias páginas estilan "nav" en general.
    var nav = document.createElement("div");
    nav.className = "bi-barra";
    nav.setAttribute("role", "navigation");
    nav.setAttribute("aria-label", "Accesos rápidos");
    function item(href, ico, txt, actual) {
      return '<a class="bi-item" href="' + href + '"' + (actual ? ' aria-current="page"' : "") + ">" + ICONOS[ico] + "<span>" + txt + "</span></a>";
    }
    nav.innerHTML =
      item(base + "#servicios", "servicios", "Servicios", false) +
      item(base + "#recursos", "recursos", "Recursos", RECURSOS.test(PAGINA)) +
      item("nuestra-historia.html", "nosotros", "Nosotros", /^(nuestra-historia|equipo-profesional)/.test(PAGINA)) +
      '<button type="button" class="bi-item bi-acc">' + ICONOS.accesible + "<span>Accesible</span></button>" +
      '<button type="button" class="bi-turno" data-turno="barra-inferior" aria-haspopup="dialog" aria-expanded="false">' + WA_SVG + "<span>Turno<small>por WhatsApp</small></span></button>";
    nav.querySelector(".bi-turno").addEventListener("click", function () { abrir(this); });
    accesibleEnBarra(nav.querySelector(".bi-acc"));
    document.body.appendChild(nav);
    document.body.classList.add("con-barra");
    ocultarEnContacto(nav);
  }

  /* Modo accesible desde la barra: en celular el botón flotante (♿) se oculta
     para no tapar texto y su función pasa a este ítem. Delega en el botón
     de js/accesibilidad.js, que guarda la preferencia. */
  function accesibleEnBarra(b) {
    var html = document.documentElement;
    function estado() {
      var on = html.classList.contains("modo-accesible");
      b.setAttribute("aria-pressed", String(on));
      b.setAttribute("aria-label", on ? "Desactivar modo accesible" : "Activar modo accesible (texto más grande, más contraste, menos movimiento)");
    }
    b.addEventListener("click", function () {
      var f = document.getElementById("btnAccesibilidad");
      if (f) f.click(); else html.classList.toggle("modo-accesible");
    });
    new MutationObserver(estado).observe(html, { attributes: true, attributeFilter: ["class"] });
    estado();
  }

  /* La barra se esconde mientras se ven el pie o las secciones de contacto
     (ahí ya están WhatsApp, teléfono y mail): no repite ni tapa. El body
     conserva su padding inferior, así que el texto nunca queda debajo. */
  function ocultarEnContacto(nav) {
    if (!("IntersectionObserver" in window)) return;
    var zonas = document.querySelectorAll("footer, #info, #cta-final, .svc-cta-final, [data-oculta-barra]");
    if (!zonas.length) return;
    var visibles = new Set();
    var obs = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) visibles.add(e.target); else visibles.delete(e.target); });
      nav.classList.toggle("bi-oculta", visibles.size > 0);
    }, { rootMargin: "0px 0px -15% 0px" });
    zonas.forEach(function (z) { obs.observe(z); });
  }

  /* Botón flotante y cualquier [data-turno]: abren el asistente.
     En captura, para adelantarse a la medición de clics en WhatsApp
     (abrir el asistente todavía no es un contacto). Los [data-wa-selector]
     los maneja consulta.js, que delega en SinapsisTurno. */
  document.addEventListener("click", function (e) {
    if (e.ctrlKey || e.metaKey || e.shiftKey || e.button !== 0) return;
    var a = e.target.closest && e.target.closest("a.fab:not([data-wa-selector]), a[data-turno]");
    if (!a) return;
    e.preventDefault();
    abrir(a);
  }, true);

  window.SinapsisTurno = { abrir: abrir, mensaje: textoMensaje };
  estilos();
  if (document.body) barra(); else document.addEventListener("DOMContentLoaded", barra);
})();
