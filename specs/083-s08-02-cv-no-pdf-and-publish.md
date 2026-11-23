# Spec 083 - S08.02: Sin PDF y publicación de /cv

Estado: Implementada.

- Se elimina del repositorio el PDF antiguo del CV y el `config.js` del formulario (ya sin uso). No se ofrece ninguna descarga de PDF.
- Se actualiza `cv/README.md` con el contenido actual y la lista de archivos que se publican.
- `/cv` se agrega a `dist/` (index.html, script.js, styles.css y tres archivos de assets) para subirlo a S3 con el resto del sitio.
