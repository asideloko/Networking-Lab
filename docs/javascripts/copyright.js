// Ruta de la insignia relativa a este script, válida desde cualquier página del sitio.
const CC_BADGE = document.currentScript
  ? new URL("../assets/cc-by-nc-nd.png", document.currentScript.src).href
  : "";

document.addEventListener("DOMContentLoaded", function () {
  const footer = document.querySelector(".md-footer-meta__inner");

  if (!footer || footer.querySelector(".copyright-footer")) return;

  const notice = document.createElement("div");
  notice.className = "copyright-footer";

  notice.innerHTML = `
    <strong>NETWORKING – Fundamentos, Arquitecturas y Despliegue Práctico</strong>
    <br>© 2026 Guillermo Castillo · SecOpsMX
    <br>
    <a href="https://creativecommons.org/licenses/by-nc-nd/4.0/deed.es">
      <img src="${CC_BADGE}" width="88" height="31"
           alt="Creative Commons CC BY-NC-ND 4.0">
    </a>
    <a href="https://creativecommons.org/licenses/by-nc-nd/4.0/deed.es">
      CC BY-NC-ND 4.0 Internacional
    </a>
  `;

  footer.appendChild(notice);
});