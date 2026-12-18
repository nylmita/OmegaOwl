# OmegaOwl

Sitio de diseño y desarrollo web de Javier Fasta. Marca OmegaOwl con el emblema C aprobado: un búho con silueta de omega. Sitio público: https://omegaowl.pages.dev/. Repositorio: https://github.com/nylmita/OmegaOwl.

## Experiencia

- Inglés por defecto, español mediante el selector de banderas y preferencia guardada localmente cuando el navegador lo permite.
- Presentación de Javier, servicios y explicación del proceso: entender la idea, diseñar y revisar, preparar y publicar. Sin cifras de experiencia ni plazos inventados.
- Nutrivia con captura ligera inicial y visor ampliable. El sitio en vivo, siempre en español, se carga solo al pulsar el botón correspondiente. Depende de que Nutrivia siga permitiendo el contenido embebido.
- Formulario que prepara una consulta para revisión, genera el enlace de WhatsApp y permite descargar el resumen. No envía mensajes automáticamente ni guarda consultas en un servidor. Al editar datos o cambiar idioma, se descarta el enlace anterior.
- Correo e Instagram personales autorizados por el propietario. El botón flotante de WhatsApp aparece solo cuando contacto o el pie son visibles. El número no se imprime como texto.
- Animaciones automáticas solicitadas por el propietario. El búho original de ojos dorados parpadea, sigue suavemente el puntero y aparece y se oculta entre sombras en un ciclo de 22 segundos. Comparte canvas con el átomo; toda la escena y las partículas usan un solo ciclo limitado a 30 fps, que se detiene cuando la portada deja de verse o la pestaña queda oculta. Los movimientos de Nutrivia se detienen fuera de pantalla.

## Archivos

`index.html`, `script.js`, `visuals.js` y cuatro hojas de estilo: `studio.css`, `atom.css`, `refinements.css`, `experience.css`. Los iconos, el emblema, favicon y la imagen para compartir están en `assets/`.

La fuente de la tarjeta social y el prompt del emblema están en `.design/`; no se publican. `robots.txt`, `sitemap.xml` y los metadatos Open Graph/Twitter usan la dirección canónica nueva. La configuración ayuda al descubrimiento, pero no garantiza tráfico ni que una plataforma haya actualizado su caché.

## Vista local

Ejecutar `python -m http.server 4175 --bind 127.0.0.1` y abrir http://127.0.0.1:4175/.

## Publicar en Cloudflare Pages

1. `powershell -NoProfile -File ./build.ps1`
2. `npx wrangler whoami`
3. `npx wrangler pages deploy .deploy --project-name omegaowl --branch main`

`build.ps1` copia solo los archivos públicos a `.deploy/`. La carpeta resultante está excluida de Git. El proyecto Pages ya existe, por lo que no se necesita crear uno en cada publicación.

Los antiguos enlaces Workers se mantienen como redirecciones al sitio nuevo mediante `.design/redirect.js` y `.design/legacy-worker.jsonc`; no contienen una segunda copia del portafolio. Para actualizarlas, usar `npx wrangler deploy --config .design/legacy-worker.jsonc` y, para la dirección Worker intermedia, añadir `--name omegaown`.

## Pendiente de personalizar

Sustituir correo y redes personales cuando el propietario tenga sus cuentas profesionales. El formulario de contacto sigue requiriendo que el visitante revise y envíe su mensaje desde WhatsApp.


## Concept demos and social content

The homepage offers two original fictional-brand demos (`demos/legal.html` and `demos/architecture.html`) in English and Spanish. The dialog loads them only when opened and supports desktop and mobile previews. Demo pages use local SVG/CSS artwork and do not load external fonts or images. Their contact calls to action lead back to OmegaOwl.

The social collection contains a feed post, a three-slide manual carousel and a vertical story. Services list concrete deliverables; exact project scope and quantities are agreed with the client. The contact form validates locally and prepares a WhatsApp draft for review; it does not send messages.

`build.ps1` includes the `demos` directory and excludes unused Nutrivia images. The homepage animation caps rendering at 30 fps, pauses outside the viewport and limits mobile canvas resolution and particle count.
