# Ascensores de Valparaíso — Versión 10

Aplicación web/PWA educativa e independiente, con catálogo de **30 ascensores históricos** de Valparaíso. Se mantiene el mapa, las rutas peatonales, favoritos, la interfaz en cinco idiomas y el diseño adaptado a celulares. No está afiliada a la municipalidad ni a Ascenval. Los estados de funcionamiento no son datos en tiempo real.

## Novedades de esta versión (29 de noviembre de 2026)

1. **Fotografías:** mientras una foto se descarga se muestra **«Cargando imagen…»** con una animación, tanto en tarjetas como en la galería. Solo cuando no existe una fotografía o fallan las alternativas aparece la imagen de respaldo «No hay imagen disponible». Las imágenes incluidas localmente dentro de `media/photos/` funcionan sin consultar a páginas externas; las de Wikimedia Commons requieren Internet. Se conservan las fotos históricas corregidas de versiones anteriores.
2. **Formulario:** está cargado el endpoint proporcionado `https://formspree.io/f/maeegnqo` en `config.js`. Se muestra un motivo más concreto si Formspree rechaza un envío y **no se borra el comentario tras un error**.
3. **Plan B:** botón **«Enviar por correo (alternativa)»** que abre el programa de correo del visitante con el mensaje preparado. Debes escribir tu correo real en `SUPPORT_EMAIL` dentro de `config.js` si quieres que aparezca automáticamente como destinatario. También se mantiene **«Copiar texto»**.
4. **Historias:** los **30 ascensores** cuentan con la sección **«Su historia»** y fuentes documentales, en `histories.js`. La ficha de **Las Cañas** incluye el accidente del 24 de junio de 1980 y la demolición posterior sin repetir detalles no corroborados del relato aportado. Los relatos ampliados están en español; el resto de la interfaz conserva las traducciones al inglés, portugués, alemán e italiano.
5. **Caché PWA:** versión `v10`, para reducir problemas de archivos antiguos tras publicar cambios.

## Ponerla en funcionamiento en VS Code

1. Descomprime el ZIP.
2. En Visual Studio Code elige **Archivo → Abrir carpeta** y abre `ascensores-valparaiso`.
3. Abre `index.html` y pulsa **Open with Live Server**.
4. Revisa las fichas de Concepción y Las Cañas, la carga de fotos y la sección **Más → Ayuda y comentarios**.

Otra opción: desde una terminal abierta dentro de esa carpeta ejecuta `python -m http.server 8000` y abre `http://localhost:8000`.

**No abras `index.html` con doble clic usando `file://`**: los módulos JavaScript y algunas funciones no operan en ese modo.

## Publicar una actualización en Netlify

1. Conserva tu versión anterior como respaldo.
2. Descomprime esta versión 10.
3. En Netlify abre tu proyecto → **Deploys** y sube **la carpeta `ascensores-valparaiso` completa** que contiene `index.html`.
4. Cuando el despliegue esté publicado, abre su enlace HTTPS.
5. En Chrome Windows presiona **Ctrl + Shift + R**. En una PWA instalada en celular, cierra completamente y vuelve a abrir. Si aún aparece la versión antigua, revisa o elimina el Service Worker anterior antes de recargar.

## Configurar avisos y el plan B

Lee **`CONFIGURAR_CORREO.md`**. La URL `FORM_ENDPOINT` ya está colocada, pero eso no confirma que el formulario exista en tu cuenta ni que los avisos lleguen por correo. Abre Formspree, verifica el ID y el correo de destino, y envía una prueba **desde la web publicada**, comprobando el envío en el panel y en tu bandeja de entrada.

Para el botón **«Enviar por correo»**, deja `SUPPORT_EMAIL` con tu dirección real. Con valor vacío se abre un borrador sin destinatario; el visitante tendría que completarlo. Abrir una aplicación de correo **no significa que el usuario haya enviado el mensaje**.

## Historias y fuentes

Lee **`FUENTES_HISTORICAS_V10.md`**. Los relatos se basan principalmente en la investigación histórica de Castillo y Vila publicada en Revista 180 (SciELO), las fichas de Ascenval y el archivo Ascensores de Valparaíso. Cada historia tiene referencias en su propia ficha. Los detalles dramáticos no contrastados del ejemplo de Las Cañas no se presentan como hechos.

## Fotos y derechos de autor

Las fotografías externas se obtienen de Wikimedia Commons, y el ZIP incluye imágenes históricas guardadas en `media/photos/`. Las fotografías locales aportadas a partir de capturas previas deben tener sus créditos y permisos revisados antes de redistribuir públicamente. Algunas imágenes muestran el emplazamiento o vestigios en lugar del ascensor original. `REFERENCIAS_VISUALES_V9.md` documenta las referencias que ya existían.

## Mapas y rutas

Se usa Leaflet/OpenStreetMap para el mapa y un servidor público de Valhalla para solicitar rutas peatonales. No se inventan líneas rectas cuando falla el servicio; se ofrece Google Maps como alternativa. Los accesos y las coordenadas requieren verificación en terreno antes de utilizarlos para una navegación definitiva. El GPS requiere HTTPS o `localhost`.

## Pruebas

Ejecuta `npm test` con Node.js para validar el catálogo, las 30 historias, los estados, fotos y configuración. Se ha probado también la interfaz en un navegador simulado, con respuestas **ficticias de Formspree 200 y 422**: se confirmó la conservación del mensaje tras el error y el reinicio del formulario tras el éxito simulado. **No se enviaron correos reales** ni se verificó un recibo efectivo en la cuenta de Formspree. El servicio real debe probarse después de la publicación.

## Archivos importantes

- `index.html`, `styles.css`, `app.js`: interfaz y funcionamiento.
- `data.js`: catálogo y estados de referencia de los 30 ascensores.
- `histories.js`: narraciones y referencias históricas.
- `photos.js`, `media/photos/`: fotos, galerías y respaldos.
- `config.js`: endpoint de Formspree y correo del plan B.
- `CONFIGURAR_CORREO.md`: guía detallada de envío y diagnóstico.
- `FUENTES_HISTORICAS_V10.md`: bibliografía y criterios editoriales.
- `sw.js`: caché de la PWA.
- `tests/`: pruebas automatizadas.
