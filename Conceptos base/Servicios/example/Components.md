# Components

## Descripción breve del proyecto
En este proyecto vamos a **componentizar** una pantalla de productos. Eso significa que dividimos la UI en piezas pequeñas y reutilizables: un **formulario** para crear productos, una **tabla** para listarlos y un componente **ToggleView** para mostrar u ocultar la tabla. Usamos comunicación **padre‑hijo** con `@Input` y `@Output`, y el estado principal vive en el componente `Product`.

### Flujo y esquema de componentes
```
ProductComponent (padre)
│
├── ProductFormComponent (hijo)
│     └── emite paNewProduct → addProduct($event)
│
└── ToggleViewComponent (hijo contenedor)
      └── proyecta contenido (ng-content)
            └── ProductTableComponent (hijo)
                  └── recibe [model] y borra productos
```

**Resumen del flujo:**
- El formulario crea un producto y **emite** el evento al padre.
- El padre guarda el producto en el **Model**.
- La tabla **recibe el modelo** y lo muestra.
- `ToggleView` permite **mostrar u ocultar** la tabla.

## Teoría (bloque que te gusta)
### DIRECTIVAS BÁSICAS O AUTOIMPLEMENTADAS EN ANGULAR

NGCLASS(ngClass): ->  ASIGNA CLASES A ELEMENTOS HTML  \
NGSTYLE(ngStyle): -> ASIGNA ESTILOS A ELEMENTOS HTML  \
NGIF(ngIf): -> RENDERIZA O NO UN ELEMENTO HTML SEGÚN UNA CONDICIÓN (BOOLEAN O EXPRESIÓN)  \
NGSWITCH(ngSwitch): -> RENDERIZA ELEMENTOS HTML SEGÚN EL VALOR DE UNA EXPRESIÓN (UNA ELECCIÓN ENTRE BLOQUES)  \
NGFOR(ngFor): -> RENDERIZA LISTAS DE ELEMENTOS HTML A PARTIR DE COLECCIONES DE DATOS DE UN ARRAY  \
---- variables del ngFor:  \
_____index: es para saber la posición del elemento en el array  \
_____odd: esto es para saber si el elemento es impar  \
_____even: esto es para saber si el elemento es par  \
_____first: esto es para saber si el elemento es el primero  \
_____last:  esto es para saber si el elemento es el último  \
_____count: esto es para saber la cantidad total de elementos en el array  \
NGTEMPLATEOUTLET(ngTemplateOutlet): -> RENDERIZA PLANTILLAS HTML DEFINIDAS EN OTRO LUGAR, REPITE BLOQUES DE CONTENIDO

LOS MICROTEMPLATES DE ANGULAR COMIENZAN CON "ng" EN MINÚSCULAS, Y SE USAN COMO ATRIBUTOS EN LOS ELEMENTOS HTML PARA APLICARLES LAS DIRECTIVAS CORRESPONDIENTES.

### TRES MANERAS DE MANEJAR UNA CLASS EN UN HTML:
`<div [class]="expr">` evalúa la expresión y asigna el resultado como valor de la clase, para reemplazar la clase del HTML.  \
`<div [class.myClass]="expr">` evalúa la expresión y si es true agrega la clase myClass, si es false la quita.  \
`<div [ngClass]="map">` adjudica múltiples clases a un elemento HTML a partir de un mapa de clases y valores booleanos.

---

## Explicación del proyecto (orden exacto de pasos.md)

### 1) Bloque de estructura principal (layout de componentes)

**Archivo completo:** [src/components/product/product.html](src/components/product/product.html)

```html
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
 
```

**Explicación por bloques:**

**Bloque del contenedor y columnas**
```html
<div class=""container-fluid>
  <div class="row p-2 bg-success">
    <div class="col-4 p-2 bg-success text-white">
      ...
    </div>
    <div class="col p-2 bg-primary text-white">
      ...
    </div>
  </div>
</div>
```
Este bloque construye la estructura en **dos columnas**: la izquierda para el formulario y la derecha para la tabla. Usamos clases de Bootstrap para el layout y el color de fondo.

**Bloque del formulario con evento de salida**
```html
<app-product-form (paNewProduct)="addProduct($event)"></app-product-form>
```
Aquí el formulario **emite** un producto nuevo mediante `paNewProduct`. El componente padre **escucha** ese evento y llama a `addProduct($event)` para guardar el producto.

**Bloque de la tabla dentro de ToggleView**
```html
<app-toggle-view>
  <app-product-table [model]="model"></app-product-table>
</app-toggle-view>
```
La tabla está envuelta por `ToggleView`. Esto permite **ocultar o mostrar** el contenido. La tabla recibe el modelo con `@Input` para mostrar los productos.

---

### 2) Bloque de lógica principal del componente padre

**Archivo completo:** [src/components/product/product.ts](src/components/product/product.ts)

```typescript
import { ApplicationRef, Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, NgForm, NgModel, ValidationErrors } from '@angular/forms';
import { PaAttrDirective } from '../../directives/attr.directive';
import { PaModel } from '../../directives/twoway.directive';
import { PaStructureDirective } from '../../directives/structure.directive';
import { PaIteratorDirective } from '../../directives/iterator-directive';
import { ProductTableComponent } from '../product-table/product-table';
import { ProductFormComponent } from '../product-form/product-form';
import { Model } from '../../repository/repositorymodel';
import { Product } from '../../data/product.model';
import { ToggleViewComponent } from '../toggle-view/toggle-view';
 
@Component({
  selector: 'app-product',
  imports: [CommonModule, FormsModule, PaAttrDirective,PaModel,
     PaStructureDirective, PaIteratorDirective, ProductTableComponent, ProductFormComponent, ToggleViewComponent],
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
 
  deleteProduct(key: number){
    this.model.deleteProduct(key);
  }


  showTable: boolean = false;
  
}
```

