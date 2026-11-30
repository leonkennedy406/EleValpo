# Correo y Formspree — Ascensores de Valparaíso, versión 10

La versión 10 **ya trae configurado** el enlace indicado por el dueño del proyecto:

```js
export const FORM_ENDPOINT = 'https://formspree.io/f/maeegnqo';
export const SUPPORT_EMAIL = '';
```

- `FORM_ENDPOINT` es la dirección pública a la que se envía el formulario mediante `fetch`.
- `SUPPORT_EMAIL` es el **correo real donde deseas recibir mensajes por el plan B**. Este dato no se puede deducir de la URL de Formspree. Debes poner tu dirección, por ejemplo:

```js
export const SUPPORT_EMAIL = 'tucorreo@ejemplo.com';
```

Usa tu dirección real, no el ejemplo. Una vez publicado, el destinatario del plan B es visible en el código web. Puedes usar una cuenta exclusiva para este proyecto.

## Comprueba que Formspree funciona

1. Entra a https://formspree.io/ e inicia sesión con la cuenta que administra el formulario `maeegnqo`.
2. Abre el formulario y comprueba que ese ID corresponde a **Comentarios Ascensores** y que está habilitado.
3. Revisa el correo de destino y las **notificaciones por correo electrónico** en las opciones de Formspree.
4. Publica esta versión en Netlify con HTTPS, abre el sitio real desde un navegador y entra a **Más → Ayuda y comentarios**.
5. Rellena tu nombre (opcional), un correo válido, motivo, ascensor (opcional), valoración y comentario. Pulsa **Enviar comentario**.
6. Si ves «Formspree recibió tu comentario», revisa también el **panel de envíos de Formspree** y tu bandeja de entrada (incluido spam). La confirmación HTTP no garantiza que la notificación haya llegado a tu correo.

No es necesario hacer pruebas desde `file://`: Formspree puede rechazar páginas abiertas directamente desde archivos locales, debido a la ausencia de cabeceras de origen/referer. Live Server o Netlify son opciones más adecuadas.

## Plan B: «Enviar por correo (alternativa)»

Este botón está **siempre disponible** en el formulario y conserva nombre, correo, motivo, ascensor, valoración y mensaje.

- Con `SUPPORT_EMAIL` configurado, intenta abrir Gmail, Outlook o la app de correo predeterminada con el destinatario, asunto y cuerpo preparados.
- Sin `SUPPORT_EMAIL`, abre un borrador **sin destinatario**. En ese caso el visitante deberá escribir la dirección de correo antes de poder enviarlo. Para que lleguen avisos sin intervención, configura esa línea.
- **Abrir el borrador no significa enviarlo**: el visitante debe revisar y pulsar «Enviar» en su programa de correo. Si el equipo no tiene aplicación de correo configurada, puede que no se abra ninguna.
- Como tercera posibilidad está el botón **Copiar texto**.

## Si Formspree muestra un error

- **404:** ID incorrecto o formulario inexistente. Comprueba `maeegnqo` en el panel.
- **401 / 403:** acceso denegado, formulario suspendido, dominios u otra restricción. Revisa los ajustes del formulario.
- **422:** algún campo fue rechazado (correo inválido, requisitos de Formspree, etc.). Lee el mensaje de error en la aplicación.
- **429:** alcanzaste un límite de solicitudes. Puedes usar el correo alternativo.
- **Error de red / tiempo agotado:** revisa conexión, cortafuegos y bloqueadores de contenido; vuelve a intentar o usa el correo.

Si falla el envío HTTP, el formulario **no borra tu texto**, para permitir un nuevo intento.

## Cómo actualizar Netlify

1. Descomprime el ZIP de la versión 10.
2. Abre el proyecto Netlify → **Deploys** y sube la carpeta `ascensores-valparaiso` completa (la carpeta que contiene `index.html`).
3. Después de publicado, recarga con **Ctrl + Shift + R** en Windows. Si la PWA está instalada en el celular, ciérrala y vuelve a abrirla; la caché ahora usa la versión `v10`.

### Privacidad

El visitante proporciona voluntariamente su nombre y correo. Formspree procesa los datos enviados; el plan B usa la aplicación de correo del usuario. Antes de distribuir la web al público, publica una política de privacidad acorde al tratamiento de datos y consulta los límites y condiciones vigentes de Formspree.

**Nota sobre pruebas:** la aplicación se probó con respuestas HTTP simuladas de Formspree (`200` y `422`). No se envió ningún correo real ni se verificó el acceso al panel de ese formulario.

**Documentación de Formspree:** https://help.formspree.io/articles/building-your-form/submit-forms-with-javascript-ajax/
