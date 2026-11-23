# Página de candidatura en `/cv/`

Página profesional para postulaciones: se entra solo con el enlace `jonathanvaldes.com/cv` y no se indexa en buscadores (`noindex`).

## Contenido

- Sitio estático (HTML, CSS y JavaScript sin dependencias) con menú lateral por secciones: Perfil, Experiencia, Tecnologías, Proyectos, Formación y Contacto.
- Contacto directo por WhatsApp y correo (`contacto@jonathanvaldes.com`), el mismo número y correo del landing. No hay formulario ni backend.
- LinkedIn, GitHub y Credly están en el menú lateral.
- No se publica ningún PDF.

## Publicación

Se sube la carpeta `cv/` junto con el resto del sitio (ver `dist/`). La función de CloudFront `jv-append-index` permite entrar por `/cv` sin escribir `index.html`.

Archivos que se publican: `index.html`, `script.js`, `styles.css`, `assets/hero-jonathan.webp`, `assets/favicon.svg` y `assets/og-cv.jpg` (vista previa al compartir el enlace).
