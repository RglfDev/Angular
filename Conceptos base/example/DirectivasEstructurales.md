# Directivas estructurales: guía paso a paso

## Descripción breve del ejercicio
Este proyecto es una app Angular que **muestra u oculta una tabla de productos con un checkbox** y **pinta filas con estilos alternos**. Utiliza **directivas estructurales personalizadas** (`paIf` y `paFor`) junto con directivas nativas de Angular (`ngIf`, `ngFor`, `ngClass`). En la interfaz se ve un **checkbox “Show Table”** y, cuando está activo, una **tabla con productos** donde las filas pares e impares se resaltan con colores distintos.

**Nota sobre nombres de archivos:** en este proyecto, el componente raíz vive en [src/product/product.ts](src/product/product.ts) y su plantilla en [src/product/product.html](src/product/product.html). Para seguir el enunciado, aquí los presentamos como **app.ts** y **app.html**.

---

## Código completo de los archivos

### app.ts (equivale a ProductComponent)
```ts
import { ApplicationRef, Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Product } from '../data/product.model';
import { FormsModule, NgForm, NgModel, ValidationErrors } from '@angular/forms';
import { Model } from '../repository/repositorymodel';
import { PaAttrDirective } from '../directives/attr.directive';
import { PaModel } from '../directives/twoway.directive';
import { PaStructureDirective } from '../directives/structure.directive';
import { PaIteratorDirective } from '../directives/iterator-directive';
 
@Component({
  selector: 'app-product',
  imports: [CommonModule, FormsModule, PaAttrDirective,PaModel, PaStructureDirective, PaIteratorDirective],
  standalone: true, // Obligatorio cuando usemos FormsModule
  templateUrl: './product.html',
  styleUrl: './product.css',
})
export class ProductComponent {
  model: Model = new Model();
 
  getProduct(key: number): Product {
    return this.model.getProduct(key)
  }
 
  getProducts(): Product[] {
    return this.model.getProducts();
  }
 
  selectedProduct: string | undefined;
 
  newProduct: Product = new Product();
 
 
  addProduct(p: Product) {
    this.model.saveProduct(p)
  }
 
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
      this.addProduct(this.newProduct);
      this.newProduct = new Product();
      form.resetForm();
      this.formSubmitted = false
    }
  }


  //Para los templates y Directivas estructurales:
  showTable: boolean = false;
  
}
```

### app.html (plantilla del componente)
```html
<div class="p-2">
  <div>
    <input type="checkbox" class="form-check-input" [(ngModel)]="showTable"/>
    <label class="form-check-label">Show Table</label>
  </div>

  <table *paIf="showTable" class="table table-bordered table-striped">
    <thead>
      <tr><th></th><th>Name</th><th>Category</th><th>Price</th></tr>
    </thead>
  <tbody>  
 <tr *paFor="let item of getProducts(); let i=index; let odd=odd; let even=even" >
  <td>{{i+1}}</td>
  <td [class.bg-info]="odd" [class.bg-warning]="even">{{item.name}}</td>
  <td>{{item.category}}</td>
  <td>{{item.price}}</td>
</tr>
</tbody>
</table>
</div>



```

### structure-directive.ts
```ts
import { Directive, Input, OnChanges, SimpleChanges, TemplateRef, ViewContainerRef } from '@angular/core';

@Directive({
  selector: '[paIf]',
})
export class PaStructureDirective implements OnChanges {
  constructor(private container:ViewContainerRef, private template:TemplateRef<Object>) {}

  @Input('paIf') 
  expressionResult : boolean | undefined;

  ngOnChanges(changes: SimpleChanges) {

    let change = changes["expressionResult"];

    if (!change.isFirstChange() && change.currentValue) {
      this.container.clear();
    } else {
      this.container.createEmbeddedView(this.template);
    }

  }
}
```

