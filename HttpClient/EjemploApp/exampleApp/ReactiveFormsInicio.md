# Guía paso a paso: Formularios Reactivos (Proyecto exampleApp)

## 1) ¿De qué trata este proyecto?
Esta app Angular muestra un listado de productos y permite **crear** o **editar** un producto. No usa backend; los datos viven en memoria. Además, se muestran mensajes de estado/errores cuando el usuario interactúa con el formulario.

**Tecnologías y piezas técnicas:**
- **Angular con componentes standalone** (cada componente declara sus propios `imports`).
- **Servicios e inyección de dependencias** para compartir estado y datos.
- **RxJS** con `Observable`, `Subject` y `ReplaySubject` para eventos.
- **Formulario reactivo** con `FormControl` y `Validators`.
- **Pipe personalizada** para convertir errores en mensajes legibles.
- **Directivas**: `*ngFor`, `*ngIf`, `ngClass`.
- **Pipes de Angular**: `currency`.
- **Bootstrap** para estilos rápidos.

---

## 2) Estructura de carpetas y archivos
```
exampleApp/
├─ angular.json
├─ tsconfig.json
├─ src/
│  ├─ main.ts
│  ├─ styles.css
│  └─ app/
│     ├─ app.config.ts
│     ├─ app.ts
│     ├─ app.html
│     ├─ app.css
│     ├─ core/
│     │  ├─ shared.state.service.ts
│     │  ├─ validation-helper-pipe.ts
│     │  ├─ form/
│     │  │  ├─ form.ts
│     │  │  ├─ form.html
│     │  │  └─ form.css
│     │  └─ table/
│     │     ├─ table.ts
│     │     ├─ table.html
│     │     └─ table.css
│     ├─ messages/
│     │  ├─ message.model.ts
│     │  ├─ message.ts
│     │  └─ message.component/
│     │     ├─ message.component.ts
│     │     ├─ message.component.html
│     │     └─ message.component.css
│     └─ model/
│        ├─ product.model.ts
│        ├─ repository.model.ts
│        └─ static.datasource.ts
```

---

# 3) Pasos guiados (siguiendo pasos.md)

> **Nota para novatos:** antes del código de cada archivo te digo **para qué sirve**. Luego verás el **código completo** y después una explicación **muy detallada** (métodos, variables, constructores, imports, directivas, pipes, etc.) con ejemplos.

---

## Paso 0: Preparación (Bootstrap y TypeScript)

### Archivo: [angular.json](angular.json)
**Para qué sirve este archivo:**
Configura el proyecto Angular. Aquí se añaden **estilos globales** y opciones de build/serve.

**Código completo:**
```json
{
  "$schema": "./node_modules/@angular/cli/lib/config/schema.json",
  "version": 1,
  "cli": {
    "packageManager": "npm"
  },
  "newProjectRoot": "projects",
  "projects": {
    "exampleApp": {
      "projectType": "application",
      "schematics": {
        "@schematics/angular:class": {
          "skipTests": true
        },
        "@schematics/angular:component": {
          "skipTests": true
        },
        "@schematics/angular:directive": {
          "skipTests": true
        },
        "@schematics/angular:guard": {
          "skipTests": true
        },
        "@schematics/angular:interceptor": {
          "skipTests": true
        },
        "@schematics/angular:pipe": {
          "skipTests": true
        },
        "@schematics/angular:resolver": {
          "skipTests": true
        },
        "@schematics/angular:service": {
          "skipTests": true
        }
      },
      "root": "",
      "sourceRoot": "src",
      "prefix": "app",
      "architect": {
        "build": {
          "builder": "@angular/build:application",
          "options": {
            "browser": "src/main.ts",
            "tsConfig": "tsconfig.app.json",
            "assets": [
              {
                "glob": "**/*",
                "input": "public"
              }
            ],
            "styles": [
              "node_modules/bootstrap/dist/css/bootstrap.min.css",
              "src/styles.css"
            ]
          },
          "configurations": {
            "production": {
              "budgets": [
                {
                  "type": "initial",
                  "maximumWarning": "500kB",
                  "maximumError": "1MB"
                },
                {
                  "type": "anyComponentStyle",
                  "maximumWarning": "4kB",
                  "maximumError": "8kB"
                }
              ],
              "outputHashing": "all"
            },
            "development": {
              "optimization": false,
              "extractLicenses": false,
              "sourceMap": true
            }
          },
          "defaultConfiguration": "production"
        },
        "serve": {
          "builder": "@angular/build:dev-server",
          "configurations": {
            "production": {
              "buildTarget": "exampleApp:build:production"
            },
            "development": {
              "buildTarget": "exampleApp:build:development"
            }
          },
          "defaultConfiguration": "development"
        }
      }
    }
  }
}
```