**Explicación por bloques:**

**Bloque de imports y configuración**
```typescript
@Component({
  selector: 'app-product',
  imports: [CommonModule, FormsModule, ..., ToggleViewComponent],
  standalone: true,
  templateUrl: './product.html',
  styleUrl: './product.css',
})
```
Aquí registramos todo lo que se usa en la plantilla: módulos, directivas personalizadas y componentes hijos. Al ser `standalone`, no hay `NgModule` y el componente se auto‑describe.

**Bloque del modelo principal**
```typescript
model: Model = new Model();
```
Este es el **estado principal**. Toda la lista de productos vive aquí y se comparte con los hijos.

**Bloque de acceso a datos**
```typescript
getProducts(): Product[] {
  return this.model.getProducts();
}
```
Estos métodos actúan como un **puente** hacia el repositorio. Así el resto de la app no necesita conocer la implementación interna del `Model`.

**Bloque de escritura de datos**
```typescript
addProduct(p: Product) {
  this.model.saveProduct(p)
}
```
Cuando el formulario emite un producto, el padre lo guarda con `saveProduct()`.

---

### 3) Bloque de estilos del componente padre

**Archivo completo:** [src/components/product/product.css](src/components/product/product.css)

```css
div{
    border: 2px green solid;
    font-style: italic;
}
```
Este bloque añade un borde y cursiva a todos los `div` del componente, para que la estructura se vea clara en la práctica.

---

### 4) Bloque del componente de la tabla

**Archivo completo:** [src/components/product-table/product-table.ts](src/components/product-table/product-table.ts)

```typescript
import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import { Model } from '../../repository/repositorymodel';
import { Product } from '../../data/product.model';
import { PaIteratorDirective } from '../../directives/iterator-directive';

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

getProducts(): Product[] | undefined {
    return this.dataModel?.getProducts();
}

deleteProduct(key: number) {
    this.dataModel?.deleteProduct(key);
}

showTable: boolean = true;
}
```

**Explicación por bloques:**

**Bloque de entrada (`@Input`)**
```typescript
@Input("model")
dataModel: Model | undefined;
```
La tabla **no crea** datos propios. Recibe el `Model` desde el padre y se mantiene sincronizada.

**Bloque de lectura y borrado**
```typescript
getProducts(): Product[] | undefined {
  return this.dataModel?.getProducts();
}

deleteProduct(key: number) {
  this.dataModel?.deleteProduct(key);
}
```
Estos métodos son la API mínima que la plantilla necesita: mostrar la lista y borrar un producto.

---

### 5) Bloque de la plantilla de la tabla

**Archivo completo:** [src/components/product-table/product-table.html](src/components/product-table/product-table.html)

```html
<table class="table table-bordered table-striped">
<thead>
<tr><th></th><th>Name</th><th>Category</th><th>Price</th><th></th></tr>
</thead>
<tbody>
<tr *paFor="let item of getProducts();
        let i = index;
        let odd = odd;
        let even = even">
 
      <td>{{ i + 1 }}</td>
 
      <td [class.bg-info]="odd"
          [class.bg-warning]="even">
        {{ item.name }}
</td>
 
      <td>{{ item.category }}</td>
 
      <td>{{ item.price }}</td>
 
      <td class="text-center">
<button class="btn btn-danger btn-sm"
                (click)="deleteProduct(item.id)">
          Delete
</button>
</td>
</tr>
</tbody>
</table>
```

**Explicación por bloques:**

**Bloque de iteración con `*paFor`**
```html
<tr *paFor="let item of getProducts(); let i = index; let odd = odd; let even = even">
```
La directiva personalizada `*paFor` reemplaza a `*ngFor`. Aquí declaramos variables de contexto para saber el índice y si la fila es par o impar.

**Bloque de estilos alternos por fila**
```html
<td [class.bg-info]="odd" [class.bg-warning]="even">
  {{ item.name }}
</td>
```
Usamos `odd` y `even` para colorear filas alternas y mejorar la legibilidad.

**Bloque del botón de borrado**
```html
<button class="btn btn-danger btn-sm" (click)="deleteProduct(item.id)">
  Delete
</button>
```
Cuando se pulsa el botón, se llama a `deleteProduct(item.id)`, que elimina el producto del modelo.

---

### 6) Bloque del componente formulario

**Archivo completo:** [src/components/product-form/product-form.ts](src/components/product-form/product-form.ts)

```typescript
import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Output } from '@angular/core';
import { FormsModule, NgForm, NgModel, ValidationErrors } from '@angular/forms';
import { Product } from '../../data/product.model';
import { Model } from '../../repository/repositorymodel';

@Component({
  selector: 'app-product-form',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './product-form.html',
  styleUrl: './product-form.css',
})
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


}
```

**Explicación por bloques:**

**Bloque del `@Output`**
```typescript
@Output("paNewProduct")
newProductEvent = new EventEmitter<Product>();
```
Este evento permite **enviar** el nuevo producto al componente padre.

**Bloque de envío del formulario**
```typescript
submitForm(form: NgForm) {
  this.formSubmitted = true;
  if (form.valid) {
    this.newProductEvent.emit(this.newProduct);
    this.newProduct = new Product();
    form.resetForm();
    this.formSubmitted = false
  }
}
```
Al enviar, se valida el formulario. Si es correcto, se **emite** el producto y se **reinicia** el formulario.

---

### 7) Bloque de plantilla del formulario con validaciones

**Archivo completo:** [src/components/product-form/product-form.html](src/components/product-form/product-form.html)

