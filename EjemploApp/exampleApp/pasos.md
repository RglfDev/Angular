Pasos previos:

Incluimos el bootstrap en angular.json:
"styles": [
  "node_modules/bootstrap/dist/css/bootstrap.min.css",
  "src/styles.css"
],

tambien incluimos lo siguiente en el tsconfig.json:
"module": "esnext",
    "moduleResolution": "node",


Estructura de carpetas:
dentro de src/app creamos:
    - model
    - messages
    - core

Dentro de model creamos el archivo product.model.ts con el siguiente contenido:

export class Product {
 
constructor(
    public id?:number,
    public name?: string,
    public category?: string,
    public price?: number)
    {}
}

Creamos ahora el static.datasource.ts con el siguiente contenido (los datos):

import { Injectable } from "@angular/core";
import { Product } from "./product.model";

@Injectable({
  providedIn:'root'
})
export class StaticDataSource {
private data: Product[];
 
constructor() {
        this.data = new Array<Product>(
            new Product(1, "Kayak", "Watersports", 275),
            new Product(2, "Lifejacket", "Watersports", 48.95),
            new Product(3, "Soccer Ball", "Soccer", 19.50),
            new Product(4, "Corner Flags", "Soccer", 34.95),
            new Product(5, "Thinking Cap", "Chess", 16));
}
 
getData(): Product[] {
return this.data;
}
}

el injectable es para que se pueda inyectar en otros componentes, servicios, etc. (como esta definido en 'root' se puede inyectar en cualquier parte de la aplicacion)


Creamos en model tambien un repositorio llamado repository.model.ts con el siguiente contenido:

import { Injectable } from "@angular/core";
import { Product } from "./product.model";
import { StaticDataSource } from "./static.datasource";

@Injectable({
  providedIn: 'root'
})
export class Model {
  private products: Product[];
  private locator = (p: Product, id: number) => p.id == id;
 
  constructor(private dataSource: StaticDataSource) {
    this.products = new Array<Product>();
    this.dataSource.getData().forEach(p => this.products.push(p));
  }
 
  getProducts(): Product[] {
    return this.products;
  }
 
  getProduct(id: number): Product | undefined {
    return this.products.find(p => this.locator(p, id));
  }
  saveProduct(product: any) {
    if (product.id == 0 || product.id == null) {
      product.id = this.generateID();
      this.products.push(product);
    } else {
      let index = this.products
        .findIndex(p => this.locator(p, product.id));
      this.products.splice(index, 1, product);
    }
  }
 
  deleteProduct(id: number) {
    let index = this.products.findIndex(p => this.locator(p, id));
    if (index > -1) {
      this.products.splice(index, 1);
    }
  }
 
  private generateID(): number {
    let candidate = 100;
    while (this.getProduct(candidate) != null) {
      candidate++;
    }
    return candidate;
  }
}

Esta clase recibe los datos del modelo inyectado y trabaja con los metodos crud para trabajar con estos datos. Esta clase tambien sera inyectable hacia otras


En appConfig.ts agregamos el Model y el StaticDataSource a los providers para que puedan ser inyectados en otras partes de la aplicacion:
export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes), 
    Model, StaticDataSource
  ]
};

Ahora generamos un service llamado shared.state.service.ts el cual se va a encargar de averiguar el estado en el que nos encontramos (edicion o creacion) a traves del id ( lo de siempre). De momento va a contener lo siguiente:

- Un enumerado con amodos estados: edit y create
- Un metodo para establecer el estado actual, con el modo y el id( puede ser nulo para new)
- El injectable para que pueda ser inyectado en otras partes de la aplicacion

export enum MODES{
    CREATE,EDIT
}

export interface StateUpdate{
    id?: number;
    mode: MODES;
}

@Injectable({
    providedIn: 'root'
})


creamos ahora la clase SharedStateService con el siguiente contenido:
* una variable modeValue para almacenar el estado actual
una variable idValue para almacenar el id del producto que se esta editando (puede ser nulo para new)

una variable changes del tipo Observable<StateUpdate> para emitir los cambios de estado a los componentes que esten suscritos

¿Que es Observable? Es una clase que forma parte de la libreria RxJS y se utiliza para manejar eventos asincronos. Permite a los componentes suscribirse a los cambios de estado y reaccionar en consecuencia.

¿Que es un Subject? es una variante de los observables(un tipo especifico de observable) que permite emitir valores a los suscriptores. Es una especie de puente entre el emisor y el receptor de eventos. A diferencia del observable, que solo observa los eventos, subject, observa y emite eventos. Es decir, un subject puede ser tanto un observable como un observer. Esto lo hace ideal para casos como el nuestro, donde queremos emitir cambios de estado a los componentes que estan suscritos.

la diferencia de estos con las promesas es que puede trabajar con colecciones de datos, mietras que el observable solo trabaja con un solo valor. Ademas, el observable es cancelable, lo que significa que se puede cancelar la suscripcion a un observable en cualquier momento, mientras que las promesas no son cancelables.

export interface StateUpdate{
    id?: number;
    mode: MODES;
}

@Injectable({
    providedIn: 'root'
})

export class SharedStateService {
    private modeValue: MODES = MODES.EDIT;
    private idValue?: number = 0;

    constructor(){
        this.changes = new Subject<StateUpdate>();
    }

    changes: Observable <StateUpdate>;

    Con este servidio, lo que conseguimos es que el servicio sea el UNICO que pueda cambiar del estado new a edit y viceversa con el id, de tal manera que los componentes no manejas esto, se maneja solo desde aqui ya que asi evitamos errores.

    Creamos ahora el metodo UPDATE, el cual va a recibir tanto el modo como el id de fuera, y va a actualizar las variables internas del servicio y va a emitir el cambio a traves del subject para que los componentes que esten suscritos puedan reaccionar al cambio de estado. ES IMPORTANTE QUE ESTE METODO SEA EL UNICO QUE CAMBIE EL ESTADO, para evitar errores y mantener la consistencia del estado en toda la aplicacion. Tambien this.changes hay que certificarlo cono Subject<StateUpdate> para poder emitir los cambios.

    update(mode:MODES, id?: number){
        this.modeValue = mode;
        this.idValue = id;
        (this.changes as Subject<StateUpdate>).next({mode: this.modeValue, id: this.idValue});
    }
 Con esto ya quedaria finalizado el servicio.


 Ahora creamos una carpeta table donde vamos a crear el componente con el siguiente contenido:

  - Vamos a inyectar en el constructor tanto el modelo como el servicio de estado compartido para poder acceder a los datos y al estado actual de la aplicacion, y ahora nos vamos a crear los metodos que van a recuperar los datos desde el modelo y van a permitirnos acceder a ellos desde la plantilla html del componente. En este caso, vamos a crear un metodo getProduct que va a recibir un id y va a devolver el producto correspondiente al id recibido, utilizando el metodo getProduct del modelo.

   getProduct(id: number) : Product | undefined{
    return this.model.getProduct(id);
  }

  getProducts(): Product[] {
    return this.model.getProducts();
  }

  deleteProduct(id: number){
    this.model.deleteProduct(id);
    this.state.update(0);

  }
  createProduct(){
    this.state.update(MODES.CREATE);
  }

  editProduct(id?: number){
    this.state.update(MODES.EDIT, id);
  }


  tenemos metodos para coger un producto, todos los productos, borrar un producto y cambiar el modo para cuando se crea o se edita. Todos estos metodos reciben los datos del dataSource a traves del model.


  Creamos ahora directamente el html del componente, el cual va a mostrar una tabla con los productos y va a tener botones para editar y borrar cada producto, y un boton para crear un nuevo producto. En el html, vamos a utilizar la directiva *ngFor para iterar sobre los productos y mostrar sus datos en la tabla, y vamos a utilizar los metodos que hemos creado en el componente para manejar los eventos de los botones.

  <tableclass="table table-smtable-bordered table-striped">
  <thead>
    <tr>
      <th>ID</th>
      <th>Name</th>
      <th>Category</th>
      <th>Price</th>
      <th></th>
    </tr>
  </thead>
  <tbody>
    <tr*ngFor="let item of getProducts()">
      <td>{{item.id}}</td>
      <td>{{item.name}}</td>
      <td>{{item.category}}</td>
      <td>{{item.price | currency:"USD" }}</td>
      <td class="text-center">
        <button class="btn btn-dangerbtn-sm m-1"
                (click)="deleteProduct(item.id)">
          Delete
        </button>
        <button class="btn btn-warningbtn-sm" (click)="editProduct(item.id)">
          Edit
        </button>
      </td>
</tr>
</tbody>
</table>
<button class="btn btn-primary mt-1" (click)="createProduct()">
Create New Product
</button>

Ahora vamos a crear un servicio de mensajes (messaje.ts) para mostrar los errores al usuario. Para ello creamos el archivo message.model.ts dentro de la carpeta messages con el siguiente contenido:

Creamos un modelo para el mensaje donde inicializamos el constructor con un texto y un error en falso.
 
export class Message {
  constructor(public text: string, public error: boolean = false) { }
 
}

Tambien creamos servicio Message.ts el cual va a recurepar los mensajes lanzados con el replaySubject, o lanzarlos con el reportMessage

@Injectable({
  providedIn: 'root',
})
export class MessageService {
  messages: Observable<Message> = new ReplaySubject<Message>(1);

  reportMessage(msg:Message){
    (this.messages as Subject<Message>).next(msg);
  }


}


Ahora en el componente, creamos una variable mensaje para almacenar el mensaje actual, y en el constructor del componente, nos suscribimos al servicio de mensajes para recibir los mensajes que se lancen desde cualquier parte de la aplicacion y almacenarlos en la variable mensaje para mostrarlos en la plantilla html del componente.

@Component({
  selector: 'app-message.component',
  imports: [],
  templateUrl: './message.component.html',
  styleUrl: './message.component.css',
})
export class MessageComponent {

  lastMessage?: Message;

constructor(private messageService: MessageService){
        messageService.messages.subscribe((msg: Message | undefined) => this.lastMessage)
    }

}

Pasamos ahora a definir el html del componente de los mensajes

con un ngIf, si hay mensaje, lo mostramos de una manera u otra definiendo el color de fondo dependiendo de si es un error o no, y mostrando el texto del mensaje.

<div *ngIf="lastMessage" class="bg-info text-white p-2 text-center"
     [ngClass]="{'bg-danger': lastMessage.error}">
    <h4>{{lastMessage.text}}</h4>
</div>


Vamos a crear un componente formulario para crear y editar productos, el cual va a tener un formulario con los campos del producto y un boton para guardar los cambios. En el componente, vamos a inyectar el modelo para acceder a los datos, el servicio de estado compartido para saber si estamos en modo de edicion o creacion, y el servicio de mensajes para mostrar los mensajes al usuario. En el constructor del componente, nos vamos a suscribir al servicio de estado compartido para recibir los cambios de estado y actualizar el formulario en consecuencia.

para ello, inyectamos en el constructor el modelo, el servicio de estado compartido y el servicio de mensajes, y nos suscribimos al servicio de estado compartido para recibir los cambios de estado y actualizar el formulario en consecuencia.

export class FormComponent
 {

