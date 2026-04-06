
----------------------------------------------------------------------------
  

  Se ha modificado el UI para que ahora la tabla y el formulario se coloquen horizontalmente uno al lado del otro.
  Una vez hecho esto, modificamos el metodo addProduct para guardar directamente el producto, utilizando e metodo saveProduct().


  Directivas Attribute:
  Funciona con decoradores. Modifican a los elementos (la apariencia) que se les aplica mediante codigo.

  Vamos a crear una seccion de directivas(capeta src/directives):

  PS C:\Users\Administrador\Desktop\Angular\example> cd src/directives
  PS C:\Users\Administrador\Desktop\Angular\example\src\directives> ng generate directive attr.directive


1. Si queremos cambiar el nombre de la directiva, en el selector, podremos cambiarlo:
    @Directive({
      selector: '[pa-attr]', //Selector que lo maneja
    })

    Mediante este selector, podremos acceder al codigo de la directiva desde cualquier componente.

2. En el constructor, podremos acceder al elemento al que se le aplica la directiva mediante  ElementRef:

    export class PaAttrDirective {

    constructor(element:ElementRef)
   constructor(element:ElementRef) { 

    element.nativeElement.classList.add("bg-success", "fw-bold");

  }

    }

    Dentro del constructor, podemos asignarle o cambiarle la apariencia a la etiqueta HTML (elemento) mediante classList. add o lo que haga falta.

  3. El siguiente paso sera importar el modulo en el product.ts o en la clase que se necesite:
  @Component({
  selector: 'app-product',
  imports: [CommonModule, FormsModule, PaAttrDirective],
  standalone: true, // Obligatorio cuando usemos FormsModule
  templateUrl: './product.html',
  styleUrl: './product.css',
})

4. Por ultimo, se pone la directiva en el html como si de un atributo normal se tratase:
<td pa-attr>{{item.name}}</td>

5. Se pueden hacer modificaciones a los propias directivas, como por ejemplo:

export class PaAttrDirective {

  constructor(element:ElementRef, @Attribute("pa-attr-class") bgClass:string) { 

    element.nativeElement.classList.add(bgClass || "bg-success", "fw-bold");

  }

  mediante el decorador @attribute, le podemos añadir a la directiva una variante para que se pueda utilizar tambien, recibiendo el nombre de esta variante como parametro en el constructor. Si no se le pasa nada, se le asignara un valor por defecto.

  Un ejemplo de su uso seria:
  <tbody>
        <tr *ngFor="let item of getProducts(); let i = index">
          <td>{{i + 1}}</td>
          <td pa-attr>{{item.name}}</td>
          <td pa-attr pa-attr-class="bg-warning">{{item.category}}</td>
          <td pa-attr pa-attr-class="bg-info">${{item.price}}</td>

        </tr>
      </tbody>
  Si se usa la directiva directamente, aplicara el color por defecto (success). Si se le pasa la variante, aplicara el color que se le pase (warning, info...etc).

  Vamos a  definir ahora un @Input, el cual sirve para enlazar una condicion de la directiva con una variable del componente padre.

   @Input("pa-attr")
    bgClass:string | null = null;

     ngOnInit() {
      this.element.nativeElement.classList.add(this.bgClass || 'bg-primary');
    }


    El @Input, le indica al decorador que va a recibir un valor desde el componente padre.(el ts que lo use).

    El ngOnInit, se ejecuta al iniciar la directiva, y en este caso, le asigna a la clase del elemento el valor que reciba el input bgClass o si no recibe nada, le asigna un color por defecto (primary). Dice "ya estoy listo, haz lo que tengas que hacer".

    En este caso, hemos definido un input llamado pa-attr, el cual va a recibir una variable bgClass de tipo string o null. En el ngOnInit, se le asignara a la clase del elemento el valor de bgClass o si no tiene nada, se le asignara un color por defecto (primary).

    en el HTML, podremos aplicar dicha directiva de la siguiente manera:
    <td [pa-attr]="item.category == 'Soccer' ? 'table-info' : null">{{item.category}}</td>

    De esta manera, si la categoria del producto es Soccer, se le aplicara la clase table-info, si no, no se le aplicara ninguna clase. y se aplicara la clase por defecto (primary) definida en la directiva.

  Ciclo de vida de las directivas y componentes:(@Input y @Output)
    ngOnInit -> "Ya estoy listo, haz lo que tengas que hacer". Inicializa la variable o lo que haga falta.
    ngOnChanges -> "Algo ha cambiado, haz lo que tengas que hacer". Se ejecuta cuando una variable vinculada a un @Input cambia de valor.
    ngToCheck -> Hace revisiones manuales 
    ngOnDestroy -> "Me voy a destruir, haz lo que tengas que hacer". Se ejecuta justo antes de que el componente o directiva sea destruido.

    En nuestra directiva, vamos a implementar el ngOnChanges para que cada vez que cambie el valor del @Input, se ejecute un codigo determinado.

    export class PaAttrDirective {

  constructor( private element:ElementRef) { }

    @Input("pa-attr")
    bgClass:string | null = null;

    ngOnInit() {
      this.element.nativeElement.classList.add(this.bgClass || 'bg-primary');
    }

