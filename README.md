# redactorapp-web

Sitio público de RedactorApp (https://redactorapp.com): inicio, ayuda, preguntas frecuentes y blog. Astro.

- `src/pages/index.astro`: landing. `src/pages/ayuda/`: guías paso a paso. `src/pages/preguntas/`: FAQ.
- Blog: `src/content/blog/<slug>/index.md` + `portada.jpg`. La fábrica de contenido publica aquí (proyectos/redactorapp/blog.json).
- Publicación: cada push a main construye y deja el sitio en la rama `publicado`; el VPS (89.116.157.226) la trae cada
  2 minutos con `deploy/actualizar.sh` y la copia a `/var/www/redactorapp-landing`, que sirve nginx.
- Las imágenes muestran un caso clínico ficticio. Sin precios ni testimonios.
