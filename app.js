(function () {
  "use strict";
  // Índice de temas: cerrado en móvil, abierto en escritorio.
  var lateral = document.querySelector("details.lateral");
  if (lateral) {
    var mq = window.matchMedia("(min-width: 960px)");
    var sync = function () { lateral.open = mq.matches; };
    sync();
    if (mq.addEventListener) mq.addEventListener("change", sync);
    // Enlace "Siguiente tema" al final, según el orden del índice.
    var links = Array.prototype.slice.call(lateral.querySelectorAll("nav a[href]"));
    var here = location.pathname.split("/").pop() || "index.html";
    var idx = links.findIndex(function (a) { return a.getAttribute("href") === here; });
    var main = document.querySelector("main.pagina");
    if (main && idx >= 0 && idx < links.length - 1) {
      var next = links[idx + 1];
      var p = document.createElement("p");
      p.className = "siguiente-tema";
      var a = document.createElement("a");
      a.href = next.getAttribute("href");
      a.textContent = "Siguiente tema: " + next.textContent.replace(/\s+/g, " ").trim();
      p.appendChild(a);
      main.appendChild(p);
    }
  }
  if ("serviceWorker" in navigator) {
    window.addEventListener("load", function () {
      navigator.serviceWorker.register("sw.js").catch(function () {});
    });
  }
})();
