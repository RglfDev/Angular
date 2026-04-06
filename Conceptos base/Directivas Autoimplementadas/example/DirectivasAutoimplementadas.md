# 📘 Directivas Autoimplementadas en Angular

## 🎯 ¿De qué trata este proyecto?

Este proyecto es un **entorno educativo diseñado para aprender las directivas estructurales de Angular** de forma práctica y visual. Las directivas estructurales son herramientas poderosas que permiten **manipular el DOM (Document Object Model)** de manera dinámica, mostrando, ocultando o repitiendo elementos HTML según condiciones específicas.

### ¿Qué aprenderás?

- ✅ Cómo usar **`*ngIf`** para mostrar u ocultar contenido condicionalmente
- ✅ Cómo usar **`*ngSwitch`** para renderizar diferentes plantillas según valores específicos
- ✅ Cómo usar **`*ngFor`** para iterar sobre arrays y sus variables especiales (index, odd, even, first, last, count)
- ✅ Cómo usar **`ng-template`** y **`ngTemplateOutlet`** para reutilizar plantillas HTML
- ✅ Cómo crear un entorno virtual para manipular etiquetas del DOM desde la consola del navegador

### Concepto clave: Microplantillas

Las directivas estructurales utilizan el prefijo **`*`** (asterisco) para indicar que son **microplantillas**. Esto significa que Angular transformará internamente el código en una plantilla más compleja. Por ejemplo:

```html
<div *ngIf="condicion">Contenido</div>
```

Es transformado internamente por Angular en:

```html
<ng-template [ngIf]="condicion">
  <div>Contenido</div>
</ng-template>
```

---

## 📁 Estructura del Proyecto

```
example/
├── public/                          # Recursos públicos estáticos
├── src/
│   ├── data/
│   │   ├── app.config.ts           # Configuración global de la aplicación Angular
│   │   ├── datasource.model.ts     # Fuente de datos con 9 productos de ejemplo
│   │   └── product.model.ts        # Modelo de datos del producto
│   ├── product/
│   │   ├── product.ts              # Componente principal con lógica
│   │   ├── product.html            # Template HTML con todas las directivas
│   │   └── product.css             # Estilos del componente
│   ├── repository/
│   │   └── repositorymodel.ts      # Modelo de repositorio para gestionar productos
│   ├── index.html                  # HTML de entrada de la aplicación
│   ├── main.ts                     # Punto de entrada principal
│   ├── pasos.md                    # Notas de desarrollo paso a paso
│   └── styles.css                  # Estilos globales
├── EXPLICACION.md                   # Documentación existente
└── DirectivasAutoimplementadas.md  # Este documento
```

---

## 🚀 Paso a Paso: Implementación de Directivas

### **Paso 1: Configuración Inicial - Trabajar sin Módulos**

En este proyecto trabajaremos con **Standalone Components** de Angular (sin módulos tradicionales). Esto simplifica la estructura y nos permite enfocarnos en las directivas.

#### 📄 **main.ts** - Punto de Entrada

```typescript
//importa la funcion que arranca la aplicacion angular en el navegador
import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './data/app.config';
import { ProductComponent } from './product/product';
// //importa el componente raiz de la app
// import { App } from './app/app';

//arranca la aplicacion angular en el navegador.
//1. Usamos app como componente raiz de la aplicacion(<app-root></app-root> en el index.html).
//2. Usamos appConfig como configuracion de la aplicacion global.
bootstrapApplication(ProductComponent, appConfig)
  .catch((err) => console.error(err));
```

**Explicación:**
- `bootstrapApplication()`: Función que inicia la aplicación Angular sin necesidad de módulos.
- `ProductComponent`: Es el componente raíz de nuestra aplicación.
- `appConfig`: Contiene la configuración global de la aplicación.

#### 📄 **app.config.ts** - Configuración Global

```typescript
import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    
  ]
};
```

**Explicación:**
- `ApplicationConfig`: Define la configuración de la aplicación.
- `provideBrowserGlobalErrorListeners()`: Proporciona listeners para capturar errores globales en el navegador.

---

### **Paso 2: Modelos de Datos**