**Explicación detallada:**
- `projects.exampleApp` describe tu app.
- `architect.build.options.styles` incluye Bootstrap y el CSS global. Esto hace que classes como `btn` o `table` funcionen.

**Ejemplo clave:**
```json
"styles": [
  "node_modules/bootstrap/dist/css/bootstrap.min.css",
  "src/styles.css"
]
```

---

### Archivo: [tsconfig.json](tsconfig.json)
**Para qué sirve este archivo:**
Configura el compilador TypeScript del proyecto.

**Código completo:**
```jsonc
/* To learn more about Typescript configuration file: https://www.typescriptlang.org/docs/handbook/tsconfig-json.html. */
/* To learn more about Angular compiler options: https://angular.dev/reference/configs/angular-compiler-options. */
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
    "moduleResolution": "node",
  },
  "angularCompilerOptions": {
    "enableI18nLegacyMessageIdFormat": false,
    "strictInjectionParameters": true,
    "strictInputAccessModifiers": true,
    "strictTemplates": true
  },
  "files": [],
  "references": [
    {
      "path": "./tsconfig.app.json"
    }
  ]
}
```

**Explicación detallada:**
- `module` y `moduleResolution` permiten que Angular resuelva imports modernos.
- `strict` activa comprobaciones estrictas de TypeScript.

**Ejemplo clave:**
```json
"module": "esnext",
"moduleResolution": "node"
```

---

## Paso 1: Modelo de datos

### Archivo: [src/app/model/product.model.ts](src/app/model/product.model.ts)
**Para qué sirve este archivo:**
Define la estructura de un producto (`Product`).

**Código completo:**
```typescript
export class Product {
 
constructor(
    public id?:number,
    public name?: string,
    public category?: string,
    public price?: number)
    {}
}
```

**Explicación detallada:**
- `export class Product` permite usar `Product` en cualquier archivo.
- El constructor recibe 4 campos opcionales (`?`).

**Variables / parámetros:**
- `id`: número de producto.
- `name`: nombre.
- `category`: categoría.
- `price`: precio.

**Ejemplo de uso:**
```ts
const p = new Product(1, "Kayak", "Watersports", 275);
```

---

### Archivo: [src/app/model/static.datasource.ts](src/app/model/static.datasource.ts)
**Para qué sirve este archivo:**
Guarda una lista fija de productos en memoria.

**Código completo:**
```typescript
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
```

**Explicación detallada:**
- `import { Injectable }` permite usar `@Injectable`.
- `@Injectable({ providedIn: 'root' })` hace el servicio global.
- `data` es un array privado con productos.
- `constructor()` llena el array.
- `getData()` devuelve el array para otros servicios.

**Ejemplo de método:**
```ts
getData(): Product[] {
  return this.data;
}
```

---

### Archivo: [src/app/model/repository.model.ts](src/app/model/repository.model.ts)
**Para qué sirve este archivo:**
Actúa como repositorio con métodos CRUD sobre los productos.

**Código completo:**
```typescript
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
```

**Explicación detallada:**
- `products`: array privado donde se guardan productos.
- `locator`: función que encuentra un producto por `id`.
- `constructor(private dataSource: StaticDataSource)`: inyección de datos base.
- `getProducts()` devuelve todo el array.
- `getProduct(id)` devuelve un producto o `undefined`.
- `saveProduct(product)` crea o actualiza.
- `deleteProduct(id)` borra.
- `generateID()` crea un id único.

