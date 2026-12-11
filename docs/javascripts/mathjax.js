/* Renderizado de fórmulas (pymdownx.arithmatex en modo genérico).
   arithmatex envuelve cada fórmula en <span|div class="arithmatex">\( … \)</span> / \[ … \]
   y MathJax solo tipografía esos elementos. Este archivo debe cargarse ANTES que MathJax. */
window.MathJax = {
  tex: {
    inlineMath: [["\\(", "\\)"]],
    displayMath: [["\\[", "\\]"]],
    processEscapes: true,
    processEnvironments: true
  },
  options: {
    ignoreHtmlClass: ".*|",
    processHtmlClass: "arithmatex"
  }
};

/* Con navigation.instant el contenido se reemplaza sin recargar la página:
   hay que volver a tipografiar en cada navegación. El primer evento puede llegar
   antes de que MathJax termine de cargar; en ese caso MathJax tipografía solo al iniciar. */
if (window.document$) {
  window.document$.subscribe(function () {
    if (!window.MathJax || !window.MathJax.typesetPromise) return;
    var out = window.MathJax.startup.output;
    if (out.clearFontCache) out.clearFontCache();   // salida SVG
    else if (out.clearCache) out.clearCache();      // salida CHTML
    window.MathJax.typesetClear();
    window.MathJax.texReset();
    window.MathJax.typesetPromise();
  });
}