Para trabajar con directivas, necesitamos datos. Crearemos un modelo de producto y una fuente de datos.

#### 📄 **product.model.ts** - Modelo de Producto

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

**Explicación:**
- Define la estructura de un producto con 4 propiedades opcionales:
  - `id`: Identificador único del producto
  - `name`: Nombre del producto
  - `category`: Categoría a la que pertenece
  - `price`: Precio del producto
- El `?` indica que las propiedades son opcionales, lo que facilita la creación de instancias.

**Ejemplo de uso:**
```typescript
const kayak = new Product(1, "Kayak", "Watersports", 275);
```

#### 📄 **datasource.model.ts** - Fuente de Datos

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
};
```

**Explicación:**
- Crea un array de 9 productos divididos en 3 categorías:
  - **Watersports**: Kayak, Lifejacket
  - **Soccer**: Soccer Ball, Corner Flags, Stadium
  - **Chess**: Thinking Cap, Unsteady Chair, Human Chess Board, Bling-Bling King
- `getData()`: Método público que devuelve el array completo de productos.
- `private data`: El array está encapsulado y solo se puede acceder mediante `getData()`.

#### 📄 **repositorymodel.ts** - Repositorio de Productos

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
        } else {
            let index = this.products.findIndex(p => this.locator(p, product.id!));
            this.products.splice(index, 1, product);
        }
    }


    private generateId(): number {
        let candidate = 100;
        while (this.getProduct(candidate) != null) {
            candidate++;
        }
        return candidate;
    }


    deleteProduct(id: number) {
        let index = this.products.findIndex(p => this.locator(p, id));
        if (index > -1) {
            this.products.splice(index, 1);
        }
    }
}
```

**Explicación:**
- **`Model`**: Clase que actúa como repositorio para gestionar productos (patrón Repository).
- **`locator`**: Función auxiliar para encontrar un producto por su ID.
- **`constructor()`**: Inicializa el datasource y copia todos los productos al array local.
- **`getProducts()`**: Devuelve todos los productos.
- **`getProduct(id)`**: Busca y devuelve un producto específico por su ID.
- **`saveProduct(product)`**: Guarda un producto nuevo o actualiza uno existente:
  - Si no tiene ID o es 0, genera uno nuevo y lo añade al array.
  - Si tiene ID, busca el producto existente y lo reemplaza.
- **`generateId()`**: Genera un ID único empezando desde 100.
- **`deleteProduct(id)`**: Elimina un producto del array por su ID.

---

### **Paso 3: Crear el Componente con Entorno Virtual**

Ahora crearemos el componente principal con un constructor especial que nos permitirá manipular el DOM desde la consola del navegador.

#### 📄 **product.ts** - Componente ProductComponent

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

**Explicación detallada:**

1. **Decorador `@Component`:**
   - `selector: 'app-product'`: Define cómo se llamará este componente en HTML (`<app-product></app-product>`).
   - `imports: [CommonModule]`: Importa las directivas comunes de Angular (ngIf, ngFor, ngSwitch, etc.).
   - `templateUrl: './product.html'`: Vincula el archivo HTML del template.
   - `styleUrl: './product.css'`: Vincula el archivo de estilos.

2. **Constructor especial:**
   ```typescript
   constructor(ref:ApplicationRef) {
     if(typeof window !== 'undefined'){
       (<any>window).appRef = ref;
       (<any>window).model = this.model;
     }
   }
   ```
   - `ApplicationRef`: Referencia a la aplicación Angular en ejecución.
   - **¿Por qué hacemos esto?** Para crear un entorno virtual de pruebas.
   - `window.appRef`: Nos permite acceder a la referencia de Angular desde la consola.
   - `window.model`: Nos permite acceder al modelo de datos desde la consola.
   - `typeof window !== 'undefined'`: Verifica que estamos en el navegador (no en SSR).

3. **Métodos auxiliares:**
   - **`getProductByPosition(position)`**: Obtiene un producto por su posición en el array.
     ```typescript
     // Ejemplo: getProductByPosition(0) devuelve el primer producto (Kayak)
     ```
   - **`getProduct(key)`**: Obtiene un producto por su ID.
     ```typescript
     // Ejemplo: getProduct(5) devuelve "Stadium"
     ```
   - **`getProducts()`**: Devuelve el array completo de productos.
   - **`getProductCount()`**: Devuelve la cantidad total de productos.
     - **Nota importante**: Incluye un `console.log()` para ver cuántas veces se llama este método (útil para entender el ciclo de detección de cambios de Angular).

