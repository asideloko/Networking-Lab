/* NETWORKING LAB · capa de flujo permanente
   1) constelación viva (estrellas con corriente, paquetes de datos que saltan entre nodos, cometas, reacción al puntero y al scroll)
   2) revelado escalonado de secciones, tablas y terminales  3) barra de progreso  4) foco de luz que sigue al puntero
   5) pausa de animaciones CSS fuera de pantalla  6) botón de pausa manual (WCAG 2.2.2)  7) color de la barra del navegador
   Siempre activo, también en móvil. */
(function () {
  "use strict";
  /* Móvil: el sistema (ahorro de batería, «quitar animaciones», accesibilidad) suele reportar prefers-reduced-motion: reduce
       y la «vista de escritorio» del navegador no lo cambia. Condicionar los efectos a esa consulta los apagaba en todos
       los teléfonos (ver commit 1a10b72 «Experiencia Movil»). Los efectos van siempre activos. */
  var REDUCE = false;
  var root = document.documentElement;
  var OFF = function () { return root.getAttribute("data-nl-motion") === "off"; };
  try { if (localStorage.getItem("nl-motion") === "off") root.setAttribute("data-nl-motion", "off"); } catch (e) {}
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var dark = function () { return !!document.body && document.body.getAttribute("data-md-color-scheme") === "slate"; };
  var rnd = Math.random;

  /* ================= 1) CONSTELACIÓN ================= */
  var S = { cv: null, ctx: null, w: 0, h: 0, stars: [], pulses: [], comet: null, px: -9999, py: -9999, sy: 0, raf: 0, last: 0, t: 0, nextPulse: 0, nextComet: 4000, link: 150, started: false, avg: 16, frames: 0, trimAt: 0 };
  var PAL = {
    dark:  { line: "139,92,255", star: "232,232,242", halo: "150,118,255", pulse: "255,255,255", lineMax: .30, comet: "230,222,255" },
    light: { line: "91,20,204",  star: "91,20,204",   halo: "91,20,204",   pulse: "58,8,150",    lineMax: .26, comet: "91,20,204" }
  };
  function pal() { return dark() ? PAL.dark : PAL.light; }

  function sInit() {
    if (S.started) return;
        S.cv = document.createElement("canvas");
    S.cv.id = "nl-flow"; S.cv.setAttribute("aria-hidden", "true");
    document.body.insertBefore(S.cv, document.body.firstChild);
    S.ctx = S.cv.getContext("2d");
    if (!S.ctx) return;
    S.started = true;
    window.addEventListener("resize", debounce(function () { sSize(false); }, 200), { passive: true });
    window.addEventListener("scroll", function () { S.sy = window.pageYOffset || 0; }, { passive: true });
    window.addEventListener("pointermove", function (e) { S.px = e.clientX; S.py = e.clientY; }, { passive: true });
    window.addEventListener("pointerup", function () { setTimeout(function () { S.px = S.py = -9999; }, 700); }, { passive: true });
    document.addEventListener("pointerleave", function () { S.px = S.py = -9999; });
    document.addEventListener("visibilitychange", sRun);
    new MutationObserver(function () { themeColor(); if (REDUCE || OFF()) sDraw(); }).observe(document.body, { attributes: true, attributeFilter: ["data-md-color-scheme"] });
    sSize(true);
    sRun();
  }
  function sSize(force) {
    var dpr = Math.min(window.devicePixelRatio || 1, 1.5), w = window.innerWidth, h = window.innerHeight;
    /* Móvil: al hacer scroll la barra de direcciones se oculta/aparece y dispara «resize» solo en alto.
       Regenerar las estrellas en ese momento las hacía saltar; ahora el lienzo solo crece y nunca se reinicia por eso. */
    if (!force && S.stars.length && w === S.w) {
      if (h > S.h) { S.h = h; S.cv.width = S.w * dpr; S.cv.height = S.h * dpr; S.cv.style.height = S.h + "px"; S.ctx.setTransform(dpr, 0, 0, dpr, 0, 0); }
      return;
    }
    S.w = w; S.h = h;
    S.cv.style.height = h + "px";
    S.cv.width = S.w * dpr; S.cv.height = S.h * dpr;
    S.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    var small = S.w < 700;
    var n = Math.round(Math.min(small ? 56 : 125, S.w * S.h / (small ? 8500 : 12500)));
    S.link = small ? 112 : 158;
    S.stars = [];
    for (var i = 0; i < n; i++) {
      var z = .3 + rnd() * .7;
      S.stars.push({ x: rnd() * S.w, y: rnd() * S.h, z: z, vx: (rnd() - .5) * .22 * z, vy: (rnd() - .5) * .16 * z, ph: rnd() * 6.283, sx: 0, sy: 0 });
    }
    S.pulses = [];
    if (REDUCE) { sStep(0); sDraw(); }
  }
  function sRun() {
    cancelAnimationFrame(S.raf); S.raf = 0;
    if (!S.started || document.hidden || REDUCE || OFF()) return;
    S.last = 0;
    S.raf = requestAnimationFrame(sFrame);
  }
  function sFrame(ts) {
    S.raf = requestAnimationFrame(sFrame);
    var raw = ts - S.last;
    if (S.last && raw < 14) return;                                            // ≈60 fps también en móvil (en pantallas de 120 Hz se limita a 60)
    var dt = S.last ? Math.min(raw, 50) : 16;
    S.last = ts; S.t += dt;
    sStep(dt); sDraw();
    /* calidad adaptativa: si el equipo no sostiene ~40 fps, se quitan estrellas (hasta un mínimo) para conservar la fluidez */
    S.avg = S.avg * .94 + dt * .06;
    if (++S.frames % 90 === 0 && S.avg > 25 && S.stars.length > 26 && S.t - S.trimAt > 2500) {
      S.stars.length = Math.max(26, Math.floor(S.stars.length * .8)); S.pulses = []; S.trimAt = S.t;
    }
  }
  function wrap(v, max) { var m = max + 60; return ((v + 30) % m + m) % m - 30; }
  function sStep(dt) {
    var k = dt / 16.7, st = S.stars, i, s, R = 170;
    for (i = 0; i < st.length; i++) {
      s = st[i];
      s.x += (s.vx + Math.sin(s.y * .0045 + S.t * .00035) * .16 * s.z) * k;   // corriente horizontal
      s.y += (s.vy + Math.cos(s.x * .0035 + S.t * .0003) * .10 * s.z) * k;    // corriente vertical
      var dx = S.px - s.x, dy = S.py - (s.sy != null ? s.sy : s.y);
      var d2 = dx * dx + dy * dy;
      if (d2 < R * R && d2 > 1) { var d = Math.sqrt(d2), f = (1 - d / R) * .38 * s.z * k; s.x += dx / d * f; s.y += dy / d * f; }
      s.x = wrap(s.x, S.w);
      s.y = wrap(s.y, S.h);
      s.sx = s.x; s.sy = wrap(s.y - S.sy * s.z * .10, S.h);                    // paralaje con el scroll
    }
    if (REDUCE) return;
    if (S.t > S.nextPulse && S.pulses.length < (S.w < 700 ? 6 : 12)) { sSpawnPulse(); S.nextPulse = S.t + 260 + rnd() * 380; }
    if (!S.comet && S.t > S.nextComet) {
      var fromLeft = rnd() < .5;
      S.comet = { x: fromLeft ? -40 : S.w + 40, y: rnd() * S.h * .55, vx: (fromLeft ? 1 : -1) * (5 + rnd() * 3), vy: 1.6 + rnd() * 1.6, life: 1 };
      S.nextComet = S.t + 5500 + rnd() * 5000;
    }
  }
  function neighbours(i) {
    var st = S.stars, out = [], a = st[i], L2 = S.link * S.link;
    for (var j = 0; j < st.length; j++) {
      if (j === i) continue;
      var dx = a.sx - st[j].sx, dy = a.sy - st[j].sy;
      if (dx * dx + dy * dy < L2) out.push(j);
    }
    return out;
  }
  function sSpawnPulse() {
    var i = (rnd() * S.stars.length) | 0, nb = neighbours(i);
    if (!nb.length) return;
    S.pulses.push({ a: i, b: nb[(rnd() * nb.length) | 0], t: 0, sp: .011 + rnd() * .010, hops: 2 + ((rnd() * 4) | 0) });
  }
  function sDraw() {
    var c = S.ctx, st = S.stars, P = pal(), L = S.link, i, j, a, b, dx, dy, d2, al;
    c.clearRect(0, 0, S.w, S.h);
    c.lineWidth = 1;
    for (i = 0; i < st.length; i++) {
      a = st[i];
      for (j = i + 1; j < st.length; j++) {
        b = st[j]; dx = a.sx - b.sx; dy = a.sy - b.sy; d2 = dx * dx + dy * dy;
        if (d2 < L * L) {
          al = (1 - Math.sqrt(d2) / L) * P.lineMax * Math.min(a.z, b.z);
          c.strokeStyle = "rgba(" + P.line + "," + al.toFixed(3) + ")";
          c.beginPath(); c.moveTo(a.sx, a.sy); c.lineTo(b.sx, b.sy); c.stroke();
        }
      }
      if (S.px > -999) {                                                       // el puntero actúa como un nodo más
        dx = a.sx - S.px; dy = a.sy - S.py; d2 = dx * dx + dy * dy;
        if (d2 < (L * 1.25) * (L * 1.25)) {
          al = (1 - Math.sqrt(d2) / (L * 1.25)) * .7;
          c.strokeStyle = "rgba(" + P.halo + "," + al.toFixed(3) + ")";
          c.beginPath(); c.moveTo(a.sx, a.sy); c.lineTo(S.px, S.py); c.stroke();
        }
      }
    }
    for (i = 0; i < st.length; i++) {
      a = st[i];
      var tw = REDUCE ? 1 : .62 + .38 * Math.sin(S.t * .0021 + a.ph), r = .9 + a.z * 1.7;
      c.fillStyle = "rgba(" + P.halo + "," + (.12 * a.z * tw).toFixed(3) + ")";
      c.beginPath(); c.arc(a.sx, a.sy, r * 3.4, 0, 6.2832); c.fill();
      c.fillStyle = "rgba(" + P.star + "," + Math.min(1, (.5 + .5 * a.z) * tw + .1).toFixed(2) + ")";
      c.beginPath(); c.arc(a.sx, a.sy, r, 0, 6.2832); c.fill();
    }
    if (REDUCE) return;
    for (i = S.pulses.length - 1; i >= 0; i--) {                               // paquetes que viajan y saltan de nodo en nodo
      var p = S.pulses[i], A = st[p.a], B = st[p.b];
      p.t += p.sp;
      var x = A.sx + (B.sx - A.sx) * p.t, y = A.sy + (B.sy - A.sy) * p.t;
      var t0 = Math.max(0, p.t - .22), x0 = A.sx + (B.sx - A.sx) * t0, y0 = A.sy + (B.sy - A.sy) * t0;
      var g = c.createLinearGradient(x0, y0, x, y);
      g.addColorStop(0, "rgba(" + P.pulse + ",0)"); g.addColorStop(1, "rgba(" + P.pulse + ",.95)");
      c.strokeStyle = g; c.lineWidth = 2; c.beginPath(); c.moveTo(x0, y0); c.lineTo(x, y); c.stroke(); c.lineWidth = 1;
      c.fillStyle = "rgba(" + P.halo + ",.28)"; c.beginPath(); c.arc(x, y, 7, 0, 6.2832); c.fill();
      c.fillStyle = "rgba(" + P.pulse + ",1)"; c.beginPath(); c.arc(x, y, 2.3, 0, 6.2832); c.fill();
      if (p.t >= 1) {
        var nb = neighbours(p.b).filter(function (n) { return n !== p.a; });
        if (--p.hops > 0 && nb.length) { p.a = p.b; p.b = nb[(rnd() * nb.length) | 0]; p.t = 0; }
        else S.pulses.splice(i, 1);
      }
    }
    if (S.comet) {
      var m = S.comet; m.x += m.vx; m.y += m.vy; m.life -= .006;
      var tg = c.createLinearGradient(m.x, m.y, m.x - m.vx * 22, m.y - m.vy * 22);
      tg.addColorStop(0, "rgba(" + P.comet + "," + Math.max(0, m.life).toFixed(2) + ")"); tg.addColorStop(1, "rgba(" + P.comet + ",0)");
      c.strokeStyle = tg; c.lineWidth = 2; c.beginPath(); c.moveTo(m.x, m.y); c.lineTo(m.x - m.vx * 22, m.y - m.vy * 22); c.stroke(); c.lineWidth = 1;
      if (m.life <= 0 || m.x < -80 || m.x > S.w + 80 || m.y > S.h + 40) S.comet = null;
    }
  }

  /* ================= 2) REVELADO ================= */
  var SEL = [
    ".md-typeset > h3", ".md-typeset > h4", ".md-typeset > p", ".md-typeset > ul", ".md-typeset > ol",
    ".md-typeset > .admonition", ".md-typeset > details", ".md-typeset > figure", ".md-typeset > blockquote", ".md-typeset > .tabbed-set",
    ".nl-fig", ".sx-stats > div"
  ].join(",");
  var IO = null;
  function reveal() {
    if (REDUCE || !("IntersectionObserver" in window)) return;
    if (!IO) {
      IO = new IntersectionObserver(function (es) {
        var vis = es.filter(function (e) { return e.isIntersecting; }).sort(function (a, b) { return a.boundingClientRect.top - b.boundingClientRect.top; });
        vis.forEach(function (e, i) {
          e.target.style.setProperty("--d", Math.min(i * 70, 420) + "ms");
          e.target.classList.add("nl-in");
          IO.unobserve(e.target);
        });
      }, { threshold: .06, rootMargin: "0px 0px -4% 0px" });
    }
    $$(SEL).forEach(function (el) {
      if (el.__nlrv) return;
      el.__nlrv = true;
      el.classList.add("nl-rv");
      IO.observe(el);
    });
  }

  /* ================= 2b) PAUSA FUERA DE PANTALLA ================= */
  var PA_SEL = ".md-typeset h1, .md-typeset h2, .nl-term, .md-typeset__table, .sx-card, .md-button--primary";
  var PO = null;
  function pauseObs() {
    if (!("IntersectionObserver" in window)) { $$(PA_SEL).forEach(function (el) { el.classList.add("nl-vis"); }); return; }
    if (!PO) PO = new IntersectionObserver(function (es) { es.forEach(function (e) { e.target.classList.toggle("nl-vis", e.isIntersecting); }); }, { rootMargin: "120px 0px" });
    $$(PA_SEL).forEach(function (el) { if (el.__nlpa) return; el.__nlpa = true; el.classList.add("nl-pa"); PO.observe(el); });
  }

  /* ================= 2c) PAUSA MANUAL Y COLOR DE LA BARRA ================= */
  function themeColor() {
    var m = document.querySelector('meta[name="theme-color"]');
    if (m) m.setAttribute("content", dark() ? "#09090e" : "#f6f5fa");
  }
  function motionButton() {
    if (document.getElementById("nl-motion")) return;
    var inner = document.querySelector(".md-header__inner"); if (!inner) return;
    var b = document.createElement("button");
    b.id = "nl-motion"; b.type = "button"; b.className = "md-header__button nl-motion-btn";
    b.innerHTML = '<svg class="nl-i-pause" viewBox="0 0 24 24"><path d="M8 5v14M16 5v14"/></svg><svg class="nl-i-play" viewBox="0 0 24 24"><path d="M7 4.5v15l12-7.5z"/></svg>';
    function label() { var off = OFF(); b.title = off ? "Reanudar animaciones" : "Pausar animaciones"; b.setAttribute("aria-label", b.title); b.setAttribute("aria-pressed", off ? "true" : "false"); }
    b.addEventListener("click", function () {
      var off = !OFF();
      if (off) root.setAttribute("data-nl-motion", "off"); else root.removeAttribute("data-nl-motion");
      try { localStorage.setItem("nl-motion", off ? "off" : "on"); } catch (e) {}
      label(); sRun(); if (off && S.ctx) sDraw();
      document.dispatchEvent(new CustomEvent("nl:motion"));
    });
    label();
    var pal = inner.querySelector('[data-md-component="palette"]');
    inner.insertBefore(b, pal || inner.querySelector(".md-header__option, .md-search, label[for=__search]") || null);
  }

  /* ================= 3) PROGRESO ================= */
  function progress() {
    var bar = document.getElementById("nl-progress");
    if (!bar) { bar = document.createElement("div"); bar.id = "nl-progress"; bar.setAttribute("aria-hidden", "true"); document.body.appendChild(bar); }
    var busy = false;
    function upd() {
      busy = false;
      var h = document.documentElement.scrollHeight - window.innerHeight;
      bar.style.setProperty("--p", h > 0 ? Math.min(1, (window.pageYOffset || 0) / h).toFixed(4) : 0);
    }
    if (!progress.on) {
      progress.on = true;
      window.addEventListener("scroll", function () { if (!busy) { busy = true; requestAnimationFrame(upd); } }, { passive: true });
      window.addEventListener("resize", upd, { passive: true });
    }
    upd();
  }

  /* ================= 4) FOCO DE LUZ ================= */
  function spotlight() {
    if (spotlight.on || REDUCE) return;
    spotlight.on = true;
    var pend = null, busy = false;
    document.addEventListener("pointermove", function (e) {
      pend = e;
      if (busy) return; busy = true;
      requestAnimationFrame(function () {
        busy = false;
        var el = pend.target && pend.target.closest && pend.target.closest(".nl-term,.md-typeset__table,.sx-card,.admonition,.nl-fig");
        if (!el) return;
        var r = el.getBoundingClientRect();
        el.style.setProperty("--mx", (pend.clientX - r.left).toFixed(0) + "px");
        el.style.setProperty("--my", (pend.clientY - r.top).toFixed(0) + "px");
      });
    }, { passive: true });
  }

  function debounce(fn, ms) { var t = 0; return function () { clearTimeout(t); t = setTimeout(fn, ms); }; }

  function init() {
    sInit(); themeColor(); motionButton(); reveal(); pauseObs(); progress(); spotlight();
    setTimeout(function () { reveal(); pauseObs(); }, 500); setTimeout(function () { reveal(); pauseObs(); }, 1600);
    /* Red de seguridad: lo que ya está en pantalla o por encima nunca se queda invisible (elementos muy altos, cambios de página) */
    var mostrar = function () { $$(".nl-rv:not(.nl-in)").forEach(function (el) { if (el.getBoundingClientRect().top < window.innerHeight) el.classList.add("nl-in"); }); };
    setTimeout(mostrar, 1200); setTimeout(mostrar, 3000);
    window.addEventListener("scroll", (function (t) { return function () { clearTimeout(t); t = setTimeout(mostrar, 350); }; })(0), { passive: true });
  }
  document.addEventListener("nl:terms", function () { reveal(); pauseObs(); });
  if (window.document$) window.document$.subscribe(init);
  else if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
