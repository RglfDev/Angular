Vamos a hacer movimientos de vuelta hacia la parte back

1. Definimos en el product.ts una variable de tipo string o undefined, en donde vmos a guardar posteriormente el nombre de cada producto.

2. En el html, definimos una variable de vuelta ((mouseover)) en la cual le vamos a asignar el tipo mouseover para que cuando se pase el raton por encima de cada celda, recoja cada nombre correspondiente. Por ultimo, en el titulo, asignamos la variable selectedProduct para que lo represente.

3. Tambien podemos asignarle un background a cada una de las filas por las que pase el raton

4. Vamos a realizar un formulario. Creamos un input y mediante el evento (input) asignamos a la variable selectedProduct el valor (tipo cualquiera(any)) del target.


ATENCION ->
  - Si hay corchetes [] ts -> HTML
  - Si hay parentesis () -> HTML -> ts


Manejo de datos en ambos sentidos o bidireccionales (two ways):

5. Para esto se usan tanto [] como (). Se suelen dar en formularios. Para esto necesitamos el modulo especifio "FormsModule". Para este modulo, necesitamos activar la propiedad standAlone.Si no activamos standalone, no funcionara:
      @Component({
        selector: 'app-product',
        standalone: true,
        imports: [CommonModule, FormsModule],
        templateUrl: './product.html',
        styleUrl: './product.css',
      })

      Para entender la bidireccionalidad, es necesario entender por que se abrevia con [(ngModel)]. Cuando hacemos el banana in a box, es un resultado simplificado de la siguiente linea:

      <input [ngModel]="newProduct.name" (ngModelChange)="newProduct.name = $event">

      la direccion hacia el html [ngModel] indica "Oye, este campo va a tratar los datos del nombre del nuevo producto. Es como el tipico "value" de los inputs.
      La direccion hacia el ts (ngModelChange) indica "Oye, en cuanto se vayan escvribiendo caracteres, los vas a ir escribiendo en la propiedad name del nuevo producto y los vas guardando directamente (como en react).

      Por eso, con [(ngModel)], simplificamos estas dos acciones en una consiuiendo ya el onjunto entero