---

### **Paso 4: Directiva `*ngIf` - Renderizado Condicional**

La directiva `*ngIf` muestra u oculta elementos del DOM según una condición booleana.

#### Código en **product.html**:

```html
<div class="text-white m-2">
  <div class="bg-info p-2">
    There are {{getProductCount()}} products available.
  </div>

  <div *ngIf="getProductCount() > 4" class="bg-info p-2 mt-2">
    There are more than 4 products in this model
  </div>

  <div *ngIf="getProductByPosition(0).name !== 'Kayak'" class="bg-danger p-2 mt-2">
    The first product isn't named "Kayak"
  </div>
</div>
```

**Explicación:**

1. **Interpolación básica:**
   ```html
   <div class="bg-info p-2">
     There are {{getProductCount()}} products available.
   </div>
   ```
   - `{{getProductCount()}}`: Interpolación que muestra el número total de productos.
   - **Resultado**: "There are 9 products available."

2. **`*ngIf` con condición simple:**
   ```html
   <div *ngIf="getProductCount() > 4" class="bg-info p-2 mt-2">
     There are more than 4 products in this model
   </div>
   ```
   - **Condición**: `getProductCount() > 4` → `9 > 4` → `true`
   - **Resultado**: El `<div>` se renderiza porque la condición es verdadera.
   - Si hubiera solo 3 productos, este `<div>` **no existiría** en el DOM.

3. **`*ngIf` con condición compleja:**
   ```html
   <div *ngIf="getProductByPosition(0).name !== 'Kayak'" class="bg-danger p-2 mt-2">
     The first product isn't named "Kayak"
   </div>
   ```
   - **Condición**: `getProductByPosition(0).name !== 'Kayak'`
   - `getProductByPosition(0)` devuelve el producto `{id: 1, name: "Kayak", ...}`
   - `"Kayak" !== "Kayak"` → `false`
   - **Resultado**: El `<div>` **NO se renderiza** porque la condición es falsa.

**Conceptos clave:**
- ✅ `*ngIf="true"`: El elemento **existe** en el DOM.
- ❌ `*ngIf="false"`: El elemento **NO existe** en el DOM (no solo está oculto, ¡no existe!).
- 🔄 Si la condición cambia, Angular añadirá o eliminará el elemento automáticamente.

---

### **Paso 5: Directiva `[ngSwitch]` - Renderizado por Casos**

La directiva `[ngSwitch]` permite renderizar diferentes plantillas según el valor de una expresión. Es como un `switch` de JavaScript pero para el DOM.

#### Código en **product.html**:

```html
<div class="bg-info p-2 mt-1" [ngSwitch]="getProductCount()">
  <span *ngSwitchCase="2">There are 2 products</span>
  <span *ngSwitchCase="5">There are 5 products</span>
  <span *ngSwitchDefault>This is the default</span>
</div>
```

**Explicación:**

1. **`[ngSwitch]`** (sin asterisco):
   - Se aplica al contenedor padre.
   - Evalúa la expresión `getProductCount()` que devuelve `9`.
   - **No usa microplantilla** porque solo evalúa, no modifica la estructura.

2. **`*ngSwitchCase`** (con asterisco):
   - Define cada caso posible.
   - `*ngSwitchCase="2"`: Se renderizaría si hay 2 productos.
   - `*ngSwitchCase="5"`: Se renderizaría si hay 5 productos.
   - En nuestro caso, ninguno coincide porque tenemos 9 productos.

3. **`*ngSwitchDefault`**:
   - Se renderiza cuando ningún caso coincide.
   - **Resultado**: "This is the default" (porque tenemos 9 productos, no 2 ni 5).

**Comparación con JavaScript:**
```javascript
switch(getProductCount()) {
  case 2:
    return "There are 2 products";
  case 5:
    return "There are 5 products";
  default:
    return "This is the default";
}
```

