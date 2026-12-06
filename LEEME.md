# WeTrain Simulation: guía rápida

**Ver el sitio:** abrí `index.html` con doble clic. Necesitás internet para ver los estilos.

**Fotos:** copialas en `assets/images/` con el nombre exacto que muestra cada recuadro. Respetá minúsculas y extensión. Aparecen al recargar.

**Logo:** guardalo como `assets/images/logo.png`. Mientras falte, se ve el nombre de la marca.

**Videos:** pegá los IDs de YouTube en `assets/js/config.js`. Probalos con el sitio publicado: YouTube puede bloquearlos en un archivo local.

**Formulario:** en `assets/js/config.js`, pegá tu clave de Web3Forms o tu dirección de Formspree. Creá esa cuenta con soporte@wetrainsimulation.com. Sin eso, se abre el correo del visitante.

**WhatsApp y datos:** el número y el email de los mensajes automáticos están en `config.js`. El texto visible, el pie y las redes están en `index.html`.

**Colores:** cambiá las variables al principio de `assets/css/styles.css`.

**Inglés:** completá `assets/js/i18n-en.js` y poné `idiomas: ["es", "en"]` en `config.js`. Para ver qué falta, abrí la consola (F12) y ejecutá `WeTrain.textosSinTraducir()`.

**Publicar:** subí esta carpeta completa a Netlify o Vercel. No hay que instalar ni compilar nada.