6. Para el segundo imput que hemos creado, vamos a hacer un movimiento bidireccional, que conseguimos con la mezcla de [] y ().:
<!-- inputs que trabajan con los datos de la tabla anterior-->
 <div class="form-group">
    <input class="form-control"
    placeholder="Enter product name"
    (input)="selectedProduct=$any(event.target).value"/>

 </div>
 <div class="form-group">
    <input class="form-control"
    placeholder="Enter product name"
    [(ngModel)]="selectedProduct"/>

 </div>

 7.

  - Primero creamos un "obtenedor de productos, el cual los va a recibir por JSON, por lo que necesitamos un metodo para convertir a JSON (stringify)

  -  En el HTML, creamos un formulario y en cada input creamos una bidireccionalidad para ir guardando cada campo del producto en el new product. Cuando le demos al boton, se llama al boton submit que agrega el producto. y lo convierte a string. Por ultimo, en el titulo, se devuelve el valor del json como string.

  8. Reglas de validacion:
    - required
    - minLength
    - pattern

     <div class="text-dark m-2">
        <div>Model Data : {{jsonProduct}}</div>
        <div class="form-group">
            <label>Product Name</label>
            <input class="form-control"
            placeholder="Enter product name"
            required
            minlength="5"
            pattern=""
            [(ngModel)]="newProduct.name"/>
        </div>
        <button class="btn btn-primary mt-2">Create</button>
        
    </div>

    9. Styles usando validacion
    - ng-untouched ng-touched
    - ng-pristine ng-dirty
    - ng-valid ng-invalid

    Para manejar esto necesitamos manejar el css directamente, por lo que aplicaremos lso estilos conforme a los criterios de validacion.

    Despues, necesitamos confeccionar el mensaje de error, por lo que necesitamos acceder a ciertos datos para controlar los errores :
    - minlength.requiredLength : numero de caracteres en el minlength
    - minlength.actualLength: numero de caracteres introducidos por el usuario
    - pattern.requiredPattern: la plantilla del patter
    - pattern.actualValue: devuelve el contenido del elemento.

        <div class="text-dark m-2">
        <div>Model Data : {{jsonProduct}}</div>
        <div class="form-group">
            <label>Product Name</label>
            <input class="form-control"
            placeholder="Enter product name"
            required
            #name="ngModel"
            minlength="5"
            pattern=""
            [(ngModel)]="newProduct.name"/>
            <ul class="text-danger list-unstyled mt-1"*ngIf="name.invalid && name.dirty">
                <li *ngIf="name.errors?.['required']">Name is required.</li>
                <li *ngIf="name.errors?.['minlength']">Name must be at least 5 characters long.</li>
                <li *ngIf="name.errors?.['pattern']">Name contains invalid characters.</li>
        </div>
        <button class="btn btn-primary mt-2">Create</button>

        Necesitamos poner un identificador a cada input, para que se le puedan asignar validaciones, el cual va a ser ngModel. Le definimos tambien el minlength y el pattern (falta). Por ultimo, usamos la bidireccionalidad para meterle el name al objeto que va a formarse como json.
        Por ultimo, definimos una lista , la cual se va a mostrar (ngIf) cuando el nombre este vacio o sea invalido. Si se muestra, se mostrara el elemento de la lista de errores que coincida con el error. La lista de errores.

        El propio FormModule ya tiene una herramienta propia para la gestion de validaciones, solo habria que crear los errores de validacion.
        Ahora vamos a crear un sistema de errores global para que cualquier formulario de la app pueda implementarlo:
          
           getMessages(errs: ValidationErrors | null, name: string): string[] {
    let messages: string[] = [];
    for (let errorName in errs) {
      switch (errorName) {
        case "required":
          messages.push(`You must enter a ${name}`);
          break;
        case "minlength":
          messages.push(`A ${name} must be at least ${errs['minlength'].requiredLength} characters`);
          break;
        case "pattern":
          messages.push(`The ${name} contains ilegal characters`);
          break;
      }
    }
 
    return messages;
  }

  -  creamos el metodo de creacion de mensajes, el cual va a recibir errores de tipo ValidationErrors (propia del FormValidator) y el nombre del error. Devolvera una coleccion de strings.
  - Como siempre, creamos una coleccion de errores vacia
  - con un Foreach, reccorremos la coleccion de errores del parametro (err).
  - con un switch sobre la variable de iteracion ( sobre cada error de la coleccion parametrizada), vamos creando casos (definiendolos), para cada error posible que se pueda producir. En cada caso (si se entra en el), se añade un nuevo mensaje (push) a la coleccion de mensajes que hemos creado nosotros, añadiendole un texto con la variable "name".
  - Para finalizar, devolvemos todos los errores guardados en messages.
  - Hay propiedades predefinidas a las que podemos acceder, como por ejemplo, si accedemos a [minlength], mediante .requiredLength podemos sacar el valor que hemos definido como "minimo" en el input.

Necesitamos ahora recuperar los mensajes de validacion (antes solo los creabamos). Para ello, vamos a crear un metodo, el cual va a recibir por parametros el model (ngModel) o estado, y la "cosa" u objeto que lo va a utilizar (cualquier input o form).

---------------------------------------------------------------------------------------

Validacion de formularios::

HTML:<div class="text-dark m-2">
<div class="bg-info text-white mb-2 p-2">
    Model Data: {{jsonProduct}}
</div>
 
  <form novalidate #form="ngForm" (ngSubmit)="submitForm(form)"> //Duda bananna in a box
 
    <div
         class="bg-danger text-white p-2 mb-2"
         *ngIf="formSubmitted && form.invalid"
>
      There are problems with the form
