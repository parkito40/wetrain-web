/* Se carga en el <head>: tiene que existir antes que las imágenes */
window.imgFallback = function (img) {
  var archivo = img.getAttribute("src").split("/").pop();

  // El logo se reemplaza por el nombre de la marca
  if (img.classList.contains("logo-img")) {
    var texto = document.createElement("span");
    texto.className = "logo-text";
    texto.title = "Espacio para: " + archivo;
    texto.innerHTML = "WeTrain<small>Simulation</small>";
    img.replaceWith(texto);
    return;
  }

  img.style.visibility = "hidden";
  var caja = img.parentElement;
  var previo = caja.querySelector(".media-fallback");
  if (previo) previo.remove();
  var div = document.createElement("div");
  div.className = "media-fallback";
  div.setAttribute("role", "img");
  div.setAttribute("aria-label", img.alt || archivo);
  div.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="3"/><circle cx="9" cy="10" r="2"/><path d="m4 18 5.5-5 3.5 3 3-2.5 4.5 4"/></svg><span></span>';
  div.querySelector("span").textContent = "Espacio para: " + archivo;
  caja.appendChild(div);
};
