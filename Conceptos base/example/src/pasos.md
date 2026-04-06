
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

Directivas estructurales:
Modifican la estructura del DOM, añadiendo o eliminando elementos. Se identifican por el asterisco (*) antes de su nombre cuando las llamamos en el HTML.

Vamos a trabajar sobre una tabla y un checkbox. Priemro, vamos a hacerlo de la forma primitiva para asociar bien las caraceteristicas que necesita el template para despues crear la directiva:

El HTML quedaria asi:
<div class="p-2">
  <div>
    <input type="checkbox" class="form-check-input" [(ngModel)]="showTable"/>
    <label class="form-check-label">Show Table</label>
  </div>

  <ng-template [ngIf]="showTable">
  <table class="table table-bordered table-striped">
    <thead>
      <tr><th></th><th>Name</th><th>Category</th><th>Price</th></tr>
    </thead>
  <tbody>
  .
  .
  .

  Mediante la variable booleana que va asociada al checkbox, y la cual cambiara dependiendo del estado del checkbox, podremos mostrar u ocultar la tabla. Para ello, utilizamos la directiva ngIf, la cual se encarga de añadir o eliminar el elemento del DOM dependiendo de la condicion que le pasemos (en este caso, showTable).


  Vamos a hacer el paso contrario...Con la directiva Estructural. Una vez creada, le ponemos de nombre al selector [paIf], y creamos el template y el container en el constructor.

  
@Directive({
  selector: '[paIf]',
})
export class StructureDirective implements OnChanges {


  constructor(container:ViewContainerRef, template:TemplateRef<Object>) {}

}

Creamos un Input que va a manejra la directiva paIf, y cuyo resultados vaa guardar en una variable expressionResult de tipo booleano o indefinido.

@Input('paIf') 
  expressionResult : boolean | undefined;

  Tambien vamos a implementar el onChanges en la directiva.

  ngOnChanges(changes: SimpleChanges) {

    let change = changes["expressionResult"];

    if (!change.isFirstChange() && change.currentValue) {
      this.container.clear();
    } else {
      this.container.createEmbeddedView(this.template);
      // Ocultar el elemento
    }

    Si el valor del cambio no ees la prin¡mera vez que cambia (aunque no haya onInit, el onChanges se ejecuta la primera vez que se asigna un valor a la variable), y el valor actual del cambio es true, se limpia el container, eliminando el elemento del DOM. Si no, se crea una vista embebida del template en el container, mostrando el elemento en el DOM.

    Ya esta la directiva creada por completo ( por el momento.) Ahora, para usarla, debemos importarla en el HTML donde la vayamos a usar (en este caso, product.ts):

<table *paIf="showTable" class="table table-bordered table-striped">
    <thead>
      <tr><th></th><th>Name</th><th>Category</th><th>Price</th></tr>
    </thead>
  <tbody>
  <tr *ngFor="let item of getProducts(); let i = index"
.
.
.

Como se puede ver, se aplica la directiva directamente sobre la tabla, pasandole la variable booleana que maneja el checkBox. De esta manera, cada vez que se cambie el estado del checkbox, se ejecutara el onChanges de la directiva, mostrando u ocultando la tabla dependiendo del valor de showTable. YA NO HACE FALTA UN TEMPLATE, ya que lo maneja la directiva internamente.

Vamos ahora a hacer lo mismo en el cuerpo de la tabla para un ngFor. Usando el metodo tradicional, habria que hace algo parecido con un template en el body de la tabla:

   <ng-template *ngFor="let item of getProducts(); let i = index">
 <tr><td></td></tr>
    </ng-template>

    Para hacerlo con directivas, vamos a crear el iterator-directive, le creamos los parametros del constructor con el container y el template, y con un onInit( queremos que nada mas empezar pinte los elementos de la tabla), y un input para recibir la lista de productos).

    export class PaIteratorDirective {
 
  constructor(private container: ViewContainerRef, private template: TemplateRef<Object>) { }
 
  @Input ('paForOf')
  dataSource : any;
 
  ngOnInit() {
    this.container.clear();
    for(let i = 0; i < this.dataSource.length; i++) {
      this.container.createEmbeddedView(this.template, new PaIteratorContext(this.dataSource[i])
    );
    }
  }
}