</div>
 
    <div class="form-group">
<label>Product Name</label>
<input class="form-control"
             name="name"
             [(ngModel)]="newProduct.name"
             #name="ngModel"
             required
             minlength="5"
             pattern="^[A-Za-z ]+$" />
<ul class="text-danger list-unstyled mt-1"
          *ngIf="(formSubmitted || name.dirty) && name.invalid">
 
        <li *ngFor="let error of getValidationMessages(name)">{{error}}</li>
 

</ul>
</div>
 
    <div class="form-group">
<label>Category</label>
<input
             class="form-control"
             name="category"
             [(ngModel)]="newProduct.category" />
</div>
 
    <div class="form-group">
<label>Price</label>
<input
             class="form-control"
             name="price"
             [(ngModel)]="newProduct.price" />
</div>
 
    <button class="btn btn-primary" type="submit">
      Create
</button>
 
  </form>   
</div>

PRODUCT.TS

(metodos a utilizar):

getMessages(errs: ValidationErrors | null, name: string): string[] {
    let messages: string[] = [];
    for (let errorName in errs) {
      switch (errorName) {
        case "required":
          messages.push(`You must enter a ${name}`);
          break;
        case "minlength":
          messages.push(`A ${name} must be at least ${errs['minlength'].requiredLength} characters`);
          break;
        case "pattern":
          messages.push(`The ${name} contains ilegal characters`);
          break;
      }
    }
 
    return messages;
  }
 
  getValidationMessages(state: NgModel, thingName?: string) {
    let thing: string = state.path?.[0] ?? thingName;
    return this.getMessages(state.errors, thing);
  }
 
  formSubmitted: boolean = false;
 
  submitForm(form: NgForm) {
    this.formSubmitted = true;
    if (form.valid) {
      this.addProduct(this.newProduct);
      this.newProduct = new Product();
      form.resetForm();
      this.formSubmitted = false
    }
  }

  Funcionamiento:

  Lo primero será crear un formulario con inputs dentro. El formulario debera tener la propiedad noValidate y crear una variable llamada #form, donde alojaremos una directiva ngForm, que se encargara de realizar todas las acciones que normalmente hace un formulario (validaciones de campos, recogidad de datos...etc). Tambien creamos un evento hacia el ts con (ngSubmit) -> evento de submit, a traves del cual vamos a llamar al metodo de submiteo del ts, pasandole la variable del formulario que contiene tanto la informacion como los errores (form)

  <form novalidate #form="ngForm" (ngSubmit)="submitForm(form)">


  Pasamos con los inputs:

  <div class="form-group">
<label>Product Name</label>
<input class="form-control"
             name="name"
             [(ngModel)]="newProduct.name"
             #name="ngModel"
             required
             minlength="5"
             pattern="^[A-Za-z ]+$" />
<ul class="text-danger list-unstyled mt-1"
          *ngIf="(formSubmitted || name.dirty) && name.invalid">
 
        <li *ngFor="let error of getValidationMessages(name)">{{error}}</li> 

Fase 1: El punto de control (El HTML)En el formulario, nosotros las reglas de seguridad. Al escribir #name="ngModel", Angular crea un Vigilante (un objeto interno) que observa todo lo que pasa en ese cuadro de texto.

<input name="name" [(ngModel)]="newProduct.name" #name="ngModel" required minlength="5">

ngModel es una directiva (una clase de código preescrito por Angular) que pertenece al módulo FormsModule. Su función es actuar como un controlador para un elemento de formulario individual (un <input>, <select> o <textarea>).


1. ¿Qué es exactamente ngModel en profundidad?
Es un objeto de la clase NgModel. Cuando tú lo aplicas a un input, Angular instancia (crea) un objeto que se sitúa "encima" del elemento HTML. Este objeto tiene la capacidad de:

Leer el valor que el usuario escribe en el DOM.

Escribir valores desde tu lógica de TypeScript hacia el DOM.

