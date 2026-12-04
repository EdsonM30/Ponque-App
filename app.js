(function () {
  const MESES = ["enero","febrero","marzo","abril","mayo","junio","julio","agosto","septiembre","octubre","noviembre","diciembre"];
  const MESES_CORTOS = ["ene","feb","mar","abr","may","jun","jul","ago","sep","oct","nov","dic"];
  const CLAVE = "adviento-abiertas";

  // Fecha "de hoy" según la hora del celular.
  // Para probar: añade ?fecha=2026-12-20 al final de la dirección.
  function hoy() {
    const p = new URLSearchParams(location.search).get("fecha");
    if (p && /^\d{4}-\d{2}-\d{2}$/.test(p)) return p;
    const d = new Date();
    return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
  }

  // Hora actual "HH:MM" (para probar: añade &hora=23:45 a la dirección)
  function horaActual() {
    const h = new URLSearchParams(location.search).get("hora");
    if (h && /^\d{2}:\d{2}$/.test(h)) return h;
    const d = new Date();
    return String(d.getHours()).padStart(2, "0") + ":" + String(d.getMinutes()).padStart(2, "0");
  }

  // Una casilla está disponible desde su fecha (y, si tiene "hora", desde esa hora de ese día)
  function estaDisponible(item) {
    if (item.fecha < HOY) return true;
    if (item.fecha > HOY) return false;
    return !item.hora || horaActual() >= item.hora;
  }
  function contarDisponibles() { return CONTENIDO.filter(estaDisponible).length; }

  function partes(f) { const [a, m, d] = f.split("-").map(Number); return { a, m, d }; }
  function diasEntre(desde, hasta) {
    const A = partes(desde), B = partes(hasta);
    return Math.round((Date.UTC(B.a, B.m - 1, B.d) - Date.UTC(A.a, A.m - 1, A.d)) / 86400000);
  }
  function fechaBonita(f) { const p = partes(f); return p.d + " de " + MESES[p.m - 1]; }

  function leerAbiertas() {
    try { return new Set(JSON.parse(localStorage.getItem(CLAVE) || "[]")); } catch (e) { return new Set(); }
  }
  function guardarAbiertas(s) {
    try { localStorage.setItem(CLAVE, JSON.stringify([...s])); } catch (e) {}
  }

  const HOY = hoy();
  // Cada casilla se recuerda por su fecha y su posición (así no se mezclan si dos tienen la misma fecha)
  function clave(item, i) { return item.fecha + "#" + i; }
  const abiertas = leerAbiertas();
  const cal = document.getElementById("calendario");

  document.getElementById("titulo").textContent = typeof TITULO_APP !== "undefined" ? TITULO_APP : "Calendario de Adviento";
  document.getElementById("subtitulo").textContent = typeof SUBTITULO_APP !== "undefined" ? SUBTITULO_APP : "";
  document.title = document.getElementById("titulo").textContent;

  function pintarCasilla(btn, item, i) {
    const p = partes(item.fecha);
    const disponible = estaDisponible(item);
    const abierta = disponible && abiertas.has(clave(item, i));
    btn.className = "casilla" + (!disponible ? " bloqueada" : "") + (abierta ? " abierta" : "") + (item.fecha === HOY && disponible && !abierta ? " hoy" : "");
    btn.innerHTML = "";
    if (abierta) {
      const e = document.createElement("span"); e.className = "emoji"; e.textContent = item.emoji || "🎁"; btn.appendChild(e);
    }
    const n = document.createElement("span"); n.className = "num"; n.textContent = p.d; btn.appendChild(n);
    const m = document.createElement("span"); m.className = "mes"; m.textContent = MESES_CORTOS[p.m - 1]; btn.appendChild(m);
    if (!disponible) { const ic = document.createElement("span"); ic.className = "icono"; ic.textContent = "🔒"; btn.appendChild(ic); }
    btn.setAttribute("aria-label", fechaBonita(item.fecha) + (disponible ? (abierta ? ", abierta" : ", lista para abrir") : ", bloqueada"));
  }

  CONTENIDO.forEach(function (item, i) {
    const btn = document.createElement("button");
    btn.type = "button";
    pintarCasilla(btn, item, i);
    btn.addEventListener("click", function () { tocar(btn, item, i); });
    cal.appendChild(btn);
  });

  function tocar(btn, item, i) {
    if (item.fecha === HOY && !estaDisponible(item)) {
      avisar("🔒 Se abre hoy a las " + item.hora + " ⏳");
      btn.classList.remove("temblor"); void btn.offsetWidth; btn.classList.add("temblor");
      return;
    }
    if (item.fecha > HOY) {
      const faltan = diasEntre(HOY, item.fecha);
      avisar("🔒 Se abre el " + fechaBonita(item.fecha) + (faltan === 1 ? " (¡mañana!)" : " (faltan " + faltan + " días)"));
      btn.classList.remove("temblor"); void btn.offsetWidth; btn.classList.add("temblor");
      return;
    }
    if (!abiertas.has(clave(item, i))) {
      abiertas.add(clave(item, i));
      guardarAbiertas(abiertas);
      btn.classList.add("abriendo");
      setTimeout(function () { pintarCasilla(btn, item, i); actualizarEstado(); mostrar(item); }, 550);
    } else {
      mostrar(item);
    }
  }

  // Modal
  const modal = document.getElementById("modal");
  function mostrar(item) {
    document.getElementById("m-emoji").textContent = item.emoji || "";
    document.getElementById("m-fecha").textContent = fechaBonita(item.fecha);
    document.getElementById("m-titulo").textContent = item.titulo || "";
    document.getElementById("m-mensaje").textContent = item.mensaje || "";
    const img = document.getElementById("m-imagen");
    if (item.imagen) { img.src = item.imagen; img.hidden = false; } else { img.removeAttribute("src"); img.hidden = true; }
    modal.hidden = false;
  }
  function cerrar() { modal.hidden = true; }
  document.getElementById("cerrar").addEventListener("click", cerrar);
  modal.addEventListener("click", function (e) { if (e.target === modal) cerrar(); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") cerrar(); });

  // Aviso flotante
  let tAviso;
  function avisar(txt) {
    const a = document.getElementById("aviso");
    a.textContent = txt; a.hidden = false;
    clearTimeout(tAviso); tAviso = setTimeout(function () { a.hidden = true; }, 2600);
  }

  // Texto de estado
  function actualizarEstado() {
    const primera = CONTENIDO[0].fecha, ultima = CONTENIDO[CONTENIDO.length - 1].fecha;
    const est = document.getElementById("estado");
    if (HOY < primera) {
      const f = diasEntre(HOY, primera);
      est.textContent = f === 1 ? "Mañana se abre la primera casilla, mi amor, paciencia 🧎‍♂️" : "Faltan " + f + " días para la primera casilla 🎄";
    } else if (HOY > ultima) {
      est.textContent = "Ya se abrieron todas las casillas, chiquilla; lo que significa que estamos solo a unas horas de vernos 🧘";
    } else if (CONTENIDO.some(function (it) { return it.fecha === HOY && !estaDisponible(it); }) &&
               !CONTENIDO.some(function (it) { return it.fecha === HOY && estaDisponible(it); })) {
      const it = CONTENIDO.find(function (it) { return it.fecha === HOY; });
      est.textContent = "La casilla de hoy se abre a las " + it.hora + " ⏳";
    } else if (CONTENIDO.some(function (it, i) { return it.fecha === HOY && abiertas.has(clave(it, i)); })) {
      est.textContent = "Stop a la avaricia, ya abriste la de hoy. Vuelve mañana (que no se te olvide 👹)";
    } else {
      est.textContent = "'Ora sí, ya puedes abrir una nueva casilla, mami";
    }
  }
  actualizarEstado();

  // Nieve
  const nieve = document.getElementById("nieve");
  for (let k = 0; k < 28; k++) {
    const c = document.createElement("span");
    c.className = "copo"; c.textContent = "❄";
    c.style.left = Math.random() * 100 + "vw";
    c.style.fontSize = (8 + Math.random() * 12) + "px";
    c.style.animationDuration = (7 + Math.random() * 10) + "s";
    c.style.animationDelay = (-Math.random() * 15) + "s";
    nieve.appendChild(c);
  }

  // Si la app queda abierta y cambia el día (o llega la hora de una casilla), recargar
  const disponiblesAlInicio = contarDisponibles();
  setInterval(function () {
    if (modal && !modal.hidden) return;
    if (hoy() !== HOY || contarDisponibles() !== disponiblesAlInicio) location.reload();
  }, 30000);

  // Modo sin conexión / instalable
  if ("serviceWorker" in navigator && location.protocol.startsWith("http")) {
    navigator.serviceWorker.register("sw.js").catch(function () {});
  }
})();