class PaIteratorContext {
  constructor(public $implicit: any) {}
}
 
 Por ultimo, por cada fila o dato, creamos un template con el contexto de la directiva, y construimos el objeto con la clase del context (se puede llamar como quieras), la cual va a "construir" el objeto "Dato".

 "Explicar esto mas detenidamente....".

 Tambien le podemos pasar tooodas las variables de contexto que queramos, como el index, el first, el last...etc. Para ello, solo tenemos que añadirlas a la clase del context y pasarlas al crear la vista embebida. Estas variables las metemos en el constructor y las inicialimaos. De tal manera que ahora, cada objeto que se cree va a poder tener acceso a todas estas variables para pintar estilos en las tablas. Por lo tanto, el onInit y el constructor quedarian asi:

   ngOnInit() {
    this.container.clear();
    for(let i = 0; i < this.dataSource.length; i++) {
      this.container.createEmbeddedView(this.template, new PaIteratorContext(this.dataSource[i], i, this.dataSource.length));
    }
  }
}

class PaIteratorContext {
  odd:boolean; even:boolean; first : boolean; last: boolean;
  constructor(public $implicit: any, public index:number, total: number) {
    this.odd = (index % 2) === 1;
    this.even = !this.odd;
    this.first = index === 0;
    this.last = index === total - 1;
  }
}

this.dataSource[i] hace referencia al $implicit(el objeto), i hace referencia al indice, y this.dataSource.length hace referencia al total de elementos, para poder calcular el first y el last.

Por ultimo, en el html ya no nos hace falta el template, simplemente aplicamos la directiva al tr, pasandole la lista de productos, junto con la declaracion de las variables index, first, last...las cuales van a inicializarse CONL¿ LAS VARIABLES QUE HEMOS CREADO EN EL CONTEXTO DE LA DIRECTIVA, y podremos usarlas para pintar estilos en la tabla:

  <tr *paFor="let item of getProducts(); let i = index; let first = first; let last = last; let odd = odd; let even = even"
          [ngClass]="odd ? 'table-secondary' : 'table-light'">
          <td>{{i + 1}}</td>
          <td>{{item.name}}</td>
          <td>{{item.category}}</td>
          <td>${{item.price}}</td>
        </tr>

  DATO IMPORTANTE: Siempre que se cree una directiva para un for, debe terminar su nombre (en la implementacion del HTML) en For, da igual el nombre que le hayamos puesto en la directiva, si no fallara.

//Deteccion de cambios de los elementos a nivel individual (elemento a elemento):

  Ahora vamos a hacer que en cada elemento, cada cierto tiempo, se actualice el precio del producto y se pinten los cambios en la tabla. Para ello, vamos a modificar el onInit de la directiva para que cada vez que se cree una vista embebida, se ejecute un setInterval que actualice el precio del producto cada 2 segundos, y se detecten los cambios para que se pinten en la tabla.

  Es importante recalcar que $implicit hace referencia al objeto que hemos creado en el context. Tambien debemos crear una Vista en el vontexto (view: EmbeddedViewRef<any>) para poder detectar los cambios y pintarlos en la tabla.

  El total quedaria asi:

  ngOnInit() {
    this.container.clear();
    for(let i = 0; i < this.dataSource.length; i++) {
      const view =this.container.createEmbeddedView(this.template,
         new PaIteratorContext(this.dataSource[i], i, this.dataSource.length));

         (view.context as PaIteratorContext).view = view;
    }
  }
}

class PaIteratorContext {
  odd:boolean; even:boolean; first : boolean; last: boolean;
  view!:EmbeddedViewRef<any>;
  constructor(public $implicit: any, public index:number, total: number) {
    this.odd = (index % 2) === 1;
    this.even = !this.odd;
    this.first = index === 0;
    this.last = index === total - 1;

    setInterval(() => {
      this.odd = !this.odd;
      this.even = !this.even;
      this.$implicit.price++;
      this.view.detectChanges();
    },2000);
  }

  En el onInit, creamos una view para cada elemento, y le asignamos el objeto del producto al $implicit del contexto. Luego, en el constructor del contexto, creamos un setInterval que actualiza el precio del producto cada 2 segundos, y detecta los cambios para que se pinten en la tabla. Insisto, es necesario crear una vista en el contexto para despues detectar los cambios posibles que haya habido en el producto, y que se pinten en la tabla. De lo contrario, aunque se actualice el precio del producto, no se pintaran los cambios en la tabla.


//Deteccion de cambios a nivel global (todos los elementos)

Aqui hay algo importante, vamos a detectar los cambios que se produzcan, pero para esto no nos vale usar el onChange, debemos usar el ngDoCheck, ya que el doCheck trabaja con estructuras y cambios del arbol DOM, mientras que el onChange trabaja con cambios de variables. Por lo tanto, si queremos detectar cambios en la estructura del DOM, debemos usar el ngDoCheck.

  ngDoCheck(){
    this.updateContent();
  }