  editing:boolean = false;
  product: Product = new Product();

  constructor(private model: Model, private state: SharedStateService, private messageService : MessageService){
  }

  handleStateChange(newState: StateUpdate) {
    this.editing = newState.mode === MODES.EDIT;
    if (this.editing && newState.id) {
      const found = this.model.getProduct(newState.id);
      if (found) {
        Object.assign(this.product, found);
        this.messageService.reportMessage(
          new Message(`Editing product with ID: ${this.product.name}`),
        );
      } else {
        this.product = new Product();
        this.editing = false;
        this.messageService.reportMessage(
          new Message(`Product with ID ${newState.id} not found. Creating new product.`),
        );
      }
      Object.assign(this.product, this.model.getProduct(newState.id) ?? new Product());
      this.messageService.reportMessage(
        new Message(`Editing product with ID: ${this.product.name}`),
      );
    } else {
      this.product = new Product();
      this.messageService.reportMessage(new Message('Creating new product'));
    }
  }

  el metodo handleStateChange se encarga de actualizar el estado del formulario dependiendo del modo en el que nos encontremos (edicion o creacion) y del id del producto que se esta editando. Si estamos en modo de edicion, se asigna el producto correspondiente al id recibido al formulario, y si estamos en modo de creacion, se asigna un nuevo producto al formulario.

Por ultimo, en cada caso, se lanza un mensaje  de edicion o creacion correspondiente para informar al usuario de lo que esta ocurriendo. Es importante destacar que el metodo handleStateChange es el unico que cambia el estado del formulario, para evitar errores y mantener la consistencia del estado en toda la aplicacion.

Por ultimo, creamos el mettodo submitForm, el cual se va a encargar de guardar los cambios realizados en el formulario, ya sea creando un nuevo producto o editando uno existente, dependiendo del modo en el que nos encontremos. Para ello, se utiliza el metodo saveProduct del modelo para guardar los cambios, y se lanza un mensaje correspondiente para informar al usuario de lo que ha ocurrido.
Tambien, es capaz de validar el formulario, ya que el tipo ngForm tiene esa propiedad. Si es valido, realiza el guardado a trabas del metodo del modelo. Si no, lanza un mensaje de error.

submitForm(form:NgForm){
    if(form.valid){
      this.model.saveProduct(this.product);
      this.product = new Product();
      form.resetForm();
      this.messageService.reportMessage(new Message('Product saved successfully'));
    } else {
      console.log('Form is invalid. Please correct the errors.');
      this.messageService.reportMessage(new Message('Form is invalid. Please correct the errors.', true));
    }
  }


  creamos ahora el html del formulario, se explicara en el .md

  <form #form="ngForm" (ngSubmit)="submit(form)" (reset)="form.resetForm()">
    <div class="form-group">
        <label for="name">Name</label>
        <input
        type="text"
        name="name"
        class="form-control"
        [(ngModel)]="product.name"
        required
        />
    </div>

     <div class="form-group">
        <label for="price">Price</label>
        <input
        type="text"
        name="price"
        class="form-control"
        [(ngModel)]="product.price"
        pattern="^[0-9]\.]+$"
        required
        />
    </div>
    <div class="mt-2">
    <button type="submit"
     class="btn btn-primary"
     [ngClass]="editing ? 'btn-warning' : 'btn-primary'"
     [disabled]="form.invalid">
        {{editing ? "Save" : "Create"}}
    </button>

    <button type="reset" class="btn btn-secondary m-1">Cancel</button>
    </div>


    Ahora vamos a configurar el componente padre, ue va a contener todos los hijos que hemos creado. Es el app.ts


    Simplemente, en el ts importamos todos los componentes y los añadimos a los imports del componente, y en el html, añadimos las etiquetas de cada componente para que se muestren en la aplicacion.

    

<app-message></app-message>
<div class="row p-2">
  <div class="col-8 p-2">
    <app-table></app-table>
  </div>
  <div class="col-4 p-2">
    <app-form></app-form>
  </div>
</div>



---------------------------
Formularios Reactivos:

Trabajan con FormGroup, FormControl y FormArray y se se conectan mediante Observables(valueChanges, statusChanges)

Para trabajar con formularios reactivos, lo primero que tenemos que hacer es importar ReactiveFormsModule en el componente donde vayamos a utilizar los formularios reactivos.

@Component({
  selector: 'app-form',
  imports: [FormsModule, ReactiveFormsModule, CommonModule],
  templateUrl: './form.html',
  styleUrl: './form.css',
})
export class FormComponent
 {


  Ahora, creamos en el HTML:

Estos inputs deberan tener un name, y na relacion entre el html y el ts a traves de formControl, la cual va a enlazar con una variable que va a recoger  desde el ts (nameField).

<div class="form-group">
    <label>Name</label>
    <input class="form-control" name="name" [formControl]="nameField" />
</div>


en el ts. Creamos una variable nameField de tipo FormControl, la cual va a ser la encargada de recoger el valor del input del html y de manejar su estado (valido, invalido, etc). Esta variable se inicializa con un valor inicial (en este caso, 'initial value').

nameField : FormControl = new FormControl('initial value');

En el metodo handleStateChange, cada vez que editemos o creemos un producto, setearemos el valor del inputa para que muestre el nombre del producto que estamos editando o un campo vacio para crear un nuevo producto.

handleStateChange(newState: StateUpdate) {
    this.editing = newState.mode === MODES.EDIT;
    if (this.editing && newState.id) {
      const found = this.model.getProduct(newState.id);
      if (found) {
        Object.assign(this.product, found);
        this.messageService.reportMessage(
          new Message(`Editing product with ID: ${this.product.name}`),
        );

        this.nameField.setValue(this.product.name)
      } else {
        this.product = new Product();
        this.editing = false;
        this.messageService.reportMessage(
          new Message(`Product with ID ${newState.id} not found. Creating new product.`),
        );
      }
      Object.assign(this.product, this.model.getProduct(newState.id) ?? new Product());
      this.messageService.reportMessage(
        new Message(`Editing product with ID: ${this.product.name}`),
      );
    } else {
      this.product = new Product();
      this.messageService.reportMessage(new Message('Creating new product'));
      this.nameField.setValue('')
    }
  }

  En el editado:
  this.nameField.setValue(this.product.name)

  En la creacion:
  this.nameField.setValue('')


  Para cuando se cargue el onInit, vamos a mostrar un mensajito
   cada vez que el valor del input cambie. Para ello, nos suscribimos al valueChanges del FormControl, el cual es un Observable que emite el valor del input cada vez que cambia. En la suscripcion, lanzamos un mensaje con el valor del input, o (Empty) si el valor es vacio. 
   
   ngOnInit() {
    this.nameField.valueChanges.subscribe(value => {
      this.messageService.reportMessage(new Message(value || "(Empty)"));
    });

  }

  Por ultimo, le metemos en el nameField un onBlur para que solo se actualice el valor del input cuando se pierda el foco, en lugar de actualizarse cada vez que se escriba algo. Para ello, al crear el FormControl, le pasamos un segundo parametro con la configuracion updateOn: 'blur'.

  nameField : FormControl = new FormControl('initial value', {updateOn: 'blur'});

  Esta movida nos permite manejar cualquiere vento de forma sencilla sobre cualquier input en los formularios. Por ejemplo, validaciones sencillas y directas:


  nameField : FormControl = new FormControl('',
    {validators:[
      Validators.required,
      Validators.minLength(3),
      Validators.pattern(/^[a-zA-Z0-9 ]+$/)

    ], updateOn: 'change'});

Esto quiere decir que sobre el campo nameField, se van a aplicar las validaciones de que el campo sea requerido, que tenga una longitud minima de 3 caracteres y que solo permita letras, numeros y espacios. Estas validaciones se van a aplicar cada vez que el valor del input cambie (updateOn: 'change').


Ahora en el ngOnInit, a traves del valueChanges, podemos mostrar un mensaje de error cada vez que el campo sea invalido, o mostrar el valor del campo si es valido.

  ngOnInit() {
    this.nameField.valueChanges.subscribe(newStatus => {
      if(newStatus == "INVALID" && this.nameField.errors != null){

        let errs = Object.keys(this.nameField.errors).join(', ');
        if(this.nameField.errors['required']){
          this.messageService.reportMessage(new Message(`INVALID: ${errs}`));
        }else{
          this.messageService.reportMessage(new Message(`VALID`));
        }
    }
    });

  }

  VALID --> el campo es valido, se muestra el mensaje de VALID
  INVALID --> Ha habido errores en el campo, se muestra el mensaje de INVALID junto con los errores que haya habido (en este caso, required, minLength, pattern, etc)

  PENDING --> Esta validandolo
  DISABLED --> El campo esta deshabilitado, no se puede interactuar con el


  Necesitamos un Pipe para mostrar las validaciones del formulario en el html.

  Dicha pipe va  a recibir un source y un name, y va a devolver un array de strings(mensages de error) dependiendo del estado del campo. Si el source es un FormControl, se va a comprobar si el campo es invalido y si tiene errores, y se van a devolver los mensajes de error correspondientes. Si el source no es un FormControl, se devuelve null.

  Pirmero necesitamos un metodo de creacion y definicion de mensajes, el cual recibe como parametro los errores, y el nombre del campo, devuelve un array de strings.

formatMessages(errors: ValidationErrors | null, name: string): string[] {
    let messages : string[] = [];
    for(let errName in errors){
      switch(errName){
        case 'required':
          messages.push(`${name} is required`);
          break;
        case 'minlength':
          messages.push(`${name} must be at least ${errors['minlength'].requiredLength} characters long`);
          break;
        case 'pattern':
          messages.push(`${name} contains invalid characters`);
          break;
      }
      
    }
    return messages;
  }


  Ahora, en el propio transform del pipe, 



  transform(source: any, name:any): string[] {

    if(source instanceof FormControl){
      return this.formatMessages((source as FormControl).errors, name);
    }

    return this.formatMessages(source as ValidationErrors, name);

  }

  Ahora implementamos esta pipe en el forms.ts, y despues lo implementamos en el html

