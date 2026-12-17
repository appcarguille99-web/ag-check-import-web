# AG Motors Check & Import — sitio web

Sitio estático (HTML + CSS + JS), sin dependencias. Listo para GitHub Pages.

## Publicar en GitHub Pages
1. Crea un repositorio en GitHub y sube **el contenido de esta carpeta** (que `index.html` quede en la raíz).
2. En el repositorio: **Settings → Pages → Build and deployment → Deploy from a branch → `main` / `(root)` → Save**.
3. En 1–2 minutos estará en `https://TU-USUARIO.github.io/TU-REPO/`.
4. Dominio propio (opcional): en Settings → Pages → *Custom domain*.

## Pendiente de completar antes de publicar
- **Formulario**: crea un formulario en https://formspree.io y pega su URL en `assets/js/main.js` (`FORM_ENDPOINT`). Mientras tenga `TU_ID`, el formulario abre WhatsApp con el mensaje ya redactado.
- **Dominio**: sustituye `https://TU-USUARIO.github.io/TU-REPO` en `sitemap.xml`, `robots.txt` y las etiquetas `og:image` de cada HTML por tu URL final.
- **Textos legales**: rellena los `[CAMPOS]` de `aviso-legal.html` y `privacidad.html` y haz que un profesional los revise.
- **Google**: da de alta el sitio en Google Search Console y envía `sitemap.xml`.

## Estructura
- `index.html`, `inspeccion-coches.html`, `inspeccion-motos.html`, `importacion.html`, `busqueda-nacional.html`, `otros-servicios.html`, `contacto.html`
- `assets/css/styles.css` · `assets/js/main.js` · `assets/img/`
