# Formularios Reactivos Completos en Angular - Guía para Novatos

## 📋 1. ¿De qué trata este proyecto?

Esta aplicación Angular es un **gestor de productos** que permite crear, editar, visualizar y eliminar productos de un catálogo. Todo funciona en memoria (sin backend), lo que lo hace perfecto para aprender.

### Aspectos técnicos que se cubren:

- ✅ **Formularios Reactivos** con `FormControl`, `FormGroup` y `FormArray`
- ✅ **Validaciones** personalizadas (requerido, longitud mínima, patrones)
- ✅ **Gestión de estado** compartido entre componentes
- ✅ **Servicios** con inyección de dependencias
- ✅ **RxJS**: `Observable`, `Subject` y `ReplaySubject`
- ✅ **Pipe personalizada** para formatear errores de validación
- ✅ **Directiva personalizada** para mostrar errores dinámicamente
- ✅ **Formularios anidados** (producto con detalles)
- ✅ **FormArray** para manejar listas dinámicas (keywords)
- ✅ **Bootstrap** para estilos

---

## 📁 2. Estructura de carpetas y ficheros del proyecto

```
exampleApp/
├── angular.json                      # Configuración del proyecto Angular
├── package.json                      # Dependencias del proyecto
├── tsconfig.json                     # Configuración TypeScript base
├── tsconfig.app.json                 # Config TypeScript para la app
├── tsconfig.spec.json                # Config TypeScript para tests
├── public/                           # Archivos estáticos
├── src/
│   ├── index.html                    # HTML principal
│   ├── main.ts                       # Punto de entrada de la app
│   ├── styles.css                    # Estilos globales
│   └── app/
│       ├── app.config.ts             # Configuración global (providers)
│       ├── app.routes.ts             # Definición de rutas
│       ├── app.ts                    # Componente raíz
│       ├── app.html                  # Template del componente raíz
│       ├── app.css                   # Estilos del componente raíz
│       ├── model/                    # Capa de datos
│       │   ├── product.model.ts      # Modelo de Producto
│       │   ├── static.datasource.ts  # Fuente de datos en memoria
│       │   └── repository.model.ts   # Repositorio CRUD
│       ├── messages/                 # Sistema de mensajes
│       │   ├── message.model.ts      # Modelo de Mensaje
│       │   ├── message.ts            # Servicio de mensajes
│       │   └── message.component/
│       │       ├── message.component.ts
│       │       ├── message.component.html
│       │       └── message.component.css
│       └── core/                     # Componentes principales
│           ├── shared.state.service.ts      # Gestión de estado
│           ├── validation-helper-pipe.ts    # Pipe para errores
│           ├── validation-errors.directive.ts # Directiva para errores
│           ├── table/                # Componente tabla
│           │   ├── table.ts
│           │   ├── table.html
│           │   └── table.css
│           └── form/                 # Componente formulario
│               ├── form.ts
│               ├── form.html
│               └── form.css
```

---

## 🚀 3. Creación del proyecto desde cero

Voy a explicar paso a paso cómo se ha creado este proyecto, siguiendo el orden lógico de desarrollo.

---

### **PASO 0: Configuración inicial del proyecto Angular**

#### 📄 **angular.json**

Este archivo configura cómo se construye y sirve el proyecto Angular.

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
        "@schematics/angular:component": {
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
            "styles": [
              "node_modules/bootstrap/dist/css/bootstrap.min.css",
              "src/styles.css"
            ]
          }
        }
      }
    }
  }
}
```

**Explicación:**

El punto clave está en la sección `styles`:

```json
"styles": [
  "node_modules/bootstrap/dist/css/bootstrap.min.css",
  "src/styles.css"
]
```

**¿Qué hace esto?**
- Incluye Bootstrap desde `node_modules` para tener clases CSS como `btn`, `table`, `form-control`, etc.
- Permite usar estilos globales personalizados en `styles.css`.

**Ejemplo práctico:**
Gracias a esto, puedes usar en tu HTML:
```html
<button class="btn btn-primary">Guardar</button>
```

---

#### 📄 **tsconfig.json**

Configuración del compilador TypeScript.

**Código completo:**

```json
{
  "compileOnSave": false,
  "compilerOptions": {
    "strict": true,
    "target": "ES2022",
    "module": "esnext",
    "moduleResolution": "node",
    "experimentalDecorators": true
  },
  "angularCompilerOptions": {
    "strictTemplates": true
  }
}
```

**Explicación bloque por bloque:**

1. **`"module": "esnext"` y `"moduleResolution": "node"`**
   - Estas dos líneas son **necesarias** para que Angular funcione correctamente.
   - Permiten que TypeScript entienda cómo importar módulos modernos.

2. **`"strict": true"`**
   - Activa todas las comprobaciones estrictas de TypeScript.
   - Te obliga a tipar correctamente tus variables.
   
   **Ejemplo:**
   ```typescript
   // ❌ Esto dará error con strict
   let x;
   
   // ✅ Esto está bien
   let x: number = 5;
   ```

---

### **PASO 1: Capa de modelo (datos)**

Ahora vamos a crear las clases que representan nuestros datos.

---

#### 📄 **src/app/model/product.model.ts**

Este archivo define **qué es un producto** en nuestra aplicación.

**Código completo:**

```typescript
export class Product {
  constructor(
    public id?: number,
    public name?: string,
    public category?: string,
    public price?: number,
    public details?: Details
  ) {}
}

export class Details {
  constructor(
    public supplier?: string,
    public keywords?: string[]
  ) {}
}
```

**Explicación detallada:**

**Clase Product:**
- `export class Product`: hace que esta clase se pueda usar en otros archivos.
- El constructor usa `public` en los parámetros: esto automáticamente crea propiedades de la clase.
- El `?` indica que el parámetro es **opcional**.