  <div class="form-group">
    <label>Name</label>
    <input
     class="form-control"
      name="name"
      #name="ngForm"
       [formControl]="nameField" />
       <ul class="text-danger list-unstyled mt-1" *ngIf="name.invalid && (name.dirty || name.touched)">
        <li *ngFor="let error of name.errors | validationHelper:'Name'">{{error}}</li>
       </ul>
</div>

Necesitamos vincular el input a un ngForm, y enlazar el nameField al formControl del input. Luego, con un ngIf, comprobamos si el campo es invalido y si ha sido tocado o modificado, para mostrar los mensajes de error correspondientes utilizando la pipe de validacion que hemos creado. En el ngFor, iteramos sobre los errores devueltos por la pipe y los mostramos en una lista desordenada con estilo de texto en rojo.


-------------------------------------------------------------
FORMULARIOS REACTIVOS SEGUNDA PARTE:
FormGroup -> validaciones globales
FormArray -> para manejar arrays de campos, como por ejemplo, una lista de productos en un pedido. Permite agregar o eliminar campos dinamicamente.

Añadimos los inpus necesarios con sus [formControl]


<div class="form-group">
<label>Name</label>
<input class="form-control" name="name" [formControl]="nameField" #name="ngForm" />
<ul class="text-danger list-unstyled mt-1" *ngIf="name.dirty && name.invalid">
<li *ngFor="let err of name.errors | validationFormat:'name'">
      {{ err }}
</li>
</ul>
</div>

<div class="form-group">
<label>Category</label>
<input class="form-control" name="category" [formControl]="categoryField" #category="ngForm" />
<ul class="text-danger list-unstyled mt-1" *ngIf="category.dirty && category.invalid">
<li *ngFor="let err of category.errors | validationFormat:'category'">
      {{ err }}
</li>
</ul>
</div>

en el ts, añadimos las variables de tipo FormControl para cada campo, y les añadimos las validaciones correspondientes. nameField : FormControl = new FormControl('', {validators:[ Validators.required, Validators.minLength(3), Validators.pattern(/^[a-zA-Z0-9 ]+$/) ], updateOn: 'change'});


en el ngOnInit() vamos a hacer que mientras que el campo name no sea valido no se pueda rellenar el de categoria:


  ngOnInit() {

    this.nameField.statusChanges.subscribe(newStatus => {
      if (newStatus == "INVALID") {
        this.categoryField.disable();
      } else {
        this.categoryField.enable();
      }
    })

Por ultimo, en el handleStateChange, añadimos el setValue para el campo de categoria, tanto para edicion como para creacion, para que se muestre el valor del producto que se esta editando o un campo vacio para crear un nuevo producto.


this.nameField.setValue(this.product.name)
        this.categoryField.setValue(this.product.category)
      } else {



         } else {
      this.product = new Product();
      this.messageService.reportMessage(new Message('Creating new product'));
      this.nameField.setValue('')
      this.categoryField.setValue('')
    }



    Vamos a pasar al FormGroup (Validaciones globales)

    Tenemos que recoger en una variable de tipo FormGroup (un objeto) los controles o inputs (FormControls)


     productForm: FormGroup = new FormGroup({name: this.nameField, category: this.categoryField })



Ahora, en el ngOnInit ya no accedemos a los errores de cada campo, sino que accedemos al estado del formulario entero, por lo que habra que recorrer los controles del formulario para ir comprobando si tienen errores cada uno. Si los tiene, le añadimos a la variable invalidControls (array de errores), mostrando lso errores juntos con un join a traves del sistema de mensajeria.

Si no, mostramos un reporte de mensajeria mostrando el status del mensaje (Formulario OK):

ngOnInit() {
    this.productForm.statusChanges.subscribe(newStatus => {
      if (newStatus == "INVALID") {
        let invalidControls: string[] = [];
        for(let controlName in this.productForm.controls) {
          if (this.productForm.controls[controlName].invalid) {
            invalidControls.push(controlName);
          }
        }
        this.messageService.reportMessage(new Message
          (`INVALID: ${invalidControls.join(", ")}`, true));
      }else{
        this.messageService.reportMessage(new Message(newStatus));
      }
    })
  }

  Por lo que en el handleStateChange, ya no tenemos que setear el valor de cada campo.

  handleStateChange(newState: StateUpdate) {
    this.editing = newState.mode === MODES.EDIT;
    if (this.editing && newState.id) {
      const found = this.model.getProduct(newState.id);
      if (found) {
        Object.assign(this.product, found);
        this.messageService.reportMessage(
          new Message(`Editing product with ID: ${this.product.name}`),
        );

        // this.nameField.setValue(this.product.name)
        // this.categoryField.setValue(this.product.category)
      } else {
        this.product = new Product();
        this.editing = false;
        this.messageService.reportMessage(
          new Message(`Product with ID ${newState.id} not found. Creating new product.`),
        );
      }
      Object.assign(this.product, this.model.getProduct(newState.id) ?? new Product());
      this.messageService.reportMessage(
        new Message(`Editing product with ID: ${this.product.name}`),
      );
    } else {
      this.product = new Product();
      this.messageService.reportMessage(new Message('Creating new product'));
      // this.nameField.setValue('')
      // this.categoryField.setValue('')
    }
  }

  Como se puede ver en el handleStateChange, ya no se setea el valor de cada campo, ya que el FormGroup se encarga de manejar el estado de cada campo y del formulario en general, por lo que no es necesario setear el valor de cada campo individualmente. El FormGroup se encarga de actualizar el estado de cada campo y del formulario en general, por lo que no es necesario hacerlo manualmente.

  Ahora en el formulario habrá que meterle la etiqutea de formulario reactivo, que es [formGroup]="productForm", y en cada input, el formControlName correspondiente al nombre del campo en el FormGroup, que en este caso es name y category.

<form [formGroup]="productForm">
<div class="form-group">
<label>Name</label>
<input class="form-control" formControlName="name"/>
<!-- <ul class="text-danger list-unstyled mt-1" *ngIf="name.dirty && name.invalid">
<li *ngFor="let err of name.errors | validationFormat:'name'"> -->
      <!-- {{ err }}
</li>
</ul> -->
</div>

Cuando usamos los formGroup, ya no es necesario enlazar cada campo con un formControl, sino que se enlazan a traves del formControlName, el cual se encarga de enlazar el campo con el FormControl correspondiente en el FormGroup. El FormGroup se encarga de manejar el estado de cada campo y del formulario en general, por lo que no es necesario hacerlo manualmente. Tampoco nos hace falta el atributo name. Tampoco hace falta el atributo #name="ngForm", ya que el FormGroup se encarga de manejar el estado de cada campo y del formulario en general, por lo que no es necesario hacerlo manualmente.

  
Ahora en el ts, metemos tanto el campo o input, como las validaciones y el evento todos dentro del FormGroup, de tal manera que el FormGroup se encargue de manejar el estado de cada campo y del formulario en general, por lo que no es necesario hacerlo manualmente.
  // name : FormControl = new FormControl('',
  //   {validators:[
  //     Validators.required,
  //     Validators.minLength(3),
  //     Validators.pattern(/^[a-zA-Z0-9 ]+$/)

  //   ], updateOn: 'change'});

  //   categoryField : FormControl = new FormControl();


    productForm: FormGroup = new FormGroup({name: new FormControl("", {
      validators: [
        Validators.required,
         Validators.minLength(3),
          Validators.pattern(/^[a-zA-Z0-9 ]+$/)],
           updateOn: 'change'
    }), category: new FormControl()});

    Es importante que el objeto FormGroup tiene dos parametros:

  - El primero es lo que contendra o mostrara el campo por defecto ("" para que se muestre vacio por defecto)
   - El segundo es un objeto de configuracion, donde se le añaden las validaciones y el updateOn para manejar el evento de cambio del campo.


    Lo comentado es el antes y luego el codigo de despues ya arreglado.

    Tenemos que referenciar en el formulario el atributo #form para poder acceder a su estado y validaciones desde el ts, y para poder manejar el evento de submit del formulario, el cual se va a encargar de guardar los cambios realizados en el formulario, ya sea creando un nuevo producto o editando uno existente, dependiendo del modo en el que nos encontremos. Para ello, se utiliza el metodo saveProduct del modelo para guardar los cambios, y se lanza un mensaje correspondiente para informar al usuario de lo que ha ocurrido. <form [formGroup]="productForm" #form="ngForm" (ngSubmit)="submitForm(form)">.

    Por ultimo, añadimos la botonera de submit y reset.


    Ahora en el ts, añadimos las validaciones que nos falten de los campos nuevos, y creamos el metodo de submit y de reset.

    SubmitForm:

    Si el formulario es valido, añadimos el producto al modelo, reseteamos el formulario y lanzamos un mensaje de exito. Si el formulario es invalido, lanzamos un mensaje de error. 

      submitForm(){
    if (this.productForm.valid) {
      Object.assign(this.product, this.productForm.value);
      this.model.saveProduct(this.product);
      this.product = new Product();
      this.productForm.reset();
    }
  }


  resetForm(){
    this.editing = true;
    this.product = new Product();
    this.productForm.reset();
  }



  Vamos a crear una directiva personalizada para mostrar los mensajes de error de cada campo de una manera mas sencilla en el html. La vamos a llamar validationErrors. Va a recibir estos tres inputs (el control, el label y los errors):

  import { Directive, Input, TemplateRef, ViewContainerRef } from '@angular/core';
import { FormGroup } from '@angular/forms';

@Directive({
  selector: '[appValidationError]',
})
export class ValidationErrorsDirective {

  constructor(private container :ViewContainerRef, private template : TemplateRef<Object>) { }

  @Input('validationErrorsControl')
  name:string = "";

  @Input('validationErrorsLabel')
  label?:string;

  @Input('validationErrors')
  formGorup?: FormGroup;

}

Ahora creamos el onInit de la directiva, el cual se va a encargar de comprobar si el campo es invalido y si ha sido tocado o modificado, para mostrar los mensajes de error correspondientes utilizando la plantilla que hemos creado. En el onInit, se comprueba si el formulario y el nombre del campo han sido proporcionados, y si es asi, se suscribe al estado del campo correspondiente en el formulario para mostrar los mensajes de error cuando sea necesario.

  ngOnInit(){
    let formatter = new ValidationHelperPipe();
    if (this.formGroup && this.name) {
      let control = this.formGroup?.get(this.name)
      if(control) {
        control.statusChanges.subscribe(() => {
            if(this.container.length > 0) {
              this.container.clear();
            }
            if (control && control.invalid && control.dirty && control.errors) {
              formatter.formatMessages(control.errors,
                this.label ?? this.name).forEach(err=>{
                  this.container.createEmbeddedView(this.template, { $implicit: err });
                });
            }
          });
        }
      }
    }
  }



  -----------------------------------------------------------
  Formularios Anidados:

  Vamos a meter un formulario dentro de otro, con sus validaciones y un boton de borrar para cada elemento.

  1. Modificamos el product.model.ts

export class Product {
 