```html
<div class="row p-2">
<div class="col-6">
<form novalidate #form="ngForm" (ngSubmit)="submitForm(form)">
<div class="bg-danger text-white p-2 mb-2"
             *ngIf="formSubmitted && form.invalid">
          There are problems with the form
<ul>
<li *ngFor="let error of getFormValidationMessages(form)">
              {{error}}
</li>
</ul>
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
</div>
<div class="form-group">
<label>Category</label>
<input class="form-control" name="category"
                 [(ngModel)]="newProduct.category" required />
</div>
 
        <div class="form-group">
<label>Price</label>
<input class="form-control" name="price"
                 [(ngModel)]="newProduct.price" required type="number" />
</div>
 
        <button class="btn btn-primary mt-2" type="submit"
                [disabled]="formSubmitted && form.invalid"
                [class.btn-secondary]="formSubmitted && form.invalid">
          Create
</button>
</form>
```

**Explicación por bloques:**

**Bloque de errores del formulario**
```html
<div *ngIf="formSubmitted && form.invalid">
  There are problems with the form
  <ul>
    <li *ngFor="let error of getFormValidationMessages(form)">
      {{error}}
    </li>
  </ul>
</div>
```
Cuando el usuario intenta enviar y el formulario es inválido, se muestra una lista clara de errores.

**Bloque de inputs con `ngModel`**
```html
<input name="name" [(ngModel)]="newProduct.name" required minlength="5" />
```
`ngModel` conecta el input con la propiedad del objeto `newProduct`. Además, se aplican validaciones como `required` y `minlength`.

---

### 8) Bloque de estilos del formulario

**Archivo completo:** [src/components/product-form/product-form.css](src/components/product-form/product-form.css)

```css
div{
    background-color: lightcoral;
}
```
Este estilo hace que el formulario tenga un fondo distintivo y sea fácil de identificar.

---

### 9) Bloque del componente ToggleView

**Archivo completo:** [src/components/toggle-view/toggle-view.ts](src/components/toggle-view/toggle-view.ts)

```typescript
import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-toggle-view',
  imports: [FormsModule, CommonModule],
  templateUrl: './toggle-view.html',
  styleUrl: './toggle-view.css',
})
export class ToggleViewComponent {

  showContent: boolean = true;

  toggleView() {
    this.showContent = !this.showContent;
  }

}
```

**Explicación por bloques:**

**Bloque de estado de visibilidad**
```typescript
showContent: boolean = true;
```
Esta variable controla si el contenido interno se muestra o no.

**Bloque de alternancia**
```typescript
toggleView() {
  this.showContent = !this.showContent;
}
```
La función invierte el estado. Aunque aquí existe, el template usa `ngModel` y no hace falta llamarla manualmente.

---

### 10) Bloque del botón de mostrar y la proyección de contenido

**Archivo completo:** [src/components/toggle-view/toggle-view.html](src/components/toggle-view/toggle-view.html)

```html
<div class="form-check">
    <input
        class="form-check-input"
        type="checkbox"
        name="toggleView"
        [(ngModel)]="showContent" />
    <label class="form-check-label">
        Mostrar contenido
    </label>
</div>

<ng-content *ngIf="showContent"></ng-content>
```

**Explicación por bloques:**

**Bloque del checkbox**
```html
<input type="checkbox" [(ngModel)]="showContent" />
```
El checkbox actualiza la variable `showContent` automáticamente.

**Bloque de proyección condicional**
```html
<ng-content *ngIf="showContent"></ng-content>
```
`ng-content` muestra el contenido que se inserta desde el padre. Si `showContent` es false, la tabla desaparece del DOM.

---

### 11) Bloque de estilos de ToggleView

**Archivo completo:** [src/components/toggle-view/toggle-view.css](src/components/toggle-view/toggle-view.css)

```css
```
No hay estilos adicionales en este componente.# Components

## Descripción breve
Este ejercicio construye una vista con un formulario para crear productos y una tabla para listarlos. Se apoya en componentes independientes, comunicación padre‑hijo con `@Input` y `@Output`, y un componente contenedor que permite mostrar u ocultar la tabla. En la interfaz se ve el formulario a la izquierda y, a la derecha, la tabla dentro de un bloque que se puede ocultar con un checkbox.

## Código completo de los archivos que intervienen

Archivo: [src/components/product/product.html](src/components/product/product.html)

```html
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
 
```

Archivo: [src/components/product/product.ts](src/components/product/product.ts)

```typescript
import { ApplicationRef, Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, NgForm, NgModel, ValidationErrors } from '@angular/forms';
import { PaAttrDirective } from '../../directives/attr.directive';
import { PaModel } from '../../directives/twoway.directive';
import { PaStructureDirective } from '../../directives/structure.directive';
import { PaIteratorDirective } from '../../directives/iterator-directive';
import { ProductTableComponent } from '../product-table/product-table';
import { ProductFormComponent } from '../product-form/product-form';
import { Model } from '../../repository/repositorymodel';
import { Product } from '../../data/product.model';
import { ToggleViewComponent } from '../toggle-view/toggle-view';
 
@Component({
  selector: 'app-product',
  imports: [CommonModule, FormsModule, PaAttrDirective,PaModel,
     PaStructureDirective, PaIteratorDirective, ProductTableComponent, ProductFormComponent, ToggleViewComponent],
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
 
  deleteProduct(key: number){
    this.model.deleteProduct(key);
  }


  showTable: boolean = false;
  
}
```

Archivo: [src/components/product/product.css](src/components/product/product.css)

```css
div{
    border: 2px green solid;
    font-style: italic;
}
```

Archivo: [src/components/product-table/product-table.ts](src/components/product-table/product-table.ts)