**¿Qué significa `public id?: number`?**
- `public`: se puede acceder desde fuera de la clase.
- `id`: nombre de la propiedad.
- `?`: es opcional (puede ser `undefined`).
- `number`: tipo de dato.

**Ejemplo de uso:**

```typescript
// Crear un producto completo
const producto1 = new Product(1, "Kayak", "Watersports", 275);

// Crear un producto vacío
const producto2 = new Product();

// Crear un producto con algunos datos
const producto3 = new Product(2, "Lifejacket");
producto3.price = 48.95;
```

**Clase Details:**
- Es un submodelo que contiene información adicional del producto.
- `keywords` es un array de strings (`string[]`).

**Ejemplo:**
```typescript
const detalles = new Details("Acme Corp", ["kayak", "boat", "water"]);
const producto = new Product(1, "Kayak", "Sports", 275, detalles);
```

---

#### 📄 **src/app/model/static.datasource.ts**

Este servicio proporciona datos de productos en memoria (simula una base de datos).

**Código completo:**

```typescript
import { Injectable } from "@angular/core";
import { Product } from "./product.model";

@Injectable({
  providedIn: 'root'
})
export class StaticDataSource {
  private data: Product[];

  constructor() {
    this.data = new Array<Product>(
      new Product(1, "Kayak", "Watersports", 275, {
        supplier: "Acme",
        keywords: ["kayak", "boat", "watersports"]
      }),
      new Product(2, "Lifejacket", "Watersports", 48.95),
      new Product(3, "Soccer Ball", "Soccer", 19.50, {
        supplier: "Smooth.CO",
        keywords: ["ball"]
      }),
      new Product(4, "Corner Flags", "Soccer", 34.95),
      new Product(5, "Thinking Cap", "Chess", 16)
    );
  }

  getData(): Product[] {
    return this.data;
  }
}
```

**Explicación bloque por bloque:**

**1. Imports:**
```typescript
import { Injectable } from "@angular/core";
import { Product } from "./product.model";
```
- `Injectable`: decorador que convierte esta clase en un **servicio** inyectable.
- `Product`: importamos el modelo que acabamos de crear.

**2. Decorador `@Injectable`:**
```typescript
@Injectable({
  providedIn: 'root'
})
```
- `providedIn: 'root'`: hace que este servicio esté disponible en **toda la aplicación**.
- No necesitas agregarlo manualmente a `providers` en ningún módulo.

**3. Propiedad `data`:**
```typescript
private data: Product[];
```
- `private`: solo se puede acceder desde dentro de esta clase.
- `data`: nombre de la variable.
- `Product[]`: es un array de productos.

**4. Constructor:**
```typescript
constructor() {
  this.data = new Array<Product>(...);
}
```
- Se ejecuta automáticamente cuando se crea una instancia del servicio.
- Inicializa el array `data` con productos de ejemplo.

**5. Método `getData()`:**
```typescript
getData(): Product[] {
  return this.data;
}
```
- `getData()`: nombre del método.
- `: Product[]`: indica que devuelve un array de productos.
- `return this.data`: devuelve el array privado.

**Ejemplo de uso:**
```typescript
// Dentro de otro componente o servicio
constructor(private dataSource: StaticDataSource) {
  const productos = dataSource.getData();
  console.log(productos); // [Product, Product, Product, ...]
}
```

---

#### 📄 **src/app/model/repository.model.ts**

Este es el **repositorio** que gestiona las operaciones CRUD sobre los productos.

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
      let index = this.products.findIndex(p => this.locator(p, product.id));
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

**Explicación método por método:**

**1. Constructor con inyección de dependencias:**
```typescript
constructor(private dataSource: StaticDataSource) {
  this.products = new Array<Product>();
  this.dataSource.getData().forEach(p => this.products.push(p));
}
```
- `private dataSource: StaticDataSource`: inyecta el servicio de datos.
- Copia todos los productos del `dataSource` al array local `products`.

**Ejemplo mental:** Es como copiar datos de un archivo a la memoria RAM para trabajar con ellos.

**2. Función auxiliar `locator`:**
```typescript
private locator = (p: Product, id: number) => p.id == id;
```
- Es una **arrow function** que compara el `id` de un producto.
- Se usa en métodos como `find` y `findIndex`.

**Uso:**
```typescript
const producto = this.products.find(p => this.locator(p, 3));
// Busca el producto con id=3
```

**3. Método `getProducts()`:**
```typescript
getProducts(): Product[] {
  return this.products;
}
```
- Devuelve **todo el array** de productos.
- Se usa en la tabla para mostrar todos los productos.

**4. Método `getProduct(id)`:**
```typescript
getProduct(id: number): Product | undefined {
  return this.products.find(p => this.locator(p, id));
}
```
- Busca un producto por su `id`.
- Devuelve el producto o `undefined` si no existe.

**Ejemplo:**
```typescript
const kayak = model.getProduct(1); // Devuelve el Kayak
const noExiste = model.getProduct(999); // Devuelve undefined
```

**5. Método `saveProduct(product)`:**
```typescript
saveProduct(product: any) {
  if (product.id == 0 || product.id == null) {
    // CREAR: asigna un nuevo ID y lo añade
    product.id = this.generateID();
    this.products.push(product);
  } else {
    // ACTUALIZAR: busca el producto y lo reemplaza
    let index = this.products.findIndex(p => this.locator(p, product.id));
    this.products.splice(index, 1, product);
  }
}
```

**¿Cómo funciona?**
- Si el producto **no tiene id** (o es 0): es un producto nuevo → lo **crea**.
- Si el producto **tiene id**: ya existe → lo **actualiza**.