### iterator-directive.ts
```ts
import { Directive, EmbeddedViewRef, Input, TemplateRef, ViewContainerRef } from '@angular/core';
 
@Directive({
  selector: '[paForOf]',
})
export class PaIteratorDirective {
 
  constructor(private container: ViewContainerRef, private template: TemplateRef<Object>) { }
 
  @Input ('paForOf')
  dataSource : any;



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
}
```

---

## Explicación paso a paso (desde “Directivas estructurales”)

### Bloque del archivo app.html (código completo)
```html
<div class="p-2">
  <div>
    <input type="checkbox" class="form-check-input" [(ngModel)]="showTable"/>
    <label class="form-check-label">Show Table</label>
  </div>

  <table *paIf="showTable" class="table table-bordered table-striped">
    <thead>
      <tr><th></th><th>Name</th><th>Category</th><th>Price</th></tr>
    </thead>
  <tbody>  
 <tr *paFor="let item of getProducts(); let i=index; let odd=odd; let even=even" >
  <td>{{i+1}}</td>
  <td [class.bg-info]="odd" [class.bg-warning]="even">{{item.name}}</td>
  <td>{{item.category}}</td>
  <td>{{item.price}}</td>
</tr>
</tbody>
</table>
</div>
```

### Bloque del concepto de directiva estructural
```html
<table *ngIf="showTable"></table>
```
**Línea 1:** Usamos `*ngIf` para **añadir o quitar** el elemento del DOM según una condición booleana.

### Bloque del checkbox para mostrar la tabla
```html
<input type="checkbox" class="form-check-input" [(ngModel)]="showTable"/>
<label class="form-check-label">Show Table</label>
```
**Línea 1:** Creamos un checkbox.
**Línea 2:** Mostramos el texto “Show Table”.

### Bloque del enlace bidireccional del checkbox
```html
[(ngModel)]="showTable"
```
**Línea 1:** `[(ngModel)]` sincroniza el checkbox con la variable `showTable` del componente.

### Bloque de la variable `showTable` en app.ts
```ts
showTable: boolean = false;
```
**Línea 1:** Creamos una variable booleana para mostrar u ocultar la tabla.

### Bloque del HTML con `ng-template` (forma tradicional)
```html
<ng-template [ngIf]="showTable">
  <table class="table table-bordered table-striped">
    <thead>
      <tr><th></th><th>Name</th><th>Category</th><th>Price</th></tr>
    </thead>
    <tbody>
      ...
    </tbody>
  </table>
</ng-template>
```
**Línea 1:** Creamos un `ng-template`.
**Línea 2:** Aplicamos `[ngIf]` con la condición `showTable`.
**Línea 3:** Iniciamos la tabla.
**Línea 4:** Definimos la cabecera de la tabla.
**Línea 5:** Cerramos la cabecera.
**Línea 6:** Abrimos el cuerpo de la tabla.
**Línea 7:** Aquí irían las filas.
**Línea 8:** Cerramos el cuerpo.
**Línea 9:** Cerramos la tabla.
**Línea 10:** Cerramos el `ng-template`.

### Bloque del uso de `paIf` (forma con directiva estructural)
```html
<table *paIf="showTable" class="table table-bordered table-striped">
  <thead>
    <tr><th></th><th>Name</th><th>Category</th><th>Price</th></tr>
  </thead>
  <tbody>
    ...
  </tbody>
</table>
```
**Línea 1:** Aplicamos `*paIf` directamente sobre la tabla.
**Línea 2:** Abrimos la cabecera.
**Línea 3:** Definimos títulos.
**Línea 4:** Cerramos la cabecera.
**Línea 5:** Abrimos el cuerpo.
**Línea 6:** Aquí irán las filas.
**Línea 7:** Cerramos el cuerpo.
**Línea 8:** Cerramos la tabla.

---

