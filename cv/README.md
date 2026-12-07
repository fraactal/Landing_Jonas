# Portafolio en `/cv/`

Página profesional para postulaciones: se entra solo con el enlace `jonathanvaldes.com/cv` y no se indexa en buscadores (`noindex`). Versión actual: spec 085 (portafolio de una sola página con animación de scroll).

## Contenido

- Sitio estático (HTML, CSS y JavaScript sin dependencias): Inicio, Métricas, Perfil, Experiencia, Proyectos, Stack, Formación y Contacto.
- Fondo animado del inicio dibujado en `<canvas>` (sin video). Respeta `prefers-reduced-motion`.
- Español por defecto con botón ES/EN. Enlace directo en inglés: `jonathanvaldes.com/cv/?lang=en`.
- Contacto directo por WhatsApp y correo (`contacto@jonathanvaldes.com`), el mismo número y correo del landing. No hay formulario ni backend, y no se publica ningún PDF.
- LinkedIn, GitHub y Credly en el inicio y en el contacto.

## Publicación

Se sube la carpeta `cv/` junto con el resto del sitio (ver `dist/`). La función de CloudFront `jv-append-index` permite entrar por `/cv` sin escribir `index.html`.

Archivos que se publican: `index.html`, `script.js`, `styles.css`, `assets/hero-jonathan.webp`, `assets/favicon.svg` y `assets/og-cv.jpg` (vista previa al compartir el enlace).