**Ejemplo:**
```typescript
// Crear producto nuevo
const nuevo = new Product(undefined, "New Product", "Category", 99);
model.saveProduct(nuevo); // Se le asigna un id automático

// Actualizar producto existente
const existente = model.getProduct(1);
existente.price = 300;
model.saveProduct(existente); // Actualiza el precio
```

**6. Método `deleteProduct(id)`:**
```typescript
deleteProduct(id: number) {
  let index = this.products.findIndex(p => this.locator(p, id));
  if (index > -1) {
    this.products.splice(index, 1);
  }
}
```
- Busca el índice del producto con ese `id`.
- Si lo encuentra (`index > -1`), lo elimina con `splice`.

**7. Método `generateID()` (privado):**
```typescript
private generateID(): number {
  let candidate = 100;
  while (this.getProduct(candidate) != null) {
    candidate++;
  }
  return candidate;
}
```
- Genera IDs únicos empezando desde 100.
- Si el id 100 ya existe, prueba con 101, 102, etc.

---

### **PASO 2: Configuración de providers globales**

#### 📄 **src/app/app.config.ts**

Aquí se configuran los **servicios globales** que estarán disponibles en toda la aplicación.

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
    Model,
    StaticDataSource
  ]
};
```

**Explicación:**

**¿Qué es `providers`?**
- Es un array que dice a Angular: "estos servicios deben estar disponibles para inyección".

**¿Por qué agregamos `Model` y `StaticDataSource`?**
- Aunque tienen `providedIn: 'root'`, los agregamos aquí para asegurar que estén disponibles desde el inicio.

**Ejemplo de inyección:**
```typescript
// En cualquier componente
constructor(private model: Model) {
  // Ya puedes usar model.getProducts(), etc.
}
```

---

### **PASO 3: Sistema de gestión de estado**

Este servicio controla si estamos en modo **"crear producto"** o **"editar producto"**.

#### 📄 **src/app/core/shared.state.service.ts**

**Código completo:**

```typescript
import { Injectable } from "@angular/core";
import { Observable, Subject } from "rxjs";

export enum MODES {
  CREATE, EDIT
}

export interface StateUpdate {
  id?: number;
  mode: MODES;
}

@Injectable({
  providedIn: 'root'
})
export class SharedStateService {
  private modeValue: MODES = MODES.EDIT;
  private idValue?: number = 0;
  
  changes: Observable<StateUpdate>;

  constructor() {
    this.changes = new Subject<StateUpdate>();
  }

  get id(): number | undefined {
    return this.idValue;
  }

  get mode(): MODES {
    return this.modeValue;
  }

  update(mode: MODES, id?: number) {
    this.modeValue = mode;
    this.idValue = id;
    (this.changes as Subject<StateUpdate>).next({
      mode: this.modeValue,
      id: this.idValue
    });
  }
}
```

**Explicación detallada:**

**1. Enum `MODES`:**
```typescript
export enum MODES {
  CREATE, EDIT
}
```
- Define dos estados posibles: crear o editar.

**Uso:**
```typescript
if (estado === MODES.CREATE) {
  console.log("Modo crear");
}
```

**2. Interface `StateUpdate`:**
```typescript
export interface StateUpdate {
  id?: number;
  mode: MODES;
}
```
- Define la estructura del objeto de estado.
- `id` es opcional porque al crear un producto no hay id.

**3. Observable `changes`:**
```typescript
changes: Observable<StateUpdate>;
```
- Permite que otros componentes se **suscriban** a cambios de estado.

**¿Qué es un Observable?**
- Es como un **canal de televisión**: puedes "sintonizarlo" (suscribirte) y recibir notificaciones cuando hay algo nuevo.

**4. Subject en el constructor:**
```typescript
constructor() {
  this.changes = new Subject<StateUpdate>();
}
```
- `Subject` es un tipo especial de Observable que puede **emitir** valores.

**5. Método `update()`:**
```typescript
update(mode: MODES, id?: number) {
  this.modeValue = mode;
  this.idValue = id;
  (this.changes as Subject<StateUpdate>).next({
    mode: this.modeValue,
    id: this.idValue
  });
}
```

**¿Qué hace?**
1. Actualiza las variables internas (`modeValue` e `idValue`).
2. Emite el cambio a través del `Subject` usando `.next()`.
3. Todos los componentes suscritos reciben la notificación.

**Ejemplo de uso completo:**

```typescript
// En el componente de tabla
editProduct(id: number) {
  this.state.update(MODES.EDIT, id); // Cambia a modo edición
}

// En el componente de formulario
constructor(private state: SharedStateService) {
  this.state.changes.subscribe((newState) => {
    if (newState.mode === MODES.EDIT) {
      console.log(`Editando producto ${newState.id}`);
    }
  });
}
```

---

### **PASO 4: Sistema de mensajes**

Este sistema muestra mensajes al usuario (éxitos, errores, etc.).

#### 📄 **src/app/messages/message.model.ts**

**Código completo:**

```typescript
export class Message {
  constructor(
    public text: string,
    public error: boolean = false
  ) {}
}
```

**Explicación:**

- `text`: el mensaje a mostrar.
- `error`: si es `true`, se muestra en rojo; si es `false`, en azul/verde.

**Ejemplo:**
```typescript
const exito = new Message("Producto guardado correctamente");
const error = new Message("Error al guardar", true);
```

---

#### 📄 **src/app/messages/message.ts**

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

  reportMessage(msg: Message) {
    (this.messages as Subject<Message>).next(msg);
  }
}
```

**Explicación:**

**1. `ReplaySubject(1)`:**
```typescript
messages: Observable<Message> = new ReplaySubject<Message>(1);
```
- `ReplaySubject(1)` **guarda el último mensaje** emitido.
- Si alguien se suscribe después de que se emita un mensaje, **aún lo recibirá**.

