(function () {
  "use strict";
  const cfg = window.WETRAIN_CONFIG;
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => Array.from(el.querySelectorAll(s));

  /* ---------- Idioma ---------- */
  const dic = window.WETRAIN_EN || {};
  let idioma = "es";
  const limpiar = (s) => s.replace(/\s+/g, " ").trim();
  const t = (s) => (idioma === "en" && dic[limpiar(s)]) || s;
  const entradas = [];

  (function reunirTextos() {
    const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    while (w.nextNode()) {
      const n = w.currentNode;
      if (!limpiar(n.data) || /^(SCRIPT|STYLE)$/.test(n.parentElement.tagName)) continue;
      const original = n.data;
      entradas.push({ original, poner: (v) => { n.data = v; } });
    }
    ["alt", "aria-label", "placeholder"].forEach((a) =>
      $$("[" + a + "]").forEach((el) =>
        entradas.push({ original: el.getAttribute(a), poner: (v) => el.setAttribute(a, v) })));
  })();

  function cambiarIdioma(nuevo) {
    idioma = nuevo;
    document.documentElement.lang = nuevo;
    entradas.forEach((e) => {
      const tr = nuevo === "en" && dic[limpiar(e.original)];
      e.poner(tr ? e.original.replace(e.original.trim(), () => tr) : e.original);
    });
    $$("[data-lang]").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.lang === nuevo)));
    armarWhatsApp();
  }

  window.WeTrain = {
    textosSinTraducir: () => [...new Set(entradas.map((e) => limpiar(e.original)))].filter((s) => s && !dic[s])
  };

  /* ---------- WhatsApp ---------- */
  const linkWa = (msg) => "https://wa.me/" + cfg.whatsapp + "?text=" + encodeURIComponent(msg);

  function armarWhatsApp() {
    $$("[data-wa-producto], [data-wa-msg]").forEach((a) => {
      a.href = linkWa(a.dataset.waProducto
        ? t("Hola WeTrain, quiero consultar por este producto:") + " " + a.dataset.waProducto
        : t(a.dataset.waMsg));
      a.target = "_blank";
      a.rel = "noopener";
    });
  }
  armarWhatsApp();

  if (cfg.idiomas.length > 1) {
    $$(".lang-switch").forEach((el) => { el.hidden = false; });
    $$("[data-lang]").forEach((b) => b.addEventListener("click", () => cambiarIdioma(b.dataset.lang)));
  }

  /* ---------- Menú móvil ---------- */
  const menuBtn = $("#menu-btn");
  const menu = $("#menu-movil");
  function alternarMenu(abrir) {
    menu.hidden = !abrir;
    menuBtn.setAttribute("aria-expanded", String(abrir));
    menuBtn.setAttribute("aria-label", t(abrir ? "Cerrar menú" : "Abrir menú"));
  }
  menuBtn.addEventListener("click", () => alternarMenu(menu.hidden));
  $$("a", menu).forEach((a) => a.addEventListener("click", () => alternarMenu(false)));
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !menu.hidden) { alternarMenu(false); menuBtn.focus(); }
  });

  /* ---------- Enlace activo ---------- */
  if ("IntersectionObserver" in window) {
    const obs = new IntersectionObserver((es) => es.forEach((e) => {
      if (!e.isIntersecting) return;
      $$(".nav-link").forEach((l) => l.classList.toggle("is-active", l.getAttribute("href") === "#" + e.target.id));
    }), { rootMargin: "-40% 0px -55% 0px" });
    $$("main > section[id]").forEach((s) => obs.observe(s));
  }

  /* ---------- Tabs de cursos ---------- */
  const tabs = $$('[role="tab"]');
  function activarTab(tab, foco) {
    tabs.forEach((x) => {
      const on = x === tab;
      x.setAttribute("aria-selected", String(on));
      x.tabIndex = on ? 0 : -1;
      $("#" + x.getAttribute("aria-controls")).hidden = !on;
    });
    if (foco) tab.focus();
  }
  tabs.forEach((tab, i) => {
    tab.addEventListener("click", () => activarTab(tab));
    tab.addEventListener("keydown", (e) => {
      const n = tabs.length;
      const destino = { ArrowRight: (i + 1) % n, ArrowLeft: (i - 1 + n) % n, Home: 0, End: n - 1 }[e.key];
      if (destino === undefined) return;
      e.preventDefault();
      activarTab(tabs[destino], true);
    });
  });

  /* ---------- Filtros del catálogo ---------- */
  const filtros = $$("[data-filtro]");
  const productos = $$("[data-categoria]");
  filtros.forEach((b) => b.addEventListener("click", () => {
    filtros.forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
    productos.forEach((p) => {
      p.hidden = b.dataset.filtro !== "todos" && p.dataset.categoria !== b.dataset.filtro;
      p.classList.toggle("fade-in", !p.hidden);
    });
    const n = productos.filter((p) => !p.hidden).length;
    $("#filtro-estado").textContent = n + " " + t("productos");
  }));

  /* ---------- Galerías ---------- */
  $$("[data-galeria]").forEach((g) => {
    const img = $("[data-principal] > img", g);
    const thumbs = $$(".thumb", g);
    thumbs.forEach((b) => b.addEventListener("click", () => {
      thumbs.forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
      const previo = $(".media-fallback", img.parentElement);
      if (previo) previo.remove();
      img.style.visibility = "";
      img.alt = b.dataset.alt;
      img.src = b.dataset.src;
    }));
  });

  /* ---------- Modal de videos ---------- */
  const modal = $("#video-modal");
  const marco = $("#video-marco");
  const selector = $("#video-opciones");

  // Corta el audio: vacía el src antes de quitar el iframe
  function vaciarMarco() {
    $$("iframe", marco).forEach((f) => { f.src = ""; });
    marco.replaceChildren();
  }

  function cargarVideo(id, titulo, vertical) {
    vaciarMarco();
    marco.classList.toggle("is-vertical", Boolean(vertical));
    modal.classList.toggle("is-vertical", Boolean(vertical));
    if (!id) {
      const p = document.createElement("p");
      p.className = "h-full grid place-items-center p-6 text-lg font-semibold text-center";
      p.textContent = t("Video próximamente");
      marco.appendChild(p);
      return;
    }
    const f = document.createElement("iframe");
    f.src = "https://www.youtube.com/embed/" + encodeURIComponent(id) + "?rel=0&autoplay=1";
    f.title = titulo;
    f.setAttribute("allow", "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture");
    f.setAttribute("allowfullscreen", "");
    f.referrerPolicy = "strict-origin-when-cross-origin";
    marco.appendChild(f);
  }

  $$("[data-video]").forEach((b) => b.addEventListener("click", () => {
    const v = cfg.videos[b.dataset.video];
    if (!v) return;
    $("#video-titulo").textContent = t(v.titulo);

    // Varios videos en un botón (ej. HDC): selector arriba del video
    selector.replaceChildren();
    selector.hidden = !v.opciones;
    if (v.opciones) {
      v.opciones.forEach((o, i) => {
        const op = document.createElement("button");
        op.type = "button";
        op.className = "pill";
        op.textContent = t(o.nombre);
        op.setAttribute("aria-pressed", String(i === 0));
        op.addEventListener("click", () => {
          $$("button", selector).forEach((x) => x.setAttribute("aria-pressed", String(x === op)));
          cargarVideo(o.id, t(v.titulo) + " — " + t(o.nombre), o.vertical);
        });
        selector.appendChild(op);
      });
      cargarVideo(v.opciones[0].id, t(v.titulo) + " — " + t(v.opciones[0].nombre), v.opciones[0].vertical);
    } else {
      cargarVideo(v.id, t(v.titulo), v.vertical);
    }

    $("#video-wa").href = linkWa(t("Hola WeTrain, quiero más información sobre:") + " " + v.titulo);
    document.body.classList.add("no-scroll");
    modal.showModal();
  }));
  $("#video-cerrar").addEventListener("click", () => modal.close());
  modal.addEventListener("click", (e) => { if (e.target === modal) modal.close(); });
  modal.addEventListener("close", () => {
    vaciarMarco();
    document.body.classList.remove("no-scroll");
  });

  /* ---------- Formulario ---------- */
  const form = $("#form-contacto");
  const estado = $("#form-estado");
  const enviar = $("#form-enviar");

  $$("[data-interes]").forEach((a) => a.addEventListener("click", () => { 
    form.elements.interes.value = a.dataset.interes;
    if (form.elements.interes.getAttribute("aria-invalid") === "true") marcar(form.elements.interes);
  }));

  function mostrarEstado(msg, error) {
    estado.textContent = t(msg);
    estado.classList.toggle("is-error", Boolean(error));
    estado.hidden = false;
  }
  function marcar(campo) {
    const ok = campo.checkValidity();
    const err = $("#" + campo.id + "-error");
    campo.setAttribute("aria-invalid", String(!ok));
    if (err) {
      err.hidden = ok;
      err.textContent = ok ? "" : t(campo.validity.typeMismatch ? "Ingresá un email válido, por ejemplo nombre@dominio.com." : "Completá este campo.");
    }
    return ok;
  }
  const campos = () => $$("input:not(.sr-trap), select, textarea", form);
  function validar() {
    const malos = campos().filter((c) => !marcar(c));
    if (malos.length) malos[0].focus();
    return !malos.length;
  }
  campos().forEach((c) => c.addEventListener("input", () => { if (c.getAttribute("aria-invalid") === "true") marcar(c); }));

  function cuerpo() {
    const e = form.elements;
    return [
      "Nombre: " + e.nombre.value,
      "Email: " + e.email.value,
      "Especialidad / Institución: " + e.especialidad.value,
      "País: " + e.pais.value,
      "Interés: " + e.interes.value,
      "",
      e.mensaje.value
    ].join("\n");
  }

  form.addEventListener("submit", async (ev) => {
    ev.preventDefault();
    if (!validar()) return;
    const e = form.elements;
    const asunto = "Consulta web: " + e.interes.value + " — " + e.nombre.value;
    const { web3formsKey, formspreeEndpoint } = cfg.formulario;

    if (!web3formsKey && !formspreeEndpoint) {
      window.location.href = "mailto:" + cfg.email + "?subject=" + encodeURIComponent(asunto) + "&body=" + encodeURIComponent(cuerpo());
      mostrarEstado("Abrimos tu correo con el mensaje listo: solo falta que lo envíes. Si no se abrió, escribinos por WhatsApp.");
      return;
    }

    if (e.botcheck.checked) return;
    const datos = { name: e.nombre.value, email: e.email.value, especialidad_institucion: e.especialidad.value, pais: e.pais.value, interes: e.interes.value, message: e.mensaje.value };
    if (web3formsKey) Object.assign(datos, { access_key: web3formsKey, subject: asunto });
    else datos._subject = asunto;

    enviar.disabled = true;
    try {
      const r = await fetch(web3formsKey ? "https://api.web3forms.com/submit" : formspreeEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(datos)
      });
      if (!r.ok) throw new Error("HTTP " + r.status);
      form.reset();
      mostrarEstado("Recibimos tu consulta. Te vamos a responder por email.");
    } catch (err) {
      console.error(err);
      mostrarEstado("No pudimos enviar la consulta. Probá de nuevo o escribinos por WhatsApp.", true);
    } finally {
      enviar.disabled = false;
    }
  });

  $("#form-wa").addEventListener("click", () => {
    if (validar()) window.open(linkWa("Hola WeTrain, quiero hacer una consulta.\n\n" + cuerpo()), "_blank", "noopener");
  });

  $("#anio").textContent = new Date().getFullYear();
})();
