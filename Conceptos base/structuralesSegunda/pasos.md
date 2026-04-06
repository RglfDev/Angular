Strutulas utilizando DoCheck para comprobar cambios de borrado de elementos en el DOM. En este ejemplo, se muestra cómo utilizar el ciclo de vida DoCheck para detectar cambios en una lista de elementos y realizar acciones en consecuencia.

Vamos a hacerlo directamente con un componente padre y otro hijo, sin usar directivas, para utilizar los cilcos de vida y poder estudiarlos correctamente.

1. En el carritoComponent, implementamos primero el DoCheck.

2. Luego, creamos un input con una coleccion de productos y una variable que va a guradar el total inicializandolo en 0.

3. Tambien, generamos una variable que va a guardar las diferencias que registremos o que cambien (private differ: IterableDiffers) en el constructor, inyectamos el servicio IterableDiffers.

Esta variable actua como un detector de cambios, es como un chivato de lo que ha pasado en el programa. En esta variable, necesitamos cargar del differs la coleccion de cambios que se van a producir, para eso, utilizamos el metodo find, que recibe un array vacio, y luego el metodo create() para crear el detector de cambios.

  @Input()
  productos!:any[];

  total : number = 0;

  private differ : any;

  constructor ( private differs : IterableDiffers){
    this.differ = this.differs.find([]).create();
  }

  Creamos una constante para guardar los cambios (cambios), los cuales se sacan con el metodo diff sobre la coleccion de productos. 
  
  Si no hay productos, simplemente cortamos y retornamos el DoCheck, si los hay, definimos la variable " cambios" (lo de antes).

  4. Creamos un metodo para calcular la suma total del precio de todos los elementos cada vez que haya cambios en los productos. Y este metodo se le llama en el ngDoCheck:


  ngDoCheck(){
    if(!this.productos){
      return;
    }
    const cambios = this.differ.diff(this.productos);
    if(cambios){
      console.log("cambios en el carrito");
      this.calcularTotal();
    }
  }

  private calcularTotal(){
    this.total = this.productos.reduce((sum,p) => sum + p.precio,0);
  }

  Ahora, creamos un html donde pintemos la lista recorrida con un for

<h2> Carrito de compra</h2>

<ul>
    <li *ngFor="let p of productos">{{ p.nombre }} - {{ p.precio }}</li>

</ul>

<p><strong>Total: </strong>{{ total }}</p>


En el componente padre, importamos el componente hijo (carritoComponent), creamos una lista de productos y los metodos CRUD de agregar y eliminar ( Ordenar tambien ).


  carrito = [
    { nombre: 'Producto 1', precio: 10 },
    { nombre: 'Producto 2', precio: 20 },
    { nombre: 'Producto 3', precio: 30 },
  ]

  agregar(){
    this.carrito.push({
      nombre: 'Corner Flag',
      precio: 32
    });
  }

  eliminar(){
    this.carrito.splice(0,1);
  }

  ordenar(){
    this.carrito.sort((a,b) => a.precio - b.precio);
  }

Y en el html creamos tres botones e implementamos el componente app-carrito, pasandole la lista de productos por el input:
<button (click)="agregar()">Agregar</button>
<button (click)="eliminar()">Eliminar</button>
<button (click)="ordenar()">Ordenar</button>

<app-carrito [productos]="carrito"></app-carrito>

El componente SIEMPRE NECESITARA QUE LE PASEMOS LO QUE TENGA DEFINIDO EN LOS INPUT PROPIOS