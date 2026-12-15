# OmegaOwn

Sitio de diseño y desarrollo web de Javier Fasta. Marca OmegaOwn con el emblema C aprobado: un búho con silueta de omega. Sitio público: https://omegaown.pages.dev/. Repositorio: https://github.com/nylmita/OmegaOwn.

## Experiencia

- Inglés por defecto, español mediante el selector de banderas y preferencia guardada localmente cuando el navegador lo permite.
- Presentación de Javier, servicios y explicación del proceso: entender la idea, diseñar y revisar, preparar y publicar. Sin cifras de experiencia ni plazos inventados.
- Nutrivia con captura ligera inicial y visor ampliable. El sitio en vivo, siempre en español, se carga solo al pulsar el botón correspondiente. Depende de que Nutrivia siga permitiendo el contenido embebido.
- Formulario que prepara una consulta para revisión, genera el enlace de WhatsApp y permite descargar el resumen. No envía mensajes automáticamente ni guarda consultas en un servidor. Al editar datos o cambiar idioma, se descarta el enlace anterior.
- Correo e Instagram personales autorizados por el propietario. El botón flotante de WhatsApp aparece solo cuando contacto o el pie son visibles. El número no se imprime como texto.
- Animaciones automáticas solicitadas por el propietario. Un solo ciclo de canvas limitado a 30 fps; el dibujo se detiene cuando la portada deja de verse. Los movimientos de Nutrivia se detienen fuera de pantalla.

## Archivos

`index.html`, `script.js`, `visuals.js` y cuatro hojas de estilo: `studio.css`, `atom.css`, `refinements.css`, `experience.css`. Los iconos, el emblema, favicon y la imagen para compartir están en `assets/`.

La fuente de la tarjeta social y el prompt del emblema están en `.design/`; no se publican. `robots.txt`, `sitemap.xml` y los metadatos Open Graph/Twitter usan la dirección canónica nueva. La configuración ayuda al descubrimiento, pero no garantiza tráfico ni que una plataforma haya actualizado su caché.

## Vista local

Ejecutar `python -m http.server 4175 --bind 127.0.0.1` y abrir http://127.0.0.1:4175/.

## Publicar en Cloudflare Pages

1. `powershell -NoProfile -File ./build.ps1`
2. `npx wrangler whoami`
3. `npx wrangler pages deploy .deploy --project-name omegaown --branch main`

`build.ps1` copia solo los archivos públicos a `.deploy/`. La carpeta resultante está excluida de Git. El proyecto Pages ya existe, por lo que no se necesita crear uno en cada publicación.

Los antiguos enlaces Workers se mantienen como redirecciones al sitio nuevo mediante `.design/redirect.js` y `.design/legacy-worker.jsonc`; no contienen una segunda copia del portafolio. Para actualizarlas, usar `npx wrangler deploy --config .design/legacy-worker.jsonc` y, para la dirección Worker intermedia, añadir `--name omegaown`.

## Pendiente de personalizar

Sustituir correo y redes personales cuando el propietario tenga sus cuentas profesionales. El formulario de contacto sigue requiriendo que el visitante revise y envíe su mensaje desde WhatsApp.