**Ejemplo:**
```typescript
// Se emite un mensaje
messageService.reportMessage(new Message("Hola"));

// Alguien se suscribe DESPUÉS
messageService.messages.subscribe(msg => {
  console.log(msg.text); // "Hola" (recibe el mensaje anterior)
});
```

**2. Método `reportMessage()`:**
```typescript
reportMessage(msg: Message) {
  (this.messages as Subject<Message>).next(msg);
}
```
- Emite un nuevo mensaje a todos los suscriptores.

---

#### 📄 **src/app/messages/message.component/message.component.ts**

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

  constructor(private messageService: MessageService) {
    messageService.messages.subscribe((msg: Message | undefined) => {
      this.lastMessage = msg;
    });
  }
}
```

**Explicación:**

**Constructor con suscripción:**
```typescript
constructor(private messageService: MessageService) {
  messageService.messages.subscribe((msg: Message | undefined) => {
    this.lastMessage = msg;
  });
}
```
- Se **suscribe** al servicio de mensajes.
- Cada vez que hay un nuevo mensaje, actualiza `lastMessage`.
- El template muestra automáticamente el nuevo mensaje.

---

#### 📄 **src/app/messages/message.component/message.component.html**

**Código completo:**

```html
<div *ngIf="lastMessage" 
     class="bg-info text-white p-2 text-center"
     [ngClass]="{'bg-danger': lastMessage.error}">
  <h4>{{lastMessage.text}}</h4>
</div>
```

**Explicación:**

**1. `*ngIf="lastMessage"`:**
- Solo muestra el `div` si hay un mensaje.

**2. `[ngClass]`:**
```html
[ngClass]="{'bg-danger': lastMessage.error}"
```
- Si `lastMessage.error` es `true`, añade la clase `bg-danger` (fondo rojo).
- Si es `false`, mantiene `bg-info` (fondo azul).

**Ejemplo visual:**
- Mensaje normal: fondo azul
- Mensaje de error: fondo rojo

---

### **PASO 5: Componente de tabla**

Este componente muestra todos los productos en una tabla y permite editarlos o eliminarlos.

#### 📄 **src/app/core/table/table.ts**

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
  constructor(
    private model: Model,
    private state: SharedStateService
  ) {}

  getProducts(): Product[] {
    return this.model.getProducts();
  }

  deleteProduct(id: number) {
    this.model.deleteProduct(id);
    this.state.update(MODES.CREATE);
  }

  createProduct() {
    this.state.update(MODES.CREATE);
  }

  editProduct(id?: number) {
    this.state.update(MODES.EDIT, id);
  }
}
```

**Explicación método por método:**

**1. `getProducts()`:**
```typescript
getProducts(): Product[] {
  return this.model.getProducts();
}
```
- Obtiene todos los productos del repositorio.
- Se usa en el template con `*ngFor`.

**2. `deleteProduct(id)`:**
```typescript
deleteProduct(id: number) {
  this.model.deleteProduct(id);
  this.state.update(MODES.CREATE);
}
```
- Elimina el producto del repositorio.
- Cambia el estado a CREATE (para limpiar el formulario).

**3. `createProduct()`:**
```typescript
createProduct() {
  this.state.update(MODES.CREATE);
}
```
- Cambia al modo "crear producto".
- El formulario se limpia automáticamente.

**4. `editProduct(id)`:**
```typescript
editProduct(id?: number) {
  this.state.update(MODES.EDIT, id);
}
```
- Cambia al modo "editar producto".
- El formulario se rellena con los datos del producto.

---

#### 📄 **src/app/core/table/table.html**

**Código completo:**

```html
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
      <td>{{item.price | currency:"USD"}}</td>
      <td>
        <ng-container *ngIf="item.details else empty">
          {{item.details?.supplier}} - {{item.details?.keywords}}
        </ng-container>
        <ng-template #empty>No details</ng-template>
      </td>
      <td class="text-center">
        <button class="btn btn-danger btn-sm m-1"
                (click)="deleteProduct(item.id!)">
          Delete
        </button>
        <button class="btn btn-warning btn-sm"
                (click)="editProduct(item.id!)">
          Edit
        </button>
      </td>
    </tr>
  </tbody>
</table>
<button class="btn btn-primary" (click)="createProduct()">
  Create Product
</button>
```

**Explicación por bloques:**

**1. `*ngFor`:**
```html
<tr *ngFor="let item of getProducts()">
```
- Itera sobre cada producto devuelto por `getProducts()`.
- Crea una fila (`<tr>`) por cada producto.

**2. Interpolación:**
```html
<td>{{item.name}}</td>
```
- Muestra el valor de una propiedad del objeto.

**3. Pipe `currency`:**
```html
<td>{{item.price | currency:"USD"}}</td>
```
- Formatea el número como moneda.
- `275` se muestra como `$275.00`.

**4. `ng-container` y `ng-template`:**
```html
<ng-container *ngIf="item.details else empty">
  {{item.details?.supplier}} - {{item.details?.keywords}}
</ng-container>
<ng-template #empty>No details</ng-template>
```

**¿Por qué `ng-container` y no `<td>`?**
- `ng-container` **no crea un elemento HTML extra** en el DOM.
- Si usáramos `<td *ngIf>`, se eliminaría la celda y rompería la estructura de la tabla.

**¿Cómo funciona el `else`?**
- Si `item.details` existe → muestra el contenido del `ng-container`.
- Si no existe → muestra el contenido de `#empty`.

**5. Event binding `(click)`:**
```html
<button (click)="deleteProduct(item.id!)">Delete</button>
```
- Al hacer clic, llama al método `deleteProduct()` del componente.
- `item.id!` → el `!` le dice a TypeScript "confía, este valor existe".

---

### **PASO 6: Formulario reactivo básico**

Ahora viene la parte más importante: el **formulario reactivo**.

#### 📄 **src/app/core/form/form.ts**

