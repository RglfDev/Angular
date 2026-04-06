# 📚 Guía Completa: Directivas Autoimplementadas en Angular

## Índice
1. [Introducción al Proyecto](#introducción-al-proyecto)
2. [Estructura de Carpetas](#estructura-de-carpetas)
3. [Componentes Principales](#componentes-principales)
4. [Directivas Estudiadas](#directivas-estudiadas)
5. [Casos de Uso Prácticos](#casos-de-uso-prácticos)

---

## 🎯 Introducción al Proyecto

Este proyecto es un **entorno educativo** que permite entender cómo funcionan las **directivas estruturales de Angular** sin necesidad de trabajar con módulos tradicionales. Las directivas estructurales son elementos del template que **modifican la estructura del DOM** (Document Object Model).

**¿Qué aprenderemos?**
- Cómo mostrar/ocultar contenido condicionalmente con `*ngIf`
- Cómo renderizar diferentes templates según una condición con `*ngSwitch`
- Cómo iterar sobre arrays con `*ngFor` y usar variables especiales
- Cómo reutilizar templates con `*ngTemplate` y `ngTemplateOutlet`

---

## 📁 Estructura de Carpetas

```
example/
├── public/                 # Recursos públicos
├── src/
│   ├── data/
│   │   ├── app.config.ts              # Configuración global de Angular
│   │   ├── datasource.model.ts        # Fuente de datos con 9 productos
│   │   └── product.model.ts           # Modelo de datos del producto
│   ├── product/
│   │   ├── product.ts                 # Componente principal
│   │   ├── product.html               # Template con directivas
│   │   └── product.css                # Estilos CSS
│   ├── repository/
│   │   └── repositorymodel.ts         # Modelo de repositorio para gestionar productos
│   ├── index.html                     # HTML de entrada
│   ├── main.ts                        # Punto de entrada de Angular
│   ├── pasos.md                       # Notas de desarrollo
│   └── styles.css                     # Estilos globales
```

---

## 🏗️ Componentes Principales

### 1. **Modelo de Datos: Product Model**

```typescript
export class Product {
    constructor(
        public id?: number,
        public name?: string,
        public category?: string,
        public price?: number
    ) { }
}
```

**¿Qué es?** Define la estructura de cada producto con sus propiedades: id, nombre, categoría y precio.

**Ejemplo práctico:** Cuando vemos un producto como "Kayak", internamente es:
```typescript
new Product(1, "Kayak", "Watersports", 275)
```

---

### 2. **Fuente de Datos: Simple Data Source**

```typescript
import { Product } from "./product.model";

export class SimpleDataSource {
    private data: Product[];

    constructor() {
        this.data = new Array<Product>(
            new Product(1, "Kayak", "Watersports", 275),
            new Product(2, "Lifejacket", "Watersports", 48.95),
            new Product(3, "Soccer Ball", "Soccer", 19.5),
            new Product(4, "Corner Flags", "Soccer", 34.95),
            new Product(5, "Stadium", "Soccer", 79500),
            new Product(6, "Thinking Cap", "Chess", 16),
            new Product(7, "Unsteady Chair", "Chess", 29.95),
            new Product(8, "Human Chess Board", "Chess", 75),
            new Product(9, "Bling-Bling King", "Chess", 1200)
        );
    }
    getData(): Product[] {
        return this.data;
    }
}
```

**¿Qué hace?** Almacena un array con 9 productos de ejemplo en tres categorías: Watersports, Soccer y Chess.

**Los 9 productos del proyecto:**
| ID | Nombre | Categoría | Precio |
|:---:|:---:|:---:|---:|
| 1 | Kayak | Watersports | $275 |
| 2 | Lifejacket | Watersports | $48.95 |
| 3 | Soccer Ball | Soccer | $19.5 |
| 4 | Corner Flags | Soccer | $34.95 |
| 5 | Stadium | Soccer | $79,500 |
| 6 | Thinking Cap | Chess | $16 |
| 7 | Unsteady Chair | Chess | $29.95 |
| 8 | Human Chess Board | Chess | $75 |
| 9 | Bling-Bling King | Chess | $1,200 |

---

### 3. **Modelo de Repositorio**

```typescript
import { SimpleDataSource } from "../data/datasource.model";
import { Product } from "../data/product.model";

export class Model {
    private dataSource: SimpleDataSource;
    private products: Product[];
    private locator = (p: Product, id: number) => p.id == id;

    constructor() {
        this.dataSource = new SimpleDataSource();
        this.products = new Array<Product>();
        this.dataSource.getData().forEach(p => this.products.push(p));
    }

    getProducts(): Product[] {
        return this.products;
    }

    getProduct(id: number): any {
        return this.products.find(p=> this.locator(p, id));
    }

    saveProduct(product: Product) {
        if (product.id == null || product.id == 0) {
            product.id = this.generateId();
            this.products.push(product);
        }
    }
}
```

**¿Qué es?** Una clase que actúa como **intermediaria entre los datos y el componente**. Proporciona métodos para:
- `getProducts()`: Obtener todos los productos
- `getProduct(id)`: Obtener un producto específico por ID
- `saveProduct()`: Guardar un nuevo producto

---

### 4. **Componente Principal: ProductComponent**

```typescript
import { ApplicationRef, Component } from '@angular/core';
import { Model } from '../repository/repositorymodel';
import { CommonModule } from '@angular/common';
import { Product } from '../data/product.model';

@Component({
  selector: 'app-product',
  imports: [CommonModule],
  templateUrl: './product.html',
  styleUrl: './product.css',
})
export class ProductComponent {
  model = new Model();

  constructor(ref:ApplicationRef) {
    if(typeof window !== 'undefined'){
      (<any>window).appRef = ref;
      (<any>window).model = this.model;
    }
  }

  getProductByPosition(position: number):Product{
    return this.model.getProducts()[position];
  }

  getProduct(key: number): Product {
    return this.model.getProduct(key);
  }

  getProducts(): Product[]{
    return this.model.getProducts();
  }

  getProductCount(): number {
    console.log("getProductCount called");
    return this.model.getProducts().length;
  }
}
```

**¿Qué hace?**

| Línea | Explicación |
|:---:|---|
| `selector: 'app-product'` | Define el nombre de la etiqueta HTML: `<app-product></app-product>` |
| `imports: [CommonModule]` | Importa las directivas de Angular (ngIf, ngSwitch, ngFor, etc.) |
| `model = new Model()` | Crea una instancia del repositorio de datos |
| `constructor(ref:ApplicationRef)` | Captura la referencia de Angular y expone `window.model` para acceso desde consola |
| `getProductCount()` | **Retorna 9** (número total de productos) |
| `getProductByPosition(position)` | Obtiene un producto por su posición en el array (0-8) |
| `getProduct(key)` | Obtiene un producto por su ID |
| `getProducts()` | Retorna el array completo de 9 productos |

---

## 🎓 Directivas Estudiadas

### 1️⃣ **ngIf: Mostrar/Ocultar Contenido**

#### ¿Qué es?
`*ngIf` es una **directiva estructural** que incluye o excluye un elemento del DOM basado en una **expresión booleana**.

**Sintaxis:**
```html
<elemento *ngIf="condicion">Contenido</elemento>
```

#### Casos de Uso en el Proyecto

**CASO 1: Mostrar mensaje si hay más de 4 productos**

```html
<!-- Template HTML -->
<div *ngIf="getProductCount() > 4" class="bg-info p-2 mt-2">
  There are more than 4 products in this model
</div>
```

**¿Cómo funciona?**
1. Angular evalúa `getProductCount()` → retorna **9**
2. Comprueba si `9 > 4` → **true**
3. Incluye el `<div>` en el DOM
4. El usuario ve: "There are more than 4 products in this model" (fondo azul)

**Si hubiera 2 productos:**
- `2 > 4` → false
- El elemento se **oculta completamente** (se elimina del DOM)

---

**CASO 2: Validar el primer producto**

```html
<!-- Template HTML -->
<div *ngIf="getProductByPosition(0).name !== 'Kayak'" class="bg-danger p-2 mt-2">
  The first product isn't named "Kayak"
</div>
```

**¿Cómo funciona?**
1. `getProductByPosition(0)` → obtiene `Product(1, "Kayak", "Watersports", 275)`
2. `.name` → "Kayak"
3. `"Kayak" !== 'Kayak'` → **false**
4. El mensaje **no aparece** (porque el primer producto SÍ es Kayak)

**Si el primer producto fuera "Lifejacket":**
- `"Lifejacket" !== "Kayak"` → true
- El mensaje aparecería con fondo rojo

---

#### 📊 Ejemplo Interactivo en Consola

Desde la consola del navegador (`F12`), puedes:
```javascript
// Ver el total de productos
window.model.getProducts().length  // → 9

// Ver el primer producto
window.model.getProducts()[0]       // → Product {id: 1, name: "Kayak", ...}

// Verificar nombre
window.model.getProducts()[0].name  // → "Kayak"
```

---

### 2️⃣ **ngSwitch: Renderizar según Casos**

#### ¿Qué es?
`[ngSwitch]` es una **directiva de atributo** que evalúa una expresión y muestra el `*ngSwitchCase` que coincida.

**Sintaxis:**
```html
<div [ngSwitch]="expresion">
  <span *ngSwitchCase="valor1">Caso 1</span>
  <span *ngSwitchCase="valor2">Caso 2</span>
  <span *ngSwitchDefault>Por defecto</span>
</div>
```

**Diferencia importante:**
- `[ngSwitch]` usa **binding de atributo** (sin asterisco)
- `*ngSwitchCase` usa **micro-template** (con asterisco)

#### Caso de Uso en el Proyecto

```html
<!-- Template HTML -->
<div class="bg-info p-2 mt-1" [ngSwitch]="getProductCount()">
  <span *ngSwitchCase="2">There are 2 products</span>
  <span *ngSwitchCase="5">There are 5 products</span>
  <span *ngSwitchDefault>This is the default</span>
</div>
```

**¿Cómo funciona?**
1. `getProductCount()` → **9**
2. ¿Es `9 === 2`? No, descarta primer case
3. ¿Es `9 === 5`? No, descarta segundo case
4. Cumple el `*ngSwitchDefault`
5. **Se muestra:** "This is the default" (fondo azul)

**Si hubiera exactamente 5 productos:**
1. `getProductCount()` → **5**
2. ¿Es `5 === 2`? No
3. ¿Es `5 === 5`? **Sí** ✓
4. **Se muestra:** "There are 5 products"

---

#### 📊 Estructura Comparativa

| Escenario | 2 Productos | 5 Productos | 9 Productos |
|:---:|:---:|:---:|:---:|
| Resultado | "There are 2 products" | "There are 5 products" | "This is the default" |

---

### 3️⃣ **ngFor: Iterar sobre Arrays**

#### ¿Qué es?
`*ngFor` es la **directiva estructural de iteración** que repite un bloque de HTML para cada elemento de un array.

**Sintaxis básica:**
```html
<elemento *ngFor="let item of array">
  {{item}}
</elemento>
```

---

#### CASO 1: ngFor Simple - Tabla de Productos

```html
<!-- Template HTML -->
<div class="text-white m-2">
  Normal For
  <table class="table table-bordered table-striped table-hover">
    <thead>
      <tr>
        <th>Name</th><th>Category</th><th>Price</th>
      </tr>
    </thead>
    <tbody>
      <tr *ngFor="let p of model.getProducts()">
        <td>{{p.name}}</td>
        <td>{{p.category}}</td>
        <td>\${{p.price}}</td>
      </tr>
    </tbody>
  </table>
</div>
```

**¿Cómo funciona?**

```typescript
// El componente expone:
getProducts() → [
  Product(1, "Kayak", "Watersports", 275),
  Product(2, "Lifejacket", "Watersports", 48.95),
  // ... 7 productos más
]
```

**Angular ejecuta el ciclo:**
```
Iteración 1: let p = Product(1, "Kayak", "Watersports", 275)
  → <tr><td>Kayak</td><td>Watersports</td><td>$275</td></tr>

Iteración 2: let p = Product(2, "Lifejacket", "Watersports", 48.95)
  → <tr><td>Lifejacket</td><td>Watersports</td><td>$48.95</td></tr>

Iteración 3... 9: Se repite para cada producto
```

**Resultado HTML generado:**
```html
<tbody>
  <tr><td>Kayak</td><td>Watersports</td><td>$275</td></tr>
  <tr><td>Lifejacket</td><td>Watersports</td><td>$48.95</td></tr>
  <tr><td>Soccer Ball</td><td>Soccer</td><td>$19.5</td></tr>
  <!-- ... 6 filas más -->
</tbody>
```

---

#### CASO 2: ngFor con Índice

```html
<!-- Template HTML -->
<div class="text-white m-2">
  For with index:
  <table class="table table-bordered table-striped table-hover">
    <thead>
      <tr>
        <th>Id</th><th>Name</th><th>Category</th><th>Price</th>
      </tr>
    </thead>
    <tbody>
      <tr *ngFor="let p of model.getProducts(); let i = index">
        <td>{{i + 1}}</td>
        <td>{{p.name}}</td>
        <td>{{p.category}}</td>
        <td>\${{p.price}}</td>
      </tr>
    </tbody>
  </table>
</div>
```

**¿Qué es `let i = index`?**

Angular proporciona **variables especiales** en cada iteración:

```
Iteración 1: i = 0  → Muestra: 0 + 1 = 1
Iteración 2: i = 1  → Muestra: 1 + 1 = 2
Iteración 3: i = 2  → Muestra: 2 + 1 = 3
...
Iteración 9: i = 8  → Muestra: 8 + 1 = 9
```

**Resultado visual:**
| Id | Name | Category | Price |
|:---:|:---:|:---:|---:|
| 1 | Kayak | Watersports | $275 |
| 2 | Lifejacket | Watersports | $48.95 |
| 3 | Soccer Ball | Soccer | $19.5 |
| ... | ... | ... | ... |
| 9 | Bling-Bling King | Chess | $1,200 |

---

#### CASO 3: ngFor con Índice y Variable `odd`

```html
<!-- Template HTML -->
<div class="text-white m-2">
  For with index:
  <table class="table table-bordered table-striped table-hover">
    <thead>
      <tr>
        <th>Id</th><th>Name</th><th>Category</th><th>Price</th>
      </tr>
    </thead>
    <tbody>
      <tr *ngFor="let p of model.getProducts(); let i = index; let odd = odd">
        <td [class.bg-primary]="odd" [class.bg-info]="!odd">{{i + 1}}</td>
        <td [class.bg-primary]="odd" [class.bg-info]="!odd">{{p.name}}</td>
        <td [class.bg-primary]="odd" [class.bg-info]="!odd">{{p.category}}</td>
        <td [class.bg-primary]="odd" [class.bg-info]="!odd">\${{p.price}}</td>
      </tr>
    </tbody>
  </table>
</div>
```

**¿Qué es `let odd = odd`?**

Es una **variable booleana** que indica si el índice es impar:

```
Iteración 1: index = 0 → odd = false (0 es par) → Aplica clase bg-info
Iteración 2: index = 1 → odd = true  (1 es impar) → Aplica clase bg-primary
Iteración 3: index = 2 → odd = false (2 es par) → Aplica clase bg-info
Iteración 4: index = 3 → odd = true  (3 es impar) → Aplica clase bg-primary
...
```

**¿Qué hace `[class.bg-primary]="odd"`?**

Es **property binding** para clases:
- Si `odd === true` → agrega clase `bg-primary` (azul oscuro)
- Si `odd === false` → no la agrega

Y `[class.bg-info]="!odd"` hace lo contrario:
- Si `!odd === true` (odd es false) → agrega clase `bg-info` (azul claro)

**Resultado visual:** Filas alternadas entre azul claro y azul oscuro

---

#### CASO 4: ngFor con `first` y `last`

```html
<!-- Template HTML -->
<div class="text-white m-2">
  For with index:
  <table class="table table-bordered table-striped table-hover">
    <thead>
      <tr>
        <th>Id</th><th>Name</th><th>Category</th><th>Price</th>
      </tr>
    </thead>
    <tbody>
      <tr *ngFor="let p of model.getProducts(); let i = index; let odd = odd;
       let first = first; let last = last">
        <td [class.bg-warning]="first || last">{{i + 1}}</td>
        <td [class.bg-primary]="odd" [class.bg-info]="!odd">{{p.name}}</td>
        <td [class.bg-primary]="odd" [class.bg-info]="!odd">{{p.category}}</td>
        <td [class.bg-primary]="odd" [class.bg-info]="!odd">\${{p.price}}</td>
      </tr>
    </tbody>
  </table>
</div>
```

**¿Qué son `first` y `last`?**

Son **variables booleanas** que identifican:
- `first`: true en la primera iteración (index 0)
- `last`: true en la última iteración (index 8)

```
Iteración 1: first = true, last = false   → Aplica bg-warning (amarillo)
Iteración 2: first = false, last = false  → Aplica azul claro
Iteración 3: first = false, last = false  → Aplica azul claro
...
Iteración 8: first = false, last = false  → Aplica azul claro
Iteración 9: first = false, last = true   → Aplica bg-warning (amarillo)
```

**Resultado visual:** Primera y última fila en amarillo (resaltadas), el resto en azul alternado

---

#### CASO 5: ngFor con Variable `count`

```html
<!-- Template HTML -->
<div class="text-white m-2">
  For with index:
  <table class="table table-bordered table-striped table-hover">
    <thead>
      <tr>
        <th>Id</th><th>Name</th><th>Category</th><th>Price</th>
      </tr>
    </thead>
    <tbody>
      <tr *ngFor="let p of model.getProducts(); let i = index; let odd = odd;
       let first = first; let last = last; let count = count">
        <td [class.bg-warning]="first || last">{{i + 1}} of {{count}}</td>
        <td [class.bg-primary]="odd" [class.bg-info]="!odd">{{p.name}}</td>
        <td [class.bg-primary]="odd" [class.bg-info]="!odd">{{p.category}}</td>
        <td [class.bg-primary]="odd" [class.bg-info]="!odd">\${{p.price}}</td>
      </tr>
    </tbody>
  </table>
</div>
```

**¿Qué es `let count = count`?**

Es una **variable que almacena el número total de elementos** en el array:

```
Todas las iteraciones: count = 9

Iteración 1: Muestra: "1 of 9"
Iteración 2: Muestra: "2 of 9"
Iteración 3: Muestra: "3 of 9"
...
Iteración 9: Muestra: "9 of 9"
```

**Resultado visual:**
| Id | Name | Category | Price |
|:---:|:---:|:---:|---:|
| **1 of 9** | Kayak | Watersports | $275 |
| 2 of 9 | Lifejacket | Watersports | $48.95 |
| ... | ... | ... | ... |
| **9 of 9** | Bling-Bling King | Chess | $1,200 |

---

#### 📋 Resumen de Variables de ngFor

| Variable | Tipo | Descripción | Ejemplo |
|:---:|:---:|---|---|
| `index` | number | Posición del elemento (0-based) | 0, 1, 2, ... 8 |
| `odd` | boolean | true si index es impar | iterations 1,3,5,7,9 |
| `even` | boolean | true si index es par | iterations 0,2,4,6,8 |
| `first` | boolean | true en la primera iteración | Iteración 1 |
| `last` | boolean | true en la última iteración | Iteración 9 |
| `count` | number | Total de elementos | Siempre 9 |

---

### 4️⃣ **ng-template y ngTemplateOutlet: Reutilizar Templates**

#### ¿Qué es?
`<ng-template>` define un bloque de HTML que **no se renderiza automáticamente**. Se usa con `[ngTemplateOutlet]` para reutilizar contenido.

**Casos de uso:**
- Definir templates reutilizables
- Compartir templates entre múltiples lugares
- Pasar variables a templates

---

#### CASO 1: Template Simple sin Parámetros

```html
<!-- Template HTML -->
<!-- DEFINICIÓN del template -->
<ng-template #titleTemplate>
  <h4 class="p2 bg-success text-white">Repeat content</h4>
</ng-template>

<!-- USO del template -->
<ng-template [ngTemplateOutlet]="titleTemplate"></ng-template>

<!-- Contenido adicional -->
<div class="bg-info p-2">Titulo cualquiera</div>
```

**¿Cómo funciona?**

1. **Definición** con `#titleTemplate`:
   ```html
   <ng-template #titleTemplate>
     <h4 class="p2 bg-success text-white">Repeat content</h4>
   </ng-template>
   ```
   - `#titleTemplate` es una **referencia de template** (template reference variable)
   - El contenido de `<ng-template>` se **no se ve** inicialmente

2. **Uso** con `[ngTemplateOutlet]`:
   ```html
   <ng-template [ngTemplateOutlet]="titleTemplate"></ng-template>
   ```
   - `[ngTemplateOutlet]="titleTemplate"` instruye a Angular: "Renderiza aquí el template"
   - **Resultado:** Se muestra un `<h4>` con fondo verde

3. **Resultado visual final:**
   ```
   ┌─────────────────────────────┐
   │ Repeat content              │ ← Verde (fondo bg-success)
   ├─────────────────────────────┤
   │ Titulo cualquiera           │ ← Azul claro (fondo bg-info)
   └─────────────────────────────┘
   ```

---

#### CASO 2: Template con Parámetros (Contexto)

```html
<!-- Template HTML -->
<!-- DEFINICIÓN del template con variable -->
<ng-template #titleTemplateTwo let-text="title">
  <h4 class="p2 bg-success text-white">{{text}}</h4>
</ng-template>

<!-- USO del template con contexto -->
<ng-template [ngTemplateOutlet]="titleTemplateTwo"
[ngTemplateOutletContext]="{title: 'Header'}" ></ng-template>

<!-- Contenido adicional -->
<div class="bg-info p-2">Titulo cualquiera</div>
```

**¿Cómo funciona?**

1. **Definición del template parametrizado:**
   ```html
   <ng-template #titleTemplateTwo let-text="title">
     <h4 class="p2 bg-success text-white">{{text}}</h4>
   </ng-template>
   ```
   - `let-text="title"` crea una **variable local** llamada `text`
   - Esta variable recibirá el valor de `title` desde el contexto
   - `{{text}}` interpola el valor dentro del template

2. **Paso de contexto:**
   ```html
   [ngTemplateOutlet]="titleTemplateTwo"
   [ngTemplateOutletContext]="{title: 'Header'}"
   ```
   - `[ngTemplateOutletContext]` pasa un objeto con los datos
   - `title: 'Header'` asigna el valor "Header" a la variable `text`

3. **Interpolación:**
   ```
   {{text}} → Se reemplaza por "Header"
   ```

4. **Resultado visual:**
   ```
   ┌─────────────────────────────┐
   │ Header                      │ ← Verde (fondo bg-success)
   ├─────────────────────────────┤
   │ Titulo cualquiera           │ ← Azul claro (fondo bg-info)
   └─────────────────────────────┘
   ```

---

#### 🔄 Comparativa: Sin vs Con Parámetros

**SIN Parámetros:**
```html
<ng-template #titleTemplate>
  <h4>Repeat content</h4>  ← Texto fijo, siempre igual
</ng-template>

<ng-template [ngTemplateOutlet]="titleTemplate"></ng-template>
<!-- Resultado: "Repeat content" -->
```

**CON Parámetros:**
```html
<ng-template #titleTemplateTwo let-text="title">
  <h4>{{text}}</h4>  ← Texto variable, depende del contexto
</ng-template>

<ng-template [ngTemplateOutlet]="titleTemplateTwo"
[ngTemplateOutletContext]="{title: 'Header'}"></ng-template>
<!-- Resultado: "Header" -->

<!-- Podemos reutilizar con otro valor -->
<ng-template [ngTemplateOutlet]="titleTemplateTwo"
[ngTemplateOutletContext]="{title: 'Other Title'}"></ng-template>
<!-- Resultado: "Other Title" -->
```

---

## 🔧 Casos de Uso Prácticos Integrados

### Flujo Completo: De TypeScript a HTML

```
┌─────────────────────────────────────────────────┐
│         ProductComponent (product.ts)           │
│  ┌───────────────────────────────────────────┐  │
│  │ model = new Model()                       │  │
│  │ Contiene 9 productos en su interior       │  │
│  └───────────────────────────────────────────┘  │
│              ↓ Llama métodos ↓                   │
│  ┌───────────────────────────────────────────┐  │
│  │ getProductCount()     → 9                 │  │
│  │ getProductByPosition(0) → "Kayak"         │  │
│  │ getProducts()         → [Product x9]      │  │
│  └───────────────────────────────────────────┘  │
└─────────────────────────────────────────────────┘
              ↓ Renderiza ↓
┌─────────────────────────────────────────────────┐
│         product.html (Template)                 │
│  ┌───────────────────────────────────────────┐  │
│  │ {{getProductCount()}}                     │  │
│  │ → Muestra: "There are 9 products..."      │  │
│  └───────────────────────────────────────────┘  │
│  ┌───────────────────────────────────────────┐  │
│  │ *ngIf="getProductCount() > 4"             │  │
│  │ → Condición: 9 > 4 ✓                      │  │
│  │ → Muestra: "More than 4 products"         │  │
│  └───────────────────────────────────────────┘  │
│  ┌───────────────────────────────────────────┐  │
│  │ [ngSwitch]="getProductCount()"            │  │
│  │ → Evalúa: 9                               │  │
│  │ → Coincide con *ngSwitchDefault           │  │
│  │ → Muestra: "This is the default"          │  │
│  └───────────────────────────────────────────┘  │
│  ┌───────────────────────────────────────────┐  │
│  │ *ngFor="let p of model.getProducts()"     │  │
│  │ → Itera 9 veces                           │  │
│  │ → Crea 9 filas de tabla                   │  │
│  │ → Muestra todos los productos             │  │
│  └───────────────────────────────────────────┘  │
└─────────────────────────────────────────────────┘
              ↓ Resultado ↓
┌─────────────────────────────────────────────────┐
│    Página HTML Renderizada en el Navegador      │
│                                                 │
│  There are 9 products available.                │
│                                                 │
│  There are more than 4 products in this model   │
│                                                 │
│  This is the default                            │
│                                                 │
│  ┌─────────────────────────────────┐            │
│  │ Name | Category | Price          │            │
│  ├─────────────────────────────────┤            │
│  │ Kayak | Watersports | $275       │            │
│  │ Lifejacket | Watersports | $... │            │
│  │ ... (7 filas más)               │            │
│  └─────────────────────────────────┘            │
└─────────────────────────────────────────────────┘
```

---

## 🎬 Ejecución del Proyecto

**Punto de entrada:** `main.ts`
```typescript
bootstrapApplication(ProductComponent, appConfig)
```

1. **Angular inicia** la aplicación
2. **Carga ProductComponent** como raíz
3. **Inyecta el componente** en `<app-product></app-product>` (index.html)
4. **Renderiza product.html** con todas las directivas
5. **Resultado final:** Una página interactiva con directivas funcionando

---

## 📝 Notas Importantes

### Diferencia entre `*` y `[]`

| Tipo | Símbolo | Ejemplo | ¿Qué es? |
|:---:|:---:|---|---|
| **Micro-template** | `*` | `*ngIf`, `*ngFor`, `*ngSwitch...` | Modifica la estructura del DOM |
| **Binding de atributo** | `[]` | `[ngSwitch]`, `[class.active]` | Vincula propiedades |

### CommonModule es Necesario

```typescript
@Component({
  imports: [CommonModule],  // ← IMPRESCINDIBLE para directivas
})
```

Sin `CommonModule`, las directivas estructurales no funcionarán.

---

## 🧠 Conceptos Clave Resumidos

1. **ngIf**: Incluye/excluye elementos basado en booleano
2. **ngSwitch**: Renderiza casos diferentes según una expresión
3. **ngFor**: Repite un bloque para cada elemento de un array
   - Variables: `index`, `odd`, `even`, `first`, `last`, `count`
4. **ng-template + ngTemplateOutlet**: Reutiliza y parametriza templates

---

## 🎓 Conclusión

Este proyecto es una **herramienta educativa completa** para dominar las directivas estructurales de Angular. A través de ejemplos prácticos, hemos visto cómo:

- ✅ Controlar el flujo del rendering con condiciones
- ✅ Iterar sobre datos de forma eficiente
- ✅ Estilizar dinámicamente según variables
- ✅ Reutilizar templates para mayor mantenibilidad

**El resultado:** Una página dinámica que renderiza diferentes vistas según los datos del modelo, sin recargar.

---

**Autor del Proyecto:** Directivas Autoimplementadas - Angular Education
**Versión:** Angular Standalone Components (sin módulos)