**Diferencia clave con `*ngIf`:**
- `*ngIf`: Muestra u oculta **un único elemento** según true/false.
- `[ngSwitch]`: Muestra **uno de varios elementos** según múltiples valores posibles.

---

### **Paso 6: Directiva `*ngFor` - Iteración Básica**

La directiva `*ngFor` repite un elemento HTML por cada item de un array.

#### Código en **product.html** - For básico:

```html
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

**Explicación:**

1. **Sintaxis básica:**
   ```html
   <tr *ngFor="let p of model.getProducts()">
   ```
   - `let p`: Crea una variable temporal `p` que representa cada producto.
   - `of model.getProducts()`: Itera sobre el array de productos.
   - Se creará **un `<tr>` por cada producto** (9 filas en total).

2. **Interpolación dentro del bucle:**
   ```html
   <td>{{p.name}}</td>
   ```
   - `p` es el producto actual de la iteración.
   - `p.name` accede a la propiedad `name` de ese producto.

3. **Resultado visual:**
   ```
   | Name                  | Category    | Price    |
   |-----------------------|-------------|----------|
   | Kayak                 | Watersports | $275     |
   | Lifejacket            | Watersports | $48.95   |
   | Soccer Ball           | Soccer      | $19.5    |
   | Corner Flags          | Soccer      | $34.95   |
   | Stadium               | Soccer      | $79500   |
   | Thinking Cap          | Chess       | $16      |
   | Unsteady Chair        | Chess       | $29.95   |
   | Human Chess Board     | Chess       | $75      |
   | Bling-Bling King      | Chess       | $1200    |
   ```

**Equivalente en JavaScript:**
```javascript
const products = model.getProducts();
products.forEach(p => {
  console.log(p.name, p.category, p.price);
});
```

---

### **Paso 7: Variables Especiales de `*ngFor` - Index**

Angular proporciona variables especiales para obtener información sobre la iteración actual.

#### Código en **product.html** - For con índice:

```html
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

**Explicación:**

1. **Variable `index`:**
   ```html
   <tr *ngFor="let p of model.getProducts(); let i = index">
   ```
   - `let i = index`: Crea una variable `i` que contiene el índice actual (comienza en 0).
   - Es una variable especial proporcionada por Angular.

2. **Uso del índice:**
   ```html
   <td>{{i + 1}}</td>
   ```
   - `i` es 0 para el primer elemento, así que `i + 1` = 1.
   - Mostramos el número de fila comenzando desde 1 (más legible para humanos).

3. **Resultado visual:**
   ```
   | Id | Name                  | Category    | Price    |
   |----|----------------------|-------------|----------|
   | 1  | Kayak                | Watersports | $275     |
   | 2  | Lifejacket           | Watersports | $48.95   |
   | 3  | Soccer Ball          | Soccer      | $19.5    |
   ...
   ```

---

### **Paso 8: Variables Especiales - `odd` y `even`**

Podemos usar las variables `odd` y `even` para aplicar estilos alternados.

#### Código en **product.html** - For con odd:

```html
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

**Explicación:**

1. **Variable `odd`:**
   ```html
   let odd = odd
   ```
   - `odd`: Variable booleana especial.
   - Es `true` para índices impares (1, 3, 5, 7, 9...).
   - Es `false` para índices pares (0, 2, 4, 6, 8...).

2. **Directiva de clase condicional:**
   ```html
   [class.bg-primary]="odd"
   ```
   - `[class.nombreClase]="condicion"`: Añade la clase si la condición es `true`.
   - `[class.bg-primary]="odd"`: Añade clase `bg-primary` si `odd` es `true`.
   - `[class.bg-info]="!odd"`: Añade clase `bg-info` si `odd` es `false`.

3. **Resultado visual:**
   - Fila 1 (índice 0, par): Fondo **bg-info** (azul claro)
   - Fila 2 (índice 1, impar): Fondo **bg-primary** (azul oscuro)
   - Fila 3 (índice 2, par): Fondo **bg-info** (azul claro)
   - Y así sucesivamente, creando un efecto de rayas zebra.

**Variables similares:**
- `even`: Lo contrario de `odd` (true para pares).
- Se pueden usar ambas variables simultáneamente.

---

### **Paso 9: Variables Especiales - `first` y `last`**

Podemos detectar el primer y último elemento de la iteración.

#### Código en **product.html** - For con first y last:

```html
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