    constructor(
        public id?:number,
        public name?: string,
        public category?: string,
        public price?: number
        ,public details?: Details)
    {}
}



export class Details {
    constructor(public supplier?: string, public keywords?: string){}
}


Hemos metido los detalles del producto en una clase aparte, para poder manejarlo como un formulario anidado dentro del formulario principal del producto. De esta manera, podemos tener un formulario para el producto y otro para los detalles del producto, con sus propias validaciones y estados, pero ambos formularios estan relacionados entre si a traves del FormGroup principal del producto.

En el dataSource, metemos algunos datos de detalles.

import { Injectable } from "@angular/core";
import { Product } from "./product.model";

@Injectable({
  providedIn:'root'
})
export class StaticDataSource {
private data: Product[];
 
constructor() {
        this.data = new Array<Product>(
            new Product(1, "Kayak", "Watersports", 275,{supplier:"Acme", keywords:"kayak, boat, watersports"}),
            new Product(2, "Lifejacket", "Watersports", 48.95),
            new Product(3, "Soccer Ball", "Soccer", 19.50),
            new Product(4, "Corner Flags", "Soccer", 34.95),
            new Product(5, "Thinking Cap", "Chess", 16));
}
 
getData(): Product[] {
return this.data;
}
}

en el HTML, incluimos los detalles en la tabla, tanto en el head como en el body. En el body, habra que meter un ng-container para  mostrar los detalles del producto si los tuviera (*ngIf). ¿Por que no usamos directamente ngif?? Pues porque si usamos un ngIf, el td se eliminaria del DOM, lo que haria que la tabla se desestructurara y no se mostrara correctamente. En cambio, con un ng-container, el td sigue existiendo en el DOM, pero su contenido se muestra o se oculta dependiendo de si el producto tiene detalles o no. De esta manera, la estructura de la tabla se mantiene intacta y se muestra correctamente.

Tambien vamos a controlar la opcion "else" para mostrar un mensaje de "No details" en caso de qe el if no se cumpla

<tbody>
    <tr *ngFor="let item of getProducts()">
      <td>{{item.id}}</td>
      <td>{{item.name}}</td>
      <td>{{item.category}}</td>
      <td>{{item.price | currency:"USD" }}</td>
      <td>
        <ng-container *ngIf="item.details else empty">
          {{item.details?.supplier}} - {{item.details?.keywords}}
        </ng-container>
        <ng-template #empty> No details </ng-template>
      </td>
      <td class="text-center">
        <button class="btn btn-danger btn-sm m-1"
                (click)="deleteProduct(item.id!)">
          Delete
        </button>
        <button class="btn btn-warning btn-sm" (click)="editProduct(item.id!)">
          Edit
        </button>
      </td>
</tr>
</tbody>

En el ts del formulario, añadimos un formGroup para los detalles, el cual va a contener dos formControsl(sus campos), los cuales van a ser supplier (cons sus validaciones) y keywords (con sus validaciones). Luego, añadimos este formGroup de detalles al formGroup principal del producto, para que el formulario de detalles quede anidado dentro del formulario principal del producto. De esta manera, podemos manejar el estado y las validaciones de los detalles del producto de manera independiente, pero ambos formularios estan relacionados entre si a traves del FormGroup principal del producto.
    productForm: FormGroup = new FormGroup({
      name: new FormControl("", {
      validators: [
        Validators.required,
         Validators.minLength(3),
          Validators.pattern(/^[a-zA-Z0-9 ]+$/)],
           updateOn: 'change'
    }), 
    category: new FormControl("",{
      validators: [
        Validators.required,
          Validators.pattern(/^[a-zA-Z0-9 ]+$/)],
           updateOn: 'change'
    }), 
    price: new FormControl("",{
      validators: [
        Validators.required,
          Validators.pattern("^[0-9\.]+$")],
            updateOn: 'change'
    }), 
    details: new FormGroup({
        supplier: new FormControl("",{
          validators: Validators.required,
    }), keywords: new FormControl("",{
      validators: Validators.required,
    })

    })
  });

  Ahora creamos en el HTML un container para meter los datos de detalles del formulario, ya que este subformulario no siempre se va a mostrar:

  <ng-container>

<div formGroupName="details" class="border p-2 mb-3">
    <div class="form-group">
        <label>Supplier</label>
        <input class="form-control" formControlName="supplier">
    </div>

    <div class="form-group">
        <label>Keywords</label>
        <input class="form-control" formControlName="keywords">
    </div>
</ng-container>


y ya le metemos los mensajes de validacion en los cuales hay que referenciar el control con su nombre completo, es decir, details.supplier y details.keywords, para que la directiva personalizada de validacion pueda acceder a los errores de esos campos y mostrarlos correctamente.:



<form [formGroup]="productForm" #form="ngForm" (ngSubmit)="submitForm()">
<div class="form-group">
<label>Name</label>
<input class="form-control" formControlName="name"/>

<ul class="text-danger list-unstyled mt-1">
    <li *validationErrors="productForm; control:'name'; let err">{{ err }}</li>
</ul>
</div>

<div class="form-group">
<label>Category</label>
<input class="form-control" formControlName="category"/>
<ul class="text-danger list-unstyled mt-1">
    <li *validationErrors="productForm; control:'category'; let err">{{ err }}</li>
</ul>
</div>

<div class="form-group">
<label>Price</label>
<input class="form-control" formControlName="price"/>
<ul class="text-danger list-unstyled mt-1">
    <li *validationErrors="productForm; control:'price'; let err">{{ err }}</li>
</ul>
</div>

<ng-container formGroupName="details" class="border p-2 mb-3">
    <div class="form-group">
        <label>Supplier</label>
        <input class="form-control" formControlName="supplier">
        <ul class="text-danger list-unstyled mt-1">
    <li *validationErrors="productForm; control:'details.supplier';label:'supplier'; let err">{{ err }}</li>
</ul>
    </div>

    <div class="form-group">
        <label>Keywords</label>
        <input class="form-control" formControlName="keywords">
        <ul class="text-danger list-unstyled mt-1">
    <li *validationErrors="productForm; control:'details.keywords';label:'keywords'; let err">{{ err }}</li>
</ul>
</div>
</ng-container>

<div>
    <button type="submit" class="btn btn-primary" [class.bg-warning]="editing">
      {{ editing ? 'Save' : 'Create' }}
    </button>
    <button type="reset" class="btn btn-secondary">Reset</button>
  </div>
 
</form>



------------------------------------------------------------
FORMARRAY



Los formArray trabajan con listas de campos, como por ejemplo, una lista de productos en un pedido. Permite agregar o eliminar campos dinamicamente. Vamos a crear un formulario para un pedido, el cual va a contener una lista de productos, y cada producto va a tener su propio formulario con sus validaciones. Para ello, vamos a utilizar un FormArray para manejar la lista de productos, y dentro de cada producto, vamos a utilizar un FormGroup para manejar el formulario de cada producto.


Vamos a cambiar el atributo keywords para que sea un array de strings, para poder manejarlo con un FormArray. 

export class Details {
    constructor(public supplier?: string, public keywords?: string[]){}
}

tambien lo vamos a meter en los datos:

constructor() {
        this.data = new Array<Product>(
            new Product(1, "Kayak", "Watersports", 275,{supplier:"Acme", keywords:["kayak", "boat", "watersports"]}),
            new Product(2, "Lifejacket", "Watersports", 48.95),
            new Product(3, "Soccer Ball", "Soccer", 19.50),
            new Product(4, "Corner Flags", "Soccer", 34.95),
            new Product(5, "Thinking Cap", "Chess", 16));
}

En el form.ts, necesitamos crear un elemento para guardar la lista de keywords cuando las haya, y debe ser de tipo FormArray, ya que va a contener una lista de campos. Este FormArray se va a inicializar con un array vacio, ya que no sabemos cuantas keywords va a tener cada producto. keywords.

  keywordGroup = new FormArray([])

Basicamente tenemos una coleccion de formControls dentro del FormArray, por lo que necesitamos convertir cada elemento del array en un formControl, para ello, creamos una funcion que los cree.

createKeywordFormControl (): FormControl {
    return new FormControl();

}

y ahora llamamos a ese metodo en la creacion del formArray para que lo rellene

keywordGroup = new FormArray([
    this.createKeywordFormControl(),
  
  ])

  Tambien necesitamos meterlo en el gurpo del formulario:

      productForm: FormGroup = new FormGroup({
      name: new FormControl("", {
      validators: [
        Validators.required,
         Validators.minLength(3),
          Validators.pattern(/^[a-zA-Z0-9 ]+$/)],
           updateOn: 'change'
    }), 
    category: new FormControl("",{
      validators: [
        Validators.required,
          Validators.pattern(/^[a-zA-Z0-9 ]+$/)],
           updateOn: 'change'
    }), 
    price: new FormControl("",{
      validators: [
        Validators.required,
          Validators.pattern("^[0-9\.]+$")],
            updateOn: 'change'
    }), 
    details: new FormGroup({
        supplier: new FormControl("",{
          validators: Validators.required,
    }), keywords: this.keywordGroup
})});

Por ultimo, necesitamos modificar el handleStateChange para que cuando se edite un producto, se rellene el FormArray con las keywords del producto que se esta editando, y cuando se cree un nuevo producto, se vacie el FormArray para que no muestre las keywords del producto anterior.