```typescript
import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import { Model } from '../../repository/repositorymodel';
import { Product } from '../../data/product.model';
import { PaIteratorDirective } from '../../directives/iterator-directive';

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

getProducts(): Product[] | undefined {
    return this.dataModel?.getProducts();
}

deleteProduct(key: number) {
    this.dataModel?.deleteProduct(key);
}

showTable: boolean = true;
}
```

Archivo: [src/components/product-table/product-table.html](src/components/product-table/product-table.html)

```html
<table class="table table-bordered table-striped">
<thead>
<tr><th></th><th>Name</th><th>Category</th><th>Price</th><th></th></tr>
</thead>
<tbody>
<tr *paFor="let item of getProducts();
        let i = index;
        let odd = odd;
        let even = even">
 
      <td>{{ i + 1 }}</td>
 
      <td [class.bg-info]="odd"
          [class.bg-warning]="even">
        {{ item.name }}
</td>
 
      <td>{{ item.category }}</td>
 
      <td>{{ item.price }}</td>
 
      <td class="text-center">
<button class="btn btn-danger btn-sm"
                (click)="deleteProduct(item.id)">
          Delete
</button>
</td>
</tr>
</tbody>
</table>
```

Archivo: [src/components/product-table/product-table.css](src/components/product-table/product-table.css)

```css
```

Archivo: [src/components/product-form/product-form.ts](src/components/product-form/product-form.ts)

```typescript
import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Output } from '@angular/core';
import { FormsModule, NgForm, NgModel, ValidationErrors } from '@angular/forms';
import { Product } from '../../data/product.model';
import { Model } from '../../repository/repositorymodel';

@Component({
  selector: 'app-product-form',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './product-form.html',
  styleUrl: './product-form.css',
})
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


}
```

Archivo: [src/components/product-form/product-form.html](src/components/product-form/product-form.html)

```html
<div class="row p-2">
<div class="col-6">
<form novalidate #form="ngForm" (ngSubmit)="submitForm(form)">
<div class="bg-danger text-white p-2 mb-2"
             *ngIf="formSubmitted && form.invalid">
          There are problems with the form
<ul>
<li *ngFor="let error of getFormValidationMessages(form)">
              {{error}}
</li>
</ul>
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
</div>
<div class="form-group">
<label>Category</label>
<input class="form-control" name="category"
                 [(ngModel)]="newProduct.category" required />
</div>
 
        <div class="form-group">
<label>Price</label>
<input class="form-control" name="price"
                 [(ngModel)]="newProduct.price" required type="number" />
</div>
 
        <button class="btn btn-primary mt-2" type="submit"
                [disabled]="formSubmitted && form.invalid"
                [class.btn-secondary]="formSubmitted && form.invalid">
          Create
</button>
</form>
```

Archivo: [src/components/product-form/product-form.css](src/components/product-form/product-form.css)

```css
div{
    background-color: lightcoral;
}
```

Archivo: [src/components/toggle-view/toggle-view.ts](src/components/toggle-view/toggle-view.ts)

```typescript
import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-toggle-view',
  imports: [FormsModule, CommonModule],
  templateUrl: './toggle-view.html',
  styleUrl: './toggle-view.css',
})
export class ToggleViewComponent {

  showContent: boolean = true;

  toggleView() {
    this.showContent = !this.showContent;
  }

}
```

Archivo: [src/components/toggle-view/toggle-view.html](src/components/toggle-view/toggle-view.html)

```html
<div class="form-check">
    <input
        class="form-check-input"
        type="checkbox"
        name="toggleView"
        [(ngModel)]="showContent" />
    <label class="form-check-label">
        Mostrar contenido
    </label>
</div>

<ng-content *ngIf="showContent"></ng-content>
```

Archivo: [src/components/toggle-view/toggle-view.css](src/components/toggle-view/toggle-view.css)

```css
```

## Explicación del proyecto (orden exacto de pasos.md)

### Bloque de la estructura principal del componente Product

Archivo: [src/components/product/product.html](src/components/product/product.html)

```html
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
 
```

Este bloque define la distribución principal en dos columnas: a la izquierda se renderiza `app-product-form`, y a la derecha se coloca la tabla dentro de `app-toggle-view`. El formulario emite un evento personalizado `paNewProduct` cuando se crea un producto y el componente padre lo captura para guardarlo. La tabla recibe los datos a través de `[model]="model"`, que enlaza con la instancia de `Model` del componente padre.

### Bloque de la lógica del componente Product

Archivo: [src/components/product/product.ts](src/components/product/product.ts)

```typescript
import { ApplicationRef, Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, NgForm, NgModel, ValidationErrors } from '@angular/forms';
import { PaAttrDirective } from '../../directives/attr.directive';
import { PaModel } from '../../directives/twoway.directive';
import { PaStructureDirective } from '../../directives/structure.directive';
import { PaIteratorDirective } from '../../directives/iterator-directive';
import { ProductTableComponent } from '../product-table/product-table';
import { ProductFormComponent } from '../product-form/product-form';
import { Model } from '../../repository/repositorymodel';
import { Product } from '../../data/product.model';
import { ToggleViewComponent } from '../toggle-view/toggle-view';
 
@Component({
  selector: 'app-product',
  imports: [CommonModule, FormsModule, PaAttrDirective,PaModel,
     PaStructureDirective, PaIteratorDirective, ProductTableComponent, ProductFormComponent, ToggleViewComponent],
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
 
  deleteProduct(key: number){
    this.model.deleteProduct(key);
  }


  showTable: boolean = false;
  
}
```