Voy a explicarlo por partes para que no te abrumes.

**Código completo:**

```typescript
import { Component } from '@angular/core';
import { MODES, SharedStateService, StateUpdate } from '../shared.state.service';
import { Model } from '../../model/repository.model';
import { MessageService } from '../../messages/message';
import { Product } from '../../model/product.model';
import { Message } from '../../messages/message.model';
import {
  FormArray,
  FormControl,
  FormGroup,
  FormsModule,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';
import { CommonModule } from '@angular/common';
import { ValidationHelperPipe } from '../validation-helper-pipe';
import { ValidationErrorsDirective } from '../validation-errors.directive';

@Component({
  selector: 'app-form',
  imports: [
    FormsModule,
    ReactiveFormsModule,
    CommonModule,
    ValidationHelperPipe,
    ValidationErrorsDirective
  ],
  templateUrl: './form.html',
  styleUrl: './form.css',
})
export class FormComponent {
  editing: boolean = false;
  product: Product = new Product();

  // FormArray para las keywords
  keywordGroup = new FormArray([
    this.createKeywordFormControl(),
  ]);

  // FormGroup principal del formulario
  productForm: FormGroup = new FormGroup({
    name: new FormControl("", {
      validators: [
        Validators.required,
        Validators.minLength(3),
        Validators.pattern(/^[a-zA-Z0-9 ]+$/)
      ],
      updateOn: 'change'
    }),
    category: new FormControl("", {
      validators: [
        Validators.required,
        Validators.pattern(/^[a-zA-Z0-9 ]+$/)
      ],
      updateOn: 'change'
    }),
    price: new FormControl("", {
      validators: [
        Validators.required,
        Validators.pattern("^[0-9\\.]+$")
      ],
      updateOn: 'change'
    }),
    details: new FormGroup({
      supplier: new FormControl("", {
        validators: Validators.required,
      }),
      keywords: this.keywordGroup
    })
  });

  constructor(
    private model: Model,
    private state: SharedStateService,
    private messageService: MessageService
  ) {
    this.state.changes.subscribe((upd) => this.handleStateChange(upd));
    this.messageService.reportMessage(new Message('Creating new product'));
  }

  handleStateChange(newState: StateUpdate) {
    this.editing = newState.mode === MODES.EDIT;
    this.keywordGroup.clear();

    if (this.editing && newState.id) {
      const found = this.model.getProduct(newState.id);
      if (found) {
        Object.assign(this.product, found);
        this.messageService.reportMessage(
          new Message(`Editing ${this.product.name}`)
        );
        
        // Rellenar el FormArray con las keywords existentes
        this.product.details?.keywords?.forEach(() => {
          this.keywordGroup.push(this.createKeywordFormControl());
        });

        // Resetear el formulario con los valores del producto
        this.productForm.reset(this.product);
      } else {
        this.editing = false;
        this.messageService.reportMessage(
          new Message('Product not found. Creating new one')
        );
      }
    } else {
      this.product = new Product();
      this.messageService.reportMessage(new Message("Creating a new product"));
      this.productForm.reset();
    }
  }

  submitForm() {
    if (this.productForm.valid) {
      Object.assign(this.product, this.productForm.value);
      this.model.saveProduct(this.product);
      this.product = new Product();
      this.keywordGroup.clear();
      this.keywordGroup.push(this.createKeywordFormControl());
      this.productForm.reset();
      this.messageService.reportMessage(
        new Message('Product saved successfully')
      );
    }
  }

  resetForm() {
    this.keywordGroup.clear();
    this.keywordGroup.push(this.createKeywordFormControl());
    this.editing = false;
    this.product = new Product();
    this.productForm.reset();
  }

  createKeywordFormControl(): FormControl {
    return new FormControl();
  }
}
```

**Explicación detallada por secciones:**

---

### **Sección 1: Imports y decorador**

```typescript
import {
  FormArray,
  FormControl,
  FormGroup,
  FormsModule,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';
```

**¿Qué es cada uno?**

- **`FormControl`**: representa un **campo individual** del formulario (ej: input de nombre).
- **`FormGroup`**: agrupa varios `FormControl` (ej: todo el formulario de producto).
- **`FormArray`**: agrupa una **lista dinámica** de controles (ej: lista de keywords).
- **`Validators`**: funciones de validación predefinidas (required, minLength, etc.).
- **`ReactiveFormsModule`**: módulo necesario para usar formularios reactivos.

---

### **Sección 2: Variables del componente**

```typescript
editing: boolean = false;
product: Product = new Product();
```

- `editing`: indica si estamos editando o creando.
- `product`: instancia del producto actual.

---

### **Sección 3: FormArray para keywords**

```typescript
keywordGroup = new FormArray([
  this.createKeywordFormControl(),
]);
```

**¿Qué es un FormArray?**
- Es una **lista dinámica** de controles.
- Puedes añadir o quitar elementos en tiempo real.

**Ejemplo mental:** Imagina un formulario donde puedes añadir múltiples emails:
```
Email 1: [_______]
Email 2: [_______]
[+ Añadir otro email]
```

**Método auxiliar:**
```typescript
createKeywordFormControl(): FormControl {
  return new FormControl();
}
```
- Crea un nuevo control vacío para una keyword.

---

### **Sección 4: FormGroup principal (el formulario completo)**

```typescript
productForm: FormGroup = new FormGroup({
  name: new FormControl("", {
    validators: [
      Validators.required,
      Validators.minLength(3),
      Validators.pattern(/^[a-zA-Z0-9 ]+$/)
    ],
    updateOn: 'change'
  }),
  // ... más campos
});
```

**Estructura del FormGroup:**