  handleStateChange(newState: StateUpdate) {
  this.editing = newState.mode === MODES.EDIT;
  this.keywordGroup.clear();
 
  if (this.editing && newState.id) {
    const found = this.model.getProduct(newState.id);
    if (found) {
      Object.assign(this.product, found);
      this.messageService.reportMessage(new Message(`Editing ${this.product.name}`));
      this.product.details?.keywords?.forEach(() => {
        this.keywordGroup.push(this.createKeywordFormControl());
      });
      
      this.productForm.controls['name'].setValue(this.product.name);
      this.productForm.controls['category'].setValue(this.product.category);
      // Esto si usas toda la validacion dentro del Form
      this.productForm.controls['price'].setValue(this.product.price);
      // OJO A ESTA SINTAXIS
      this.productForm.get('details.supplier')?.setValue(this.product.details?.supplier);
      this.productForm.get('details.keywords')?.setValue(this.product.details?.keywords);
    } else {
      this.editing = false;
      Object.assign(this.product, new Product());
 
      this.messageService.reportMessage(new Message('Product not found. Creating new one'));
 
    }

    Tambien necesitamos resetear esta parte del formulario al hacer submit y reset

      submitForm(){
    if (this.productForm.valid) {
      Object.assign(this.product, this.productForm.value);
      this.model.saveProduct(this.product);
      this.product = new Product();
      this.keywordGroup.clear();
      this.keywordGroup.push(this.createKeywordFormControl());
      this.productForm.reset();
    }
  }

  resetForm(){
    this.keywordGroup.clear();
    this.keywordGroup.push(this.createKeywordFormControl());
    this.editing = true;
    this.product = new Product();
    this.productForm.reset();
  }


  Ahora, en el HTML y por ultimo, añadimos un container para mostrar las keywords, el cual se va a mostrar solo si el producto tiene keywords, y dentro de este container, iteramos sobre el FormArray de keywords para mostrar cada keyword en un input, y le añadimos un boton de eliminar para cada keyword, el cual se va a encargar de eliminar la keyword correspondiente del FormArray. Tambien añadimos un boton para añadir una nueva keyword al FormArray. <ng-container formGroupName="details" class="border p-2 mb-3">
    <div class="form-group">

        <label>Supplier</label>
        <input class="form-control" formControlName="supplier">
        <ul class="text-danger list-unstyled mt-1">
    <li *validationErrors="productForm; control:'details.supplier';label:'supplier'; let err">{{ err }}</li>
</ul>
    <ng-container formGroupName="keywords">
        <div class="form-group" *ngFor="let c of keywordGroup.controls; let i = index">
            <label>Keyword {{i + 1}}</label> 
            <input class="form-control" [formControlName]="i">
        </div>
    </ng-container>

</div>
</ng-container>


Esto va justo antes de los botones



Vamos a añadir metodos para añadir keywords y para eliminar keywords, los cuales se van a encargar de modificar el FormArray de keywords para añadir o eliminar el keyword correspondiente.

addKeywordControl(){
  this.keywordGroup.push(this.createKeywordFormControl());
}

removeKeywordControl(index: number){
  this.keywordGroup.removeAt(index);

}

Ahora, tenemos que relacionarlos en el html con botones para que implementen estos metodos :

En el container de los keywords, añadimos un boton general para añadir un keyword, y en el bucle FOR, metemos el boton de borrar para cada keyword, el cual se va a encargar de eliminar la keyword correspondiente del FormArray. Tambien añadimos un boton para añadir una nueva keyword al FormArray.

<ng-container formGroupName="keywords">

        <button type="button" class="btn btn-sm btn-primary my-2"
         (click)="addKeywordControl()">Add Keyword</button>

        <div class="form-group" *ngFor="let c of keywordGroup.controls;
         let i = index">
            <label>Keyword {{i + 1}}</label> 
            <div class="input-group">
                <input class="form-control" [formControlName]="i">
                <button type="button" class="btn btn-sm btn-danger mb-2"
                (click)="removeKeywordControl(i)">Remove</button>
            </div>
            
        </div>
    </ng-container>

  Por ultimo, para meterle validaciones a los keywords, tenemos que modificar el metodo de creacion de los formControls del FormArray para que les añada las validaciones correspondientes, y luego, en el HTML, mostrar los mensajes de error correspondientes para cada keyword utilizando la directiva personalizada de validacion que hemos creado anteriormente.
  
  createKeywordFormControl (): FormControl {
    return new FormControl("",{
          validators: Validators.required});

  }


  VALIDATORFN: Valida un formControl y devuelve un AbstractControl. Ahora, vamos a crear una carpeta en App que se llama validation. En ella creamos el fichero limit.ts, el cual va aa manejar la validacion numerica que va a establecer un limite a un campo numerico, si lo supera, recogera los errores que de ese campo y los enviara para mostrarlo. Si no devuelve null:

  
export class LimitValidator{
    static Limit(limit:number): ValidatorFn {
        return (control: AbstractControl): ValidationErrors | null => {
            let val = parseFloat(control.value);
            if (isNaN(val) || val > limit) {
                return { 'limit': { 'limit': limit, 'actualValue': val } };
            }
            return null;
        }
    }
}

Ahora debemos definir el mensaje de error en la pipe de validaciones (validation-helper-pipe.ts) para que muestre un mensaje adecuado cuando se supere el limite establecido por la validacion:

  formatMessages(errors: ValidationErrors | null, name: string): string[] {
    let messages: string[] = [];
    for (let errorName in errors) {
      switch (errorName) {
        case "required":
          messages.push(`You must enter a ${name}`);
          break;
        case "minlength":
          messages.push(`A ${name} must be at least
                        ${errors['minlength'].requiredLength}
                        characters`);
          break;
        case "pattern":
          messages.push(`The ${name} contains
                            illegal characters`);
          break;
        
        case "limit":
          messages.push(`The ${name} must be less than
                            ${errors['limit'].limit}`);
          break;
      }
    }
    return messages;
  }


  Para usar este validador, solo queda implementarlo en el cproductForm(el objeto que contiene todos los formgroups y sus validaciones, y le añadimos esta validacion creaca:
  
  productForm: FormGroup = new FormGroup({
      name: new FormControl("", {
      validators: [
        Validators.required,
         Validators.minLength(3),
          Validators.pattern(/^[a-zA-Z0-9 ]+$/)],
           updateOn: 'change'
    }), 
    category: new FormControl("",{
      validators: [
        Validators.required,
          Validators.pattern(/^[a-zA-Z0-9 ]+$/),
            LimitValidator.Limit(100)],
           updateOn: 'change'
    }), 
    price: new FormControl("",{
      validators: [
        Validators.required,
          Validators.pattern("^[0-9\.]+$")],
            updateOn: 'change'
    }), 
    details: new FormGroup({
        supplier: new FormControl("",{
          validators: Validators.required,
    }), keywords: this.keywordGroup
})});


Vamos a crear una directiva personalizada para proponer un rango de validacion para un numero:

para ello creamos un fichero hilow.ts que va a controlar la validacion como antes, pero que esta vez va a contener una directiva 


import { Directive, Input, SimpleChanges } from "@angular/core";
import { AbstractControl, NG_VALIDATORS, ValidationErrors, Validator, ValidatorFn } from "@angular/forms";

export class HiLowValidator{
    static HiLow(high:number, low: number) : ValidatorFn {
        return (control: AbstractControl) : ValidationErrors | null => {
            let val = parseFloat(control.value);
            if (isNaN(val) || val > high || val < low) {
                return {"hilow": {"high": high, "low": low, "actualValue": val}};
            }
            return null;
        }
    }
}

@Directive({
    selector: 'input[high][low]',
    providers: [{provide: NG_VALIDATORS,
         useExisting: HiLowValidatorDirective, multi: true}]
    
})


export class HiLowValidatorDirective implements Validator {

    @Input() high!: number;
    @Input() low!: number;


    validator?: (control: AbstractControl) => ValidationErrors | null;


    ngOnChanges(changes: SimpleChanges): void {
        if ("high" in changes || "low" in changes) {
            let hival = typeof (this.high) == "string"
            ? parseInt(this.high) : this.high;
            let loval = typeof (this.low) == "string"
            ? parseInt(this.low) : this.low;
            this.validator = HiLowValidator.HiLow(hival ?? Number.MAX_VALUE,
            loval ?? 0);
        }
    }

    validate(control:AbstractControl): ValidationErrors | null {
        return this.validator ?.(control) ?? null;
    }
}


Por ultimo, creamos un mensaje en la pipe de validaciones:

import { Pipe, PipeTransform } from '@angular/core';
import { FormControl, ValidationErrors } from '@angular/forms';
 
@Pipe({
  name: 'validationFormat'
})
export class ValidationHelperPipe implements PipeTransform {
 
  transform(source: any, name: any): string[] {
    if (source instanceof FormControl) {
      return this.formatMessages((source as FormControl).errors, name)
    }
    return this.formatMessages(source as ValidationErrors, name)
  }
  formatMessages(errors: ValidationErrors | null, name: string): string[] {
    let messages: string[] = [];
    for (let errorName in errors) {
      switch (errorName) {
        case "required":
          messages.push(`You must enter a ${name}`);
          break;
        case "minlength":
          messages.push(`A ${name} must be at least
                        ${errors['minlength'].requiredLength}
                        characters`);
          break;
        case "pattern":
          messages.push(`The ${name} contains
                            illegal characters`);
          break;
        
        case "limit":
          messages.push(`The ${name} must be less than
                            ${errors['limit'].limit}`);
          break;
          
        case "hilow":
          messages.push(`The ${name} must be between
                            ${errors['hilow'].low} and ${errors['hilow'].high}`);
          break;
      }
    }
    return messages;
  }
}


Y lo implementamos (como es una directiva...) en el html
<div class="form-group">
<label>Price</label>
<input class="form-control" formControlName="price" [high]="300" [low]="100"/>
<ul class="text-danger list-unstyled mt-1">
    <li *validationErrors="productForm; control:'price'; let err">{{ err }}</li>
</ul>
</div>



Validacion para evitar duplicados de keywords (que no se repitan):

Para ello, creamos el archivo validations/unique.ts y pegamos lo sigueinte (es un codigo que se encarga de levantar un objeto para los errores en caso de que los haya, y si no nada.)

import { AbstractControl, FormArray, ValidationErrors, ValidatorFn }

    from "@angular/forms";

export class UniqueValidator {

    static unique(): ValidatorFn {

        return (control: AbstractControl): ValidationErrors | null => {

            if (control instanceof FormArray) {

                let badElems = control.controls.filter((child, index) => {

                    return control.controls.filter((c, i2) => i2 != index).

                        some(target => target.value != ""
&& target.value == child.value);

                });

                if (badElems.length > 0) {

                    return { "unique": {} };

                }

            }

            return null;

        }

    }

}

Y luego, lo implementamos en el formArray de keywords para que no se puedan repetir:

  keywordGroup = new FormArray([
    this.createKeywordFormControl(),
  
  ], {validators : UniqueValidator.unique()});




  Vamos a crear una validacion personalizada para validar que un campo de texto no contenga palabras ofensivas, para ello, creamos el archivo validations/nooffensive.ts y pegamos lo siguiente:

  creamos un fichero prohibited.ts con el siguiente contenido:

  import { AbstractControl, AsyncValidatorFn, ValidationErrors } from "@angular/forms";
import { Observable, Subject } from "rxjs";
export class ProhibitedValidator {
    static prohibitedTerms: string[] = ["ski", "swim"]
    static prohibited(): AsyncValidatorFn {
        return (control: AbstractControl): Promise<ValidationErrors | null>
            | Observable<ValidationErrors | null> => {
            let subject = new Subject<ValidationErrors | null>();
            setTimeout(() => {
                let match = false;
                this.prohibitedTerms.forEach(word => {
                    if ((control.value as string).toLowerCase().indexOf(word) > -1) {
                        subject.next({ "prohibited": { prohibited: word } })
                        match = true;
                    }
                });
                if (!match) {
                    subject.next(null);
                }
                subject.complete();
            }, 1000);
            return subject;
        }
    }
}

este, mediante una promesa va a recogerel valor del campo, y va a comprobar si contiene alguna de las palabras prohibidas, si es asi, va a devolver un objeto con el error, y si no, va a devolver null. Luego, lo implementamos en el formControl del nombre para que no se puedan introducir palabras ofensivas, pero antes, necesitamos definir el mensajes de error en el pipe:

case "prohibited":
          messages.push(`The ${name} contains prohibited word: ${errors['prohibited'].prohibited}`);
          break;


Por ultimo, een el form.ts, dentro de las categorias del formGroup, añadimos esta validacion personalizada:


 category: new FormControl("",{
      validators: [
        Validators.required,
          Validators.pattern(/^[a-zA-Z0-9 ]+$/)],
            asyncValidators: ProhibitedValidator.prohibited(),
           updateOn: 'change'
    }),



-------------------------------------------------------------

HTTPClient: Como el axios en React.


Para este proyecto, debemos instalar 
 npm install json-server@latest

En el raiz, instalamos el json-server, el cual nos va a permitir crear un servidor REST falso para poder probar nuestras peticiones HTTP. Luego, creamos un archivo db.json en el raiz del proyecto, el cual va a contener los datos de nuestro servidor REST falso. En este caso, vamos a meter una lista de productos con sus detalles en el fichero resdata.json.

Lo siguiente es decirle en el package.json que cuando ejecutemos el comando npm start, se ejecute el json-server para levantar el servidor REST falso:

{
  "name": "example-app",
  "version": "0.0.0",
  "scripts": {
    "ng": "ng",
    "start": "ng serve",
    "build": "ng build",
    "watch": "ng build --watch --configuration development",
    "test": "ng test",
    "json": "json-server -p 3500 restData.json"
  },

  Tambien en el tsconfig.json cambiamos el modeResolution a bundler para que el json-server funcione correctamente:
  {
  "compileOnSave": false,
  "compilerOptions": {
    "strict": true,
    "noImplicitOverride": true,
    "noPropertyAccessFromIndexSignature": true,
    "noImplicitReturns": true,
    "noFallthroughCasesInSwitch": true,
    "skipLibCheck": true,
    "isolatedModules": true,
    "experimentalDecorators": true,
    "importHelpers": true,
    "target": "ES2022",
    "module": "esnext",
    "moduleResolution": "bundler",
  },

  en la consola, lanzamos el servidor REST falso con el comando npm run json, y ya podemos hacer peticiones HTTP a nuestro servidor REST falso para probar nuestras funcionalidades de HTTPClient en Angular. NO CERRARLO MIENTRAS ESTEMOS TRABAJANDO PARA QUE LA APP RECIBA LOS DATOS.


  En el main.ts importamos el zone.js para que el HTTPClient funcione correctamente:

import 'zone.js';




Creamos un fichero rest.datasource.ts, donde vamos a recoger la url de la rest, y la vamosa  injectar en el constructor para poder hacer las peticiones HTTP a esa url. 

export const REST_URL = new InjectionToken("rest_url");

@Injectable({
    providedIn: "root"
})

export class RestDataSource{
    constructor(private http: HttpClient, @Inject(REST_URL) private url: string){}

    getData(): Observable<Product[]>{
        return this.http.get<Product[]>(this.url);

}

}

en el app.config.ts, importamos el REST_URL y lo proporcionamos con la url de nuestro servidor REST falso:

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes), 
    Model, StaticDataSource, RestDataSource,{
      provide: REST_URL, useValue: "http://localhost:3500/products"
    }
  ]
};

Ahora, nuestro repositorio ya no necesita tirar de los datos estaticos, va a tirar de nuestro rest. Para ello, modificamos el constructor del repositorio para que llame al metodo getData del RestDataSource para obtener los datos de nuestro servidor REST falso, y los guarde en el atributo products del repositorio. 

export class Model {
  private products: Product[] = new Array<Product>();
  private locator = (p: Product, id: number) => p.id == id;
 
  constructor(private dataSource: RestDataSource) {
    this.products = new Array<Product>();
    // this.dataSource.getData().forEach(p => this.products.push(p));
    this.dataSource.getData().subscribe(data => this.products = data);
  }
 


 Por ultimo, en el app.config.ts ponemos esto:

 export const appConfig: ApplicationConfig = {

  providers: [provideZoneChangeDetection({ eventCoalescing: true }),

  provideRouter(routes),

  provideClientHydration(withEventReplay()),

  provideHttpClient(), 
    Model,
    StaticDataSource,
    RestDataSource,
  { provide: REST_URL, useValue: `http://localhost:3500/products` }

  ]

};

Volviendo al rest.dataSource.ts, vamos a añadir los metodos para hacer las peticiones POST, PUT y DELETE para poder crear, actualizar y eliminar productos en nuestro servidor REST falso. Para ello, añadimos los siguientes metodos al RestDataSource:

    getData(): Observable<Product[]>{
        return this.http.get<Product[]>(this.url);
    }

    saveProduct(product: Product): Observable<Product>{
        return this.http.post<Product>(this.url, product);
    }

    updateProduct(product: Product): Observable<Product>{
        return this.http.put<Product>(`${this.url}/${product.id}`, product);
    }

    deleteProduct(id: number): Observable<void>{
        return this.http.delete<void>(`${this.url}/${id}`);
    }


    Ahora, en el repositoryModel, modificamos los metodos CRUD ya que ahora cogemos estos metodos a traves de un API REST, por lo que habra  que suscribirse a las respuestas de las peticiones HTTP para actualizar el estado de la aplicacion en consecuencia. Para ello, modificamos los siguientes metodos del Model:

    export class Model {
  private products: Product[] = new Array<Product>();
  private locator = (p: Product, id: number) => p.id == id;
 
  constructor(private dataSource: RestDataSource) {
    this.products = new Array<Product>();
    // this.dataSource.getData().forEach(p => this.products.push(p));
    this.dataSource.getData().subscribe(data => this.products = data);
  }
 
  getProducts(): Product[] {
    return this.products;
  }
 
  getProduct(id: number): Product | undefined {
    return this.products.find(p => this.locator(p, id));
  }
  saveProduct(product: any) {
    if (product.id == 0 || product.id == null) {
      this.dataSource.saveProduct(product).subscribe(p => this.products.push(p));
    } else {
      this.dataSource.updateProduct(product).subscribe(p => {
        let index = this.products.findIndex(item => this.locator(item, p.id ?? 0));
        this.products.splice(index, 1, p);
      });
    }
  }
 
  deleteProduct(id: number) {
    this.dataSource.deleteProduct(id).subscribe(() => {
      
    let index = this.products.findIndex(p => this.locator(p, id));
    if (index > -1) {
      this.products.splice(index, 1);
    }
  })

}

Nuestro programa, como va a hacer peticiones HTTP, por lo que va a necesitar cabeceras en JSON. PAra ello, creamos un metodo de tipo observable, el cual va a recibir el verbo de la peticion HTTP, la url a la que se va a hacer la peticion, y el cuerpo de la peticion (en caso de que sea una peticion POST o PUT), y va a devolver un observable con la respuesta de la peticion HTTP. Para ello, añadimos el siguiente metodo al RestDataSource:

 private sendRequest<T>(verb: string, url:string, body?: Product): Observable<T>{
        return this.http.request<T>(verb, url, {
            body: body,
            headers: new HttpHeaders({
                "Acces-Key": "<secret>",
                "Application-Name": "example-app",
            })
        });
    }


    Por lo que ahora, todos los metodos de peticiones HTTP van a llamar a este metodo para hacer la peticion HTTP, y este metodo se va a encargar de enviar la peticion HTTP con las cabeceras adecuadas para que el servidor REST falso pueda entenderla y responder correctamente. Por lo que modificamos los metodos de peticiones HTTP para que llamen a este metodo:

    export class RestDataSource{
    constructor(private http: HttpClient, @Inject(REST_URL) private url: string){}

    getData(): Observable<Product[]>{
        return this.sendRequest("GET", this.url);
    }

    saveProduct(product: Product): Observable<Product>{
        return this.sendRequest("POST", this.url, product);
    }

    updateProduct(product: Product): Observable<Product>{
        return this.sendRequest("PUT", `${this.url}/${product.id}`, product);
    }

    deleteProduct(id: number): Observable<void>{
        return this.sendRequest("DELETE", `${this.url}/${id}`);
    }



    Podemos pasar el sendRequest como un objeto ( las cabeceras, para no tener que escribirlas en texto plano. Para ello, el metodo se quedaria asi:
    
private sendRequest<T>(verb: string, url:string, body?: Product): Observable<T>{
        let myHeaders = new HttpHeaders();
            myHeaders = myHeaders.set("Acces-Key", "<secret>");
            myHeaders = myHeaders.set("Application-Names", ["example-app","pro-Angular"]);

        return this.http.request<T>(verb, url, {
            headers: myHeaders,
            body: body,
        });
    }


    Vamos a controlar los posibles errores que pueda lanzar el servidor y  mostrar un mensaje al usuario en la seccion de errores. Vamos a utilizar la pipe CatchError de RxJS para capturar los errores que puedan ocurrir durante las peticiones HTTP, y luego, vamos a utilizar el servicio de mensajes para mostrar un mensaje de error al usuario. Para ello, modificamos el metodo sendRequest para que utilice la pipe CatchError y capture los errores que puedan ocurrir durante las peticiones HTTP, y luego, utilice el servicio de mensajes para mostrar un mensaje de error al usuario:

private sendRequest<T>(verb: string, url:string, body?: Product): Observable<T>{
        let myHeaders = new HttpHeaders();
            myHeaders = myHeaders.set("Acces-Key", "<secret>");
            myHeaders = myHeaders.set("Application-Names", ["example-app","pro-Angular"]);

        return this.http.request<T>(verb, url, {
            headers: myHeaders,
            body: body,
        }).pipe(catchError((error: Response) => {
            throw(`Network error: ${error.statusText} (${error.status})`);
    }));
    }


Ahora creamos el fichero errorHandler en la carpeta messages para poder manejar este error y mostrarlo al usuario. Para ello, creamos el fichero errorHandler.ts con el siguiente contenido:






----------------------------------------------------------------------------------------------------------------------
ROUTING Y NAVIGATION
----------------------------------------------------------------------------------------------------------------------

app.routes.ts se encarga de definir las rutas de la aplicacion, es decir, las URL que van a estar disponibles en la aplicacion y a que componente van a estar asociadas. Para ello, importamos los componentes que vamos a utilizar en las rutas, y luego, definimos un array de rutas donde cada ruta es un objeto con dos propiedades: path y component. La propiedad path es la URL que va a estar disponible en la aplicacion, y la propiedad component es el componente que se va a mostrar cuando se acceda a esa URL.

En este fichero, definimos cada path de ruta, junto con el componente que debe mostrar:

export const routes: Routes = [
    {path: 'form/edit', component:FormComponent},
    {path: 'form/create', component:FormComponent},
    {path: '',component: TableComponent},
    
];

Creamos la variable routing, para poder exportarla a cualquier parte de la aplicacion:

export const routing = RouterModule.forRoot(routes);

Tambien hay mas variables aparte del routing:

redirectTo: Si queremos redirigir a una ruta cuando se acceda a otra ruta, por ejemplo, si queremos redirigir a la ruta de la tabla cuando se acceda a la ruta raiz, podemos utilizar la propiedad redirectTo para redirigir a la ruta de la tabla cuando se acceda a la ruta raiz.

children: Si queremos anidar rutas, es decir, si queremos que una ruta tenga rutas hijas, podemos utilizar la propiedad children para definir las rutas hijas de una ruta. Por ejemplo, si queremos que la ruta de la tabla tenga una ruta hija para mostrar los detalles de un producto, podemos utilizar la propiedad children para definir la ruta hija de la ruta de la tabla.

Ahora, vamos al app.html para comenzar a utilizar el routing. Para ello, bastara con meter el componente de rutas, que ya engloba todos los elementos enrutados:

<div class="container mt-3 px-3">
  <app-message></app-message>
  <router-outlet></router-outlet>
</div>

con esto ya estaria, simplemente hay que asegurarse de que el componente esta implementado en el index.html


Para manejar los links entre rutas, en vez de con eventos, vamos a lanzarlo directamente con routerLink, el cual se encarga de navegar a la ruta especificada cuando se hace click en el elemento al que se le ha asignado. Para ello, modificamos los botones de editar y crear para que utilicen routerLink para navegar a la ruta de formulario correspondiente cuando se haga click en ellos:

<button class="btn btn-primary" (click)="createProduct()" routerLink="/form/create">Create Product</button>


Para el boton de crear lo mismo.
Para el de cancelar, simplemente utilizamos routerLink para navegar a la ruta de la tabla cuando se haga click en el boton de cancelar:

<button type="reset" class="btn btn-secondary" routerLink="/">Reset</button>


El componente que vaya a utilizar esta directiva de tipo rutas, va a incorporar la importacion en el .ts.

imports: [CommonModule, RouterModule],


En el formulario, vamos a crear en el constructor una propiedad de tipo ActivatedRoute. Tambien asicoamos el estado de editado a la captura de la ruta (si tiene edit en su path)

Tampoco nos hace falta un handleStateChange, por lo que lo eliminamos.


Ahora cambiamos en el routes.ts las nuevas rutas con parametros:

:modes -> puede ser create o edit
:id -> para el editado

export const routes: Routes = [
    //http://localhost:4200/form/edit/1
    {path: 'form/:mode/:id', component:FormComponent},
    //http://localhost:4200/form/create/
    {path: 'form/:mode', component:FormComponent},
    //http://localhost:4200/
    {path: '',component: TableComponent},
    
];


En el table.html definimos bien el routerLink para que navegue a la ruta correcta dependiendo de si es un edit o un create:

<button class="btn btn-warning btn-sm" (click)="editProduct(item.id!)"
        [routerLink]="['/form', 'edit', item.id]">
          Edit
        </button>

        Para el boton de create:

<button class="btn btn-primary" (click)="createProduct()" [routerLink]="['/form', 'create']">Create Product</button>


Ahora, en el form.component.ts, en el constructor, manejaremos el modo de la pagina de formulario (edicion o creacion), primero recuperando el modo:
- si es editar, cogemos el parametro id de la ruta para cargar el producto a editar, y rellenamos el formulario con los datos del producto a editar.

 constructor(private model: Model, private activeRoute: ActivatedRoute){
    
    activeRoute.paramMap.subscribe(params => {
      this.editing = params.get('mode') === 'edit';
      
    //Obtengo el id si existe
    const idParam = params.get('id');
    if (idParam) {
      const id = Number(idParam);
      const product = this.model.getProduct(id);
      if (product) {
        this.product = {...product};
        this.productForm.patchValue(this.product);
      }
    }
  })
}


Ahora vamos a dejar o permitir que el usuario pueda escribir la ruta directamente en el navegador para acceder a la pagina de edicion o creacion, por lo que, si el usuario escribe la ruta de edicion con un id que no existe, se le redirigira a la pagina de creacion, y si el usuario escribe la ruta de creacion, se le redirigira a la pagina de creacion.

Para ello, en el repositorio, creamos una variable replaySubject que va a guardar una variable de productos (listado). La inicializamos en el constructor, pra que recupere la mas reciente que este guardada.

Tambien en el constructor, nos suscribimos a los datos del dataSource para que cada vez que se actualicen los datos, se actualice el replaySubject con la nueva lista de productos. De esta forma, siempre tendremos la lista de productos mas reciente en el replaySubject, y podremos utilizarla para mostrar los datos en la tabla y para cargar los datos del producto a editar en el formulario. Esto solo se hace para poder recuperar la parte de arriba.



  constructor(private dataSource: RestDataSource) {
    this.products = new Array<Product>();
     this.replaySubject = new ReplaySubject<Product[]>(1);
    this.dataSource.getData().subscribe(data => {
      this.products = data;
      this.replaySubject.next(data);
      this.replaySubject.complete();
    });
  }

  Ahora necesitamos el metodo para recoger el observable del replaySubject para poder utilizarlo en el formulario para cargar los datos del producto a editar. Para ello, creamos el siguiente metodo en el repositorio:

  getProductObservable(id:number): Observable<Product | undefined> {
    let subject = new ReplaySubject<Product | undefined>(1);
    this.replaySubject.subscribe(products => {
      let product = products.find(p => this.locator(p, id));
      subject.next(product);
      subject.complete();
    });
    return subject.asObservable();
  }


  podemos enviar varios parametros en la url de la siguiente forma, creando un queryParams como atributo en elboton:

  <button class="btn btn-primary" (click)="createProduct()" [routerLink]="['/form', 'create']"
 [queryParams]="{name:item.name, category:item.category, price:item.price}">Create Product</button>

 Dentro del constructor del formulario, podemos recuperar estos parametros de la siguiente forma:

  this.activeRoute.queryParamMap.subscribe(queryParams=>{
          const name = queryParams.get('name');
          const category = queryParams.get('category');
          const price = queryParams.get('price');

          if(name) this.productForm.controls['name'].setValue(name);
          if(category) this.productForm.controls['category'].setValue(category);
          if(price) this.productForm.controls['price'].setValue(price);
        })

    
Podemos tambien navegar hacia ciertas rutas a atraves de codigo. A traves del Navigate y NavigateByUrl. Estos pertenecen al objeto Router.

Para ello, inyectamos el Router en el constructor del formulario:

constructor(private model: Model, private activeRoute: ActivatedRoute, private router : Router)

Por lo tanto, como estos metodos limpian todo una vez ejecutan la ruta, en el submit simplemente haria falta guardar el produtco y luego navegar a la ruta de la tabla:

submitForm(){
    if (this.productForm.valid) {
      Object.assign(this.product, this.productForm.value);
      this.model.saveProduct(this.product);
      this.product = new Product();
      this.router.navigateByUrl("/");
    }
  }


  Seguimos teniendo un problema, y es que los mensajes se siguen guardando incluso cuando cambiamos de ruta, por lo que vamos a proceder a arreglarlo:

  En el constructor de messageComponent, inyectamos el Router para poder escuchar los cambios de ruta:

  constructor(private messageService: MessageService, router: Router){
        messageService.messages.subscribe((msg: Message | undefined) => this.lastMessage = msg)
        router.events.subscribe(e=> {
          if ( e instanceof NavigationEnd || e instanceof NavigationCancel) {
            this.lastMessage = undefined;
          }
        })
    }

    Si hay un proceso de navegacion, ya sea que se haya completado o que se haya cancelado, se limpia el mensaje actual para evitar que se muestre un mensaje que ya no es relevante para la nueva ruta.


    Por lo tanto, como vamos a hacer el enrutado a traves de codigo, quitaremos los click de los botones, ya que vamos a navegar via ruta con ellos:

          <td class="text-center">
        <button class="btn btn-danger btn-sm m-1"
                (click)="deleteProduct(item.id!)">
          Delete
        </button>
        <button class="btn btn-warning btn-sm"
        [routerLink]="['/form', 'edit', item.id]"
        [queryParams]="{name:item.name, category:item.category, price:item.price}">
          Edit
        </button>
      </td>
</tr>
</tbody>
</table>
<button class="btn btn-primary" [routerLink]="['/form', 'create']"
 >Create Product</button>

<div>


--------------------------------------------------------------------------------------------------------------------------------------

Navegacion para navegar al siguiente registro:

Vamos a meter, en el repository, dos metodos para recuperar el id del siguiente producto y el id del producto anterior, para poder navegar a ellos desde el formulario. Para ello, añadimos los siguientes metodos al Model:

  getNextProductId(id?: any): Observable<any>{
    let subject = new ReplaySubject<any>(1);
    this.replaySubject.subscribe(products => {
      let nextId = 0;
      let index = products.findIndex(p=> this.locator(p, id));
      if(index > -1){
        nextId = products[products.length > index + 1 ? index + 1 : 0].id ?? 0;
      }else{
        nextId=id || 0;
      }
      subject.next(nextId);
      subject.complete();
    });
        
    return subject;
  }


  getPreviousId(id?: any): Observable<any>{

    let subject = new ReplaySubject<any>(1);
    this.replaySubject.subscribe(products => {
      let nextId = 0;
      let index = products.findIndex(p=> this.locator(p, id));
      if(index > -1){
        nextId = products[products.length > index - 1 ? index - 1 : products.length - 1].id ?? 0;
      }else{
        nextId=id || 0;
      }
      subject.next(nextId);
      subject.complete();
    });
        
    return subject;
  }

Ahora creamos un componente nuevo para guardar El conteo de productos

import { ChangeDetectorRef, Component, KeyValueDiffer, KeyValueDiffers } from '@angular/core';
import { Model } from '../../model/repository.model';
import { Router } from '@angular/router';

@Component({
  selector: 'app-product-count',
  imports: [],
  templateUrl: './product-count.html',
  styleUrl: './product-count.css',
})
export class ProductCount {

  private differ?: KeyValueDiffer<any, any>;
  private count: number = 0;
 
  constructor(private model: Model,
    private keyValueDiffers: KeyValueDiffers,
    private changeDetector: ChangeDetectorRef) {
 
  }
 
  ngOnInit() {
    this.differ = this.keyValueDiffers.find(this.model.getProducts()).create();
  }
 
  private updateCount() {
    this.count = this.model.getProducts.length;
  }
 
  ngDoCheck() {
    if (this.differ?.diff(this.model.getProducts()) != null) {
      this.updateCount();
    };
  }
 
}


Podemos hacer otro para contar las categorias:

import { ChangeDetectorRef, Component, KeyValueDiffer, KeyValueDiffers } from '@angular/core';
import { Model } from '../../model/repository.model';

@Component({
  selector: 'app-category-count',
  imports: [],
  templateUrl: './category-count.html',
  styleUrl: './category-count.css',
})
export class CategoryCount {

  
  private differ?: KeyValueDiffer<any, any>;
  private count: number = 0;
 
  constructor(private model: Model,
    private keyValueDiffers: KeyValueDiffers,
    private changeDetector: ChangeDetectorRef) {
 
  }
 
  ngOnInit() {
    this.differ = this.keyValueDiffers.find(this.model.getProducts()).create();
  }
 
 
 
  ngDoCheck() {
    if (this.differ?.diff(this.model.getProducts()) != null) {
      this.count = this.model.getProducts().map(p=>p.category)
      .filter((category, index, array)=> array.indexOf(category) == index).length;
    };
  }

}



------------------------------------------------------------------------------------------------------

WildCards:

Sirven para definir una ruta que se va a mostrar cuando el usuario acceda a una ruta que no existe en la aplicacion. Para ello, añadimos la siguiente ruta al array de rutas:

{ path: '**', component: NotFound },

RedirectTo:


Redirect to: Sirve para redirigir a una ruta cuando se acceda a otra ruta. Por ejemplo, si queremos redirigir a la ruta de la tabla cuando se acceda a la ruta raiz, podemos utilizar la propiedad redirectTo para redirigir a la ruta de la tabla cuando se acceda a la ruta raiz. Para ello, añadimos la siguiente ruta al array de rutas:

{path: 'does', redirectTo: "/form/create", pathMatch:"prefix"}

Todo lo que empiece por does, redirigira a la ruta de creacion del formulario. El pathMatch se utiliza para especificar si la ruta debe coincidir exactamente con el path o si puede ser un prefijo del path. En este caso, al ser prefix, cualquier ruta que empiece por does redirigira a la ruta de creacion del formulario. Si fuera full, solo la ruta exacta does redirigiria a la ruta de creacion del formulario.


{path: 'table', component: TableComponent},
    {path:"", redirectTo:"/table", pathMatch:"full"},


Mediante estas dos rutas, nos aseguramos de que tanto si viene a la ruta raiz, como si viene a una ruta pelada (solo el localhost), se le redirigira a la ruta de la tabla, evitando asi que el usuario se quede en una pagina de error o en una pagina en blanco.




Vamos a modificar el proyecto para que sea mas eficiente con los componentes nuevos de mas o menos Producto:

en el formulario: metemos esto:

constructor(public model: Model, activeRoute: ActivatedRoute, public router : Router){

activeRoute.params.subscribe(params => {
  if(params["id"]){
    this.editing = true;
    let id = Number(params["id"]);
    this.model.getProductObservable(id).subscribe(product => {
      Object.assign(this.product, product || new Product());
      this.productForm.patchValue(this.product);
    });
  }else if(params["mode"] === 'create'){
    this.editing = false;
  }
})

}


hemos incluido tambien esta ruta en las rutas para las categorias de table:

    {path: 'table/:category', component: TableComponent},

Por lo tanto, nos vamos a la tabla.ts y creamos una variable para guardar las caategorias, y en el constructor, nos suscribimos a los cambios de la ruta para actualizar la categoria seleccionada y mostrar solo los productos de esa categoria.

category: string | null = null;

  constructor(public model : Model, activeRoute: ActivatedRoute) {
    activeRoute.params.subscribe(params => {
      this.category = params['category'] || null;
    });
  }

La finalidad de esto es conseguir filtrar por categoria mediante un selector. Para ello, creamos un metodo getCategories en el repositorio para recuperar las categorias disponibles y debemos filtrar los productos que se muestran en la tabla para que solo se muestren los productos de la categoria seleccionada. Para ello, modificamos el metodo getProducts del repositorio para que filtre los productos por categoria si hay una categoria seleccionada:
   
getProducts(): Product[] {
    return this.model.getProducts().filter(p => this.category == null || p.category == this.category);
  }

  get Categorias(): string[] {
    return (this.model.getProducts().map(p => p.category)
    .filter((c, index, array) => c != null && array.indexOf(c) == index)) as string[];
  }

  Una vez confeccionado esto, en el table.html, añadimos un botonera para seleccionar la categoria y mostrar solo los productos de esa categoria:

<div class="container-fluid">
<div class="row">
<div class="col-auto">
<div class="d-grid gap-2">
  
<button class="btn btn-secondary" routerLink="/"
routerLinkActive="bg-primary" [routerLinkActiveOptions]="{exact:true}">All</button>

<button *ngFor="let category of Categorias"
                class="btn btn-secondary"
                [routerLink]="['/table',category]"
                routerLinkActive="bg-primary"
>
          {{category}}
</button>
</div>
</div>
<div class="col">
<table class="table table-sm table-bordered table-striped">
<thead>
<tr>
<th>ID</th>
<th>Name</th>
<th>Category</th>
<th>Price</th>
<th>Details</th>
<th></th>
</tr>
</thead>
<tbody>
<tr *ngFor="let item of getProducts()">
<td>{{item.id}}</td>
<td>{{item.name}}</td>
<td>{{item.category}}</td>
<td>{{item.price | currency:"USD" }}</td>
<td>
<ng-container *ngIf="item.details else empty">
                {{ item.details?.supplier }}, {{ item.details?.keywords}}
</ng-container>
<ng-template #empty>(None)</ng-template>
</td>
<td class="text-center">
<button class="btn btn-danger btn-sm m-1"
                      (click)="deleteProduct(item.id)">
                Delete
</button>
<button class="btn btn-warning btn-sm"
                      [routerLink]="['/form','edit',item.id]"
                      [queryParams]="{ name:item.name, category:item.category, price:item.price}">
                Edit
</button>
</td>
</tr>
</tbody>
</table>
</div>
</div>
</div>
<div class="gap-2 text-center">
<button class="btn btn-primary mt-1"
          [routerLink]="['/form','create']">
    Create New Product
</button>
<button class="btn btn-danger mt-1" (click)="deleteProduct(-1)">
    Generate HTTP Error
</button>
<button class="btn btn-danger mt-1" routerLink="/does/not/exit">
    Generate Routing Error
</button>
</div>


despues, en el formulario, creamos la botonera de paginador, los cuales van a llamar a los metodos de getNextProductId y getPreviousId del repositorio para recuperar el id del siguiente producto o del producto anterior, y luego, van a navegar a la ruta de edicion del producto correspondiente utilizando el id recuperado. Para ello, añadimos la siguiente botonera al formulario:

<div *ngIf="editing" class="p-2">
  <button class="btn btn-secondary m-1"
    [routerLink]="['/form','edit',model.getPreviousProductId(product.id) | async]"
  >Previous
  </button>
  <button class="btn btn-secondary m-1"
  [routerLink]="['/form','edit',model.getNextProductId(product.id) | async]"
  >Next
  </button>
</div>


<form [formGroup]="productForm" #form="ngForm" (ngSubmit)="submitForm()">
<div class="form-group">
<label>Name</label>
<input class="form-control" formControlName="name"/>

<ul class="text-danger list-unstyled mt-1">
    <li *validationErrors="productForm; control:'name'; let err">{{ err }}</li>
</ul>
</div>

<div class="form-group">
<label>Category</label>
<input class="form-control" formControlName="category"/>
<ul class="text-danger list-unstyled mt-1">
    <li *validationErrors="productForm; control:'category'; let err">{{ err }}</li>
</ul>
</div>

<div class="form-group">
<label>Price</label>
<input class="form-control" formControlName="price" [high]="300" [low]="100"/>
<ul class="text-danger list-unstyled mt-1">
    <li *validationErrors="productForm; control:'price'; let err">{{ err }}</li>
</ul>
</div>

<ng-container formGroupName="details" class="border p-2 mb-3">
    <div class="form-group">
      <label>Supplier</label>
      <input class="form-control" formControlName="supplier">
      <ul class="text-danger list-unstyled mt-1">
        <li *validationErrors="productForm; control:'details.supplier';label:'supplier'; let err">{{ err }}</li>
      </ul>
    </div> <ng-container formGroupName="keywords">
      <button type="button" class="btn btn-sm btn-primary my-2" (click)="addKeywordControl()">Add Keyword</button>
      <ul class="text-danger list-unstyled mt-1">
        <li *validationErrors="productForm; control:'details.keywords'; label: 'keywords'; let err">
          {{err}}
        </li>
      </ul>
 
      <div class="form-group" *ngFor="let c of keywordGroup.controls; let i = index">
        <label>Keyword {{i + 1}}</label>
        <div class="input-group">
          <input class="form-control" [formControlName]="i">
          <button type="button" class="btn btn-sm btn-danger mb-2" (click)="removeKeywordControl(i)">Remove</button>
        </div>
        <ul class="text-danger list-unstyled mt-1">
          <li *validationErrors="productForm;
                control:'details.keywords.' + i;
                label:'keyword';
                let err">
            {{ err }}
          </li>
        </ul>
      </div>
    </ng-container>
  </ng-container>

<div>
    <button type="submit" class="btn btn-primary" [class.bg-warning]="editing">
      {{ editing ? 'Save' : 'Create' }}
    </button>
    <button type="reset" class="btn btn-secondary" routerLink="/">Reset</button>
  </div>
  

 
</form>





Importante el orden de las rutas en el approutes

import { RouterModule, Routes } from '@angular/router';
import { FormComponent } from './core/form/form';
import { TableComponent } from './core/table/table';
import { NotFound } from './core/not-found/not-found';

export const routes: Routes = [
    //http://localhost:4200/form/edit/1
    {path: 'form/:mode/:id', component:FormComponent},
    //http://localhost:4200/form/create/
    {path: 'form/:mode', component:FormComponent},
    //http://localhost:4200/
    {path: '',component: TableComponent},
    {path: 'does', redirectTo: "/form/create", pathMatch:"prefix"},
    {path: 'table', component: TableComponent},
    {path: 'table/:category', component: TableComponent},
    {path:"", redirectTo:"/table", pathMatch:"full"},
    { path: '**', component: NotFound },
    
];



Ahora vamos a crear subrutas para hacer botones con el conteo de productos y categorias. Para ello, añadimos las siguientes rutas al array de rutas:

export const routes: Routes = [
    //http://localhost:4200/form/edit/1
    {path: 'form/:mode/:id', component:FormComponent},
    //http://localhost:4200/form/create/
    {path: 'form/:mode', component:FormComponent},
    //http://localhost:4200/
    {path: '',component: TableComponent},
    {path: 'does', redirectTo: "/form/create", pathMatch:"prefix"},
    {path: 'table', component: TableComponent,
        children:[
            {path: 'products' ,component:ProductCount},
            {path: 'categories' ,component:CategoryCount},
        ]
    },


Luego, en los botones de onteo de productos y categorias, modificamos el routerLink para que navegue a la ruta de conteo de productos o categorias correspondiente cuando se haga click en ellos:

<button *ngFor="let category of Categorias"
                class="btn btn-secondary"
                [routerLink]="['/table',category]"
                routerLinkActive="bg-primary"
>
          {{category}}
</button>
</div>
</div>
<div class="col">
    <button class="btn btn-info mx-1" routerLink="/table/products">Count Products</button>
    <button class="btn btn-primary mx-1" routerLink="/table/categories">Count Categories</button>
    <button class="btn btn-secondary mx-1" routerLink="/">Counter Neither</button>
    <div class="my-2">
        <router-outlet></router-outlet>
    </div>
<table class="table table-sm table-bordered table-striped">



Estos botones, a trave de las rutas, lo que hacen es mostrar el conteo de productos o categorias en la parte de abajo, debajo de los botones, ya que el router-outlet se encarga de mostrar el componente correspondiente a la ruta seleccionada. Si se selecciona la ruta de conteo de productos, se mostrara el conteo de productos a traver del metodo getCount() del componente correspondiente(... .ts), y si se selecciona la ruta de conteo de categorias, se mostrara el conteo de categorias. Si se selecciona la ruta raiz, no se mostrara ningun conteo.

 private updateCount() {
    this.count = this.model.getProducts().length;
  }