**Explicación:**

1. **Variables `first` y `last`:**
   ```html
   let first = first; let last = last
   ```
   - `first`: Es `true` solo para el primer elemento (índice 0).
   - `last`: Es `true` solo para el último elemento (índice 8, en nuestro caso).

2. **Resaltado especial:**
   ```html
   [class.bg-warning]="first || last"
   ```
   - Operador `||` (OR): Es `true` si `first` o `last` son `true`.
   - Añade la clase `bg-warning` (amarillo) al primer y último elemento.

3. **Resultado visual:**
   - **Primera fila** (Kayak): Columna ID con fondo **amarillo** (bg-warning)
   - Filas intermedias: Alternan entre azul claro y azul oscuro
   - **Última fila** (Bling-Bling King): Columna ID con fondo **amarillo** (bg-warning)

**Caso de uso real:**
Útil para aplicar estilos especiales a elementos de inicio/fin, o para añadir separadores visuales.

---

### **Paso 10: Variable Especial - `count`**

La variable `count` nos da el número total de elementos en la iteración.

#### Código en **product.html** - For con count:

```html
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

**Explicación:**

1. **Variable `count`:**
   ```html
   let count = count
   ```
   - `count`: Contiene el número total de elementos en el array.
   - En nuestro caso: `count = 9` (para todos los elementos).

2. **Interpolación combinada:**
   ```html
   {{i + 1}} of {{count}}
   ```
   - Muestra "1 of 9", "2 of 9", "3 of 9", etc.
   - Proporciona contexto al usuario sobre el progreso.

3. **Resultado visual:**
   ```
   | Id      | Name                  | Category    | Price    |
   |---------|----------------------|-------------|----------|
   | 1 of 9  | Kayak                | Watersports | $275     |
   | 2 of 9  | Lifejacket           | Watersports | $48.95   |
   | 3 of 9  | Soccer Ball          | Soccer      | $19.5    |
   ...
   | 9 of 9  | Bling-Bling King     | Chess       | $1200    |
   ```

**Caso de uso real:**
- Indicadores de progreso
- Paginación
- Mostrar "Mostrando 1-10 de 100 resultados"

**Resumen de variables especiales de `*ngFor`:**
- `index`: Índice actual (0, 1, 2...)
- `odd`: true si el índice es impar
- `even`: true si el índice es par
- `first`: true para el primer elemento
- `last`: true para el último elemento
- `count`: Número total de elementos

---

### **Paso 11: Templates Reutilizables con `ng-template`**

`ng-template` permite definir plantillas HTML reutilizables que no se renderizan hasta que las invocamos explícitamente.

#### Código en **product.html** - Template básico:

```html
<!-- Definición de la plantilla -->
<ng-template #titleTemplate>
  <h4 class="p2 bg-success text-white">Repeat content</h4>
</ng-template>

<!-- Uso de la plantilla -->
<ng-template [ngTemplateOutlet]="titleTemplate"></ng-template>
<div class="bg-info p-2">Titulo cualquiera</div>
```

**Explicación:**

1. **Definición de plantilla:**
   ```html
   <ng-template #titleTemplate>
     <h4 class="p2 bg-success text-white">Repeat content</h4>
   </ng-template>
   ```
   - `ng-template`: Define una plantilla que **NO se renderiza automáticamente**.
   - `#titleTemplate`: Variable de referencia para identificar esta plantilla.
   - El contenido dentro se renderizará solo cuando lo invoquemos.

2. **Renderizado de plantilla:**
   ```html
   <ng-template [ngTemplateOutlet]="titleTemplate"></ng-template>
   ```
   - `ngTemplateOutlet`: Directiva que renderiza una plantilla.
   - `="titleTemplate"`: Referencia a la plantilla que queremos renderizar.