    ngOnChanges(changes: SimpleChange) {
      const className = this.bgClass || 'bg-success';

      this.element.nativeElement.classList.add(className, "fw-bold");
    }

    De este modo, cada vez que agreguemos un elemento nuevo a la tabla, La directiva detectara los cambios en el @Input y se ejecutara el ngOnChanges, aplicando la clase correspondiente al elemento.


    Con el output, podemos manejar eventos para que cada vez que se produzcan y salgan datos desde el html con eventos personalizados, se ejecuten codigos en el componente padre.

    export class PaAttrDirective {


  constructor( private element:ElementRef) {
    this.element.nativeElement.addEventListener("click", () => {
      if (this.product !=null){
        this.click.emit(this.product.category)
      }
    })
  }

   @Input("pa-product")
   product:Product = new Product();

    @Input("pa-attr")
    bgClass:string | null = null;

    @Output("pa-category")
    click = new EventEmitter<string>();

    ngOnInit() {
      this.element.nativeElement.classList.add(this.bgClass || 'bg-primary');
    }

    ngOnChanges(changes: { [property: string]: SimpleChange }) {
      let change = changes['bgClass'];
      let classList = this.element.nativeElement.classList;
      if (!change.isFirstChange() && classList.contains(change.previousValue)) {
        classList.remove(change.previousValue);
      }
      if(!classList.contains(change.currentValue)){
        classList.add(change.currentValue );
      }
    }



    Resumen:

Este input se usa para recibir y modificar un css:

     @Input("pa-product")
   product:Product = new Product();

   Este gestiona un objeto product:
   @Input("pa-attr")
    bgClass:string | null = null;

    El output se usa para gestionar un evento personalizado, con el valor de la categoria del producto cuando
    se realiza la accion click:

    @Output("pa-category")
    click = new EventEmitter<string>();

    Vease su implementacion en el html:

    <td [pa-attr]="getProducts().length < 6 ? 'table-success' : 'table-warning'"
            [pa-product] = "item"  (pa-category)="newProduct.category = $event" >{{item.category}}</td>
    <td [pa-attr]="'table-info'">${{item.price}}</td>



    Esto se puede hacer de una manera mas sencilla con la libreria HostListener.

    ----------------------------------------------------------------------------
    HOSTLISTENER:
    Permite escuchar eventos del DOM en la directiva o componente.

    Lo primero sera hostear la propiedad class (ya no utilizamos bgClass con esto)

    @Input("pa-attr")
    @HostBinding('class')
    bgClass:string | null = null;


tampoco nos hace falta el onChange, por loque podemos comentarlo de momento.
Necesitaremos un @HostListener para escuchar el evento click:

    @HostListener('click')
    triggerCustomEvent() {
      if (this.product != null) {
        this.click.emit(this.product.category);
      }
    }

    esto hace lo mismo que lo que teniamos en el constructor, pero de una manera mas limpia y sencilla. Ahorramos muchisimo codigo.


twoway.directive.ts
  Vamos a crear una nueva directiva que va a ser capaz de manejar tanto la ida como la vuelta de datos entre el componente padre y la directiva hija.

  @Directive({
  selector: 'input[paModel]',
  exportAs : "paModel"
})

Creamos la directiva y la vamos a etiquetar de tal manera que la puedan utilizar todos los inputs que tengan el atributo paModel, y lo exportamos como paModel para poder usarla en el HTML.

Creamos un imput y un HostBinding, y en el onChanges, recogemos la propiedad que ha cambiado

Debemos crear tambien un Output para emitir los cambios al componente padre.

  @Input("paModel")
  fieldValue: string = ""

  @HostBinding("value")
  fieldValue: string = ""

  @Output("paModelChange")
  update = new EventEmitter<string>();

  ngOnChanges(changes: {[property:string]:SimpleChange)} {
    let change = changes['fieldValue'];
    this.fieldValue = change.currentValue;
  }

  Ahora debemos escuchar el evento input del elemento al que se le aplica la directiva, para ello usamos HostListener:

  @HostListener("input", ["$event"])
  updateValue(event:Event) {
    const input = event.target as HTMLInputElement | null;
    const newValue = input?.value ?? '';

    this.fieldValue = newValue;
    this.update.emit(newValue);
    this.direction = 'Element';
  }

  De este modo, cada vez que se produzca un evento input en el elemento, se ejecutara el metodo onInput, el cual emitira el valor del input al componente padre mediante el output update.

 

  Finalmente, debemos importar la directiva en el componente product.ts:

  @Component({
  selector: 'app-product',
  imports: [CommonModule, FormsModule, PaAttrDirective, PaTwoWayDirective],
  standalone: true, // Obligatorio cuando usemos FormsModule
  templateUrl: './product.html',
  styleUrl: './product.css',
})

y pintamos lo necesario en el html: un nuevo input para el nombre del producto, utilizando la directiva paModel:

  <div class="form-group bg-info text-white p-2">
        <label>Name: </label>
        <input class="bg-primary text-white form-control" [paModel]="newProduct.name"
          (paModelChange)="newProduct.name = $event" />


          Se puede usar de la siguiente manera tambien, ya que ambos se dirigen al mismo punto:

          [(paModel)]="newProduct.name"




--------------------------------------------------------------------------------------------



