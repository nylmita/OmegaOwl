# Portafolio de desarrollo web

Página estática de Trazora Web Studio con diseño oscuro, inglés por defecto, selector de español y Nutrivia como proyecto destacado. Los estilos actuales están en `studio.css`, `atom.css` y `refinements.css`.

Nutrivia se carga desde su URL pública en un iframe de vista previa al acercarse a la sección. Muestra la versión publicada en español y se vuelve a consultar al recargar el portafolio; no hay que volver a capturar manualmente cada mejora. La captura original aparece durante la carga y si JavaScript está desactivado. La integración depende de que Nutrivia siga permitiendo el contenido embebido. La vista se abre con un enlace en una pestaña propia para interactuar con el sitio.

Los servicios tienen enlaces que preseleccionan el tipo de proyecto en el formulario. El resumen descargado incluye ese servicio. La ilustración de interfaces y los iconos son SVG originales incluidos en la página. En móvil, el átomo se coloca completo bajo el contenido de la portada.

`visuals.js` dibuja las partículas y el átomo con perspectiva, oclusión y estelas. Usa un solo ciclo limitado a 30 fps, adapta la resolución y detiene el dibujo cuando la portada no es visible. No utiliza librerías gráficas externas.

La portada incluye URL canónica, metadatos de idioma, imagen para compartir, `robots.txt` y `sitemap.xml`. Esto prepara el sitio para descubrimiento e indexación; no confirma que Google ya lo haya indexado ni garantiza tráfico.

Por decisión del propietario, las animaciones comienzan automáticamente incluso con movimiento reducido, sin botón de pausa. Las partículas se suspenden cuando la pestaña no está visible. El átomo combina un núcleo nacarado y tres órbitas con electrones. El selector de idioma muestra banderas SVG de España y Estados Unidos. El formulario descarga un borrador local; no envía correos ni guarda datos en un servidor.

## Datos pendientes de personalizar

- Correo, WhatsApp y redes sociales.
- Proyectos adicionales y enlaces definitivos.

## Vista local

Desde esta carpeta ejecuta `npx serve .` y abre la URL indicada.

## Publicación

Verificar la cuenta con `npx wrangler whoami` y publicar con `npx wrangler deploy`.