3. **Resultado visual:**
   ```
   ┌─────────────────────────────┐
   │ Repeat content              │ ← Fondo verde (bg-success)
   └─────────────────────────────┘
   ┌─────────────────────────────┐
   │ Titulo cualquiera           │ ← Fondo azul (bg-info)
   └─────────────────────────────┘
   ```

**¿Por qué es útil?**
- ✅ Puedes reutilizar la misma plantilla múltiples veces.
- ✅ Puedes renderizarla condicionalmente.
- ✅ Puedes pasarle datos dinámicos (ver siguiente paso).

---

### **Paso 12: Templates con Variables (Context)**

Podemos pasar datos a las plantillas para hacerlas dinámicas.

#### Código en **product.html** - Template con variable:

```html
<!-- Definición de plantilla con parámetro -->
<ng-template #titleTemplateTwo let-text="title">
  <h4 class="p2 bg-success text-white">{{text}}</h4>
</ng-template>

<!-- Uso con datos específicos -->
<ng-template [ngTemplateOutlet]="titleTemplateTwo"
   [ngTemplateOutletContext]="{title: 'Header'}" ></ng-template>
<div class="bg-info p-2">Titulo cualquiera</div>
```

**Explicación detallada:**

1. **Definición con parámetro:**
   ```html
   <ng-template #titleTemplateTwo let-text="title">
     <h4 class="p2 bg-success text-white">{{text}}</h4>
   </ng-template>
   ```
   - `let-text="title"`: Crea una variable local `text` que recibirá el valor de `title`.
   - `{{text}}`: Interpola el valor recibido.

2. **Pasar datos al template:**
   ```html
   [ngTemplateOutletContext]="{title: 'Header'}"
   ```
   - `ngTemplateOutletContext`: Objeto con los datos a pasar.
   - `{title: 'Header'}`: Objeto JavaScript que envía `'Header'` como valor de `title`.
   - Este valor será asignado a la variable `text` (porque `let-text="title"`).

3. **Flujo de datos:**
   ```
   Context: {title: 'Header'}
        ↓
   Template: let-text="title"
        ↓
   Variable: text = 'Header'
        ↓
   HTML: {{text}} → "Header"
   ```

4. **Resultado visual:**
   ```
   ┌─────────────────────────────┐
   │ Header                      │ ← Fondo verde, texto dinámico
   └─────────────────────────────┘
   ┌─────────────────────────────┐
   │ Titulo cualquiera           │ ← Fondo azul
   └─────────────────────────────┘
   ```

**Reutilización con diferentes datos:**
```html
<!-- Puedes usar el mismo template con diferentes títulos -->
<ng-template [ngTemplateOutlet]="titleTemplateTwo"
   [ngTemplateOutletContext]="{title: 'Products List'}"></ng-template>

<ng-template [ngTemplateOutlet]="titleTemplateTwo"
   [ngTemplateOutletContext]="{title: 'Shopping Cart'}"></ng-template>
```