Este componente es el contenedor principal del ejercicio. Aquí se crea el `Model` que gestiona la lista de productos, y se definen métodos simples (`getProduct`, `getProducts`, `addProduct`, `deleteProduct`) para que los hijos puedan leer y modificar el estado sin acceder directamente al repositorio. El componente es `standalone`, por eso declara en `imports` todo lo que necesita en su plantilla: módulos de Angular, directivas personalizadas y componentes hijos.

### Bloque de estilos del componente Product

Archivo: [src/components/product/product.css](src/components/product/product.css)

```css
div{
    border: 2px green solid;
    font-style: italic;
}
```

Este estilo se aplica a todos los `div` del componente y sirve para remarcar visualmente la estructura durante el ejercicio.

### Bloque del modelo y operaciones en ProductTable

Archivo: [src/components/product-table/product-table.ts](src/components/product-table/product-table.ts)

```typescript
import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import { Model } from '../../repository/repositorymodel';
import { Product } from '../../data/product.model';
import { PaIteratorDirective } from '../../directives/iterator-directive';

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

getProducts(): Product[] | undefined {
    return this.dataModel?.getProducts();
}

deleteProduct(key: number) {
    this.dataModel?.deleteProduct(key);
}

showTable: boolean = true;
}
```

`ProductTableComponent` recibe el modelo desde el padre con `@Input('model')`. Así no crea datos propios y siempre muestra la lista real. El método `getProducts()` es el que usa la plantilla para dibujar filas, y `deleteProduct()` permite borrar un producto desde el propio botón de la tabla.

### Bloque de la tabla y el botón de borrado

Archivo: [src/components/product-table/product-table.html](src/components/product-table/product-table.html)

```html
<table class="table table-bordered table-striped">
<thead>
<tr><th></th><th>Name</th><th>Category</th><th>Price</th><th></th></tr>
</thead>
<tbody>
<tr *paFor="let item of getProducts();
        let i = index;
        let odd = odd;
        let even = even">
 
      <td>{{ i + 1 }}</td>
 
      <td [class.bg-info]="odd"
          [class.bg-warning]="even">
        {{ item.name }}
</td>
 
      <td>{{ item.category }}</td>
 
      <td>{{ item.price }}</td>
 
      <td class="text-center">
<button class="btn btn-danger btn-sm"
                (click)="deleteProduct(item.id)">
          Delete
</button>
</td>
</tr>
</tbody>
</table>
```

Este bloque pinta la tabla con Bootstrap y usa la directiva `*paFor` para recorrer los productos. Además, declara variables de contexto como `index`, `odd` y `even`, que se aprovechan para numerar filas y colorearlas de forma alterna. El botón “Delete” dispara `deleteProduct(item.id)` y elimina el producto seleccionado.

### Bloque de estilos de ProductTable

Archivo: [src/components/product-table/product-table.css](src/components/product-table/product-table.css)

```css
```

No hay estilos propios; la tabla se apoya en clases de Bootstrap.

### Bloque del formulario y el evento de salida

Archivo: [src/components/product-form/product-form.ts](src/components/product-form/product-form.ts)

```typescript
import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Output } from '@angular/core';
import { FormsModule, NgForm, NgModel, ValidationErrors } from '@angular/forms';
import { Product } from '../../data/product.model';
import { Model } from '../../repository/repositorymodel';

@Component({
  selector: 'app-product-form',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './product-form.html',
  styleUrl: './product-form.css',
})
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


}
```

Este componente crea el `Product` que se va a enviar al padre. Cuando el formulario es válido, `submitForm()` emite el producto con `newProductEvent`, reinicia el objeto y limpia el formulario. Las funciones de validación convierten los errores de Angular en mensajes de texto fáciles de mostrar en la plantilla.

### Bloque del formulario con validaciones

Archivo: [src/components/product-form/product-form.html](src/components/product-form/product-form.html)

```html
<div class="row p-2">
<div class="col-6">
<form novalidate #form="ngForm" (ngSubmit)="submitForm(form)">
<div class="bg-danger text-white p-2 mb-2"
             *ngIf="formSubmitted && form.invalid">
          There are problems with the form
<ul>
<li *ngFor="let error of getFormValidationMessages(form)">
              {{error}}
</li>
</ul>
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
</div>
<div class="form-group">
<label>Category</label>
<input class="form-control" name="category"
                 [(ngModel)]="newProduct.category" required />
</div>
 
        <div class="form-group">
<label>Price</label>
<input class="form-control" name="price"
                 [(ngModel)]="newProduct.price" required type="number" />
</div>
 
        <button class="btn btn-primary mt-2" type="submit"
                [disabled]="formSubmitted && form.invalid"
                [class.btn-secondary]="formSubmitted && form.invalid">
          Create
</button>
</form>
```

La plantilla usa formularios por plantilla y enlaza cada campo con `[(ngModel)]`. Si el usuario intenta enviar el formulario con errores, se muestra un bloque rojo con la lista de mensajes. Cada `input` declara sus validaciones HTML y Angular, y el botón se desactiva mientras el formulario sea inválido.

### Bloque de estilos del formulario

Archivo: [src/components/product-form/product-form.css](src/components/product-form/product-form.css)

```css
div{
    background-color: lightcoral;
}
```

Este estilo aplica un fondo claro para diferenciar el formulario visualmente durante el ejercicio.

### Bloque del componente ToggleView

Archivo: [src/components/toggle-view/toggle-view.ts](src/components/toggle-view/toggle-view.ts)

```typescript
import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-toggle-view',
  imports: [FormsModule, CommonModule],
  templateUrl: './toggle-view.html',
  styleUrl: './toggle-view.css',
})
export class ToggleViewComponent {

  showContent: boolean = true;

  toggleView() {
    this.showContent = !this.showContent;
  }

}
```

