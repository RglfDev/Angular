Directivas estructurales-------------------------

Son directivas "capaces de pensar por si mismas", es decir, pueden modificar el DOM de la aplicación, añadiendo o eliminando elementos. Las directivas estructurales más comunes son:  

1. Creamos una directiva mostrar-panel con:
ng generate directive mostrar-panel

2. Importante destacar el nombre del selector( appMostrarPanel ) y el nombre de la clase ( MostrarPanelDirective ) para evitar confusiones.

3. Mostrar/Ocultar:
    - Vamos a poner una variable que va a identificar la plantilla (template: TemplateRef<any>). Este TemplateRef es la plantilla que se va a mostrar u ocultar.

    - Tambien vamos a crear la variable private container: ViewContainerRef, esta variable es la que va a contener la plantilla, es decir, el lugar donde se va a mostrar u ocultar la plantilla.

    En resumen, creamos una plantilla y un contenedor, la plantilla es lo que se va a mostrar u ocultar y el contenedor es el lugar donde se va a mostrar u ocultar la plantilla.

    TODO ELLO EN EL PARAMETRO DEL CONSTRUCTOR:
    export class MostrarPanelDirective {

  constructor(private template: TemplateRef<any>, private container: ViewContainerRef) { }

}


4. Vamos a crear una variable booleaena de visibilidad (visible) y un Input, el cual va a funcionar como un IF en el html. Esta va a contener la propiedad set para poder recogerla y cambiar su valor en el html. El nombre del Input va a ser appMostrarPanel, el mismo que el selector de la directiva, esto es importante para que Angular sepa que esta propiedad es la que va a controlar la directiva.

- Si la condicion es true y no esta visible, agregamos la plantilla al contenedor con el metodo createEmbeddedView, y cambiamos el valor de visible a true.

* createEnbeddedView: Este metodo se encarga de crear una vista a partir de una plantilla, es decir, crea una instancia de la plantilla y la agrega al DOM. (crea el template dentro del container)

- Si no, limpiamos el contenedor con el metodo clear, y cambiamos el valor de visible a false.

 @Input()
  set appMostrarPanel(condition: boolean) {
    if (condition && !this.visible) {
      this.container.createEmbeddedView(this.template);
      this.visible = true;
    } else if(!condition && this.visible) {
      this.container.clear();
      this.visible = false;
    }
  }


5. Ahora vamos a usar la directiva en el html, para ello, vamos a crear un boton que va a controlar la visibilidad de un panel. Para ello, vamos a crear una variable booleana (mostrar) que va a controlar la visibilidad del panel, y un boton que va a cambiar el valor de esta variable.

6. En el HTML creamos un boton que va a recibir un manejador de eventos (click) que va a cambiar el valor de la variable mostrar, y un div que va a contener el panel a mostrar u ocultar, este div va a tener la directiva appMostrarPanel con el valor de la variable mostrar.

<h2>Panel de gestion de Cursos</h2>

<h3>Panel de ngIf</h3>

<button (click)="">Mostrar/Ocultar</button>
<div>Panel a mostrar u ocultar</div>

7. En el .ts, creamos una variable booleana (mostrar) que va a controlar la visibilidad del panel, y un metodo (toggleMostrar) que va a cambiar el valor de esta variable.


  mostrar: boolean = true;

  toggleMostrar() {
    this.mostrar = !this.mostrar;
  }

  8. Por ultimo, llamamos en el boton a la variable "mostrar" con un ngIf, ya que en este caso no es necesario usar la directiva, pero es importante para entender el funcionamiento de la directiva. La directiva la usaremos mas adelante para mostrar u ocultar elementos de forma mas compleja..
<h2>Panel de gestion de Cursos</h2>

<h3>Panel de ngIf</h3>

<button
 (click)="toggleMostrar()">Mostrar/Ocultar</button>
<div *ngIf="mostrar">Panel a mostrar u ocultar</div>

9. Creamos ahora una coleccion de cursos y la representamos con un ngFor. El ngFor, va a manejar la coleccion de cursos y va a crear una variable para todos ellos. Ademas, va a ir pintando una lista con ellos:

<h3>Recorrido por coleccion</h3>

<ul>
  <li *ngFor="let curso of cursos; let i = index">{{i + 1}}. {{curso}}</li>
</ul>

10. Ahora creamos un selector con una variable en .ts que va a recoger el valor del option seleccionado. Tambien creamos un select con valores fijos en el html, y un ngSwitch para mostrar un panel u otro dependiendo del valor seleccionado en el select. IMPORTANTE, el select engancha con un Banana in a box [(ngModel)] a la variable del .ts, y el ngSwitch va a tener como valor esta misma variable.


<select [(ngModel)]="modulo">
  <option value="">Seleccione un modulo</option>
  <option value="angular">Angular</option>
  <option value="react">React</option> 
  <option value="componentes">Componentes</option>
</select>

<div [ngSwitch]="modulo">
  <p *ngSwitchCase="'angular'">Modulo de Angular</p>
  <p *ngSwitchCase="'react'">Modulo de React</p>
  <p *ngSwitchCase="'componentes'">Modulo de Componentes</p>
  <p *ngSwitchDefault>Seleccione un modulo</p>

11. Vamos con la directiva Estructural. En el primer ejercicio ( el del ngIf ) vamos a cambiar el ngIf por la directiva que hemos creado ( appMostrarPanel ). La directiva ya se encarga de mostrar u ocultar el elemento dependiendo de la condicion que le pasemos.



  @Input()
  set appMostrarPanel(condition: boolean) {
    if (condition && !this.visible) {
      this.container.createEmbeddedView(this.template);
      this.visible = true;
    } else if(!condition && this.visible) {
      this.container.clear();
      this.visible = false;
    }
  }



  <h3>Panel de directiva</h3>

<button
 (click)="toggle()">Mostrar/Ocultar</button>
<div *appMostrarPanel="mostrar">Panel a mostrar u ocultar</div>
  