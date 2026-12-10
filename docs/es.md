# Viber

Envíe notificaciones y mensajes de escenas de Gladys mediante un bot de Viber (servicio en la nube, solo envío).

## Instalación

1. En Gladys, abra **Integraciones** y después la tienda de integraciones externas.
2. Busque **Viber** y haga clic en **Instalar**.
3. Espere a que el contenedor arranque: la integración aparece en la lista.

## Configuración

1. Cree una cuenta de bot en el [panel de administración de Viber](https://partners.viber.com/account/create-bot-account) y copie su **token de autenticación**.
2. En la pestaña **Configuración**, pegue el token en **Token del bot**, cambie si quiere el **Nombre del remitente** y guarde.
3. Haga clic en **Probar la conexión**: se muestran el nombre del bot y su número de suscriptores.
4. En **Mi cuenta**, introduzca su **ID de usuario de Viber** (el que Viber asigna a su cuenta para este bot). Antes debe haberse suscrito al bot en Viber: un bot solo puede escribir a sus suscriptores.

La integración solo envía mensajes: no recibe lo que usted escribe al bot.

## Uso

Una vez indicado su ID, Gladys le envía sus notificaciones y las respuestas del chat por Viber.

## Escenas y paneles

- **Acción de escena «Enviar un mensaje de Viber»**: envía un texto a un ID de usuario de Viber. Salidas: `sent` y `message_token`. Las variables de la escena se pueden usar en el mensaje.
- **Disparadores de escena**: ninguno, la integración no recibe mensajes.
- **Widget «Bot de Viber»**: estado de la conexión, nombre del bot y número de suscriptores.

## Ayuda

¿Una pregunta o un problema? Pregunte en el [foro de la comunidad Gladys](https://community.gladysassistant.com) o abra una issue en el [repositorio de GitHub](https://github.com/gboulvin/gladys-viber/issues).
