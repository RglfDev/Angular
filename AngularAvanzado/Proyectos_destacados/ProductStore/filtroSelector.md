# 📚 Tutorial: Filter Pipe y Componente Filter Components

## 🎯 Introducción

El sistema de **filtrado** en esta aplicación es un patrón elegante que combina un **pipe personalizado**, un **componente de interfaz** y una **integración en la tabla de productos**. Los pipes de Angular son funciones puras que transforman datos, mientras que el componente de filtro proporciona la interfaz visual para que el usuario seleccione los criterios de búsqueda. Juntos permiten buscar productos por nombre y filtrar por categoría en tiempo real.

### 🔍 ¿Qué es exactamente el sistema de filtrado?

Es un conjunto de tres elementos que trabajan juntos:

- Un **pipe** que filtra un array de productos según criterios
- Un **componente** que proporciona inputs para buscar por nombre y seleccionar categoría
- La **integración en la tabla** que aplica los filtros a los datos mostrados

Cuando el usuario escribe en el buscador o selecciona una categoría, la tabla se actualiza automáticamente mostrando solo los productos que coinciden con los criterios.

---

## 📑 Índice

1. [El Pipe FilterPipe](#pipe)
2. [El Componente FilterComponents](#componente)
3. [Integración en ProductTable (TypeScript)](#ts)
4. [Integración en ProductTable (HTML)](#html)
5. [Cómo funciona todo junto](#flujo)

---

## 🔧 <a id="pipe"></a>1. El Pipe FilterPipe

### ¿Qué es un Pipe?

Un **pipe** en Angular es una función pura que **transforma datos** para presentarlos de una manera específica. Angular incluye pipes integrados como `currency`, `uppercase`, `date`, etc. También podemos crear pipes personalizados para lógica específica de nuestra aplicación.

La característica más importante de un pipe es que es **reutilizable** y se puede aplicar en cualquier template usando la sintaxis `| nombrePipe`.

### Código del Pipe FilterPipe

```typescript
import { Pipe, PipeTransform } from '@angular/core';
import { Product } from '../model/product.model';

@Pipe({
  name: 'filterPipe',
})
export class FilterPipe implements PipeTransform {
  transform(items: Product[], searchText: string, typeFilter: number | null): Product[] {
    if (!items) return [];
    if (!searchText && !typeFilter) return items;

    return items.filter((item) => {
      const matchText = searchText
        ? item.name?.toLowerCase().includes(searchText.toLowerCase())
        : true;
      const matchType = typeFilter ? item.categoryId === typeFilter : true;

      return matchText && matchType;
    });
  }
}
```

### 📖 Explicación Detallada del Pipe

#### 1. **El Decorador @Pipe**

```typescript
@Pipe({
  name: 'filterPipe',
})
```

- **`name: 'filterPipe'`**: Define el nombre con el que se usará el pipe en templates
- Se utiliza así: `| filterPipe`

#### 2. **La Interfaz PipeTransform**

```typescript
export class FilterPipe implements PipeTransform {
```

Todo pipe debe implementar la interfaz `PipeTransform`, que obliga a tener un método `transform()`.

#### 3. **El Método Transform**

```typescript
transform(items: Product[], searchText: string, typeFilter: number | null): Product[] {
```

Este es el método central del pipe. Sus parámetros son:

- **`items: Product[]`**: El array original de productos a filtrar
- **`searchText: string`**: El texto de búsqueda (palabra clave)
- **`typeFilter: number | null`**: El ID de la categoría para filtrar (null significa sin filtro)
- **Retorna**: Un nuevo array de `Product[]` ya filtrados

#### 4. **Validación Inicial**

```typescript
if (!items) return [];
if (!searchText && !typeFilter) return items;
```

- Si no hay items, retorna un array vacío
- Si no hay búsqueda Y no hay filtro de tipo, retorna todos los items sin modificar

#### 5. **Lógica de Filtrado**

```typescript
return items.filter((item) => {
  const matchText = searchText ? item.name?.toLowerCase().includes(searchText.toLowerCase()) : true;
  const matchType = typeFilter ? item.categoryId === typeFilter : true;

  return matchText && matchType;
});
```

**Explicación línea por línea:**

- **`items.filter()`**: Método de JavaScript que crea un nuevo array con elementos que cumplen una condición
- **`matchText`**: Verifica si se busca algo (`searchText` existe), entonces comprueba si el nombre del producto contiene el texto (ignorando mayúsculas/minúsculas). Si no hay búsqueda, es `true` (sin restricción)
- **`matchType`**: Verifica si hay filtro de categoría (`typeFilter` existe), entonces comprueba si el `categoryId` del producto coincide. Si no hay filtro, es `true` (sin restricción)
- **`return matchText && matchType`**: El producto pasa el filtro solo si cumple AMBAS condiciones

### 🔄 Ejemplos de Funcionamiento del Pipe

**Ejemplo 1: Sin filtros**

```
Input: items = [{id: 1, name: "Laptop", categoryId: 2}, {id: 2, name: "Mouse", categoryId: 2}]
       searchText = ""
       typeFilter = null
Output: Mismo array sin cambios
```

**Ejemplo 2: Solo búsqueda de texto**

```
Input: items = [{id: 1, name: "Laptop", categoryId: 2}, {id: 2, name: "Mouse", categoryId: 2}]
       searchText = "lap"
       typeFilter = null
Output: [{id: 1, name: "Laptop", categoryId: 2}] (solo "Laptop" contiene "lap")
```

**Ejemplo 3: Solo filtro de categoría**

```
Input: items = [{id: 1, name: "Laptop", categoryId: 2}, {id: 2, name: "Zapatillas", categoryId: 1}]
       searchText = ""
       typeFilter = 1
Output: [{id: 2, name: "Zapatillas", categoryId: 1}] (solo categoryId = 1)
```

**Ejemplo 4: Ambos filtros**

```
Input: items = [{id: 1, name: "Laptop", categoryId: 2}, {id: 2, name: "Monitor", categoryId: 2}, {id: 3, name: "Zapatillas", categoryId: 1}]
       searchText = "la"
       typeFilter = 2
Output: [{id: 1, name: "Laptop", categoryId: 2}] (contiene "la" Y categoryId = 2)
```

### 💡 Características del Pipe

| Característica                       | Descripción                                                              |
| ------------------------------------ | ------------------------------------------------------------------------ |
| **Búsqueda insensible a mayúsculas** | `toLowerCase()` hace que "LAPTOP", "laptop" y "Laptop" sean equivalentes |
| **Búsqueda parcial**                 | `includes()` permite encontrar productos aunque el texto no sea exacto   |
| **Filtro por categoría**             | Coincidencia exacta del `categoryId`                                     |
| **Combinación de filtros**           | Usa `&&` para aplicar ambas condiciones                                  |
| **Reutilizable**                     | Se puede usar en cualquier template                                      |

---

## 🎨 <a id="componente"></a>2. El Componente FilterComponents

### ¿Por qué necesitamos un componente para el filtro?

Aunque el pipe hace toda la lógica de filtrado, necesitamos una interfaz visual donde el usuario pueda:

- Escribir el texto de búsqueda
- Seleccionar una categoría
- Limpiar los filtros

El componente `FilterComponents` proporciona esto y **comunica** los valores de los filtros al componente padre (ProductTable).

### Código del Componente

```typescript
import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { FilterPipe } from '../../pipes/filter-pipe-pipe';

@Component({
  selector: 'app-filter-components',
  imports: [CommonModule, FormsModule, FilterPipe],
  templateUrl: './filter-components.html',
  styleUrl: './filter-components.css',
})
export class FilterComponents {
  // Variables vinculadas para el filtrado (model Binding)
  search: string = '';
  type: string = '';

  // Evento que enviará el objeto con los filtros a la tabla
  @Output() onFilter = new EventEmitter<{ search: string; type: string }>();

  // Cuando el input cambia, emitimos el evento con los filtros actuales
  emitFilters(): void {
    this.onFilter.emit({
      search: this.search,
      type: this.type,
    });
  }

  // Método para limpiar todos los campos de filtro y emitir el evento con filtros vacíos
  clearFilters(): void {
    this.search = '';
    this.type = '';
    this.emitFilters();
  }
}
```

### 📖 Explicación Detallada del Componente

#### 1. **Imports Necesarios**

```typescript
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { FilterPipe } from '../../pipes/filter-pipe-pipe';
```

- **`CommonModule`**: Proporciona directivas como `*ngIf`, `*ngFor`
- **`FormsModule`**: Necesario para `[(ngModel)]` que vincula inputs a variables
- **`FilterPipe`**: Se importa por si se usa en el template (aunque en este caso no)

#### 2. **Propiedades para el Two-Way Binding**

```typescript
search: string = '';
type: string = '';
```

Estas variables se vinculan bidireccionalemente a los inputs/select del template:

- Cuando el usuario escribe, se actualiza la variable
- Cuando cambia la variable, se actualiza el template

Esta técnica se llama **two-way binding** o **model binding**: `[(ngModel)]="search"`

#### 3. **Output - Emitir los Filtros**

```typescript
@Output() onFilter = new EventEmitter<{ search: string; type: string }>();
```

- Emite un **evento personalizado** hacia el componente padre
- El evento lleva un objeto con `search` y `type`
- En el template del padre se escucha así: `(onFilter)="updateFilters($event)"`

#### 4. **Método para Emitir Filtros**

```typescript
emitFilters(): void {
  this.onFilter.emit({
    search: this.search,
    type: this.type,
  });
}
```

Se llama cada vez que cambian los inputs. Envía el objeto con los filtros actuales.

#### 5. **Método para Limpiar Filtros**

```typescript
clearFilters(): void {
  this.search = '';
  this.type = '';
  this.emitFilters();
}
```

Vacía ambos campos y emite el evento con filtros vacíos, restaurando la vista a todos los productos.

### Template HTML del Componente

```html
<!-- Interfaz para el filtro de busqueda y seleccion-->
<div class="filter-container p-3 rounded shadow-sm mb-4">
  <div class="row align-items-end g-3">
    <!-- Mediante el input recogemos el valor del filtro de búsqueda -->
    <div class="col-md-4">
      <label class="form-label fw-bold text-white">Buscar Producto:</label>
      <input
        type="text"
        class="form-control"
        placeholder="Ej: Papelera, zapatillas..."
        [(ngModel)]="search"
        (ngModelChange)="emitFilters()"
      />
    </div>

    <!-- Mediante este select filtramos por el tipo de especie -->
    <div class="col-md-3">
      <label class="form-label fw-bold text-white">Filtrar por Categoria:</label>
      <select class="form-select" [(ngModel)]="type" (ngModelChange)="emitFilters()">
        <option value="">Todas las categorias</option>
        <option value="1">Electronica</option>
        <option value="2">Hogar</option>
        <option value="3">Accesorios</option>
      </select>
    </div>

    <!-- Botón para limpiar los filtros -->
    <div class="col-md-2">
      <button class="btn btn-outline-light w-100" (click)="clearFilters()">Reset</button>
    </div>
  </div>
</div>
```

### 📖 Explicación del Template

#### 1. **Input de Búsqueda**

```html
<input
  type="text"
  class="form-control"
  placeholder="Ej: Papelera, zapatillas..."
  [(ngModel)]="search"
  (ngModelChange)="emitFilters()"
/>
```

- **`[(ngModel)]="search"`**: Two-way binding
  - Cuando el usuario escribe, `search` se actualiza
  - Si `search` cambia en TypeScript, el input se actualiza
- **`(ngModelChange)="emitFilters()"`**: Cada vez que cambia el valor, emite los filtros
- El usuario ve el placeholder "Ej: Papelera, zapatillas..."

#### 2. **Select de Categorías**

```html
<select class="form-select" [(ngModel)]="type" (ngModelChange)="emitFilters()">
  <option value="">Todas las categorias</option>
  <option value="1">Electronica</option>
  <option value="2">Hogar</option>
  <option value="3">Accesorios</option>
</select>
```

- **`[(ngModel)]="type"`**: Vincula el valor seleccionado a la variable `type`
- **Opciones**: Incluye "Todas las categorías" (value vacío) y las categorías disponibles
- Cuando cambia, emite el evento con los nuevos filtros

#### 3. **Botón Reset**

```html
<button class="btn btn-outline-light w-100" (click)="clearFilters()">Reset</button>
```

- Al hacer click, ejecuta `clearFilters()`
- Limpia todos los filtros y restaura la vista completa

### 💡 Características del Componente

| Característica        | Descripción                                                   |
| --------------------- | ------------------------------------------------------------- |
| **Two-way binding**   | `[(ngModel)]` sincroniza automáticamente inputs con variables |
| **Event binding**     | `(ngModelChange)` ejecuta método cuando cambia el valor       |
| **Output event**      | Comunica filtros al componente padre                          |
| **Interfaz amigable** | Campos agrupados con Bootstrap para buena UX                  |
| **Botón Reset**       | Permite limpiar todos los filtros a la vez                    |

---

## 🔌 <a id="ts"></a>3. Integración en ProductTable (TypeScript)

### Código del Componente ProductTable

```typescript
import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { Model } from '../../model/repository.model';
import { Router, RouterModule } from '@angular/router';
import { Product } from '../../model/product.model';
import { RowSelectedComponent } from '../row-selected/row-selected';
import { RowSelected } from '../../directives/row-selected';
import { FilterComponents } from '../filter-components/filter-components';
import { FilterPipe } from '../../pipes/filter-pipe-pipe';

@Component({
  selector: 'app-product-table',
  imports: [
    CommonModule,
    RowSelectedComponent,
    RouterModule,
    RowSelected,
    FilterComponents,
    FilterPipe,
  ],
  templateUrl: './product-table.html',
  styleUrl: './product-table.css',
})
export class ProductTable {
  selectedProduct: Product | null = null;

  filterText = '';
  filterType: number | null = null;

  constructor(
    public model: Model,
    public router: Router,
  ) {}

  getPRoduct(id: number): Product | undefined {
    return this.model.getProduct(id);
  }

  getProducts(): Product[] {
    return this.model.getProducts();
  }

  editProduct(id: number) {
    this.router.navigate(['/products/edit', id]);
  }

  createProduct() {
    this.router.navigate(['/products/new']);
  }

  deleteProduct(id: number) {
    this.model.deleteProduct(id);
  }

  getCategoryName(categoryId: number): string {
    return this.model.getCategoryName(categoryId);
  }

  onRowSelected(product: Product) {
    this.selectedProduct = product;
  }

  updateFilters(event: any) {
    this.filterText = event.search;
    this.filterType = event.type;
  }
}
```

### 📖 Explicación de la Integración en TypeScript

#### 1. **Imports Necesarios**

```typescript
import { FilterComponents } from '../filter-components/filter-components';
import { FilterPipe } from '../../pipes/filter-pipe-pipe';
```

- **`FilterComponents`**: El componente de interfaz de filtros
- **`FilterPipe`**: El pipe personalizado que ejecuta la lógica de filtrado

#### 2. **Declaración en `imports`**

```typescript
imports: [CommonModule, RowSelectedComponent, RouterModule, RowSelected, FilterComponents, FilterPipe],
```

Ambos deben estar en el array `imports` para usarlos en el template.

#### 3. **Propiedades para Almacenar los Filtros**

```typescript
selectedProduct: Product | null = null;

filterText = '';
filterType :number | null = null;
```

- **`filterText`**: Almacena el texto de búsqueda
- **`filterType`**: Almacena el ID de categoría seleccionado (null = sin filtro)
- **`selectedProduct`**: Mantiene el producto seleccionado (del sistema RowSelected)

#### 4. **Método para Actualizar los Filtros**

```typescript
updateFilters(event: any) {
  this.filterText = event.search;
  this.filterType = event.type;
}
```

Se ejecuta cuando el componente `FilterComponents` emite el evento `onFilter`:

- Recibe un objeto con `search` (string) y `type` (string)
- Actualiza `filterText` con el texto de búsqueda
- Convierte `type` (que viene como string del HTML) a número para `filterType`
- Angular detecta estos cambios y re-renderiza la tabla automáticamente

#### 5. **Resto de Métodos (sin cambios)**

```typescript
getProducts(): Product[] {
  return this.model.getProducts();
}

getCategoryName(categoryId: number): string {
  return this.model.getCategoryName(categoryId);
}

onRowSelected(product: Product) {
  this.selectedProduct = product;
}
```

Estos métodos siguen igual que antes y no se ven afectados por los filtros.

---

## 🎨 <a id="html"></a>4. Integración en ProductTable (HTML)

### Template HTML Completo

```html
<div class="container mt-4">
  <app-filter-components (onFilter)="updateFilters($event)"></app-filter-components>
  <h2>Lista de Productos</h2>

  <table class="table table-striped table-bordered">
    <thead class="thead-dark">
      <tr>
        <th>ID</th>
        <th>Nombre</th>
        <th>Precio</th>
        <th>Stock</th>
        <th>Cat. ID</th>
      </tr>
    </thead>
    <tbody>
      <tr
        *ngFor="let product of getProducts() | filterPipe: filterText : (filterType ?? 0)"
        [appRowSelected]="product"
        (selected)="onRowSelected($event)"
      >
        <td>{{ product.id }}</td>
        <td>{{ product.name }}</td>
        <td>{{ product.price | currency }}</td>
        <td>{{ product.stock }}</td>
        <td>{{ getCategoryName(product.categoryId!) }}</td>
        <td>
          <button class="btn btn-primary" (click)="editProduct(product.id ?? 0)">Editar</button>
        </td>
        <td>
          <button class="btn btn-danger" (click)="deleteProduct(product.id ?? 0)">Eliminar</button>
        </td>
      </tr>
    </tbody>
  </table>

  <button class="btn btn-success" (click)="createProduct()">Agregar Producto</button>
  <div>
    <app-row-selected
      [product]="selectedProduct"
      (close)="selectedProduct = null"
    ></app-row-selected>
  </div>
</div>
```

### 📖 Explicación del Template

#### 1. **Componente de Filtro**

```html
<app-filter-components (onFilter)="updateFilters($event)"></app-filter-components>
```

- **`<app-filter-components>`**: Inserta el componente de interfaz de filtros
- **`(onFilter)="updateFilters($event)"`**: Escucha el evento `onFilter` del componente
- Cuando se emite, ejecuta `updateFilters()` con los nuevos valores de filtro

#### 2. **Aplicación del Pipe en el NgFor**

```html
<tr
  *ngFor="let product of getProducts() | filterPipe: filterText : (filterType ?? 0)"
  [appRowSelected]="product"
  (selected)="onRowSelected($event)"
></tr>
```

**Esta es la línea más importante:**

- **`getProducts()`**: Obtiene el array completo de productos
- **`| filterPipe`**: Aplica el pipe personalizado
- **`: filterText`**: Primer parámetro del pipe (el texto de búsqueda)
- **`: (filterType ?? 0)`**: Segundo parámetro del pipe (la categoría)
  - El operador `??` es "null coalescing"
  - Si `filterType` es null, usa `0` (que no coincidirá con ningún categoryId real)
  - Si `filterType` tiene valor, usa ese valor

**Flujo completo:**

1. `getProducts()` retorna todos los productos
2. El pipe `filterPipe` los filtra según `filterText` y `filterType`
3. Solo los productos filtrados se muestran en las filas

#### 3. **Resto del Template (sin cambios)**

```html
<td>{{ product.id }}</td>
<td>{{ product.name }}</td>
<td>{{ product.price | currency }}</td>
<td>{{ product.stock }}</td>
<td>{{ getCategoryName(product.categoryId!) }}</td>
<td>
  <button class="btn btn-primary" (click)="editProduct(product.id ?? 0)">Editar</button>
</td>
<td>
  <button class="btn btn-danger" (click)="deleteProduct(product.id ?? 0)">Eliminar</button>
</td>
```

Estos elementos siguen igual, mostrando los datos de cada producto filtrado.

### 💡 Diferencia Clave: Con vs Sin Filtro

**Antes (sin filtro):**

```html
*ngFor="let product of getProducts()"
```

Muestra TODOS los productos.

**Ahora (con filtro):**

```html
*ngFor="let product of getProducts() | filterPipe: filterText : (filterType ?? 0)"
```

Muestra SOLO los productos que pasan el filtro.

---

## 🔄 <a id="flujo"></a>5. Cómo Funciona Todo Junto

### Flujo Completo de Filtrado

```
┌─────────────────────────────────────────────────────────────┐
│ 1. Usuario escribe en el input de búsqueda o selecciona     │
│    una categoría en el componente FilterComponents          │
└─────────────┬───────────────────────────────────────────────┘
              │
              ▼
┌─────────────────────────────────────────────────────────────┐
│ 2. (ngModelChange) detecta el cambio                        │
│    → emitFilters() se ejecuta                               │
└─────────────┬───────────────────────────────────────────────┘
              │
              ▼
┌─────────────────────────────────────────────────────────────┐
│ 3. @Output onFilter emite evento con los filtros            │
│    { search: "texto", type: "1" }                           │
└─────────────┬───────────────────────────────────────────────┘
              │
              ▼
┌─────────────────────────────────────────────────────────────┐
│ 4. Componente padre ProductTable recibe evento en           │
│    (onFilter)="updateFilters($event)"                       │
└─────────────┬───────────────────────────────────────────────┘
              │
              ▼
┌─────────────────────────────────────────────────────────────┐
│ 5. updateFilters() actualiza:                               │
│    - filterText = event.search                              │
│    - filterType = event.type                                │
└─────────────┬───────────────────────────────────────────────┘
              │
              ▼
┌─────────────────────────────────────────────────────────────┐
│ 6. Angular detecta el cambio en filterText/filterType       │
│    → Se re-renderiza el template                            │
└─────────────┬───────────────────────────────────────────────┘
              │
              ▼
┌─────────────────────────────────────────────────────────────┐
│ 7. El pipe filterPipe recibe nuevos parámetros              │
│    → Filtra getProducts() con los nuevos criterios          │
└─────────────┬───────────────────────────────────────────────┘
              │
              ▼
┌─────────────────────────────────────────────────────────────┐
│ 8. NgFor itera sobre productos filtrados                    │
│    → Tabla se actualiza mostrando solo productos que        │
│      coinciden con la búsqueda Y categoría                  │
└─────────────────────────────────────────────────────────────┘
```

### Ejemplo Práctico Paso a Paso

**Datos iniciales:**

```json
[
  { "id": 1, "name": "Laptop", "price": 999, "categoryId": 1 },
  { "id": 2, "name": "Mouse", "price": 25, "categoryId": 1 },
  { "id": 3, "name": "Lámpara", "price": 35, "categoryId": 2 },
  { "id": 4, "name": "Monitor", "price": 299, "categoryId": 1 }
]
```

**Paso 1: Usuario escribe "lap" en búsqueda**

- FilterComponents emite: `{ search: "lap", type: "" }`
- ProductTable actualiza: `filterText = "lap"`, `filterType = null`
- Pipe filtra:
  - "Laptop" contiene "lap" ✅ → Incluye
  - "Mouse" no contiene "lap" ❌ → Excluye
  - "Lámpara" contiene "lap" ✅ → Incluye
  - "Monitor" no contiene "lap" ❌ → Excluye
- **Resultado:** 2 filas (Laptop, Lámpara)

**Paso 2: Usuario selecciona categoría 1 sin cambiar la búsqueda**

- FilterComponents emite: `{ search: "lap", type: "1" }`
- ProductTable actualiza: `filterText = "lap"`, `filterType = 1`
- Pipe filtra: (búsqueda AND categoría)
  - "Laptop" contiene "lap" AND categoryId=1 ✅ → Incluye
  - "Lámpara" contiene "lap" BUT categoryId=2 ❌ → Excluye
- **Resultado:** 1 fila (Laptop)

**Paso 3: Usuario hace click en "Reset"**

- FilterComponents emite: `{ search: "", type: "" }`
- ProductTable actualiza: `filterText = ""`, `filterType = null`
- Pipe filtra: (sin filtros)
  - Retorna todos los productos
- **Resultado:** 4 filas (todos los productos)

---

## ✨ Conceptos Clave Aprendidos

| Concepto                   | Descripción                                                     |
| -------------------------- | --------------------------------------------------------------- |
| **@Pipe**                  | Decorador para crear transformadores de datos reutilizables     |
| **PipeTransform**          | Interfaz que obliga a implementar el método `transform()`       |
| **Pipe Parameters**        | Se pasan con `:` en el template: `\| miPipe: param1 : param2`   |
| **Two-Way Binding**        | `[(ngModel)]` vincula automáticamente entrada y salida de datos |
| **@Output & EventEmitter** | Sistema para que componentes hijos comuniquen datos a padres    |
| **Property Binding**       | `[propiedad]="valor"` asigna valores a propiedades              |
| **Event Binding**          | `(evento)="metodo()"` escucha eventos                           |
| **$event**                 | Accede al datos emitido por un evento                           |
| **Null Coalescing (??)**   | `a ?? b` usa `b` si `a` es null/undefined                       |

---

## 🎯 Conclusión

El sistema de filtrado demuestra cómo Angular permite crear funcionalidades complejas de forma modular:

- El **pipe** encapsula la lógica pura de filtrado, reutilizable en cualquier lugar
- El **componente de filtro** proporciona una interfaz amigable para el usuario
- La **integración** en ProductTable es simple y limpia: solo añadir el pipe al ngFor
- Todo funciona en **tiempo real** gracias a la detección automática de cambios de Angular

Este patrón es altamente escalable: podrías añadir más criterios de filtro simplemente extendiendo el pipe y el componente sin tocar la lógica principal de ProductTable.