### Bloque del archivo app.ts (código completo)
```ts
import { ApplicationRef, Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Product } from '../data/product.model';
import { FormsModule, NgForm, NgModel, ValidationErrors } from '@angular/forms';
import { Model } from '../repository/repositorymodel';
import { PaAttrDirective } from '../directives/attr.directive';
import { PaModel } from '../directives/twoway.directive';
import { PaStructureDirective } from '../directives/structure.directive';
import { PaIteratorDirective } from '../directives/iterator-directive';
 
@Component({
  selector: 'app-product',
  imports: [CommonModule, FormsModule, PaAttrDirective,PaModel, PaStructureDirective, PaIteratorDirective],
  standalone: true, // Obligatorio cuando usemos FormsModule
  templateUrl: './product.html',
  styleUrl: './product.css',
})
export class ProductComponent {
  model: Model = new Model();
 
  getProduct(key: number): Product {
    return this.model.getProduct(key)
  }
 
  getProducts(): Product[] {
    return this.model.getProducts();
  }
 
  selectedProduct: string | undefined;
 
  newProduct: Product = new Product();
 
 
  addProduct(p: Product) {
    this.model.saveProduct(p)
  }
 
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
      this.addProduct(this.newProduct);
      this.newProduct = new Product();
      form.resetForm();
      this.formSubmitted = false
    }
  }


  //Para los templates y Directivas estructurales:
  showTable: boolean = false;
  
}
```

### Bloque de la importación de directivas estructurales
```ts
import { PaStructureDirective } from '../directives/structure.directive';
import { PaIteratorDirective } from '../directives/iterator-directive';
```
**Línea 1:** Importamos la directiva `paIf`.
**Línea 2:** Importamos la directiva `paFor`.

### Bloque del registro de directivas en `imports`
```ts
imports: [CommonModule, FormsModule, PaAttrDirective,PaModel, PaStructureDirective, PaIteratorDirective],
```
**Línea 1:** Registramos las directivas para poder usarlas en el HTML.

---

### Bloque del archivo structure-directive.ts (código completo)
```ts
import { Directive, Input, OnChanges, SimpleChanges, TemplateRef, ViewContainerRef } from '@angular/core';

@Directive({
  selector: '[paIf]',
})
export class PaStructureDirective implements OnChanges {
  constructor(private container:ViewContainerRef, private template:TemplateRef<Object>) {}

  @Input('paIf') 
  expressionResult : boolean | undefined;

  ngOnChanges(changes: SimpleChanges) {

    let change = changes["expressionResult"];

    if (!change.isFirstChange() && change.currentValue) {
      this.container.clear();
    } else {
      this.container.createEmbeddedView(this.template);
    }

  }
}
```

### Bloque del selector de la directiva `paIf`
```ts
@Directive({
  selector: '[paIf]',
})
```
**Línea 1:** Indicamos que esta clase es una directiva.
**Línea 2:** Definimos que se activa con el atributo `paIf`.
**Línea 3:** Cerramos el decorador.

### Bloque del constructor con `ViewContainerRef` y `TemplateRef`
```ts
constructor(private container:ViewContainerRef, private template:TemplateRef<Object>) {}
```
**Línea 1:** Inyectamos el contenedor donde se insertará el HTML.
**Línea 2:** Inyectamos el template que se va a renderizar.

### Bloque del `@Input` para la condición
```ts
@Input('paIf') 
expressionResult : boolean | undefined;
```
**Línea 1:** Creamos un `@Input` llamado `paIf`.
**Línea 2:** Guardamos el resultado de la condición booleana.

### Bloque de `ngOnChanges` para mostrar u ocultar
```ts
ngOnChanges(changes: SimpleChanges) {
  let change = changes["expressionResult"];

  if (!change.isFirstChange() && change.currentValue) {
    this.container.clear();
  } else {
    this.container.createEmbeddedView(this.template);
  }
}
```
**Línea 1:** Declaramos el método que se ejecuta cuando cambia el input.
**Línea 2:** Obtenemos el cambio de `expressionResult`.
**Línea 3:** Si no es el primer cambio y el valor actual es `true`…
**Línea 4:** …limpiamos el contenedor (ocultamos la tabla).
**Línea 5:** En caso contrario…
**Línea 6:** …creamos la vista embebida (mostramos la tabla).
**Línea 7:** Cerramos el método.