**Ejemplos de métodos:**
```ts
getProducts(): Product[] {
  return this.products;
}
```
```ts
deleteProduct(id: number) {
  let index = this.products.findIndex(p => this.locator(p, id));
  if (index > -1) {
    this.products.splice(index, 1);
  }
}
```

---

## Paso 2: Configuración global de providers

### Archivo: [src/app/app.config.ts](src/app/app.config.ts)
**Para qué sirve este archivo:**
Configura providers globales de la app.

**Código completo:**
```typescript
import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter } from '@angular/router';

import { routes } from './app.routes';
import { StaticDataSource } from './model/static.datasource';
import { Model } from './model/repository.model';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes), 
    Model, StaticDataSource
  ]
};
```

**Explicación detallada:**
- `ApplicationConfig` define la configuración global.
- `provideRouter(routes)` activa rutas.
- `Model` y `StaticDataSource` quedan disponibles para inyección.

**Ejemplo clave:**
```ts
providers: [Model, StaticDataSource]
```

---

## Paso 3: Servicio de estado compartido

### Archivo: [src/app/core/shared.state.service.ts](src/app/core/shared.state.service.ts)
**Para qué sirve este archivo:**
Guarda el modo actual de la app (crear o editar) y lo comparte con otros componentes.

**Código completo:**
```typescript
import { Injectable } from "@angular/core";
import { Observable, Subject } from "rxjs";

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

export class SharedStateService {
    private modeValue: MODES = MODES.EDIT;
    private idValue?: number = 0;

    constructor(){
        this.changes = new Subject<StateUpdate>();
    }

    get id(): number | undefined {return this.idValue}
    get mode():MODES {return this.modeValue}

    changes: Observable <StateUpdate>;

    update(mode:MODES, id?: number){
        this.modeValue = mode;
        this.idValue = id;
        (this.changes as Subject<StateUpdate>).next({mode: this.modeValue, id: this.idValue});
    }


}
```

**Explicación detallada:**
- `MODES` enum define los modos disponibles.
- `StateUpdate` describe el cambio: `mode` y `id`.
- `modeValue` y `idValue` guardan el estado interno.
- `changes` es un `Observable` que emite los cambios.
- `update()` actualiza estado y emite el cambio.

**Ejemplo de método:**
```ts
update(mode: MODES, id?: number) {
  this.modeValue = mode;
  this.idValue = id;
  (this.changes as Subject<StateUpdate>).next({ mode, id });
}
```

---

## Paso 4: Tabla de productos

### Archivo: [src/app/core/table/table.ts](src/app/core/table/table.ts)
**Para qué sirve este archivo:**
Muestra los productos y permite borrar/editar/crear.

**Código completo:**
```typescript
import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { MODES, SharedStateService } from '../shared.state.service';
import { Model } from '../../model/repository.model';
import { Product } from '../../model/product.model';

@Component({
  selector: 'app-table',
  imports: [CommonModule],
  templateUrl: './table.html',
  styleUrl: './table.css',
})
export class TableComponent {
  constructor(private model : Model, private state: SharedStateService) {}

  getProduct(id: number) : Product | undefined{
    return this.model.getProduct(id);
  }

  getProducts(): Product[] {
    return this.model.getProducts();
  }

  deleteProduct(id: number){
    this.model.deleteProduct(id);
    this.state.update(MODES.CREATE);

  }
  createProduct(){
    this.state.update(MODES.CREATE);
  }

  editProduct(id?: number){
    this.state.update(MODES.EDIT, id);
  }

}
```

**Explicación detallada:**
- `imports: [CommonModule]` habilita directivas como `*ngFor`.
- `constructor(private model: Model, private state: SharedStateService)` inyecta servicios.
- `getProducts()` devuelve la lista para el HTML.
- `deleteProduct(id)` borra y vuelve a modo crear.
- `createProduct()` cambia a modo crear.
- `editProduct(id)` cambia a modo editar.

