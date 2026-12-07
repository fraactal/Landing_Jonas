# Spec 085 - S08.04: /cv como portafolio con animación de scroll

Estado: Implementada (pendiente de revisión del titular y de publicación).

## Objetivo
Convertir `/cv` en un portafolio de una sola página, pensado para enviar el enlace a reclutadores y prospectos: más visual, con el logo J/ dorado, un fondo animado hecho en código (sin video) y animaciones al hacer scroll.

## Alcance
- Una sola página con scroll continuo (reemplaza el formato de slides con menú lateral): Inicio, Métricas, Perfil, Experiencia, Proyectos, Stack, Formación y Contacto.
- Portada híbrida Quality + Cloud: rol escrito tipo terminal que rota entre QA Automation Engineer, SDET, Cloud Operations, Observability & Monitoring y DevSecOps.
- Fondo del hero en `<canvas>`: rejilla de panel y series de métricas animadas con pulsos dorados. Se pausa fuera de pantalla y con la pestaña oculta.
- Animaciones: barra de progreso de lectura, nav con desenfoque al bajar, aparición escalonada de bloques y etiquetas, contadores, línea de tiempo que se rellena con el scroll, parallax de la foto, marquesina de tecnologías y brillo que sigue al cursor.
- Español por defecto con botón ES/EN. Se recuerda la elección; `?lang=en` fuerza inglés. El mensaje prellenado de WhatsApp cambia de idioma.
- Se mantienen `noindex, nofollow`, Open Graph, el contacto directo (WhatsApp +56 9 3136 7372 y `contacto@jonathanvaldes.com`), LinkedIn, GitHub y Credly, sin formulario ni PDF (specs 082 y 083).
- Experiencia con empresa y cliente (spec 084). Frase de visión sin cambios.
- Contenido alineado con los CV QA-SDET y Cloud/DevOps 2026: métricas (11+ años, 100+ casos E2E, ~30% Azure, 40+ usuarios / 6 áreas, 96% cobertura) y ruta de certificaciones 2026.

## Criterios de aceptación
- Sin errores de consola. Sin desborde horizontal en 390 px ni en 1440 px.
- En móvil el botón de WhatsApp queda visible en el primer pantallazo.
- Con `prefers-reduced-motion` no hay animaciones y todo el contenido es visible.
- Sin JavaScript, el contenido en español es visible (las clases de animación solo se activan con `.js`).
- Sin dependencias externas ni fuentes de terceros.

## Fuera de alcance
- Video real (se descartó en favor de la animación en código).
- Nueva imagen de vista previa (`og-cv.jpg` se mantiene).
- Despliegue a S3 / invalidación de CloudFront (lo hace el titular).

## Archivos
`cv/index.html`, `cv/styles.css`, `cv/script.js`, `cv/README.md`, y la copia en `dist/cv/` (index.html, styles.css, script.js).

## Ajustes tras revisión del titular (24 nov 2026)
- Se quitan los chips flotantes sobre la foto (pipeline, E2E, Azure) y el indicador "scroll" del inicio.
- Las métricas pasan a 4 y cada una indica dónde se logró: Base2 · Banco de Chile (100+ casos E2E), Darts-TI · Walmart (~30% Azure y 40+ personas en 6 áreas), Vesta ESG (96% de cobertura). Se retira "11+ años en tecnología", que ya está en la experiencia.
- Enlace de Vesta ESG actualizado a `https://app.vesta-esg.com`.
- Botones de WhatsApp y correo con el mismo diseño (ícono dorado, etiqueta, dato completo y flecha), en el inicio y en contacto.
- Contacto dice "Disponible · remoto Chile / LATAM" / "Available · remote Chile / LATAM".

## Publicación y ajustes finales (27 nov 2026)
- Estado: publicada en producción (https://jonathanvaldes.com/cv).
- Al entrar por `/cv` sin barra final, el navegador resolvía `styles.css`, `script.js` y `assets/` contra la raíz del sitio y la página se veía sin estilos. Las referencias de `cv/index.html` pasan a rutas absolutas (`/cv/styles.css`, `/cv/script.js`, `/cv/assets/...`) y funcionan con o sin barra final.
- Se elimina `cv/assets/AvatarJona_old.jpeg` (avatar antiguo sin uso en la página).