Este componente mantiene una simple bandera `showContent` para controlar la visibilidad. Aunque existe `toggleView()`, en la plantilla se utiliza `[(ngModel)]` para cambiar el estado directamente desde el checkbox.

### Bloque del botón para mostrar y el contenido proyectado

Archivo: [src/components/toggle-view/toggle-view.html](src/components/toggle-view/toggle-view.html)

```html
<div class="form-check">
    <input
        class="form-check-input"
        type="checkbox"
        name="toggleView"
        [(ngModel)]="showContent" />
    <label class="form-check-label">
        Mostrar contenido
    </label>
</div>

<ng-content *ngIf="showContent"></ng-content>
```

El checkbox está enlazado a `showContent`. Cuando está marcado, se proyecta el contenido dentro de `ng-content`; cuando se desmarca, el contenido desaparece del DOM. Esto permite envolver cualquier componente y controlar su visibilidad sin repetir lógica en el padre.

### Bloque de estilos de ToggleView

Archivo: [src/components/toggle-view/toggle-view.css](src/components/toggle-view/toggle-view.css)

```css
```

No hay estilos propios en este componente.# Components

## Descripción breve
Este ejercicio crea una interfaz con un formulario para añadir productos y una tabla para mostrarlos. Se apoya en componentes independientes, comunicación padre-hijo con `@Input` y `@Output`, y una vista que se puede mostrar u ocultar. En la interfaz se ve el formulario a la izquierda y la tabla a la derecha, con un control para ocultar o mostrar la tabla.

# Teoria
## DIRECTIVAS BASICAS O AUTOIMPLEMENTADAS EN ANGULAR

NGCLASS(ngClass): ->  ASIGNA CLASES A ELEMENTOS HTML
NGSTYLE(ngStyle): -> ASIGNA ESTILOS A ELEMENTOS HTML
NGIF(ngIf): -> RENDERIZA O NO UN ELEMENTO HTML SEGUN UNA CONDICION(BOOLEAN O EXPRESION)
NGSWITCH(ngSwitch): -> RENDERIZA ELEMENTOS HTML SEGUN EL VALOR DE UNA EXPRESION(UNA ELECCION ENTRE BLOQUES)
NGFOR(ngFor): -> RENDERIZA LISTAS DE ELEMENTOS HTML A PARTIR DE COLECCIONES DE DATOS DE UN ARRAY
----variables del ngFor:
_____index: es para saber la posicion del elemento en el array
_____odd: esto es para saber si el elemento es impar
   even: esto es para saber si el elemento es par
   first: esto es para saber si el elemento es el primero
   last:  esto es para saber si el elemento es el ultimo
   count: esto es para saber la cantidad total de elementos en el array
NGTEMPLATEOUTLET(ngTemplateOutlet): -> RENDERIZA PLANTILLAS HTML DEFINIDAS EN OTRO LUGAR, REPITE BLOQUES DE CONTENIDO
 
LOS MICROTEMPLATES DE ANGULAR COMIENZAN CON "ng" EN MINUSCULAS, Y SE USAN COMO ATRIBUTOS EN LOS ELEMENTOS HTML PARA APLICARLES LAS DIRECTIVAS CORRESPONDIENTES.
 
## TRES MANERAS DE MANEJAR UN CLASS EN UN HTML:
<div [class]="expr" evalua la expresion y asigna el resultado como valor de la clase, para remplazar el html>
<div>[classs.myClass]="expr" evalua la expresion y si es true agrega la clase myClass al html, si es false la quita>
<div[ngclass]="map">: adjudica multiples clases a un elemento html a partir de un mapa de clases y valores booleanos

## Código completo de los archivos tratados primero