**Ejemplo de método:**
```ts
createProduct() {
  this.state.update(MODES.CREATE);
}
```

---

### Archivo: [src/app/core/table/table.html](src/app/core/table/table.html)
**Para qué sirve este archivo:**
Pinta la tabla de productos y los botones.

**Código completo:**
```html
<table class="table table-sm table-bordered table-striped">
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
    <tr *ngFor="let item of getProducts()">
      <td>{{item.id}}</td>
      <td>{{item.name}}</td>
      <td>{{item.category}}</td>
      <td>{{item.price | currency:"USD" }}</td>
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
</table>
<button class="btn btn-primary" (click)="createProduct()">Create Product</button>
```

**Explicación detallada:**
- `*ngFor` recorre productos.
- `{{ }}` muestra valores.
- Pipe `currency` formatea el precio.
- `(click)` llama a métodos del componente.

**Ejemplos:**
```html
<tr *ngFor="let item of getProducts()">
```
```html
<td>{{ item.price | currency:"USD" }}</td>
```

---

### Archivo: [src/app/core/table/table.css](src/app/core/table/table.css)
**Para qué sirve este archivo:**
Estilos específicos de la tabla (actualmente vacío).

**Código completo:**
```css
```

---

## Paso 5: Mensajes globales

### Archivo: [src/app/messages/message.model.ts](src/app/messages/message.model.ts)
**Para qué sirve este archivo:**
Define la estructura de un mensaje (`Message`).

**Código completo:**
```typescript
 
export class Message {
  constructor(public text: string, public error: boolean = false) { }
    lastMessage?: Message;
}
```

**Explicación detallada:**
- `text` es el contenido del mensaje.
- `error` indica si es un error.
- `lastMessage` está definido dentro del modelo (aunque normalmente iría en el componente).

**Ejemplo:**
```ts
new Message("Form is invalid", true)
```

---

### Archivo: [src/app/messages/message.ts](src/app/messages/message.ts)
**Para qué sirve este archivo:**
Servicio que emite mensajes para toda la app.

**Código completo:**
```typescript
import { Injectable } from '@angular/core';
import { Observable, ReplaySubject, Subject } from 'rxjs';
import { Message } from './message.model';

@Injectable({
  providedIn: 'root',
})
export class MessageService {
  messages: Observable<Message> = new ReplaySubject<Message>(1);

  reportMessage(msg:Message){
    (this.messages as Subject<Message>).next(msg);
  }


}
```

**Explicación detallada:**
- `messages` es un `Observable` con el último mensaje.
- `ReplaySubject(1)` guarda el último valor.
- `reportMessage()` publica un nuevo mensaje.

**Ejemplo:**
```ts
this.messageService.reportMessage(new Message("Guardado OK"));
```

---

### Archivo: [src/app/messages/message.component/message.component.ts](src/app/messages/message.component/message.component.ts)
**Para qué sirve este archivo:**
Componente que muestra el último mensaje emitido.

**Código completo:**
```typescript
import { Component } from '@angular/core';
import { MessageService } from '../message';
import { Message } from '../message.model';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-message',
  imports: [CommonModule],
  templateUrl: './message.component.html',
  styleUrl: './message.component.css',
})
export class MessageComponent {

  lastMessage?: Message;

constructor(private messageService: MessageService){
        messageService.messages.subscribe((msg: Message | undefined) => this.lastMessage = msg)
    }

}
```

**Explicación detallada:**
- `imports: [CommonModule]` habilita `*ngIf` y `ngClass`.
- `lastMessage` guarda el mensaje actual.
- En el constructor, se hace `subscribe` a `messages`.

**Ejemplo:**
```ts
messageService.messages.subscribe(msg => this.lastMessage = msg);
```

---

### Archivo: [src/app/messages/message.component/message.component.html](src/app/messages/message.component/message.component.html)
**Para qué sirve este archivo:**
Muestra el mensaje con estilos y color según error.

