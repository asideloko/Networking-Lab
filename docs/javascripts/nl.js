/* NETWORKING LAB · comportamiento de terminales y figuras */
(function () {
  "use strict";
  /* Móvil: el sistema (ahorro de batería, «quitar animaciones», accesibilidad) suele reportar prefers-reduced-motion: reduce
       y la «vista de escritorio» del navegador no lo cambia. Condicionar los efectos a esa consulta los apagaba en todos
       los teléfonos (ver commit 1a10b72 «Experiencia Movil»). Los efectos van siempre activos. */
  var REDUCE = false;
  var OFF = function () { return document.documentElement.getAttribute("data-nl-motion") === "off"; }; // botón «Pausar animaciones» de la cabecera
  var SELF = (document.currentScript && document.currentScript.src) || "";
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  var ICON = {
    copy: '<svg viewBox="0 0 24 24"><rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V6a2 2 0 0 1 2-2h9"/></svg>',
    redo: '<svg viewBox="0 0 24 24"><path d="M20 11a8 8 0 1 0-2.3 6.1"/><path d="M20 4v7h-7"/></svg>',
    full: '<svg viewBox="0 0 24 24"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/></svg>',
    close: '<svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg>',
    down: '<svg viewBox="0 0 24 24"><path d="M12 4v11m0 0l-4-4m4 4l4-4M5 20h14"/></svg>',
    ok: '<svg viewBox="0 0 24 24"><path d="M5 12l5 5 9-10"/></svg>'
  };

  /* ================= 2) TERMINAL ================= */
  var SALIDAS = null; // { "lab-01#3": [{ after: 2, text: "..." }] } · solo salidas reales verificadas
  function cargarSalidas() {
    if (SALIDAS !== null || !SELF) return Promise.resolve();
    SALIDAS = {};
    return fetch(new URL("../assets/terminal-salidas.json", SELF)).then(function (r) { return r.ok ? r.json() : {}; })
      .then(function (j) { SALIDAS = j || {}; }).catch(function () {});
  }
  function ce(tag, cls, html) { var e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; }
  function esc(s) { return s.replace(/[&<>]/g, function (m) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;" }[m]; }); }
  var PROMPT = "Networking@SecOpsMX ~ $ ";

  /* Texto que copia el botón: quita los comentarios sueltos, pero conserva las líneas «#» dentro de un heredoc
     (por ejemplo el #!/usr/bin/env bash de un script que se crea con cat), porque forman parte del archivo. */
  function comandosCopiables(lines) {
    var out = [], fin = null, m;
    lines.forEach(function (l) {
      if (fin !== null) { out.push(l); if (l.trim() === fin) fin = null; return; }
      if (/^\s*#/.test(l)) return;
      out.push(l);
      m = /(^|[^<])<<-?\s*['"]?(\w+)['"]?/.exec(l);
      if (m) fin = m[2];
    });
    return out.join("\n");
  }
  function buildTerm(block, idx) {
    var code = $("pre code", block);
    if (!code) return;
    var lines = code.textContent.replace(/\s+$/, "").split("\n");
    var lab = (location.pathname.match(/lab-(\d+)/) || [])[1];
    var key = (lab ? "lab-" + lab : "pagina") + "#" + idx;
    var lang = /language-(\w+)/.exec(block.className);
    var term = ce("div", "nl-term");
    term.setAttribute("role", "group");
    term.setAttribute("aria-label", "Simulación de terminal");
    var bar = ce("div", "nl-term__bar");
    bar.appendChild(ce("div", "nl-term__dots", "<i></i><i></i><i></i>"));
    bar.appendChild(ce("div", "nl-term__badge", "NETWORKING"));
    bar.appendChild(ce("div", "nl-term__path", (lab ? "lab-" + lab + " · " : "") + (lang ? lang[1] : "bash")));
    var tools = ce("div", "nl-term__tools");
    function btn(icon, label, fn) { var b = ce("button", "nl-term__btn", ICON[icon]); b.type = "button"; b.title = label; b.setAttribute("aria-label", label); b.addEventListener("click", function () { fn(b); }); tools.appendChild(b); return b; }
    var body = ce("div", "nl-term__body");
    body.tabIndex = 0;
    var n = lines.length;
    term.style.setProperty("--nl-t-h", (Math.min(Math.max(n + 1, 3), 14) * 1.55 + 1.9).toFixed(1) + "em");
    var run = 0, timer = 0;
    var PS2 = (SALIDAS && SALIDAS[key + ":ps2"]) || []; // líneas de continuación (heredoc, if/for/funciones)
    var SOLO_SALIDA = !!(lang && lang[1] === "text"); // bloque «text» = salida de ejemplo, no se teclea

    var stickBusy = false;
    function stick() { if (stickBusy) return; stickBusy = true; requestAnimationFrame(function () { stickBusy = false; body.scrollTop = body.scrollHeight; }); }
    function sleep(ms) { return new Promise(function (ok) { timer = setTimeout(ok, ms); }); }
    function render(instant) {
      var my = ++run;
      body.innerHTML = "";
      var salidas = (SALIDAS && SALIDAS[key]) || [];
      return (async function () {
        var cont = false;
        for (var i = 0; i < lines.length; i++) {
          if (my !== run) return;
          var ln = lines[i], row = ce("div", "nl-term__line");
          body.appendChild(row);
          if (SOLO_SALIDA) { row.className = "nl-term__line nl-term__out"; row.textContent = ln === "" ? "\u00a0" : ln; body.scrollTop = body.scrollHeight; if (!instant) await sleep(150); continue; }
          var ps2 = PS2.indexOf(i) > -1;
          if (ln.trim() === "") { row.innerHTML = ps2 ? '<span class="nl-term__prompt">&gt; </span>' : "&nbsp;"; if (!ps2) cont = false; continue; }
          if (!ps2 && /^\s*#/.test(ln)) { row.innerHTML = '<span class="nl-term__note">' + esc(ln) + "</span>"; body.scrollTop = body.scrollHeight; if (!instant) await sleep(260); cont = false; continue; }
          row.innerHTML = (cont || ps2 ? '<span class="nl-term__prompt">&gt; </span>' : '<span class="nl-term__prompt">' + PROMPT + "</span>") + '<span class="nl-term__cmd"></span>';
          var cmd = $(".nl-term__cmd", row);
          if (instant) { cmd.textContent = ln; }
          else {
            var caret = ce("span", "nl-term__caret"); row.appendChild(caret);
            var step = ps2 ? 8 : (ln.length > 90 ? 6 : 24);
            for (var k = 1; k <= ln.length; k++) {
              if (my !== run) return;
              cmd.textContent = ln.slice(0, k);
              stick();
              await sleep(step + (Math.random() * step * .5));
            }
            caret.remove();
            await sleep(380);
          }
          cont = /\\\s*$/.test(ln);
          for (var s = 0; s < salidas.length; s++) {
            if (salidas[s].after === i) { var o = ce("div", "nl-term__line nl-term__out"); o.textContent = salidas[s].text; body.appendChild(o); if (!instant) await sleep(300); }
          }
          body.scrollTop = body.scrollHeight;
        }
        if (instant || my !== run) return;
        if (!SOLO_SALIDA) {
        var last = ce("div", "nl-term__line", '<span class="nl-term__prompt">' + PROMPT + "</span>"); last.appendChild(ce("span", "nl-term__caret")); body.appendChild(last);
        body.scrollTop = body.scrollHeight;
        }
        await sleep(4200);
        if (my === run) return render(false); // bucle perpetuo mientras sea visible
      })();
    }
    term._start = function () { if (!REDUCE) render(OFF()); };
    term._stop = function () { run++; clearTimeout(timer); };

    btn("copy", "Copiar comandos", function (b) {
      var txt = comandosCopiables(lines);
      (navigator.clipboard ? navigator.clipboard.writeText(txt) : Promise.reject()).catch(function () {
        var t = document.createElement("textarea"); t.value = txt; document.body.appendChild(t); t.select(); try { document.execCommand("copy"); } catch (e) {} t.remove();
      });
      b.innerHTML = ICON.ok; setTimeout(function () { b.innerHTML = ICON.copy; }, 1400);
    });
    btn("redo", "Repetir simulación", function () { term._stop(); render(REDUCE || OFF()); });
    btn("full", "Pantalla completa", function (b) {
      var f = term.classList.toggle("nl-term--full");
      document.documentElement.style.overflow = f ? "hidden" : "";
      b.title = f ? "Salir de pantalla completa" : "Pantalla completa";
      b.innerHTML = f ? ICON.close : ICON.full;
    });
    bar.appendChild(tools);
    term.appendChild(bar); term.appendChild(body);
    block.parentNode.insertBefore(term, block);
    block.classList.add("nl-term__src");
    /* la salida ya se anima dentro de la terminal: se oculta su copia estática (sigue en el .md) */
    ((SALIDAS && SALIDAS[key]) || []).forEach(function (o) {
      var s = block.nextElementSibling, n = 0;
      while (s && n++ < 16) {
        var c = s.classList.contains("highlight") && $("code", s);
        if (c && c.textContent.trim() === o.text.trim()) { s.classList.add("nl-term__src"); break; }
        s = s.nextElementSibling;
      }
    });
    if (REDUCE) render(true);
    else {
      body.textContent = "";
      new IntersectionObserver(function (es) { es.forEach(function (e) { term._vis = e.isIntersecting; if (e.isIntersecting) term._start(); else term._stop(); }); }, { threshold: .25 }).observe(term);
      document.addEventListener("nl:motion", function () { if (term._vis) { term._stop(); term._start(); } });
    }
  }
  function initTerms() {
    var i = 0;
    cargarSalidas().then(function () {
      $$(".md-typeset .highlight").forEach(function (b) {
        if (b.classList.contains("nl-term__src") || b.previousElementSibling && b.previousElementSibling.classList.contains("nl-term")) return;
        if (/language-(bash|sh|shell|text)\b/.test(b.className)) buildTerm(b, i++);
      });
      document.dispatchEvent(new CustomEvent("nl:terms"));
    });
  }
  document.addEventListener("keydown", function (e) {
    if (e.key !== "Escape") return;
    var t = $(".nl-term--full"); if (t) { $(".nl-term__tools button:last-child", t).click(); }
    var v = $(".nl-visor"); if (v) v._close();
  });

  /* ================= 3) FIGURAS ================= */
  function svgSourceURL(node) {
    var raw = node.getAttribute && node.getAttribute("src");
    if (!raw) raw = node.currentSrc || node.src || "";
    raw = raw.split("#")[0];
    return new URL(raw, document.baseURI).href;
  }
  function isSVGNode(node) {
    if (node && node.nlSvg) return true; // nodo virtual (tablas): genera su SVG al pedirlo, ver nl-tablas.js
    return !!(node && (node.tagName.toLowerCase() === "svg" || /\.svg(?:[?#]|$)/i.test((node.getAttribute("src") || node.currentSrc || node.src || ""))));
  }
  function svgMarkup(node) {
    if (node && node.nlSvg) return node.nlSvg(node.theme);
    var origen = node.getAttribute && node.getAttribute("data-nl-src");
    if (node.tagName && node.tagName.toLowerCase() === "svg" && !origen) {
      var c = node.cloneNode(true);
      c.setAttribute("xmlns", "http://www.w3.org/2000/svg");
      c.setAttribute("xmlns:xlink", "http://www.w3.org/1999/xlink");
      return Promise.resolve(new XMLSerializer().serializeToString(c));
    }
    if (!isSVGNode(node)) return Promise.resolve(null);
    return fetch(origen || svgSourceURL(node), { cache: "force-cache" }).then(function (r) {
      if (!r.ok) throw new Error("No se pudo obtener el archivo SVG (" + r.status + ")");
      return r.text();
    }).then(function (src) {
      var doc = new DOMParser().parseFromString(src, "image/svg+xml");
      if (!doc.documentElement || doc.documentElement.localName !== "svg" || doc.querySelector("parsererror")) throw new Error("El archivo de origen no es un SVG válido");
      return new XMLSerializer().serializeToString(doc.documentElement);
    });
  }
  function downloadBlob(blob, name) {
    if (!blob || !blob.size) throw new Error("El archivo generado está vacío");
    var url = URL.createObjectURL(blob), a = document.createElement("a");
    a.href = url; a.download = name; a.rel = "noopener"; a.style.position = "fixed"; a.style.left = "-9999px";
    document.body.appendChild(a);
    try { a.click(); } finally { a.remove(); }
    window.setTimeout(function () { URL.revokeObjectURL(url); }, 60000);
  }
  function svgDimensions(svg) {
    var doc = new DOMParser().parseFromString(svg, "image/svg+xml"), root = doc.documentElement;
    var vb = root && root.getAttribute("viewBox");
    if (vb) { var v = vb.trim().split(/[\s,]+/).map(Number); if (v.length === 4 && v[2] > 0 && v[3] > 0) return [v[2], v[3]]; }
    return [parseFloat(root.getAttribute("width")) || 1200, parseFloat(root.getAttribute("height")) || 800];
  }
  function toPNG(node, name) {
    return svgMarkup(node).then(function (svg) {
      return new Promise(function (resolve, reject) {
        if (!svg) { reject(new Error("El elemento no contiene un SVG descargable")); return; }
        var dims = svgDimensions(svg), scale = Math.min(4, 12000 / Math.max(dims[0], dims[1]), Math.sqrt(48000000 / (dims[0] * dims[1])));
        var w = Math.max(1, Math.round(dims[0] * scale)), h = Math.max(1, Math.round(dims[1] * scale));
        var clean = svg.replace(/<\?xml[^>]*\?>/i, "");
        if (!/xmlns=/.test(clean.slice(0, 500))) clean = clean.replace(/<svg\b/, '<svg xmlns="http://www.w3.org/2000/svg"');
        var objectUrl = URL.createObjectURL(new Blob([clean], { type: "image/svg+xml;charset=utf-8" }));
        var img = new Image();
        img.onload = function () {
          try {
            var cv = document.createElement("canvas"); cv.width = w; cv.height = h;
            var ctx = cv.getContext("2d", { alpha: true });
            if (!ctx) throw new Error("El navegador no permite crear el lienzo de descarga");
            ctx.clearRect(0, 0, w, h); ctx.drawImage(img, 0, 0, w, h);
            cv.toBlob(function (blob) {
              URL.revokeObjectURL(objectUrl);
              try { if (!blob) throw new Error("No se pudo codificar el PNG"); downloadBlob(blob, name); resolve(); }
              catch (e) { reject(e); }
            }, "image/png");
          } catch (e) { URL.revokeObjectURL(objectUrl); reject(e); }
        };
        img.onerror = function () { URL.revokeObjectURL(objectUrl); reject(new Error("No se pudo representar el SVG para descargarlo")); };
        img.src = objectUrl;
      });
    });
  }
  function openVisor(node, name) {
    var v = ce("div", "nl-visor"), bar = ce("div", "nl-visor__bar"), st = ce("div", "nl-visor__stage");
    var status = ce("div", "nl-visor__status", "");
    function showError(err) { status.textContent = err && err.message ? err.message : "No se pudo completar la descarga"; status.classList.add("is-error"); }
    function vb(icon, label, fn) { var b = ce("button", "nl-fig__btn", ICON[icon] + "<span>" + label + "</span>"); b.type = "button"; b.setAttribute("aria-label", label); b.addEventListener("click", fn); bar.appendChild(b); return b; }
    var downloadButton = vb("down", "PNG", function () {
      downloadButton.disabled = true; status.textContent = "Preparando PNG…"; status.classList.remove("is-error");
      toPNG(node, name).then(function () { status.textContent = "Descarga preparada"; }).catch(showError).then(function () { downloadButton.disabled = false; });
    });
    if (node && node.nlSvg) {
      var base = name.replace(/\.png$/, "");
      vb("down", "SVG", function () {
        status.classList.remove("is-error");
        node.nlSvg(node.theme).then(function (svg) { downloadBlob(new Blob([svg], { type: "image/svg+xml;charset=utf-8" }), base + "-" + node.theme + ".svg"); status.textContent = "Descarga preparada"; }).catch(showError);
      });
      var tgl = vb("full", node.theme === "slate" ? "Tema claro" : "Tema oscuro", function () {
        node.theme = node.theme === "slate" ? "default" : "slate";
        tgl.querySelector("span").textContent = node.theme === "slate" ? "Tema claro" : "Tema oscuro";
        status.textContent = "Generando…"; status.classList.remove("is-error");
        node.nlSvg(node.theme).then(function (src) {
          var parsed = new DOMParser().parseFromString(src, "image/svg+xml");
          st.innerHTML = ""; S = 1; X = Y = 0;
          mountVector(document.importNode(parsed.documentElement, true)); ap(); status.textContent = "";
        }).catch(showError);
      });
    }
    vb("close", "Cerrar", function () { v._close(); });
    var el, vbase = null;
    function mountVector(svg) {
      var vb = svg.getAttribute("viewBox");
      if (!vb) {
        var w = parseFloat(svg.getAttribute("width")) || 1200, h = parseFloat(svg.getAttribute("height")) || 800;
        svg.setAttribute("viewBox", "0 0 " + w + " " + h);
      }
      svg.setAttribute("preserveAspectRatio", "xMidYMid meet");
      svg.removeAttribute("width"); svg.removeAttribute("height");
      /* El SVG llena el escenario y el zoom cambia su viewBox: el navegador lo vuelve a dibujar como vector en cada nivel.
         Con transform: scale() (y will-change) lo estiraba como un mapa de bits ya dibujado, y se veía borroso. */
      svg.style.cssText += ";position:absolute;inset:0;width:100%;height:100%;max-width:none;max-height:none;display:block;overflow:hidden;will-change:auto;text-rendering:geometricPrecision;";
      var nums = svg.getAttribute("viewBox").trim().split(/[\s,]+/).map(Number);
      vbase = (nums.length === 4 && nums[2] > 0 && nums[3] > 0) ? nums : null;
      st.appendChild(svg); el = svg;
    }
    if (node.tagName && node.tagName.toLowerCase() === "svg" && !node.getAttribute("data-nl-src")) mountVector(node.cloneNode(true));
    else if (isSVGNode(node)) {
      svgMarkup(node).then(function (src) {
        var parsed = new DOMParser().parseFromString(src, "image/svg+xml");
        mountVector(document.importNode(parsed.documentElement, true)); ap();
      }).catch(showError);
    } else {
      el = new Image(); el.src = node.currentSrc || node.src; el.alt = node.getAttribute("alt") || ""; st.appendChild(el);
    }
    v.appendChild(bar); v.appendChild(st); v.appendChild(status);
    v.appendChild(ce("div", "nl-visor__hint", "Pellizca o usa la rueda para ampliar · doble toque para restablecer"));
    var S = 1, X = 0, Y = 0, pts = {}, d0 = 0, s0 = 1;
    function ap() {
      if (!el) return;
      if (!vbase) { el.style.transform = "translate(" + X + "px," + Y + "px) scale(" + S + ")"; return; }
      var r = el.getBoundingClientRect(); if (!r.width || !r.height) return;
      var k = Math.min(r.width / vbase[2], r.height / vbase[3]) * S;           // px de pantalla por unidad del dibujo
      var vw = r.width / k, vh = r.height / k;
      var cx = vbase[0] + vbase[2] / 2 - X / k, cy = vbase[1] + vbase[3] / 2 - Y / k;
      el.setAttribute("viewBox", (cx - vw / 2) + " " + (cy - vh / 2) + " " + vw + " " + vh);
    }
    var onResize = function () { ap(); }; window.addEventListener("resize", onResize);
    st.addEventListener("wheel", function (e) { e.preventDefault(); S = Math.min(8, Math.max(1, S * (e.deltaY < 0 ? 1.12 : .89))); if (S === 1) X = Y = 0; ap(); }, { passive: false });
    st.addEventListener("dblclick", function () { S = 1; X = Y = 0; ap(); });
    st.addEventListener("pointerdown", function (e) { st.setPointerCapture(e.pointerId); pts[e.pointerId] = { x: e.clientX, y: e.clientY }; var k = Object.keys(pts); if (k.length === 2) { d0 = Math.hypot(pts[k[0]].x - pts[k[1]].x, pts[k[0]].y - pts[k[1]].y); s0 = S; } });
    st.addEventListener("pointermove", function (e) {
      var p = pts[e.pointerId]; if (!p) return; var k = Object.keys(pts);
      if (k.length === 2) { pts[e.pointerId] = { x: e.clientX, y: e.clientY }; var d = Math.hypot(pts[k[0]].x - pts[k[1]].x, pts[k[0]].y - pts[k[1]].y); if (d0) S = Math.min(8, Math.max(1, s0 * d / d0)); }
      else if (S > 1) { X += e.clientX - p.x; Y += e.clientY - p.y; pts[e.pointerId] = { x: e.clientX, y: e.clientY }; }
      if (S === 1) X = Y = 0; ap();
    });
    function up(e) { delete pts[e.pointerId]; }
    st.addEventListener("pointerup", up); st.addEventListener("pointercancel", up);
    v._close = function () { window.removeEventListener("resize", onResize); v.remove(); document.documentElement.style.overflow = ""; };
    document.documentElement.style.overflow = "hidden"; document.body.appendChild(v); ap();
  }
  function initFigs() {
    var sel = ".md-typeset img, .md-typeset svg.nl-topo";
    $$(sel).forEach(function (n) {
      if (n.closest(".nl-fig, .sx-hero, .twemoji, .nl-visor, .md-button, .nl-no")) return;
      if (n.tagName === "IMG" && n.complete && n.naturalWidth && n.naturalWidth < 140) return;
      var fig = ce("div", "nl-fig"); n.parentNode.insertBefore(fig, n); fig.appendChild(n);
      var cur = n, solo = /#only-(light|dark)$/.exec(n.getAttribute("src") || "");
      if (solo) fig.setAttribute("data-only", solo[1]);
      var tools = ce("div", "nl-fig__tools");
      var name = ((n.getAttribute("alt") || "diagrama").toLowerCase().replace(/[^a-z0-9áéíóúñ]+/gi, "-").replace(/^-|-$/g, "") || "diagrama") + ".png";
      function tb(icon, label, fn) { var b = ce("button", "nl-fig__btn", ICON[icon] + "<span>" + label + "</span>"); b.type = "button"; b.title = label; b.setAttribute("aria-label", label); b.addEventListener("click", fn); tools.appendChild(b); return b; }
      tb("full", "Pantalla completa", function () { openVisor(cur, name); });
      var dl = tb("down", "PNG", function () { dl.disabled = true; toPNG(cur, name).catch(function (e) { window.alert(e.message || "No se pudo descargar el diagrama"); }).then(function () { dl.disabled = false; }); });
      fig.appendChild(tools);
      if (n.tagName === "IMG") inlineSVG(n).then(function (svg) { if (svg) cur = svg; }).catch(function () { /* se queda la imagen */ });
    });
  }

  /* Diagramas SVG: se incrustan como SVG real. Como <img>, el navegador los rasteriza una vez y los reescala (borrosos al
     mostrarse a menos de su tamaño); incrustados se dibujan siempre como vector al tamaño de pantalla, igual que en el visor. */
  var dgN = 0;
  function inlineSVG(img) {
    var src = svgSourceURL(img);
    if (!/\.svg$/i.test(src)) return Promise.resolve(null);
    return fetch(src, { cache: "force-cache" }).then(function (r) {
      if (!r.ok) throw new Error("SVG " + r.status);
      return r.text();
    }).then(function (txt) {
      var pre = "dg" + (++dgN) + "-", ids = [];
      txt = txt.replace(/<style id="f">[\s\S]*?<\/style>/, ""); // Bai Jamjuree ya la carga la página; el original sigue teniendo las fuentes para PNG/SVG
      txt.replace(/\sid="([^"]+)"/g, function (m, i) { ids.push(i); return m; });
      ids.forEach(function (i) { txt = txt.split('id="' + i + '"').join('id="' + pre + i + '"').split("url(#" + i + ")").join("url(#" + pre + i + ")").split('href="#' + i + '"').join('href="#' + pre + i + '"'); });
      var doc = new DOMParser().parseFromString(txt, "image/svg+xml");
      if (!doc.documentElement || doc.documentElement.localName !== "svg" || doc.querySelector("parsererror")) throw new Error("SVG no válido");
      var svg = document.importNode(doc.documentElement, true);
      svg.setAttribute("class", "nl-diag"); svg.setAttribute("data-nl-src", src); svg.setAttribute("role", "img");
      svg.setAttribute("aria-label", img.getAttribute("alt") || svg.getAttribute("aria-label") || "Diagrama");
      svg.removeAttribute("width"); svg.removeAttribute("height");
      if (!img.parentNode) return null;
      img.parentNode.replaceChild(svg, img);
      return svg;
    });
  }

  /* ================= TABLAS: ajuste al ancho disponible ================= */
  function fitTable(t) {
    var w = t.closest(".md-typeset__table") || t.closest(".md-typeset__scrollwrap") || t.parentNode;
    var over = function () { return w.scrollWidth > w.clientWidth + 1; };
    var tipo = t.getAttribute("data-nl-tipo");
    t.removeAttribute("data-nl-fit");
    // móvil: defs / cmp se resuelven solo con CSS (nl-tablas.css, tarjetas), sin reducir fuente ni desplazar de lado
    if (window.matchMedia("(max-width: 40em)").matches && /^(defs|cmp)$/.test(tipo || "")) return;
    if (!over()) return;
    for (var n = 1; n <= 2; n++) { t.setAttribute("data-nl-fit", String(n)); if (!over()) return; }
    var heads = $$("thead th", t).map(function (h) { return h.textContent.trim(); });
    $$("tbody tr", t).forEach(function (r) { $$("td", r).forEach(function (c, i) { c.setAttribute("data-label", heads[i] || ""); }); });
    t.setAttribute("data-nl-fit", "stack");
  }
  var fitQueued = false;
  function fitTables() {
    if (fitQueued) return; fitQueued = true;
    requestAnimationFrame(function () { fitQueued = false; $$(".md-typeset table").forEach(fitTable); });
  }
  function initTables() {
    fitTables();
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(fitTables);
    if (!window._nlTablesBound) { window._nlTablesBound = true; window.addEventListener("resize", fitTables); window.addEventListener("orientationchange", fitTables); window.addEventListener("load", fitTables); }
  }

  window.NL = window.NL || {};
  window.NL.openVisor = openVisor; window.NL.downloadBlob = downloadBlob; window.NL.ICON = ICON; window.NL.ce = ce;

  /* ================= arranque ================= */
  function init() { initTerms(); initFigs(); initTables(); }
  if (window.document$) window.document$.subscribe(init);
  else if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