Analizar el estado del elemento (si ha sido tocado, si es válido, si ha cambiado).

2. ¿Cómo funciona la asignación #name="ngModel"?
En Angular, las directivas pueden "exportarse". Los creadores de Angular definieron la directiva ngModel con una propiedad llamada exportAs: 'ngModel'.

Cuando tú escribes #name="ngModel", estás haciendo lo siguiente:

Creas una Variable de Referencia de Plantilla llamada #name.

Le dices a Angular: "No quiero que esta variable apunte al elemento HTML (el HTMLInputElement). Quiero que apunte a la instancia de la directiva ngModel que está controlando este input".

3. Las propiedades que gestiona
Una vez que tienes acceso a ngModel a través de esa variable (en tu caso #name), tienes acceso a un objeto con estas propiedades específicas:

value: El dato actual del input.

valid / invalid: Booleanos que resultan de ejecutar los validadores (como required o minlength).

dirty / pristine: Indican si el valor original ha sido modificado por el usuario.

touched / untouched: Indican si el usuario ha hecho foco y desenfoque (blur) en el elemento.

errors: Un objeto que contiene los detalles de por qué el campo es inválido (ej: { minlength: {requiredLength: 5, actualLength: 2} }).

4. ¿Por qué es necesaria?
El HTML por sí solo no sabe qué es un "error de validación" o si un campo está "sucio". El navegador solo sabe que hay texto. ngModel es la capa lógica que traduce las acciones del usuario en estados de datos que Angular puede entender y procesar.

Mientras el usuario escribe "Hola" (solo 4 letras), el Vigilante #name genera este Informe Técnico en la memoria de Angular:JavaScript// Informe técnico generado por Angular (objeto NgModel)

{
  value: "Hola",
  invalid: true,    // ¡Alarma encendida!
  dirty: true,      // El usuario ya lo tocó
  errors: {         // La "Lista Negra"
    minlength: { requiredLength: 5, actualLength: 4 }
  }
}

Fase 2: El viaje por los Métodos (TypeScript)Aquí es donde entran als tres funciones. Vamos a ver cómo interactúan con ese informe técnico.
1. La llamada desde el HTMLEn el HTML, el *ngFor llama constantemente al primer método:

*ngFor="let error of getValidationMessages(name)"

2. Primer Método: getValidationMessages(state, name)

getValidationMessages(state: NgModel, thingName?: string) {
    let thing: string = state.path?.[0] ?? thingName;
    return this.getMessages(state.errors, thing);
  }

Este es el Receptor.
 Recibe el informe del vigilante (al que llamas state).
 ¿Qué hace?:
  Mira el informe técnico y extrae la "Lista Negra" (state.errors).
  El viaje:
   En cuanto recibe el informe, dice: "Vale, el campo 'Name' tiene problemas. Se lo voy a pasar al Traductor".
   La acción: 
   Llama a this.getMessages(state.errors, "Name").

3. Segundo Método: getMessages(errs, name)

getMessages(errs: ValidationErrors | null, name: string): string[] {
    let messages: string[] = [];
    for (let errorName in errs) {
      switch (errorName) {
        case "required":
          messages.push(`You must enter a ${name}`);
          break;
        case "minlength":
          messages.push(`A ${name} must be at least ${errs['minlength'].requiredLength} characters`);
          break;
        case "pattern":
          messages.push(`The ${name} contains ilegal characters`);
          break;
      }
    }
 
    return messages;
  }


Este es el Traductor.
 Es el que convierte códigos aburridos en frases para humanos.
 ¿Qué hace?: 
 Recibe la lista errs (donde dice minlength: {...}) y el nombre "Name".
 El viaje:
 Crea una maleta vacía: 
 let messages = [].
 Empieza a revisar los errores con un switch.Al encontrar "minlength", busca dentro del error el número que faltaba y construye la frase: "A Name must be at least 5 characters".Mete esa frase en la maleta y la devuelve al HTML.
 Resultado: 
 El usuario ve el texto en rojo bajo el input.
 
 Fase 3: El Intento de Envío (submitForm)
 Cuando el usuario cree que ya terminó y pulsa el botón Create, llegamos al último método.
 
 4. Tercer Método: submitForm(form)Este es el Juez Final. 

formSubmitted: boolean = false;
 
  submitForm(form: NgForm) {
    this.formSubmitted = true;
    if (form.valid) {
      this.addProduct(this.newProduct);
      this.newProduct = new Product();
      form.resetForm();
      this.formSubmitted = false
    }
  }

 Recibe todo el formulario (NgForm).
 Línea 1: this.formSubmitted = true;
 Esto es como encender los focos del estadio. Al cambiar esta variable a true, el HTML permite que se vean todos los mensajes de error, incluso de los campos que el usuario ni siquiera llegó a tocar.
 Línea 2: if (form.valid)
 El juez pregunta: "¿Todos los vigilantes están en verde?".Si la respuesta es NO: El método termina aquí. Los datos no viajan a ningún lado y el usuario debe corregir los errores.Línea 3: El éxito (Si es valid)this.addProduct(...):
  Los datos finalmente "despegan" hacia la base de datos.form.resetForm():
   Se borra todo.
    Los vigilantes tiran sus informes de errores a la basura y el formulario vuelve a estar limpio (como si nadie lo hubiera tocado).
    

Resumen del flujo de datos completoUsuario escribe $\rightarrow$ 
El sensor minlength detecta fallo.
Angular actualiza el objeto #name $\rightarrow$ 
Crea la propiedad errors.getValidationMessages toma ese objeto y lo envía a procesar.getMessages lee el error y redacta la frase en español/inglés.
El HTML muestra la frase gracias al *ngFor.submitForm espera el clic final para decidir si limpia todo y guarda, o si detiene el proceso.



-------------------------------------------------------------------------------------------------------------------------
Validaciones globales:


Vamos a implementar ahora un listado arriba del formulario con todos los errores ue se produzcan. Ademas de tener las validaciones por campo, vamos a tener el listado global tambien.

1. Creamos un metodo ngForm (getFormValidationMessages(from:NgForm:string)):

getFormValidationMessages(form: NgForm,): string[] {
    let messages: string[] = [];
    Object.keys(form.controls).forEach(key => {
      this.getMessages(form.controls[key].errors, key).forEach(m => messages.push(m));
    })
      return messages;
  }

  este metodo va a recibir un formulario y va a devolver una coleccion de errores (string). Preparamos una lista vacia de mensajes. Hacemos un foreach de las claves de los errores del formulario, en los cuales,si hay errores, los vamos a ir incluyendo en la lista de mensajes. Por ultimo la retornamos ( la lista).

  Despues, en el HTML simplemente habria que renderizar el listado de errores de la siguiente manera:

  form novalidate #form="ngForm" (ngSubmit)="submitForm(form)">
 
    <div
         class="bg-danger text-white p-2 mb-2"
         *ngIf="formSubmitted && form.invalid"
>
      There are problems with the form
      <ul>
        <li *ngFor="let error of getFormValidationMessages(form)">{{error}}</li>
      </ul>
</div>

Con ngFor, pasamos el formulario al getFormValidationErrors para que nos vaya devolviendo los errores en la variable errors. Si los hay, pintara un listado con los errores.


Por ultimo falta deshabilitar el boton mientras que haya errores. Para ello:

   <button class="btn btn-primary" type="submit"
    [disabled]="formSubmitted && form.invalid"
    [class.btn-secondary]="formSubmitted && form.invalid">
      Create
</button>

  - Dependiendo de si el formulario es invalido y ha sido submiteado, se deshabilitara el boton y cambiara el color.
  - IMPORTANTE: esto se hace despues de la accion submit, para que primero se pueda comprobar la validacion de campos.