```
productForm (FormGroup)
├── name (FormControl)
├── category (FormControl)
├── price (FormControl)
└── details (FormGroup)
    ├── supplier (FormControl)
    └── keywords (FormArray)
        ├── [0] (FormControl)
        ├── [1] (FormControl)
        └── ...
```

**Explicación del campo `name`:**

```typescript
name: new FormControl("", {
  validators: [
    Validators.required,
    Validators.minLength(3),
    Validators.pattern(/^[a-zA-Z0-9 ]+$/)
  ],
  updateOn: 'change'
})
```

**Parámetros:**
1. **`""`**: valor inicial (vacío).
2. **`validators`**: array de validaciones:
   - `Validators.required`: el campo es obligatorio.
   - `Validators.minLength(3)`: mínimo 3 caracteres.
   - `Validators.pattern(/^[a-zA-Z0-9 ]+$/)`: solo letras, números y espacios.
3. **`updateOn: 'change'`**: valida en cada cambio (también puede ser `'blur'` o `'submit'`).

**Ejemplo de validación en acción:**

```
Usuario escribe: "A"
  ❌ Error: minLength (necesita 3)
  
Usuario escribe: "Ab"
  ❌ Error: minLength (necesita 3)
  
Usuario escribe: "Abc"
  ✅ Válido
  
Usuario escribe: "Abc@"
  ❌ Error: pattern (no se permiten símbolos)
```

---

### **Sección 5: Constructor y suscripción al estado**

```typescript
constructor(
  private model: Model,
  private state: SharedStateService,
  private messageService: MessageService
) {
  this.state.changes.subscribe((upd) => this.handleStateChange(upd));
  this.messageService.reportMessage(new Message('Creating new product'));
}
```

**¿Qué hace?**
1. Inyecta los servicios necesarios.
2. Se **suscribe** al servicio de estado.
3. Cada vez que cambia el estado (CREATE/EDIT), se llama a `handleStateChange()`.

---

### **Sección 6: Método `handleStateChange()` (el más importante)**

```typescript
handleStateChange(newState: StateUpdate) {
  this.editing = newState.mode === MODES.EDIT;
  this.keywordGroup.clear(); // Limpia las keywords anteriores

  if (this.editing && newState.id) {
    // MODO EDICIÓN
    const found = this.model.getProduct(newState.id);
    if (found) {
      Object.assign(this.product, found);
      
      // Crear un FormControl por cada keyword existente
      this.product.details?.keywords?.forEach(() => {
        this.keywordGroup.push(this.createKeywordFormControl());
      });

      // Rellenar el formulario con los datos del producto
      this.productForm.reset(this.product);
    }
  } else {
    // MODO CREACIÓN
    this.product = new Product();
    this.productForm.reset();
  }
}
```

**Flujo paso a paso:**

**Caso 1: Usuario hace clic en "Edit" (producto con id=1)**
1. `newState.mode` = `MODES.EDIT`, `newState.id` = `1`.
2. `this.editing` = `true`.
3. Busca el producto con id 1 en el modelo.
4. Copia los datos del producto a `this.product`.
5. Si el producto tiene 3 keywords, crea 3 `FormControl` en `keywordGroup`.
6. Rellena el formulario con `reset(this.product)`.

**Caso 2: Usuario hace clic en "Create Product"**
1. `newState.mode` = `MODES.CREATE`, `newState.id` = `undefined`.
2. `this.editing` = `false`.
3. Crea un producto vacío.
4. Limpia el formulario con `reset()`.

**¿Por qué `clear()` en el `keywordGroup`?**
- Si estabas editando un producto con 3 keywords y luego creas uno nuevo, necesitas limpiar esos 3 controles antiguos.

---

### **Sección 7: Método `submitForm()`**

```typescript
submitForm() {
  if (this.productForm.valid) {
    Object.assign(this.product, this.productForm.value);
    this.model.saveProduct(this.product);
    this.product = new Product();
    this.keywordGroup.clear();
    this.keywordGroup.push(this.createKeywordFormControl());
    this.productForm.reset();
    this.messageService.reportMessage(
      new Message('Product saved successfully')
    );
  }
}
```

**Flujo:**

1. **Comprueba si el formulario es válido:**
   ```typescript
   if (this.productForm.valid)
   ```
   - Si hay errores de validación, no hace nada.

2. **Copia los valores del formulario al producto:**
   ```typescript
   Object.assign(this.product, this.productForm.value);
   ```
   - `this.productForm.value` contiene todos los valores de los campos.
   - Ejemplo: `{name: "Kayak", category: "Sports", price: 275, details: {...}}`

3. **Guarda el producto en el modelo:**
   ```typescript
   this.model.saveProduct(this.product);
   ```
   - Si es nuevo, lo crea; si ya existe, lo actualiza.

4. **Limpia todo:**
   - Resetea el producto a uno vacío.
   - Limpia las keywords.
   - Resetea el formulario.
   - Muestra mensaje de éxito.

---

### **Sección 8: Método `resetForm()`**

```typescript
resetForm() {
  this.keywordGroup.clear();
  this.keywordGroup.push(this.createKeywordFormControl());
  this.editing = false;
  this.product = new Product();
  this.productForm.reset();
}
```

**¿Cuándo se usa?**
- Cuando el usuario hace clic en el botón "Cancel" o "Reset".

---

### **PASO 7: Template del formulario**

#### 📄 **src/app/core/form/form.html**

**Código completo:**