### src/components/product/product.html
```html
<div class=""container-fluid>
        <div class="row p-2 bg-success">
        <div class="col-4 p-2 bg-success text-white">
        <app-product-form (paNewProduct)="addProduct($event)"></app-product-form>
        </div>
        <div class="col p-2 bg-primary text-white">
                <app-toggle-view>
                        ## Explicación del proyecto (orden exacto de pasos.md)

                        ### Estructura principal del componente Product

                        Archivo: [src/components/product/product.html](src/components/product/product.html)

                        ```html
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
 
                        ```

                        Aquí se define la “pirámide familiar” de componentes: el formulario y la tabla viven dentro de Product, pero cada uno en su propio componente. La columna izquierda contiene el formulario y emite un evento cuando se crea un producto nuevo; la columna derecha contiene la tabla, envuelta por `ToggleView` para poder mostrarla u ocultarla. La tabla recibe el estado mediante un `@Input` llamado `model`, que apunta al modelo principal de productos.

                        ### Lógica del componente Product

                        Archivo: [src/components/product/product.ts](src/components/product/product.ts)

                        ```typescript
                        import { ApplicationRef, Component } from '@angular/core';
                        import { CommonModule } from '@angular/common';
                        import { FormsModule, NgForm, NgModel, ValidationErrors } from '@angular/forms';
                        import { PaAttrDirective } from '../../directives/attr.directive';
                        import { PaModel } from '../../directives/twoway.directive';
                        import { PaStructureDirective } from '../../directives/structure.directive';
                        import { PaIteratorDirective } from '../../directives/iterator-directive';
                        import { ProductTableComponent } from '../product-table/product-table';
                        import { ProductFormComponent } from '../product-form/product-form';
                        import { Model } from '../../repository/repositorymodel';
                        import { Product } from '../../data/product.model';
                        import { ToggleViewComponent } from '../toggle-view/toggle-view';
 
                        @Component({
                          selector: 'app-product',
                          imports: [CommonModule, FormsModule, PaAttrDirective,PaModel,
                             PaStructureDirective, PaIteratorDirective, ProductTableComponent, ProductFormComponent, ToggleViewComponent],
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
 
                          deleteProduct(key: number){
                            this.model.deleteProduct(key);
                          }


                          showTable: boolean = false;
  
                        }
                        ```

                        Este componente es el “orquestador”: concentra la lógica de negocio y expone el estado a los hijos. Al ser `standalone`, declara en `imports` todo lo que usa la plantilla: módulos de Angular, directivas personalizadas y los componentes hijos. El `Model` es la fuente de datos; `getProduct()` y `getProducts()` son simples “puentes” hacia el repositorio para que la plantilla o los hijos puedan leer sin tocar el modelo directamente. Cuando el formulario emite un producto, `addProduct()` lo persiste con `saveProduct()`. Si se pulsa borrar desde la tabla, `deleteProduct()` elimina el elemento. La propiedad `showTable` queda como bandera local si se quiere controlar visibilidad desde el propio componente.

                        ### Estilos del componente Product

                        Archivo: [src/components/product/product.css](src/components/product/product.css)

                        ```css
                        div{
                            border: 2px green solid;
                            font-style: italic;
                        }
                        ```

                        Este estilo se aplica a todos los `div` del componente, añadiendo borde y cursiva. Es intencional para hacer visible el contenedor durante el ejercicio, pero afecta a toda la estructura del Product.

                        ### Componente ProductTable (modelo y operaciones)

                        Archivo: [src/components/product-table/product-table.ts](src/components/product-table/product-table.ts)

                        ```typescript
                        import { CommonModule } from '@angular/common';
                        import { Component, Input } from '@angular/core';
                        import { Model } from '../../repository/repositorymodel';
                        import { Product } from '../../data/product.model';
                        import { PaIteratorDirective } from '../../directives/iterator-directive';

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

                        getProducts(): Product[] | undefined {
                            return this.dataModel?.getProducts();
                        }

                        deleteProduct(key: number) {
                            this.dataModel?.deleteProduct(key);
                        }

                        showTable: boolean = true;
                        }
                        ```

                        `ProductTableComponent` recibe el estado con `@Input('model')`. Con esto evita crear su propia fuente de datos y se mantiene sincronizado con el padre. Los métodos `getProducts()` y `deleteProduct()` son la API mínima que necesita la plantilla: uno para renderizar filas y otro para borrar por `id`. Se importa la directiva estructural `PaIteratorDirective` para reemplazar a `*ngFor` y así reutilizar la lógica que se explicó en pasos previos.

                        Archivo: [src/components/product-table/product-table.html](src/components/product-table/product-table.html)

                        ```html
                        <table class="table table-bordered table-striped">
                        <thead>
                        <tr><th></th><th>Name</th><th>Category</th><th>Price</th><th></th></tr>
                        </thead>
                        <tbody>
                        <tr *paFor="let item of getProducts();
                                let i = index;
                                let odd = odd;
                                let even = even">
 
                              <td>{{ i + 1 }}</td>
 
                              <td [class.bg-info]="odd"
                                  [class.bg-warning]="even">
                                {{ item.name }}
                        </td>
 
                              <td>{{ item.category }}</td>
 
                              <td>{{ item.price }}</td>
 
                              <td class="text-center">
                        <button class="btn btn-danger btn-sm"
                                        (click)="deleteProduct(item.id)">
                                  Delete
                        </button>
                        </td>
                        </tr>
                        </tbody>
                        </table>
                        ```

                        La plantilla usa `*paFor` para iterar sobre la lista. Se declaran variables de contexto (`index`, `odd`, `even`) para mostrar el número de fila y aplicar estilos alternos. El botón de borrar delega en `deleteProduct(item.id)`, que a su vez actualiza el modelo compartido y elimina la fila del DOM.

                        Archivo: [src/components/product-table/product-table.css](src/components/product-table/product-table.css)

                        ```css
                        ```

                        Este archivo queda vacío por ahora, porque el estilo de la tabla se resuelve con clases de Bootstrap.

                        ### Componente ProductForm (creación y validación)

                        Archivo: [src/components/product-form/product-form.ts](src/components/product-form/product-form.ts)

                        ```typescript
                        import { CommonModule } from '@angular/common';
                        import { Component, EventEmitter, Output } from '@angular/core';
                        import { FormsModule, NgForm, NgModel, ValidationErrors } from '@angular/forms';
                        import { Product } from '../../data/product.model';
                        import { Model } from '../../repository/repositorymodel';

                        @Component({
                          selector: 'app-product-form',
                          standalone: true,
                          imports: [FormsModule, CommonModule],
                          templateUrl: './product-form.html',
                          styleUrl: './product-form.css',
                        })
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


                        }
                        ```

                        El formulario es un componente independiente que solo necesita crear un `Product` y emitirlo al padre. El `@Output('paNewProduct')` expone el evento para que Product escuche el envío. Las funciones de validación (`getMessages`, `getFormValidationMessages`, `getValidationMessages`) convierten los errores de Angular en mensajes legibles. `submitForm()` marca el formulario como enviado, valida el estado y, si todo es correcto, emite el producto, reinicia el modelo y limpia el formulario.

                        Archivo: [src/components/product-form/product-form.html](src/components/product-form/product-form.html)

                        ```html
                        <div class="row p-2">
                        <div class="col-6">
                        <form novalidate #form="ngForm" (ngSubmit)="submitForm(form)">
                        <div class="bg-danger text-white p-2 mb-2"
                                     *ngIf="formSubmitted && form.invalid">
                                  There are problems with the form
                        <ul>
                        <li *ngFor="let error of getFormValidationMessages(form)">
                                      {{error}}
                        </li>
                        </ul>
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
                        </div>
                        <div class="form-group">
                        <label>Category</label>
                        <input class="form-control" name="category"
                                         [(ngModel)]="newProduct.category" required />
                        </div>
 
                                <div class="form-group">
                        <label>Price</label>
                        <input class="form-control" name="price"
                                         [(ngModel)]="newProduct.price" required type="number" />
                        </div>
 
                                <button class="btn btn-primary mt-2" type="submit"
                                        [disabled]="formSubmitted && form.invalid"
                                        [class.btn-secondary]="formSubmitted && form.invalid">
                                  Create
                        </button>
                        </form>
                        ```

                        La plantilla está basada en formularios por plantilla (`ngForm`). Al intentar enviar un formulario inválido se muestra un bloque de errores con `*ngIf`, y la lista se construye con `*ngFor` sobre los mensajes devueltos por el componente. Cada `input` enlaza con `[(ngModel)]` a la instancia `newProduct` y define validaciones (`required`, `minlength`, `pattern`). El botón se desactiva cuando el formulario es inválido y se le cambia la clase para dar feedback visual.

                        Archivo: [src/components/product-form/product-form.css](src/components/product-form/product-form.css)

                        ```css
                        div{
                            background-color: lightcoral;
                        }
                        ```

                        El formulario se diferencia visualmente con un fondo claro. De nuevo, este selector afecta a todos los `div` del componente.

                        ### Evento del formulario en el componente padre

                        Archivo: [src/components/product/product.html](src/components/product/product.html)

                        ```html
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
                        ```

                        El evento personalizado `paNewProduct` se conecta a `addProduct($event)` para que el componente padre reciba el objeto `Product` emitido por el formulario. Ese `Product` es exactamente el `$event` que Angular entrega al manejador.

                        ### Componente ToggleView

                        Archivo: [src/components/toggle-view/toggle-view.ts](src/components/toggle-view/toggle-view.ts)

                        ```typescript
                        import { CommonModule } from '@angular/common';
                        import { Component } from '@angular/core';
                        import { FormsModule } from '@angular/forms';

                        @Component({
                          selector: 'app-toggle-view',
                          imports: [FormsModule, CommonModule],
                          templateUrl: './toggle-view.html',
                          styleUrl: './toggle-view.css',
                        })
                        export class ToggleViewComponent {

                          showContent: boolean = true;

                          toggleView() {
                            this.showContent = !this.showContent;
                          }

                        }
                        ```

                        `ToggleViewComponent` encapsula una lógica sencilla de visibilidad. Mantiene el estado en `showContent` y lo invierte con `toggleView()`. Como es `standalone`, importa `FormsModule` para enlazar el checkbox con `[(ngModel)]`.

                        Archivo: [src/components/toggle-view/toggle-view.html](src/components/toggle-view/toggle-view.html)

                        ```html
                        <div class="form-check">
                            <input
                                class="form-check-input"
                                type="checkbox"
                                name="toggleView"
                                [(ngModel)]="showContent" />
                            <label class="form-check-label">
                                Mostrar contenido
                            </label>
                        </div>

                        <ng-content *ngIf="showContent"></ng-content>
                        ```

                        El checkbox actualiza `showContent` mediante `ngModel`, y el contenido proyectado con `ng-content` solo se muestra si esa variable es verdadera. Esto permite envolver cualquier componente y controlar su visibilidad sin acoplar lógica en el padre.

                        Archivo: [src/components/toggle-view/toggle-view.css](src/components/toggle-view/toggle-view.css)

                        ```css
                        ```

                        No hay estilos específicos en este componente por ahora.
})
export class ToggleViewComponent {

  showContent: boolean = true;

  toggleView() {
    this.showContent = !this.showContent;
  }

}
```