**Ventajas:**
- 🎯 **DRY (Don't Repeat Yourself)**: Define una vez, usa muchas veces.
- 🔄 **Dinámico**: Puedes pasar diferentes datos cada vez.
- 📦 **Modular**: Facilita la organización del código.

---

## 🎓 Resumen de Directivas

### **`*ngIf`** - Mostrar/Ocultar
```html
<div *ngIf="condicion">Solo se renderiza si condicion es true</div>
```
- ✅ Añade/elimina elementos del DOM
- ✅ Usa microplantilla (asterisco)

### **`[ngSwitch]`** - Múltiples Opciones
```html
<div [ngSwitch]="expresion">
  <span *ngSwitchCase="valor1">Opción 1</span>
  <span *ngSwitchCase="valor2">Opción 2</span>
  <span *ngSwitchDefault>Por defecto</span>
</div>
```
- ✅ Renderiza uno de varios elementos
- ⚠️ `[ngSwitch]` sin asterisco, casos con asterisco

### **`*ngFor`** - Bucles
```html
<tr *ngFor="let item of items; let i = index; let odd = odd">
  <td>{{i + 1}}</td>
  <td>{{item.name}}</td>
</tr>
```
- ✅ Itera sobre arrays
- ✅ Variables especiales: index, odd, even, first, last, count

### **`ng-template`** - Plantillas Reutilizables
```html
<ng-template #miPlantilla let-dato="parametro">
  <div>{{dato}}</div>
</ng-template>

<ng-template [ngTemplateOutlet]="miPlantilla"
   [ngTemplateOutletContext]="{parametro: 'valor'}"></ng-template>
```
- ✅ Define plantillas reutilizables
- ✅ Puede recibir datos dinámicos

---

## 🔧 Entorno Virtual de Pruebas

Gracias al constructor especial en `ProductComponent`, puedes probar las directivas desde la consola del navegador:

### Abrir la consola del navegador:
1. Presiona `F12` o `Ctrl + Shift + I`
2. Ve a la pestaña "Console"

### Comandos disponibles:

```javascript
// Ver el modelo completo
window.model

// Ver todos los productos
window.model.getProducts()

// Ver un producto específico
window.model.getProduct(5)  // Devuelve "Stadium"

// Añadir un nuevo producto
window.model.saveProduct({
  id: 10, 
  name: "Tennis Racket", 
  category: "Tennis", 
  price: 85.50
})

// Forzar actualización de la vista
window.appRef.tick()

// Eliminar un producto
window.model.deleteProduct(5)
window.appRef.tick()  // Actualiza la vista
```

**¿Para qué sirve esto?**
- 🔬 Experimentar con los datos en tiempo real
- 🐛 Depurar el comportamiento de las directivas
- 📚 Aprender cómo Angular reacciona a cambios de datos

---

## 🎨 Estilos CSS Utilizados

El proyecto usa **Bootstrap** para estilos. Aquí están las clases más utilizadas:

| Clase | Descripción |
|-------|-------------|
| `bg-info` | Fondo azul claro |
| `bg-primary` | Fondo azul oscuro |
| `bg-success` | Fondo verde |
| `bg-warning` | Fondo amarillo |
| `bg-danger` | Fondo rojo |
| `text-white` | Texto blanco |
| `p-2`, `m-2` | Padding y margen |
| `table` | Estilos de tabla |
| `table-bordered` | Tabla con bordes |
| `table-striped` | Filas alternas coloreadas |
| `table-hover` | Efecto hover en filas |

---

## 🚀 Cómo Ejecutar el Proyecto

1. **Instalar dependencias:**
   ```bash
   npm install
   ```

2. **Iniciar el servidor de desarrollo:**
   ```bash
   npm start
   ```

3. **Abrir en el navegador:**
   ```
   http://localhost:4200
   ```

4. **Experimentar:**
   - Abre la consola del navegador (`F12`)
   - Prueba los comandos del entorno virtual
   - Observa cómo cambian las directivas en tiempo real

---

## 📚 Conceptos Clave Aprendidos

1. **Directivas Estructurales**: Modifican la estructura del DOM.
2. **Microplantillas (`*`)**: Sintaxis abreviada para `ng-template`.
3. **Renderizado Condicional**: Mostrar/ocultar elementos según condiciones.
4. **Iteración**: Repetir elementos para cada item de un array.
5. **Variables Especiales**: Angular proporciona información sobre la iteración actual.
6. **Plantillas Reutilizables**: Crear componentes reutilizables sin JavaScript.
7. **Data Binding**: Conexión entre el modelo y la vista.

---

## 🎯 Conclusión

Este proyecto demuestra el poder de las **directivas estructurales de Angular** para crear interfaces dinámicas y reactivas. Has aprendido:

- ✅ Cómo controlar qué se muestra en la pantalla con **`*ngIf`** y **`[ngSwitch]`**
- ✅ Cómo generar listas dinámicas con **`*ngFor`** y sus variables especiales
- ✅ Cómo crear plantillas reutilizables con **`ng-template`**
- ✅ Cómo manipular el DOM desde la consola para experimentar

Estas directivas son fundamentales en Angular y las usarás en prácticamente todos tus proyectos. ¡Practica modificando los ejemplos y experimentando con diferentes condiciones y datos!

---

**💡 Tip Final**: Abre las DevTools del navegador, experimenta con los comandos del entorno virtual, y observa cómo Angular actualiza automáticamente la vista cuando cambias los datos. ¡Es la mejor forma de aprender!