---

### Bloque del uso de `paIf` en el HTML real
```html
<table *paIf="showTable" class="table table-bordered table-striped">
```
**Línea 1:** Mostramos u ocultamos la tabla según `showTable`.

---

### Bloque del HTML tradicional para un `ngFor` con `ng-template`
```html
<ng-template *ngFor="let item of getProducts(); let i = index">
  <tr><td></td></tr>
</ng-template>
```
**Línea 1:** Repetimos un template por cada producto.
**Línea 2:** Aquí iría una fila de la tabla.
**Línea 3:** Cerramos el `ng-template`.

---

### Bloque del archivo iterator-directive.ts (código completo)
```ts
import { Directive, EmbeddedViewRef, Input, TemplateRef, ViewContainerRef } from '@angular/core';
 
@Directive({
  selector: '[paForOf]',
})
export class PaIteratorDirective {
 
  constructor(private container: ViewContainerRef, private template: TemplateRef<Object>) { }
 
  @Input ('paForOf')
  dataSource : any;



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
}
```

### Bloque del selector de la directiva `paForOf`
```ts
@Directive({
  selector: '[paForOf]',
})
```
**Línea 1:** Declaramos la directiva.
**Línea 2:** Indicamos el selector `paForOf`.
**Línea 3:** Cerramos el decorador.

### Bloque del constructor con contenedor y template
```ts
constructor(private container: ViewContainerRef, private template: TemplateRef<Object>) { }
```
**Línea 1:** Inyectamos el contenedor donde se insertan las filas.
**Línea 2:** Inyectamos el template de cada fila.

### Bloque del `@Input` con la fuente de datos
```ts
@Input ('paForOf')
dataSource : any;
```
**Línea 1:** Creamos el input `paForOf`.
**Línea 2:** Guardamos la lista de productos en `dataSource`.

### Bloque de detección global con `ngDoCheck`
```ts
ngDoCheck(){
  this.updateContent();
}
```
**Línea 1:** Usamos `ngDoCheck` para detectar cambios en el DOM.
**Línea 2:** Llamamos al método que reconstruye la tabla.

### Bloque de reconstrucción de la tabla
```ts
private updateContent() {
  this.container.clear();
  for(let i = 0; i < this.dataSource.length; i++) {
    this.container.createEmbeddedView(this.template,
      new PaIteratorContext(this.dataSource[i], i, this.dataSource.length));
  }
}
```
**Línea 1:** Definimos un método privado para actualizar el contenido.
**Línea 2:** Limpiamos el contenedor.
**Línea 3:** Recorremos todos los productos.
**Línea 4:** Creamos una vista embebida por cada producto.
**Línea 5:** Pasamos el contexto con el producto, el índice y el total.
**Línea 6:** Cerramos el bucle.
**Línea 7:** Cerramos el método.

### Bloque del contexto de iteración
```ts
class PaIteratorContext {
  odd:boolean; even:boolean; first : boolean; last: boolean;
  view!:EmbeddedViewRef<any>;
  constructor(public $implicit: any, public index:number, total: number) {
    this.odd = (index % 2) === 1;
    this.even = !this.odd;
    this.first = index === 0;
    this.last = index === total - 1;
  }
}
```
**Línea 1:** Creamos la clase de contexto para la directiva.
**Línea 2:** Definimos variables de estado (`odd`, `even`, `first`, `last`).
**Línea 3:** Reservamos un `view` para cambios futuros.
**Línea 4:** Iniciamos el constructor y recibimos el producto y el índice.
**Línea 5:** Calculamos si la fila es impar.
**Línea 6:** Calculamos si la fila es par.
**Línea 7:** Detectamos si es la primera fila.
**Línea 8:** Detectamos si es la última fila.
**Línea 9:** Cerramos el constructor.
**Línea 10:** Cerramos la clase.

---