```html
<form [formGroup]="productForm" #form="ngForm" (ngSubmit)="submitForm()">
  
  <!-- Campo Name -->
  <div class="form-group">
    <label>Name</label>
    <input class="form-control" formControlName="name"/>
    <ul class="text-danger list-unstyled mt-1">
      <li *validationErrors="productForm; control:'name'; let err">
        {{ err }}
      </li>
    </ul>
  </div>

  <!-- Campo Category -->
  <div class="form-group">
    <label>Category</label>
    <input class="form-control" formControlName="category"/>
    <ul class="text-danger list-unstyled mt-1">
      <li *validationErrors="productForm; control:'category'; let err">
        {{ err }}
      </li>
    </ul>
  </div>

  <!-- Campo Price -->
  <div class="form-group">
    <label>Price</label>
    <input class="form-control" formControlName="price"/>
    <ul class="text-danger list-unstyled mt-1">
      <li *validationErrors="productForm; control:'price'; let err">
        {{ err }}
      </li>
    </ul>
  </div>

  <!-- Formulario anidado: Details -->
  <ng-container formGroupName="details" class="border p-2 mb-3">
    <div class="form-group">
      <label>Supplier</label>
      <input class="form-control" formControlName="supplier">
      <ul class="text-danger list-unstyled mt-1">
        <li *validationErrors="productForm; control:'details.supplier'; label:'supplier'; let err">
          {{ err }}
        </li>
      </ul>

      <!-- FormArray: Keywords -->
      <ng-container formGroupName="keywords">
        <div class="form-group" *ngFor="let c of keywordGroup.controls; let i = index">
          <label>Keyword {{i + 1}}</label>
          <input class="form-control" [formControlName]="i">
        </div>
      </ng-container>
    </div>
  </ng-container>

  <!-- Botones -->
  <div>
    <button type="submit" class="btn btn-primary" [class.bg-warning]="editing">
      {{ editing ? 'Save' : 'Create' }}
    </button>
    <button type="reset" class="btn btn-secondary" (click)="resetForm()">
      Reset
    </button>
  </div>
</form>
```

**Explicación por bloques:**

**1. Binding del FormGroup:**
```html
<form [formGroup]="productForm" (ngSubmit)="submitForm()">
```
- `[formGroup]`: vincula el formulario HTML con el `productForm` del componente.
- `(ngSubmit)`: cuando se envía el form, llama a `submitForm()`.

**2. Campo individual:**
```html
<input class="form-control" formControlName="name"/>
```
- `formControlName="name"`: vincula este input con el control `name` del `productForm`.
- **No necesita `[(ngModel)]`** ni `name` attribute.

**3. Mostrar errores con directiva personalizada:**
```html
<ul class="text-danger list-unstyled mt-1">
  <li *validationErrors="productForm; control:'name'; let err">
    {{ err }}
  </li>
</ul>
```

**¿Cómo funciona?**
- `*validationErrors` es una **directiva estructural** personalizada (la veremos después).
- `productForm`: el formulario.
- `control:'name'`: el campo a validar.
- `let err`: variable que contiene cada mensaje de error.

**Ejemplo de salida:**
```
❌ You must enter a name
❌ A name must be at least 3 characters
```

**4. Formulario anidado:**
```html
<ng-container formGroupName="details">
  <input class="form-control" formControlName="supplier">
</ng-container>
```
- `formGroupName="details"`: indica que los controles dentro están en el subgrupo `details`.
- `formControlName="supplier"`: control dentro de `details`.

**Ruta completa:** `productForm.details.supplier`

**5. FormArray dinámico:**
```html
<ng-container formGroupName="keywords">
  <div *ngFor="let c of keywordGroup.controls; let i = index">
    <label>Keyword {{i + 1}}</label>
    <input [formControlName]="i">
  </div>
</ng-container>
```

**¿Cómo funciona?**
- `*ngFor`: recorre cada control del `keywordGroup`.
- `let i = index`: obtiene el índice (0, 1, 2...).
- `[formControlName]="i"`: vincula con el control en la posición `i`.

**Ejemplo con 3 keywords:**
```
Keyword 1: [kayak]
Keyword 2: [boat]
Keyword 3: [water]
```

**6. Botones dinámicos:**
```html
<button type="submit" [class.bg-warning]="editing">
  {{ editing ? 'Save' : 'Create' }}
</button>
```
- Si `editing` es `true`, el botón dice "Save" y tiene fondo amarillo.
- Si es `false`, dice "Create" y tiene fondo azul (primary).

---

### **PASO 8: Estilos de validación**

#### 📄 **src/app/core/form/form.css**

**Código completo:**

```css
input.ng-dirty.ng-invalid {
  border: 2px solid #ff0000;
}

input.ng-dirty.ng-valid {
  border: 2px solid #6bc502;
}
```

**Explicación:**

**Clases de Angular:**
- `ng-dirty`: el usuario ha tocado el campo.
- `ng-pristine`: el usuario NO ha tocado el campo.
- `ng-invalid`: el campo tiene errores.
- `ng-valid`: el campo es válido.

**¿Cómo se aplican?**
- Si escribes mal → borde rojo.
- Si escribes bien → borde verde.
- Si no has tocado el campo → borde normal.

---

### **PASO 9: Pipe para formatear errores**

#### 📄 **src/app/core/validation-helper-pipe.ts**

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
      return this.formatMessages((source as FormControl).errors, name);
    }
    return this.formatMessages(source as ValidationErrors, name);
  }

  formatMessages(errors: ValidationErrors | null, name: string): string[] {
    let messages: string[] = [];
    
    if (!errors) return messages;

    for (let errorName in errors) {
      switch (errorName) {
        case "required":
          messages.push(`You must enter a ${name}`);
          break;
        case "minlength":
          messages.push(
            `A ${name} must be at least ${errors['minlength'].requiredLength} characters`
          );
          break;
        case "pattern":
          messages.push(`The ${name} contains illegal characters`);
          break;
      }
    }
    return messages;
  }
}
```

**Explicación:**

**Método `transform()`:**
- Recibe el control (o sus errores) y el nombre del campo.
- Devuelve un array de mensajes de error.

**Método `formatMessages()`:**
- Recorre cada error del control.
- Genera un mensaje legible según el tipo de error.

**Ejemplo de uso:**
```html
<li *ngFor="let err of nameControl.errors | validationFormat:'name'">
  {{ err }}