Línea 1: Se importa `CommonModule`.
Línea 2: Se importa `Component`.
Línea 3: Se importa `FormsModule`.
Línea 4: Se deja una línea en blanco.
Línea 5: Se define el decorador del componente.
Línea 6: Se define el selector.
Línea 7: Se registran módulos usados.
Línea 8: Se indica la plantilla.
Línea 9: Se indica el CSS.
Línea 10: Se cierra el decorador.
Línea 11: Se declara la clase.
Línea 12: Se deja una línea en blanco.
Línea 13: Se define `showContent` como booleano inicial.
Línea 14: Se deja una línea en blanco.
Línea 15: Se define `toggleView`.
Línea 16: Se invierte el valor de `showContent`.
Línea 17: Se cierra el método.
Línea 18: Se deja una línea en blanco.
Línea 19: Se cierra la clase.

Archivo: [src/components/toggle-view/toggle-view.html](src/components/toggle-view/toggle-view.html)

```html
<div class="form-check">
    <input
        class="form-check-input"
        type="checkbox"
        name="toggleView"
        [(ngModel)]="showContent" />
    <label class="form-check-label">
        Mostrar contenido
    </label>
</div>

<ng-content *ngIf="showContent"></ng-content>
```

Línea 1: Se abre un contenedor con estilo de formulario.
Línea 2: Se abre un `input` tipo checkbox.
Línea 3: Se aplica la clase Bootstrap.
Línea 4: Se especifica `type="checkbox"`.
Línea 5: Se añade `name` para el control.
Línea 6: Se enlaza `ngModel` a `showContent`.
Línea 7: Se cierra el input.
Línea 8: Se abre el `label`.
Línea 9: Se muestra el texto.
Línea 10: Se cierra el `label`.
Línea 11: Se cierra el contenedor.
Línea 12: Se deja una línea en blanco.
Línea 13: Se proyecta el contenido solo si `showContent` es verdadero.

Archivo: [src/components/toggle-view/toggle-view.css](src/components/toggle-view/toggle-view.css)

```css
```

Línea 1: El archivo está vacío por ahora.