### Bloque del uso de `paFor` en el HTML real
```html
<tr *paFor="let item of getProducts(); let i=index; let odd=odd; let even=even" >
  <td>{{i+1}}</td>
  <td [class.bg-info]="odd" [class.bg-warning]="even">{{item.name}}</td>
  <td>{{item.category}}</td>
  <td>{{item.price}}</td>
</tr>
```
**Línea 1:** Repetimos una fila por cada producto con `*paFor`.
**Línea 2:** Mostramos el índice más 1.
**Línea 3:** Aplicamos clase distinta si es impar o par.
**Línea 4:** Mostramos la categoría.
**Línea 5:** Mostramos el precio.
**Línea 6:** Cerramos la fila.

---

### Bloque del recordatorio de nombre `For`
```html
<tr *paFor="let item of getProducts()"></tr>
```
**Línea 1:** La directiva estructural para bucles debe terminar en `For` al usarse en el HTML.

---

### Bloque de detección por elemento (versión explicativa)
```ts
ngOnInit() {
  this.container.clear();
  for(let i = 0; i < this.dataSource.length; i++) {
    const view = this.container.createEmbeddedView(this.template,
      new PaIteratorContext(this.dataSource[i], i, this.dataSource.length));

    (view.context as PaIteratorContext).view = view;
  }
}
```
**Línea 1:** Ejecutamos la creación de vistas al iniciar.
**Línea 2:** Limpiamos el contenedor.
**Línea 3:** Recorremos los datos.
**Línea 4:** Creamos una vista embebida con contexto.
**Línea 5:** Línea en blanco para separar visualmente.
**Línea 6:** Guardamos la vista en el contexto para detectar cambios.
**Línea 7:** Cerramos el bucle.
**Línea 8:** Cerramos el método.

### Bloque del `setInterval` por elemento (versión explicativa)
```ts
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
```
**Línea 1:** Iniciamos el constructor del contexto.
**Línea 2:** Calculamos si es impar.
**Línea 3:** Calculamos si es par.
**Línea 4:** Calculamos si es la primera fila.
**Línea 5:** Calculamos si es la última fila.
**Línea 6:** Línea en blanco para separar.
**Línea 7:** Creamos un intervalo cada 2 segundos.
**Línea 8:** Alternamos `odd`.
**Línea 9:** Alternamos `even`.
**Línea 10:** Incrementamos el precio.
**Línea 11:** Forzamos la detección de cambios en la vista.
**Línea 12:** Cerramos el intervalo.
**Línea 13:** Cerramos el constructor.

---

### Bloque de detección global con `ngDoCheck` (versión final)
```ts
ngDoCheck(){
  this.updateContent();
}
```
**Línea 1:** `ngDoCheck` se ejecuta cuando Angular revisa el árbol del DOM.
**Línea 2:** Llamamos a `updateContent()` para redibujar todo.

**Comparativa breve: `ngDoCheck` vs `ngOnChanges`**
- **`ngOnChanges`**: se dispara **solo cuando cambia un `@Input`**. Sirve para reaccionar a cambios de datos que llegan desde el componente padre.
- **`ngDoCheck`**: se ejecuta en **cada ciclo de detección de cambios**. Sirve para detectar cambios más complejos o de **estructura/colecciones** que `ngOnChanges` no ve.
- **Diferencia clave**: `ngOnChanges` es específico para cambios en `@Input`, mientras que `ngDoCheck` permite un control manual y más global, pero **se ejecuta con más frecuencia**.

### Bloque de actualización global de contenido
```ts
private updateContent() {
  this.container.clear();
  for(let i = 0; i < this.dataSource.length; i++) {
    this.container.createEmbeddedView(this.template,
      new PaIteratorContext(this.dataSource[i], i, this.dataSource.length));
  }
}
```
**Línea 1:** Método privado para actualizar la tabla completa.
**Línea 2:** Limpiamos el contenedor.
**Línea 3:** Recorremos la lista entera.
**Línea 4:** Creamos una nueva vista por cada producto.
**Línea 5:** Cerramos el bucle.
**Línea 6:** Cerramos el método.
