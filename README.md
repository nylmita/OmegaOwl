# OmegaOwl

Sitio de diseño y desarrollo web de Javier Fasta. Marca OmegaOwl con el emblema C aprobado: un búho con silueta de omega. Sitio público: https://omegaowl.pages.dev/. Repositorio: https://github.com/nylmita/OmegaOwl.

## Experiencia

- Inglés por defecto, español mediante el selector de banderas y preferencia guardada localmente cuando el navegador lo permite.
- Presentación de Javier, servicios y explicación del proceso: entender la idea, diseñar y revisar, preparar y publicar. Sin cifras de experiencia ni plazos inventados.
- Conceptos ficticios para firmas legales, empresas de arquitectura y marcas personales, con recorridos animados en la propia página y una galería editorial de contenido para redes.
- Formulario que prepara una consulta para revisión, genera el enlace de WhatsApp y permite descargar el resumen. No envía mensajes automáticamente ni guarda consultas en un servidor. Al editar datos o cambiar idioma, se descarta el enlace anterior.
- Correo autorizado por el propietario y enlaces a las cuentas profesionales de OmegaOwl. El botón flotante de WhatsApp aparece solo cuando contacto o el pie son visibles. El número no se imprime como texto.
- Animaciones automáticas solicitadas por el propietario. El búho original de ojos dorados parpadea, sigue suavemente el puntero y aparece y se oculta entre sombras en un ciclo de 22 segundos. Comparte canvas con el átomo; toda la escena y las partículas usan un solo ciclo limitado a 30 fps, que se detiene cuando la portada deja de verse o la pestaña queda oculta. La escena de contacto muestra un búho pixelado que vuela, aterriza y busca alimento.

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

Sustituir el correo personal cuando el propietario tenga un correo profesional. El formulario de contacto sigue requiriendo que el visitante revise y envíe su mensaje desde WhatsApp.


## Animated showcases and social collection

The homepage presents two fictional-brand concepts directly in the page. Each has three animated scenes and manual scene controls. Playback stops outside the viewport, on background tabs, and while hovering or using scene controls. A compact play/pause control is available. No dialog or embedded website is needed. Standalone files in `demos/` remain as reference concepts.

The social design collection is a five-item horizontal carousel with scroll snapping, previous/next controls, a visible range counter and arrow-key support. It shows brand, educational, story, architecture and legal campaign artwork, with English and Spanish copy. The contact form continues to prepare a draft locally, without sending it.

Validation: checked automatic scene changes, manual scene selection, pause/resume, carousel movement, language switching, and layouts at desktop, 390 px and 320 px. JavaScript syntax and build checks pass.


The social carousel now uses an editorial direction with original generated photography stored in `assets/social-editorial-v1.webp` and `assets/social-architecture-v1.webp`. Live HTML text remains bilingual. Cards are original fictional brand concepts. Visual research included Holmes Studio's Making Paul identity and Behance editorial social campaigns; no source artwork was copied into the site.


Editorial visual references: [Making Paul, Holmes Studio](https://www.holmes-studio.com/projects/paul-hanegraaf) and [OFFGRID visual identity](https://www.behance.net/gallery/240840637/OFFGRID-Social-Media-Visual-Identity). These informed composition and typography only. Website photographs were generated as original fictional concept imagery; they do not depict actual clients or commissioned buildings. The two WebP assets total approximately 203 KB and load lazily in the carousel.

Studio polish: compact two-column services, direct hero shortcuts, category filters and a progress rail for the social gallery, photographic architecture scenes, and a bilingual native FAQ. Checked filter reset/navigation, service selection, accordion interaction, language switching and horizontal overflow at 320, 390, 768 px and desktop. No browser console errors observed during this pass.

Campaign gallery: three complete artwork cards on desktop, two on tablet and a swipeable preview on mobile. Artwork typography now scales with its own container. Each design opens a native accessible dialog with a bilingual creative brief, filtered previous/next browsing and a contact shortcut. Verified opening, filtered navigation, Escape/focus restoration, contact service selection, English/Spanish and overflow at 320/390 px and desktop. No new image payloads were added.

Elena campaign revision: replaced the burgundy type-only artwork with original generated stationery photography, a shorter bilingual headline and updated creative brief. The new 900x1125 WebP is about 120 KB and loads lazily. Checked desktop and 320 px dialog composition, Spanish/English copy, image loading and console errors.

Valenza social campaign revision: original generated architectural photograph, navy and gold palette, shorter bilingual headline and updated concept description. The 900x1125 WebP is about 94 KB and loads lazily. Checked desktop/320 px modal layouts, image loading, English/Spanish and console errors.
