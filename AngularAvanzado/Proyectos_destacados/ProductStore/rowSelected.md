# 📚 Tutorial: Directiva y Componente RowSelected

## 🎯 Introducción

El sistema **RowSelected** es un patrón elegante en Angular que combina una **directiva** y un **componente** para manejar la selección de filas en una tabla. La directiva detecta clicks y cambios de estado visuales en las filas, mientras que el componente muestra los detalles del producto seleccionado. Esta implementación demuestra cómo Angular permite crear interacciones ricas y reutilizables.

### 🔍 ¿Qué es exactamente RowSelected?

Es un sistema de dos partes que permite que cuando hagas click en una fila de la tabla de productos, esa fila se destaque visualmente (cambia de color a amarillo warning) y se muestre un panel lateral con los detalles completos del producto seleccionado. El cursor cambia a puntero cuando pasas el ratón sobre una fila para indicar que es interactiva.

---

## 📑 Índice

1. [La Directiva RowSelected](#directiva)
2. [El Componente RowSelected](#componente)
3. [Implementación en ProductTable](#implementacion)
4. [Cómo funciona todo junto](#flujo)

---

## 🎨 <a id="directiva"></a>1. La Directiva RowSelected

### ¿Qué es una Directiva?

Una **directiva** en Angular es una clase que añade comportamiento a un elemento del DOM. A diferencia de los componentes, las directivas no tienen template propio, sino que modifican o extienden el comportamiento de elementos existentes.

### Código de la Directiva

```typescript
import { Directive, EventEmitter, HostBinding, HostListener, Input, Output } from '@angular/core';
import { Product } from '../model/product.model';

@Directive({
  selector: '[appRowSelected]',
})
export class RowSelected {
  @Input('appRowSelected') productData: any;
  @Output() selected = new EventEmitter<Product>();

  @HostBinding('style.cursor') cursor = 'pointer';
  @HostBinding('class.table-warning') isHovered = false;

  @HostListener('mouseenter') onMouseEnter() {
    this.isHovered = true;
  }

  @HostListener('mouseleave') onMouseLeave() {
    this.isHovered = false;
  }
  @HostListener('click') onClick() {
    console.log('Fila seleccionada a través de la directiva');
    this.selected.emit(this.productData);
  }

  constructor() {}
}
```

### 📖 Explicación Detallada de la Directiva

#### 1. **El Selector**

```typescript
@Directive({
  selector: '[appRowSelected]',
})
```

El selector `[appRowSelected]` significa que esta directiva se aplica a cualquier elemento HTML que tenga el atributo `appRowSelected`. Por ejemplo: `<tr [appRowSelected]="product">`.

Los corchetes `[]` indican que es un **atributo** (no un elemento ni una clase), lo que permite una sintaxis declarativa.

#### 2. **Input - Recibir Datos**

```typescript
@Input('appRowSelected') productData: any;
```

Este `@Input` recibe el producto que se va a mostrar en la fila. El nombre `'appRowSelected'` permite usarlo así:

```html
<tr [appRowSelected]="product"></tr>
```

#### 3. **Output - Emitir Eventos**

```typescript
@Output() selected = new EventEmitter<Product>();
```

Este `@Output` emite un evento cuando se hace click en la fila. El componente padre puede escucharlo:

```html
(selected)="onRowSelected($event)"
```

#### 4. **HostBinding - Modificar el DOM**

```typescript
@HostBinding('style.cursor') cursor = 'pointer';
@HostBinding('class.table-warning') isHovered = false;
```

**`@HostBinding`** vincula propiedades de TypeScript directamente a propiedades del elemento DOM:

- **`style.cursor`**: Cambia el cursor a puntero cuando pasas el ratón
- **`class.table-warning`**: Añade/elimina la clase CSS `table-warning` (color amarillo de Bootstrap) cuando se detecta mouseenter/mouseleave

#### 5. **HostListener - Escuchar Eventos**

```typescript
@HostListener('mouseenter') onMouseEnter() {
  this.isHovered = true;
}

@HostListener('mouseleave') onMouseLeave() {
  this.isHovered = false;
}

@HostListener('click') onClick() {
  console.log('Fila seleccionada a través de la directiva');
  this.selected.emit(this.productData);
}
```

**`@HostListener`** escucha eventos del elemento DOM anfitrión:

- **`mouseenter`**: Se dispara cuando el ratón entra en la fila → `isHovered = true` → la clase `table-warning` se aplica
- **`mouseleave`**: Se dispara cuando el ratón sale de la fila → `isHovered = false` → se elimina la clase
- **`click`**: Se dispara cuando se hace click → emite el producto seleccionado

### 🔄 Flujo de la Directiva

1. Usuario pasa ratón sobre una fila `<tr>`
2. Se dispara `mouseenter` → `isHovered = true`
3. `@HostBinding` detecta el cambio → aplica clase `table-warning`
4. La fila se vuelve **amarilla**
5. Usuario mueve ratón fuera → `mouseleave` → `isHovered = false` → clase se elimina
6. Usuario hace click sobre la fila → `click` → `selected.emit(productData)`
7. El evento sube al componente padre

---

## 🎨 <a id="componente"></a>2. El Componente RowSelected

### ¿Qué es un Componente?

Un **componente** es un bloque reutilizable de la interfaz que consiste en una clase TypeScript, un template HTML y estilos CSS. A diferencia de la directiva, el componente **sí tiene su propio template**.

### Código del Componente

```typescript
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Product } from '../../model/product.model';
import { CommonModule } from '@angular/common';
import { Model } from '../../model/repository.model';

@Component({
  selector: 'app-row-selected',
  imports: [CommonModule],
  templateUrl: './row-selected.html',
  styleUrl: './row-selected.css',
})
export class RowSelectedComponent {
  constructor(public model: Model) {}

  @Input() product: Product | null = null;
  @Output() close = new EventEmitter<void>();

  onClose() {
    this.close.emit();
  }

  getCategoryName(categoryId: number): string {
    return this.model.getCategoryName(categoryId);
  }
}
```

### 📖 Explicación Detallada del Componente

#### 1. **El Decorador @Component**

```typescript
@Component({
  selector: 'app-row-selected',
  imports: [CommonModule],
  templateUrl: './row-selected.html',
  styleUrl: './row-selected.css',
})
```

- **`selector`**: Define cómo usar el componente en el HTML: `<app-row-selected></app-row-selected>`
- **`imports`**: Especifica los módulos que el componente necesita (aquí solo `CommonModule` para directivas como `*ngIf`)
- **`templateUrl`**: Apunta al archivo HTML del componente
- **`styleUrl`**: Apunta al archivo CSS específico del componente

#### 2. **Input - Recibir el Producto Seleccionado**

```typescript
@Input() product: Product | null = null;
```

Recibe el producto desde el componente padre (`ProductTable`). Por defecto es `null` (sin producto seleccionado).

#### 3. **Output - Evento para Cerrar**

```typescript
@Output() close = new EventEmitter<void>();
```

Emite un evento cuando se cierra el panel de detalles. El componente padre escucha:

```html
(close)="selectedProduct = null"
```

#### 4. **Método para Obtener el Nombre de la Categoría**

```typescript
getCategoryName(categoryId: number): string {
  return this.model.getCategoryName(categoryId);
}
```

Traduce un `categoryId` (número) al nombre de la categoría usando el modelo de datos. Por ejemplo: `1` → `"Electrónica"`.

### Template HTML del Componente

```html
<div *ngIf="product" class="product-details">
  <h3>{{ product.name }}</h3>
  <p><strong>ID:</strong> {{ product.id }}</p>
  <p><strong>Precio:</strong> {{ product.price | currency }}</p>
  <p><strong>Stock:</strong> {{ product.stock }}</p>
  <p><strong>Categoría:</strong> {{ getCategoryName(product.categoryId) }}</p>
  <button (click)="onClose()">Cerrar</button>
</div>
```

**Explicación del template:**

- **`*ngIf="product"`**: Solo muestra el panel si hay un producto seleccionado (no es `null`)
- **`{{ product.name }}`**: Interpolación - muestra el nombre del producto
- **`{{ product.price | currency }}`**: El pipe `currency` formatea el precio (ej: "$19.99")
- **`getCategoryName(product.categoryId)`**: Llama al método del componente para obtener el nombre de la categoría
- **`(click)="onClose()"`**: Al hacer click en "Cerrar", emite el evento `close`

---

## 🔌 <a id="implementacion"></a>3. Implementación en ProductTable

### El Componente ProductTable

```typescript
import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { Model } from '../../model/repository.model';
import { Router, RouterModule } from '@angular/router';
import { Product } from '../../model/product.model';
import { RowSelectedComponent } from '../row-selected/row-selected';
import { RowSelected } from '../../directives/row-selected';

@Component({
  selector: 'app-product-table',
  imports: [CommonModule, RowSelectedComponent, RouterModule, RowSelected],
  templateUrl: './product-table.html',
  styleUrl: './product-table.css',
})
export class ProductTable {
  selectedProduct: Product | null = null;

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

  onRowSelected(product: Product) {
    this.selectedProduct = product;
  }
}
```

### 📖 Explicación del Componente ProductTable

#### 1. **Imports Necesarios**

```typescript
import { RowSelectedComponent } from '../row-selected/row-selected';
import { RowSelected } from '../../directives/row-selected';
```

Importa tanto el **componente** como la **directiva** para usarlos en la tabla.

#### 2. **Declaración en `imports`**

```typescript
imports: [CommonModule, RowSelectedComponent, RouterModule, RowSelected],
```

Todos los componentes y directivas personalizadas deben declararse en el array `imports`.

#### 3. **Propiedad para Almacenar la Selección**

```typescript
selectedProduct: Product | null = null;
```

Almacena el producto actualmente seleccionado. Es `null` cuando no hay ninguno seleccionado.

#### 4. **Método que Maneja la Selección**

```typescript
onRowSelected(product: Product) {
  this.selectedProduct = product;
}
```

Este método se llama cuando la directiva emite el evento `selected`. Recibe el producto clickeado y lo guarda en `selectedProduct`.

### Template HTML del ProductTable

```html
<div class="container mt-4">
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
        *ngFor="let product of getProducts()"
        [appRowSelected]="product"
        (selected)="onRowSelected($event)"
      >
        <td>{{ product.id }}</td>
        <td>{{ product.name }}</td>
        <td>{{ product.price | currency }}</td>
        <td>{{ product.stock }}</td>
        <td>{{ product.categoryId }}</td>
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

#### 1. **Aplicar la Directiva a Cada Fila**

```html
<tr
  *ngFor="let product of getProducts()"
  [appRowSelected]="product"
  (selected)="onRowSelected($event)"
></tr>
```

- **`*ngFor="let product of getProducts()"`**: Crea una fila `<tr>` por cada producto
- **`[appRowSelected]="product"`**: Aplica la directiva `RowSelected` a la fila, pasando el producto
- **`(selected)="onRowSelected($event)"`**: Escucha el evento `selected` de la directiva y llama a `onRowSelected`

#### 2. **Mostrar los Datos del Producto**

```html
<td>{{ product.id }}</td>
<td>{{ product.name }}</td>
<td>{{ product.price | currency }}</td>
<td>{{ product.stock }}</td>
<td>{{ product.categoryId }}</td>
```

Simple interpolación de datos usando `{{ }}`.

#### 3. **Botones de Acción**

```html
<button class="btn btn-primary" (click)="editProduct(product.id ?? 0)">Editar</button>
<button class="btn btn-danger" (click)="deleteProduct(product.id ?? 0)">Eliminar</button>
```

- **`(click)="editProduct(product.id ?? 0)"`**: Al hacer click, navega a la página de edición
- El operador `??` (null coalescing) usa `0` si `id` es `null` o `undefined`

#### 4. **Componente de Detalles**

```html
<app-row-selected [product]="selectedProduct" (close)="selectedProduct = null"></app-row-selected>
```

- **`[product]="selectedProduct"`**: Pasa el producto seleccionado al componente
- **`(close)="selectedProduct = null"`**: Cuando se cierra, limpia la selección

---

## 🔄 <a id="flujo"></a>4. Cómo Funciona Todo Junto

### Flujo Completo de Interacción

```
┌─────────────────────────────────────────────────────────────┐
│ 1. Usuario pasa ratón sobre una fila                        │
└─────────────┬───────────────────────────────────────────────┘
              │
              ▼
┌─────────────────────────────────────────────────────────────┐
│ 2. @HostListener('mouseenter') en la directiva              │
│    → isHovered = true                                       │
└─────────────┬───────────────────────────────────────────────┘
              │
              ▼
┌─────────────────────────────────────────────────────────────┐
│ 3. @HostBinding('class.table-warning') aplica clase        │
│    → Fila se vuelve AMARILLA                               │
└─────────────┬───────────────────────────────────────────────┘
              │
              ▼
┌─────────────────────────────────────────────────────────────┐
│ 4. Usuario hace CLICK en la fila                            │
└─────────────┬───────────────────────────────────────────────┘
              │
              ▼
┌─────────────────────────────────────────────────────────────┐
│ 5. @HostListener('click') en la directiva                   │
│    → selected.emit(this.productData)                        │
└─────────────┬───────────────────────────────────────────────┘
              │
              ▼
┌─────────────────────────────────────────────────────────────┐
│ 6. Evento 'selected' llega al template de ProductTable      │
│    → onRowSelected($event) se ejecuta                       │
└─────────────┬───────────────────────────────────────────────┘
              │
              ▼
┌─────────────────────────────────────────────────────────────┐
│ 7. selectedProduct se actualiza con el producto             │
└─────────────┬───────────────────────────────────────────────┘
              │
              ▼
┌─────────────────────────────────────────────────────────────┐
│ 8. [product]="selectedProduct" en RowSelectedComponent      │
│    se actualiza automáticamente (data binding)              │
└─────────────┬───────────────────────────────────────────────┘
              │
              ▼
┌─────────────────────────────────────────────────────────────┐
│ 9. *ngIf="product" detecta que hay un producto              │
│    → Panel de detalles se muestra                           │
└─────────────────────────────────────────────────────────────┘
```

### Ejemplo Práctico

Imagina que la tabla tiene este producto:

```json
{
  "id": 1,
  "name": "Laptop",
  "price": 999.99,
  "stock": 5,
  "categoryId": 2
}
```

**Paso 1: Usuario pasa ratón sobre la fila**

- La directiva detecta `mouseenter`
- La fila se vuelve amarilla
- El cursor cambia a puntero

**Paso 2: Usuario hace click**

- La directiva emite el evento con el producto
- ProductTable recibe el evento en `onRowSelected()`
- `selectedProduct = { id: 1, name: "Laptop", ... }`
- El componente `RowSelectedComponent` recibe el producto por `@Input`
- El template muestra:
  ```
  Laptop
  ID: 1
  Precio: $999.99
  Stock: 5
  Categoría: [nombre de categoría con ID 2]
  ```

**Paso 3: Usuario hace click en "Cerrar"**

- El componente emite el evento `close`
- ProductTable ejecuta `selectedProduct = null`
- El panel desaparece

---

## ✨ Conceptos Clave Aprendidos

| Concepto             | Descripción                                               |
| -------------------- | --------------------------------------------------------- |
| **@Directive**       | Clase que modifica el comportamiento de elementos del DOM |
| **@HostBinding**     | Vincula propiedades TypeScript a propiedades del DOM      |
| **@HostListener**    | Escucha eventos del elemento DOM                          |
| **@Input**           | Recibe datos desde componentes padres                     |
| **@Output**          | Emite eventos hacia componentes padres                    |
| **@Component**       | Define un bloque reutilizable con template y estilos      |
| **Data Binding**     | Vinculación automática entre TypeScript y HTML            |
| **Event Binding**    | Sintaxis `(evento)="metodo()"` para escuchar eventos      |
| **Property Binding** | Sintaxis `[propiedad]="valor"` para asignar valores       |

---

## 🎯 Conclusión

El patrón **RowSelected** demuestra cómo Angular permite crear interacciones complejas de forma elegante:

- La **directiva** maneja la lógica de selección visual e interacción del usuario
- El **componente** muestra los detalles del elemento seleccionado
- El **componente padre** (ProductTable) orquesta toda la comunicación

Esta arquitectura es **reutilizable**, **mantenible** y sigue los principios de separación de responsabilidades de Angular.