**Código completo:**
```html
<div *ngIf="lastMessage" class="bg-info text-white p-2 text-center"
     [ngClass]="{'bg-danger': lastMessage.error}">
    <h4>{{lastMessage.text}}</h4>
</div>
```

**Explicación detallada:**
- `*ngIf` muestra solo si hay mensaje.
- `ngClass` cambia a rojo cuando `error` es `true`.
- `{{ }}` imprime el texto.

**Ejemplo:**
```html
<div *ngIf="lastMessage">{{ lastMessage.text }}</div>
```

---

### Archivo: [src/app/messages/message.component/message.component.css](src/app/messages/message.component/message.component.css)
**Para qué sirve este archivo:**
Estilos del componente de mensajes (actualmente vacío).

**Código completo:**
```css
```

---

## Paso 6: Formulario (base + reactivo)

### Archivo: [src/app/core/form/form.ts](src/app/core/form/form.ts)
**Para qué sirve este archivo:**
Gestiona el formulario reactivo y el modo crear/editar.

**Código completo:**
```typescript
import { Component } from '@angular/core';
import { MODES, SharedStateService, StateUpdate } from '../shared.state.service';
import { Model } from '../../model/repository.model';
import { MessageService } from '../../messages/message';
import { Product } from '../../model/product.model';
import { Message } from '../../messages/message.model';
import { FormControl, FormsModule, NgForm, ReactiveFormsModule, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { ValidationHelperPipe } from '../validation-helper-pipe';

@Component({
  selector: 'app-form',
  imports: [FormsModule, ReactiveFormsModule, CommonModule, ValidationHelperPipe],
  templateUrl: './form.html',
  styleUrl: './form.css',
})
export class FormComponent
 {

  editing:boolean = false;
  product: Product = new Product();

  nameField : FormControl = new FormControl('',
    {validators:[
      Validators.required,
      Validators.minLength(3),
      Validators.pattern(/^[a-zA-Z0-9 ]+$/)

    ], updateOn: 'change'});

  constructor(private model: Model, private state: SharedStateService, private messageService : MessageService){
    this.state.changes.subscribe((upd)=> this.handleStateChange(upd));
    this.messageService.reportMessage(new Message('Creating new product'));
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

  ngOnInit() {
  this.nameField.statusChanges.subscribe(newStatus => {
    if (newStatus == "INVALID" && this.nameField.errors != null) {
      let errs = Object.keys(this.nameField.errors).join(", ");
      this.messageService.reportMessage(new Message(`INVALID: ${errs}`, true));
    } else {
      this.messageService.reportMessage(new Message(newStatus));
    }
  })
}
  // }

  // submitForm(form:NgForm){
  //   if(form.valid){
  //     this.model.saveProduct(this.product);
  //     this.product = new Product();
  //     form.resetForm();
  //     this.messageService.reportMessage(new Message('Product saved successfully'));
  //   } else {
  //     console.log('Form is invalid. Please correct the errors.');
  //     this.messageService.reportMessage(new Message('Form is invalid. Please correct the errors.', true));
  //   }
  // }



}




```

**Explicación detallada:**
- `imports`:
  - `FormsModule` se usa para el formulario clásico comentado.
  - `ReactiveFormsModule` habilita `FormControl`.
  - `CommonModule` permite directivas como `*ngIf`.
  - `ValidationHelperPipe` permite mostrar errores formateados.
- `editing`: indica si estás editando.
- `product`: instancia actual de `Product`.
- `nameField`: `FormControl` reactivo con validaciones.
- `constructor(...)`: inyecta servicios y se suscribe a cambios de estado.
- `handleStateChange(...)`: cambia el formulario según crear/editar.
- `ngOnInit()`: escucha cambios de estado del control para mostrar mensajes.

**Ejemplos clave:**
```ts
nameField: FormControl = new FormControl('', {
  validators: [Validators.required, Validators.minLength(3)],
  updateOn: 'change'
});
```
```ts
this.state.changes.subscribe(upd => this.handleStateChange(upd));
```

---

### Archivo: [src/app/core/form/form.html](src/app/core/form/form.html)
**Para qué sirve este archivo:**
Template del formulario reactivo con validaciones.

