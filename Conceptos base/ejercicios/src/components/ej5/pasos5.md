temporizador interactivo

Lo primero sera generar una interfaz, en la cual creamos una tarjeta donde vamos a crear un formulario de registro.
    - En el formulario creamos un input para el nombre, con campos de validacion (required), junto con una plantilla #name que apuntara al ngModel, para meter todos los datos de este input.
    - Para tener un objeto de usuaro, lo creamos en el ts con nombre, email y edad.
    - Por ultimo, rellenamos el name con el campo correspondiente del usuario y el ngModel tambien (hablamos de los campos del input).
    - Generamos el mensaje de error con un *ngIf, el cual se mostrara cuando el campo sea invalido o haya sido tocado.
    - Repetimos estos inputs para el resto de propiedades de usuario.

Por ultimo, generamos en la interfaz un alert en donde vamos a plasmar todos los datos obtenidos del formulario, el cual solo se va a mostrar cuando se le de a submit (La variable enviado del ts).

Ahora creamos un metodo en el ts para enviar el formulario y cambiar el estado de la variable (enviado).

Por ultimo, creamos los botones con la llamada a su correspondiente metodo de submiteo o reseteo, y ya estaria .