  private updateContent() {
    this.container.clear();
    for(let i = 0; i < this.dataSource.length; i++) {
    this.container.createEmbeddedView(this.template,
       new PaIteratorContext(this.dataSource[i], i, this.dataSource.length));
    }
  }
}

class PaIteratorContext {
  odd:boolean; even:boolean; first : boolean; last: boolean;
  view!:EmbeddedViewRef<any>;
  constructor(public $implicit: any, public index:number, total: number) {
    this.odd = (index % 2) === 1;
    this.even = !this.odd;
    this.first = index === 0;
    this.last = index === total - 1;

  }

Entonces cada vez que se produzca un cambio en la estructura del DOM, se ejecutara el ngDoCheck, el cual llamara al metodo updateContent, el cual se encargara de actualizar toda la tabla, pintando los cambios que se hayan producido en los productos. Es decir, cada vez que se produzca un cambio en la estructura del DOM, se volvera a pintar toda la tabla con los cambios actualizados. Esto es a nivel global, ya que se detectan los cambios en toda la estructura del DOM, y no a nivel individual como antes.


Pasamos, en el iterator.directives, a declarar una variable differs para guardar las diferencias que se produzcan en la estructura del DOM, y un constructor para inicializarla:

  private differs: IterableDiffer<any> | undefined;

tambien necesitamos el chivato en el constructor para detectar los cambios:

constructor(private container: ViewContainerRef, private template: TemplateRef<Object>, private differs: IterableDiffers) { }

ahora, en el onInit cambia la historia. Implementamos un onInit, y cargamos en la variable differs. La variable differs es de tipo Iterable, lo que quiere decir que permite recoger varios cambios( coomo una coleccion. Entonces, cada vez que se produzca un cambio en la estructura del DOM, se guardara en la variable differs, y podremos acceder a ella para pintar los cambios en la tabla.

  ngOnInit(){
    this.differ = <IterableDiffer<any>> this.differs.find(this.dataSource).create();
  }

  En el onInit, se carga la variable differ con las diferencias que se produzcan en la estructura del DOM, utilizando el metodo find para encontrar la diferencia correspondiente a la dataSource, y el metodo create para crear una nueva diferencia. De esta manera, cada vez que se produzca un cambio en la estructura del DOM, se guardara en la variable differ, y podremos acceder a ella para pintar los cambios en la tabla.

Ahora, en el ngDoCheck, vamos a acceder a la variable differ para detectar los cambios que se hayan producido en la estructura del DOM, y pintarlos en la tabla. Para ello, utilizamos el metodo diff de la variable differ, el cual devuelve un objeto con las diferencias que se hayan producido en la estructura del DOM. Si el objeto no es null, significa que se han producido cambios, y podemos acceder a ellos para pintarlos en la tabla.

  ngDoCheck(){
    console.log("ngDoCheck Called");
    let changes = this.differ?.diff(this.dataSource);
    
    if(changes != null){
      let arr: IterableChangeRecord<any>[]  = [];
      changes.forEachAddedItem((record) => arr.push(record));

    }
    // this.updateContent();
   }

   En el ngDoCheck, se accede a la variable differ para detectar los cambios que se hayan producido en la estructura del DOM, utilizando el metodo diff para obtener las diferencias. Si el objeto de diferencias no es null, significa que se han producido cambios, y se pueden acceder a ellos para pintarlos en la tabla. En este caso, se utiliza el metodo forEachAddedItem para recorrer las diferencias y guardar los elementos añadidos en un array. Luego, se podria utilizar ese array para pintar los cambios en la tabla.

    let arr: IterableChangeRecord<any>[]  = [];
      changes.forEachAddedItem((record) => arr.push(record));

   Por lo que el metodo updateContent ya no hace falta, ya que ahora se detectan los cambios a nivel global utilizando la variable differ, y se pueden pintar los cambios en la tabla sin necesidad de volver a pintar toda la tabla cada vez que se produzca un cambio.


    Ahora pasamos al array arr, el cual contiene los elementos añadidos a la estructura del DOM, y lo recorremos para pintar los cambios en la tabla. Para ello, podemos utilizar el metodo forEach para recorrer el array, y dentro del forEach, podemos utilizar el metodo createEmbeddedView para crear una vista embebida del template para cada elemento añadido, y pintarlo en la tabla.

    arr.forEach(addition=>{
        if(addition.currentIndex != null){
          this.container.createEmbeddedView(this.template,
            new PaIteratorContext(addition.item, addition.currentIndex, this.dataSource.length));
        }
Ahora, en el product.ts creamos un metodo deleteProduct para borrar un producto por id. En el html añadimos una celda a la tabla para meter un boton de borrado, y le asociamos el metodo deleteProduct al evento click del boton, pasandole el id del producto a borrar. De esta manera, cada vez que se pulse el boton de borrado, se ejecutara el metodo deleteProduct, el cual borrara el producto correspondiente por id, y se detectaran los cambios en la estructura del DOM para pintar la tabla actualizada sin el producto borrado.

Ahora, volvemos al iterator, y generamos una nueva variable  views, que va a ser un mapa (clave-valor) en la que la clave va a ser de cualquier tipo, mientras que el valor va a ser de tipo PAIteratorContext, y lo inicializamos con un nuevo MAP

private views: Map<any,PaIteratorContext> = new Map<any,PaIteratorContext>();

Tambien creamos en la clase PAIterator un view:ViewRef | null para poder guardar la vista de cada elemento, y asi poder eliminarla cuando se borre un producto.

Cuando ya tenemos la view definida por completo, cuando recorramos el array de elementos añadidos, cada vez que se añada un elemento, se creara una vista embebida del template para ese elemento, y se guardara en el mapa views con la clave correspondiente al id del producto. De esta manera, cada vez que se borre un producto, se podra acceder a su vista a traves del mapa views, y eliminarla de la tabla.


if(changes != null){
      let arr: IterableChangeRecord<any>[]  = [];
      changes.forEachAddedItem((record) => arr.push(record));
      arr.forEach(addition=>{
        if(addition.currentIndex != null){
          let context = new PaIteratorContext(addition.item, addition.currentIndex, arr.length);
          context.view = this.container.createEmbeddedView(this.template, context);
          this.views.set(addition.trackById, context);
          this.container.createEmbeddedView(this.template,
            new PaIteratorContext(addition.item, addition.currentIndex, this.dataSource.length));
        }
      })

Ahora, solo nos falta acceder al elemento a elminiar y reestructurar la lista:
      let removals = false;
      changes.forEachRemovedItem(removal =>{
        removals = true;
        let context = this.views.get(removal. trackById);
        if(context != null && context.view != null){
          this.container.remove(this.container.indexOf(context.view));
          this.views.delete(removal.trackById);
        }
      })


TODO ESTO SE PUEDE SUSTITUIR  DIRECTAMENTE POR UN NGFOR, YA QUE EL NGFOR YA TIENE TODA ESTA LOGICA IMPLEMENTADA POR DEBAJO, PERO ES IMPORTANTE ENTENDER COMO FUNCIONA POR DENTRO PARA PODER CREAR NUEVAS DIRECTIVAS ESTRUCTURALES PERSONALIZADAS SI SE NECESITA.

--------------------------------------------------------------------------------------------------------

COMPONENTS:

Creamos una carpeta components, y dentro de ella, un nuevo componente llamado productForm y otro ProductTable. Para implementarlos, simplemente tendremos que importarlos en el componente product, y meterlos tambien en el html del componente product, para que se muestren en la pantalla. De esta manera, el componente product se encargara de gestionar la logica de negocio y el estado de los productos, mientras que el componente productForm se encargara de mostrar el formulario para añadir nuevos productos, y el componente productTable se encargara de mostrar la tabla con los productos.:


    <div class=""container-fluid>
        <div class="row p-2 bg-success">
        <div class="col-4 p-2 bg-success text-white">
        <app-product-form></app-product-form>
        </div>
        <div class="col p-2 bg-primary text-white">
        <app-product-table></app-product-table>
        </div>
        </div>
        </div>


y en el .ts:

 
@Component({
  selector: 'app-product',
  imports: [CommonModule, FormsModule, PaAttrDirective,PaModel,
     PaStructureDirective, PaIteratorDirective, ProductTableComponent, ProductFormComponent],

Vamos ahora con el product-table.ts. Aqui nos hace falta definir el modelo con un input para recibir la lista de productos desde el componente padre, y un metodo getProducts para devolver la lista de productos al html del componente product-table, para que se muestre en la tabla. Ademas, vamos a definir las operaciones CRUD aqui tambien, (getProducts, getProduct y deleteProduct)


@Component({
  selector: 'app-product-table',
  imports: [PaIteratorDirective],
  templateUrl: './product-table.html',
  styleUrl: './product-table.css',
})
export class ProductTableComponent {
  

  @Input("model")
  dataModel: Model | undefined;

  getProduct(key: number) : Product[] | undefined {
    return this.dataModel?.getProducts();
}
}

Por ultimo, en el HTML de product le pasamos al componente el dato o datos que necesita para funcionar ( los que tiene definidos en el Input, en este caso un modelo con la lista de productos):

<div class=""container-fluid>
        <div class="row p-2 bg-success">
        <div class="col-4 p-2 bg-success text-white">
        <app-product-form></app-product-form>
        </div>
        <div class="col p-2 bg-primary text-white">
        <app-product-table [model]="model"></app-product-table>
        </div>
        </div>
        </div>

Meteremos la tabla en el html del componente product-table, y el formulario en el html del componente product-form, para que cada uno se encargue de mostrar lo que le corresponde. De esta manera, el componente product se encargara de gestionar la logica de negocio y el estado de los productos, mientras que el componente productForm se encargara de mostrar el formulario para añadir nuevos productos, y el componente productTable se encargara de mostrar la tabla con los productos.


En el componente formulario, generamos un output que se va a encargar de emitir el nuevo producto creado al componente padre, para que este lo añada a la lista de productos y se muestre en la tabla. De esta manera, cada vez que se cree un nuevo producto en el formulario, se emitira al componente padre, el cual lo añadira a la lista de productos y se mostrara en la tabla.

export class ProductFormComponent {
  newProduct: Product = new Product();
  model: Model = new Model();

@Output("paNewProduct")
  newProductEvent = new EventEmitter<Product>();


Es importante explicar que aqui no es necesario que reciba nada (Input), ya que como el formulario no necesita nada mas que tener la estructura del odelo para crearlos, no necesita recibir ni una lista, ni un producto ni nada, por lo que solo importara el modelo y ya esta. El formulario se encargara de crear el nuevo producto, y emitirlo al componente padre para que este lo añada a la lista de productos y se muestre en la tabla.

export class ProductFormComponent {
  newProduct: Product = new Product();
  model: Model = new Model();

@Output("paNewProduct")
  newProductEvent = new EventEmitter<Product>();

  Ahora, incorporamos el formulario con validaciones de siempre, junto con el metodo de submiteo del formulario, el cual se encargara de emitir el nuevo producto creado al componente padre para que este lo añada a la lista de productos y se muestre en la tabla. Tambien los metodos de validacion.

  El metodo submit ahora cambia. en vez de meter el producto en addProduct(), lo envia a traves de un evento del output al componente padre, el cual se encargara de añadirlo a la lista de productos y se mostrara en la tabla. De esta manera, el formulario se encargara de crear el nuevo producto, y emitirlo al componente padre para que este lo añada a la lista de productos y se muestre en la tabla..

  export class ProductFormComponent {
  newProduct: Product = new Product();
  model: Model = new Model();

@Output("paNewProduct")
  newProductEvent = new EventEmitter<Product>();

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

  getFormValidationMessages(form: NgForm,): string[] {
    let messages: string[] = [];
    Object.keys(form.controls).forEach(key => {
      this.getMessages(form.controls[key].errors, key).forEach(m => messages.push(m));
    })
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
      this.newProductEvent.emit(this.newProduct);
      this.newProduct = new Product();
      form.resetForm();
      this.formSubmitted = false
    }
  }

Por ultimo, le pasamos el evento del output al componente padre, para que este lo reciba y lo añada a la lista de productos:
<div class=""container-fluid>
        <div class="row p-2 bg-success">
        <div class="col-4 p-2 bg-success text-white">
        <app-product-form (paNewProduct)="addProduct($event)"></app-product-form>
        </div>
        <div class="col p-2 bg-primary text-white">
        <app-product-table [model]="model"></app-product-table>
        </div>
        </div>


Estas propiedades que le pasamos se llamaban en react Props, pero aqui las vamos a llamar propiedades de entrada o de salida, y eventos.


Vamos a crear un nuevo componente llamado ToggleView, la cual la vamos a empezar con una variable showcontent: boolean = true.

El html de este componente va a ser un boton para cambiar el estado de showcontent, y un ngIf para mostrar u ocultar el contenido dependiendo del valor de showcontent:

<div class="form-check">
    <label class="form-check-label" type = "checkbox" [(ngModel)]="showContent" (change)="toggleView()">
        Mostrar contenido
        </label>
</div>

<ng-content *ngIf="showContent"></ng-content>

Por ultimo, definimos la piramide familiar, introduciendo dentro del toggleView la tabla, en el html de product de la siguiente manera:

<div class=""container-fluid>
        <div class="row p-2 bg-success">
        <div class="col-4 p-2 bg-success text-white">
        <app-product-form (paNewProduct)="addProduct($event)"></app-product-form>
        </div>
        <div class="col p-2 bg-primary text-white">
                <app-toggle-view>
                        <app-product-table [model]="model"></app-product-table>
                </app-toggle-view>
        
        </div>
        </div>






