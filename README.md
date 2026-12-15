# Portafolio de desarrollo web

Página estática de Trazora Web Studio con diseño oscuro, inglés por defecto, selector de español y Nutrivia como proyecto destacado. Los estilos actuales están en `studio.css`, `atom.css` y `refinements.css`.

Nutrivia se carga desde su URL pública en un iframe de vista previa al acercarse a la sección. Muestra la versión publicada en español y se vuelve a consultar al recargar el portafolio; no hay que volver a capturar manualmente cada mejora. La captura original aparece durante la carga y si JavaScript está desactivado. La integración depende de que Nutrivia siga permitiendo el contenido embebido. La vista se abre con un enlace en una pestaña propia para interactuar con el sitio.

Los servicios tienen enlaces que preseleccionan el tipo de proyecto en el formulario. El resumen descargado incluye ese servicio. La sección de servicios usa texto sin la ilustración de pantallas descartada. Nutrivia se presenta con texto y vista de la web en dos columnas, con formas orgánicas animadas detrás; el movimiento se pausa fuera de pantalla. En móvil, el proyecto se apila y el átomo se coloca completo bajo el contenido de la portada.

El pie incluye enlaces directos al correo y al Instagram personales autorizados por el propietario, GitHub y WhatsApp, con sus nombres debajo de los iconos. El bloque de contacto destaca solo el correo en un tamaño mayor. WhatsApp también tiene un botón flotante con solo el logo que aparece mientras contacto o el pie son visibles; el número no aparece como texto visible. No requiere plugins externos ni trackers. El formulario sigue descargando un resumen local, mientras que el correo y WhatsApp abren sus aplicaciones para conversar.

`visuals.js` dibuja las partículas y el átomo con perspectiva, oclusión y estelas. Usa un solo ciclo limitado a 30 fps, adapta la resolución y detiene el dibujo cuando la portada no es visible. No utiliza librerías gráficas externas.

La portada incluye URL canónica, metadatos de idioma, imagen para compartir, `robots.txt` y `sitemap.xml`. Esto prepara el sitio para descubrimiento e indexación; no confirma que Google ya lo haya indexado ni garantiza tráfico.

Por decisión del propietario, las animaciones comienzan automáticamente incluso con movimiento reducido, sin botón de pausa. Las partículas se suspenden cuando la pestaña no está visible. El átomo combina un núcleo nacarado y tres órbitas con electrones. El selector de idioma muestra banderas SVG de España y Estados Unidos. El formulario descarga un borrador local; no envía correos ni guarda datos en un servidor.

## Datos pendientes de personalizar

- Sustituir los contactos personales por los profesionales cuando estén disponibles.
- Proyectos adicionales y enlaces definitivos.

## Vista local

Desde esta carpeta ejecuta `npx serve .` y abre la URL indicada.

## Publicación

Verificar la cuenta con `npx wrangler whoami` y publicar con `npx wrangler deploy`.