</li>
```

**Salida si el campo está vacío:**
```
You must enter a name
```

**Salida si tiene 2 caracteres:**
```
A name must be at least 3 characters
```

---

### **PASO 10: Directiva para mostrar errores**

#### 📄 **src/app/core/validation-errors.directive.ts**

**Código completo:**

```typescript
import { Directive, Input, TemplateRef, ViewContainerRef } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { ValidationHelperPipe } from './validation-helper-pipe';

@Directive({
  selector: '[validationErrors]',
})
export class ValidationErrorsDirective {
  
  @Input("validationErrorsControl")
  name: string = "";

  @Input("validationErrorsLabel")
  label?: string;

  @Input("validationErrors")
  formGroup?: FormGroup;

  constructor(
    private container: ViewContainerRef,
    private template: TemplateRef<Object>
  ) {}

  ngOnInit() {
    let formatter = new ValidationHelperPipe();
    
    if (this.formGroup && this.name) {
      let control = this.formGroup?.get(this.name);
      
      if (control) {
        control.statusChanges.subscribe(() => {
          // Limpiar mensajes anteriores
          if (this.container.length > 0) {
            this.container.clear();
          }
          
          // Si el control es inválido, mostrar errores
          if (control && control.dirty && control.invalid && control.errors) {
            formatter.formatMessages(control.errors, this.label ?? this.name)
              .forEach(err => {
                this.container.createEmbeddedView(this.template, {
                  $implicit: err
                });
              });
          }
        });
      }
    }
  }
}
```

**Explicación:**

**¿Qué es una directiva estructural?**
- Modifica la estructura del DOM (añade o quita elementos).
- Ejemplos: `*ngIf`, `*ngFor`, `*validationErrors`.

**Inputs de la directiva:**
```typescript
@Input("validationErrorsControl") name: string = "";
@Input("validationErrorsLabel") label?: string;
@Input("validationErrors") formGroup?: FormGroup;
```

**Uso en el template:**
```html
<li *validationErrors="productForm; control:'name'; label:'Product Name'; let err">
  {{ err }}
</li>
```

**¿Cómo se mapean?**
- `productForm` → `formGroup`
- `control:'name'` → `name`
- `label:'Product Name'` → `label`
- `let err` → `$implicit`

**¿Qué hace en `ngOnInit()`?**

1. Obtiene el control del formulario:
   ```typescript
   let control = this.formGroup?.get(this.name);
   ```

2. Se suscribe a los cambios de estado:
   ```typescript
   control.statusChanges.subscribe(() => {...});
   ```

3. Si el control es inválido, genera vistas para cada error:
   ```typescript
   formatter.formatMessages(...).forEach(err => {
     this.container.createEmbeddedView(this.template, { $implicit: err });
   });
   ```

**Resultado visual:**
```html
<ul class="text-danger">
  <li>You must enter a name</li>
  <li>A name must be at least 3 characters</li>
</ul>
```

---

### **PASO 11: Componente raíz**

#### 📄 **src/app/app.ts**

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
  imports: [
    RouterOutlet,
    MessageComponent,
    TableComponent,
    FormComponent,
    CommonModule
  ],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('exampleApp');
}
```

**Explicación:**

**Imports del componente:**
```typescript
imports: [
  MessageComponent,
  TableComponent,
  FormComponent,
  CommonModule
]
```
- Importa los componentes hijo que se usarán en el template.
- `CommonModule`: necesario para `*ngIf`, `*ngFor`, etc.

---

#### 📄 **src/app/app.html**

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

**Explicación:**

**Layout con Bootstrap:**
- `row`: crea una fila.
- `col-8`: la tabla ocupa 8 columnas (66%).
- `col-4`: el formulario ocupa 4 columnas (33%).

**Visual:**
```
┌────────────────────────────────────┐
│        app-message                 │
├───────────────────┬────────────────┤
│   app-table       │   app-form     │
│   (8 cols)        │   (4 cols)     │
└───────────────────┴────────────────┘
```

---

## 🎯 Resumen final

### Flujo completo de la aplicación:

1. **Usuario abre la app** → ve la tabla con productos.
2. **Hace clic en "Edit"** → `SharedStateService` cambia a modo EDIT.
3. **FormComponent recibe el cambio** → rellena el formulario con los datos del producto.
4. **Usuario modifica el nombre** → las validaciones se activan en tiempo real.
5. **Usuario hace clic en "Save"** → `submitForm()` guarda los cambios.
6. **Model actualiza los datos** → la tabla se refresca automáticamente.
7. **MessageService muestra** → "Product saved successfully".

### Conceptos clave aprendidos:

✅ **FormControl**: campo individual del formulario.
✅ **FormGroup**: agrupa múltiples controles.
✅ **FormArray**: lista dinámica de controles.
✅ **Validators**: validaciones predefinidas.
✅ **Observable y Subject**: comunicación entre componentes.
✅ **Directivas estructurales**: modifican el DOM dinámicamente.
✅ **Pipes**: transforman datos en el template.
✅ **Inyección de dependencias**: compartir servicios entre componentes.
✅ **Formularios anidados**: subgrupos dentro de formularios.
✅ **Reactive Forms**: control programático total del formulario.

---

## 📚 Próximos pasos sugeridos:

1. Añadir validaciones asíncronas (por ejemplo, verificar si un nombre ya existe).
2. Implementar un backend real con HTTP.
3. Añadir paginación a la tabla.
4. Implementar búsqueda y filtros.
5. Añadir animaciones con Angular Animations.

---

**¡Felicidades! Ahora entiendes los formularios reactivos de Angular desde cero hasta un nivel avanzado.** 🎉
