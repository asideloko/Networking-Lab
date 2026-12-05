/* NETWORKING LAB · tablas con texto real: tipo móvil por clase de tabla + «Ampliar» y «Descargar» (SVG generado al pulsar) */
(function () {
  "use strict";
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var NS = "http://www.w3.org/2000/svg";

  /* ================= 1) TIPO DE TABLA ================= */
  /* Pareja estándar para las 167 tablas:
       · página (móvil): tarjetas, sin franja de encabezado ni scroll lateral
           defs  2 columnas   → término + descripción
           cmp   3 o más      → título de fila + valores con su etiqueta
       · «Ampliar» y «Descargar»: tabla regular con encabezado, generada como SVG desde la propia tabla
     En escritorio la tabla se ve como siempre. */
  function clasificar(t) {
    return $$("thead th", t).length === 2 ? "defs" : "cmp";
  }

  /* ================= 2) SVG DESDE LA TABLA ================= */
  var _cv = null;
  function ctx2d() { if (!_cv) { _cv = document.createElement("canvas"); _cv.width = _cv.height = 1; } return _cv.getContext("2d", { willReadFrequently: true }); }
  /* Cualquier color CSS (rgb, color-mix, color(srgb…)) → [hex, alfa]; así el SVG no depende del navegador que lo abra */
  function norm(c) {
    var x = ctx2d(); x.clearRect(0, 0, 1, 1); x.fillStyle = "#000"; x.fillStyle = c; x.fillRect(0, 0, 1, 1);
    var d = x.getImageData(0, 0, 1, 1).data, a = d[3] / 255;
    if (!a) return null;
    var r = Math.min(255, Math.round(d[0])), g = Math.min(255, Math.round(d[1])), b = Math.min(255, Math.round(d[2]));
    return { hex: "#" + [r, g, b].map(function (v) { return ("0" + v.toString(16)).slice(-2); }).join(""), a: a };
  }
  function fillAttr(col, prop) { return col ? " " + (prop || "fill") + '="' + col.hex + '"' + (col.a < 1 ? " " + (prop || "fill") + '-opacity="' + col.a.toFixed(3) + '"' : "") : ' fill="none"'; }
  function esc(s) { return s.replace(/[&<>"]/g, function (m) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[m]; }); }
  function f(v) { return (Math.round(v * 100) / 100).toString(); }

  /* Fuentes: se incrustan solo las combinaciones (familia, peso, estilo) que la tabla usa de verdad */
  var _faces = null;
  function carasDeclaradas() {
    if (_faces) return _faces;
    _faces = [];
    Array.prototype.forEach.call(document.styleSheets, function (sh) {
      var rules; try { rules = sh.cssRules; } catch (e) { return; }
      Array.prototype.forEach.call(rules, function (r) {
        if (r.type !== 5) return; // CSSFontFaceRule
        var src = /url\(["']?([^"')]+)["']?\)/.exec(r.style.getPropertyValue("src") || "");
        if (!src) return;
        _faces.push({
          family: r.style.getPropertyValue("font-family").replace(/["']/g, "").trim(),
          weight: parseInt(r.style.getPropertyValue("font-weight"), 10) || 400,
          style: (r.style.getPropertyValue("font-style") || "normal").trim(),
          url: new URL(src[1], r.parentStyleSheet.href || document.baseURI).href
        });
      });
    });
    return _faces;
  }
  var _b64 = {};
  function fuenteB64(url) {
    if (_b64[url]) return _b64[url];
    _b64[url] = fetch(url, { cache: "force-cache" }).then(function (r) {
      if (!r.ok) throw new Error("No se pudo leer la fuente (" + r.status + ")");
      return r.blob();
    }).then(function (b) {
      return new Promise(function (ok, ko) { var fr = new FileReader(); fr.onload = function () { ok(fr.result); }; fr.onerror = ko; fr.readAsDataURL(b); });
    });
    return _b64[url];
  }
  function fontFaceCSS(usadas) {
    var caras = carasDeclaradas(), vistos = {}, tareas = [];
    Object.keys(usadas).forEach(function (k) {
      var u = usadas[k], fam = u.family.split(",")[0].replace(/["']/g, "").trim();
      var cand = caras.filter(function (c) { return c.family === fam; });
      if (!cand.length) return; // fuente del sistema: no se incrusta
      var mejor = cand.slice().sort(function (a, b) {
        return (a.style === u.style ? 0 : 1000) + Math.abs(a.weight - u.weight) - ((b.style === u.style ? 0 : 1000) + Math.abs(b.weight - u.weight));
      })[0];
      if (vistos[mejor.url]) return; vistos[mejor.url] = 1;
      tareas.push(fuenteB64(mejor.url).then(function (d) {
        return '@font-face{font-family:"' + mejor.family + '";font-weight:' + mejor.weight + ";font-style:" + mejor.style + ";src:url(" + d + ");}";
      }));
    });
    return Promise.all(tareas).then(function (a) { return a.join("\n"); });
  }

  var ANCHO_POR_COLUMNAS = { 2: 640, 3: 780, 4: 900, 5: 1000, 6: 1100, 7: 1200 };
  function tablaSVG(tabla, tema) {
    var esperar = (document.fonts && document.fonts.ready) ? document.fonts.ready : Promise.resolve();
    return esperar.then(function () {
      var cols = $$("thead th", tabla).length || 3;
      var W = ANCHO_POR_COLUMNAS[Math.min(7, Math.max(2, cols))];
      var PAD = 16;
      var cont = document.createElement("div");
      cont.className = "md-typeset nl-tabla-off";
      cont.setAttribute("data-md-color-scheme", tema);
      cont.setAttribute("aria-hidden", "true");
      cont.style.cssText = "position:absolute;left:-99999px;top:0;width:" + W + "px;font-size:16px;background:var(--nl-bg);color:var(--nl-text);";
      var clon = tabla.cloneNode(true);
      clon.removeAttribute("data-nl-fit"); clon.removeAttribute("data-nl-tipo");
      $$("td", clon).forEach(function (c) { c.removeAttribute("data-label"); });
      cont.appendChild(clon); document.body.appendChild(cont);
      try {
        var o = cont.getBoundingClientRect(), tr = clon.getBoundingClientRect();
        var usadas = {}, partes = [], defs = [], cid = 0;
        var cs = getComputedStyle(clon);
        var fondoPag = norm(getComputedStyle(cont).backgroundColor);
        var X = function (v) { return v - o.left + PAD; }, Y = function (v) { return v - o.top + PAD; };
        var tw = tr.width, th = tr.height;
        var rad = parseFloat(cs.borderTopLeftRadius) || 0;
        defs.push('<clipPath id="nl-clip"><rect x="' + f(X(tr.left)) + '" y="' + f(Y(tr.top)) + '" width="' + f(tw) + '" height="' + f(th) + '" rx="' + rad + '"/></clipPath>');
        // panel de la tabla
        partes.push('<rect x="' + f(X(tr.left)) + '" y="' + f(Y(tr.top)) + '" width="' + f(tw) + '" height="' + f(th) + '" rx="' + rad + '"' + fillAttr(norm(cs.backgroundColor)) + "/>");

        var fondos = [], lineas = [], codigos = [], textos = [];
        var ctx = ctx2d();

        $$("tr", clon).forEach(function (r) {
          var c = norm(getComputedStyle(r).backgroundColor), rr = r.getBoundingClientRect();
          if (c) fondos.push('<rect x="' + f(X(rr.left)) + '" y="' + f(Y(rr.top)) + '" width="' + f(rr.width) + '" height="' + f(rr.height) + '"' + fillAttr(c) + "/>");
        });
        $$("th, td", clon).forEach(function (cel) {
          var s = getComputedStyle(cel), r = cel.getBoundingClientRect();
          var bg = norm(s.backgroundColor);
          if (bg) fondos.push('<rect x="' + f(X(r.left)) + '" y="' + f(Y(r.top)) + '" width="' + f(r.width) + '" height="' + f(r.height) + '"' + fillAttr(bg) + "/>");
          [["Top", r.left, r.top, r.right, r.top, 1], ["Bottom", r.left, r.bottom, r.right, r.bottom, -1], ["Left", r.left, r.top, r.left, r.bottom, 1], ["Right", r.right, r.top, r.right, r.bottom, -1]].forEach(function (l) {
            var w = parseFloat(s["border" + l[0] + "Width"]), st = s["border" + l[0] + "Style"];
            if (!w || st === "none" || st === "hidden") return;
            var col = norm(s["border" + l[0] + "Color"]); if (!col) return;
            var horiz = l[2] === l[4], d = l[5] * w / 2;
            lineas.push('<line x1="' + f(X(l[1]) + (horiz ? 0 : d)) + '" y1="' + f(Y(l[2]) + (horiz ? d : 0)) + '" x2="' + f(X(l[3]) + (horiz ? 0 : d)) + '" y2="' + f(Y(l[4]) + (horiz ? d : 0)) + '" stroke-width="' + w + '"' + fillAttr(col, "stroke") + "/>");
          });
          // código en línea: caja de fondo por fragmento de línea
          $$("code, kbd, mark", cel).forEach(function (e) {
            var es = getComputedStyle(e), c = norm(es.backgroundColor); if (!c) return;
            var rx = parseFloat(es.borderTopLeftRadius) || 0;
            Array.prototype.forEach.call(e.getClientRects(), function (q) {
              if (q.width < 1) return;
              codigos.push('<rect x="' + f(X(q.left)) + '" y="' + f(Y(q.top)) + '" width="' + f(q.width) + '" height="' + f(q.height) + '" rx="' + rx + '"' + fillAttr(c) + "/>");
            });
          });
          // texto: se recorre cada nodo de texto y se agrupa por línea visual
          var walker = document.createTreeWalker(cel, NodeFilter.SHOW_TEXT, null);
          var nodo, rg = document.createRange();
          while ((nodo = walker.nextNode())) {
            var par = nodo.parentElement; if (!par || !/\S/.test(nodo.nodeValue)) continue;
            var ps = getComputedStyle(par);
            if (ps.display === "none" || ps.visibility === "hidden") continue;
            var up = ps.textTransform === "uppercase", lo = ps.textTransform === "lowercase";
            var piezas = [], re = /\S+/g, m;
            while ((m = re.exec(nodo.nodeValue))) {
              rg.setStart(nodo, m.index); rg.setEnd(nodo, m.index + m[0].length);
              var rs = rg.getClientRects();
              if (rs.length === 1) piezas.push({ t: m[0], x: rs[0].left, top: rs[0].top, w: rs[0].width, join: false });
              else if (rs.length > 1) { // palabra partida entre líneas: se coloca carácter a carácter
                for (var k = 0; k < m[0].length; k++) {
                  rg.setStart(nodo, m.index + k); rg.setEnd(nodo, m.index + k + 1);
                  var q = rg.getClientRects()[0]; if (q) piezas.push({ t: m[0][k], x: q.left, top: q.top, w: q.width, join: k > 0 });
                }
              }
            }
            var fam = ps.fontFamily, size = parseFloat(ps.fontSize), peso = parseInt(ps.fontWeight, 10) || 400, est = ps.fontStyle === "italic" || ps.fontStyle === "oblique" ? "italic" : "normal";
            usadas[fam + "|" + peso + "|" + est] = { family: fam, weight: peso, style: est };
            ctx.font = est + " " + peso + " " + size + "px " + fam;
            var mt = ctx.measureText("Hg"), asc = mt.fontBoundingBoxAscent || size * 0.8;
            var color = norm(ps.color), ls = ps.letterSpacing !== "normal" ? parseFloat(ps.letterSpacing) : 0;
            var run = null;
            var cierra = function () {
              if (!run) return;
              var t = run.t; if (up) t = t.toUpperCase(); else if (lo) t = t.toLowerCase();
              textos.push('<text x="' + f(X(run.x)) + '" y="' + f(Y(run.top + asc)) + '" font-family="' + esc(fam.replace(/"/g, "'")) + '" font-size="' + f(size) + '" font-weight="' + peso + '"' + (est === "italic" ? ' font-style="italic"' : "") + (ls ? ' letter-spacing="' + f(ls) + '"' : "") + fillAttr(color) + ' xml:space="preserve">' + esc(t) + "</text>");
              run = null;
            };
            piezas.forEach(function (p) {
              if (run && Math.abs(p.top - run.top) < 2 && p.x >= run.last - 1) { run.t += (p.join ? "" : " ") + p.t; run.last = p.x + p.w; }
              else { cierra(); run = { t: p.t, x: p.x, top: p.top, last: p.x + p.w }; }
            });
            cierra();
          }
        });

        var Wsvg = Math.ceil(tw + PAD * 2), Hsvg = Math.ceil(th + PAD * 2);
        return fontFaceCSS(usadas).then(function (css) {
          return '<svg xmlns="' + NS + '" viewBox="0 0 ' + Wsvg + " " + Hsvg + '" width="' + Wsvg + '" height="' + Hsvg + '" role="img">' +
            "<title>Tabla · NETWORKING Lab</title><defs><style>" + css + "</style>" + defs.join("") + "</defs>" +
            "<rect width=\"" + Wsvg + '" height="' + Hsvg + '"' + fillAttr(fondoPag) + "/>" +
            partes.join("") + '<g clip-path="url(#nl-clip)"><g shape-rendering="crispEdges">' + fondos.join("") + '</g>' + lineas.join("") + "</g>" +
            codigos.join("") + textos.join("") + "</svg>";
        });
      } finally { cont.remove(); }
    });
  }

  /* ================= 3) BOTONES Y MONTAJE ================= */
  function temaActual() { return (document.body.getAttribute("data-md-color-scheme") === "slate") ? "slate" : "default"; }
  function nombreBase(tabla, i) {
    var lab = (location.pathname.match(/lab-(\d+)/) || [])[1];
    var pag = lab ? "lab-" + lab : ((location.pathname.split("/").filter(Boolean).pop() || "pagina").replace(/\.html?$/, "").replace(/^index$/, "pagina"));
    return pag + "-tabla-" + ("0" + (i + 1)).slice(-2);
  }
  function montar(tabla, i) {
    if (tabla.closest(".nl-tabla, .nl-visor, .nl-tabla-off, .nl-no")) return;
    if (!$("thead th", tabla)) return;
    var tipo = clasificar(tabla);
    tabla.setAttribute("data-nl-tipo", tipo);
    {
      var heads = $$("thead th", tabla).map(function (h) { return h.textContent.trim(); });
      $$("tbody tr", tabla).forEach(function (r) { $$("td", r).forEach(function (c, k) { c.setAttribute("data-label", heads[k] || ""); }); });
    }
    var caja = tabla.closest(".md-typeset__scrollwrap") || tabla;
    var env = document.createElement("div");
    env.className = "nl-tabla nl-tabla--" + tipo;
    caja.parentNode.insertBefore(env, caja);
    var barra = document.createElement("div"); barra.className = "nl-tabla__tools";
    var base = nombreBase(tabla, i);
    var NL = window.NL || {};
    function boton(icono, etiqueta, fn) {
      var b = document.createElement("button"); b.type = "button"; b.className = "nl-fig__btn nl-tabla__btn";
      b.innerHTML = (NL.ICON ? NL.ICON[icono] : "") + "<span>" + etiqueta + "</span>";
      b.setAttribute("aria-label", etiqueta + " tabla"); b.addEventListener("click", fn); barra.appendChild(b); return b;
    }
    boton("full", "Ampliar", function () {
      NL.openVisor({ nlSvg: function (t) { return tablaSVG(tabla, t); }, theme: temaActual() }, base + ".png");
    });
    var dl = boton("down", "Descargar", function () {
      dl.disabled = true; var tema = temaActual();
      tablaSVG(tabla, tema).then(function (svg) {
        NL.downloadBlob(new Blob([svg], { type: "image/svg+xml;charset=utf-8" }), base + "-" + tema + ".svg");
      }).catch(function (e) { window.alert((e && e.message) || "No se pudo generar el SVG de la tabla"); }).then(function () { dl.disabled = false; });
    });
    env.appendChild(barra); env.appendChild(caja);
  }
  function init() { $$(".md-typeset table").forEach(montar); }
  window.NLTablas = { clasificar: clasificar, tablaSVG: tablaSVG };
  if (window.document$) window.document$.subscribe(init);
  else if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