**Código completo:**
```html
<div class="form-group">
<label>Name</label>
<input class="form-control" name="name" [formControl]="nameField" #name="ngForm" />
<ul class="text-danger list-unstyled mt-1" *ngIf="name.dirty && name.invalid">
<li *ngFor="let err of name.errors | validationFormat:'name'">
      {{ err }}
</li>
</ul>
</div>

```

**Explicación detallada:**
- `[formControl]="nameField"` enlaza el input con el control.
- `#name="ngForm"` expone el control local para revisar estado.
- `*ngIf` muestra errores si el input es inválido.
- `*ngFor` recorre errores de la pipe `validationFormat`.

**Ejemplos clave:**
```html
<input class="form-control" [formControl]="nameField" />
```
```html
<li *ngFor="let err of name.errors | validationFormat:'name'">{{ err }}</li>
```

---

### Archivo: [src/app/core/form/form.css](src/app/core/form/form.css)
**Para qué sirve este archivo:**
Estilos de validación del formulario.

**Código completo:**
```css
input.ng-dirty.ng-invalid {

  border: 2px solid #ff0000

}
 
input.ng-dirty.ng-valid {

  border: 2px solid #6bc502

}

 
```

**Explicación detallada:**
- `ng-dirty` se aplica cuando el usuario escribió algo.
- `ng-invalid` se aplica cuando hay errores.
- `ng-valid` cuando está correcto.

---

## Paso 7: Pipe de validación

### Archivo: [src/app/core/validation-helper-pipe.ts](src/app/core/validation-helper-pipe.ts)
**Para qué sirve este archivo:**
Convierte errores de validación en mensajes legibles.

**Código completo:**
```typescript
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
      }
    }
    return messages;
  }
}
```

**Explicación detallada:**
- `transform(...)` recibe el control y el nombre del campo.
- `formatMessages(...)` construye mensajes según el tipo de error.

**Ejemplo:**
```ts
messages.push(`You must enter a ${name}`);
```

---

## Paso 8: Componente principal

### Archivo: [src/app/app.ts](src/app/app.ts)
**Para qué sirve este archivo:**
Componente raíz que monta los componentes hijos.

**Código completo:**
```typescript
import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { MessageComponent } from './messages/message.component/message.component';
import { TableComponent } from './core/table/table';
import { FormComponent } from './core/form/form';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, MessageComponent, TableComponent, FormComponent, CommonModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('exampleApp');
}
```

**Explicación detallada:**
- `imports` trae los componentes hijos al template.
- `RouterOutlet` permite renderizar rutas si se usaran.
- `title` es una señal simple de ejemplo.

**Ejemplo:**
```ts
imports: [MessageComponent, TableComponent, FormComponent]
```

---

### Archivo: [src/app/app.html](src/app/app.html)
**Para qué sirve este archivo:**
Plantilla principal que organiza la vista.

**Código completo:**
```html


<app-message></app-message>
<div class="row p-2">
  <div class="col-8 p-2">
    <app-table></app-table>
  </div>
  <div class="col-4 p-2">
    <app-form></app-form>
  </div>
</div>
```

**Explicación detallada:**
- `app-message` muestra mensajes.
- `row` y `col-*` son clases de Bootstrap.
- `app-table` y `app-form` colocan los componentes.

**Ejemplo:**
```html
<app-table></app-table>
<app-form></app-form>
```

---

### Archivo: [src/app/app.css](src/app/app.css)
**Para qué sirve este archivo:**
Estilos globales del componente raíz (actualmente vacío).

**Código completo:**
```css
```

---

## Resumen final (en fácil)
- **Hay productos en memoria** (sin base de datos).
- **La tabla** permite borrar o elegir edición/creación.
- **El servicio de estado** decide el modo global.
- **El formulario reactivo** valida y muestra errores.
- **Los mensajes** explican al usuario lo que pasa.

Si quieres, puedo ampliar el formulario reactivo con `price` y `category` y añadir guardado real.
