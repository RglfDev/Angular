# 📋 Eventos y Movimiento de Datos en Angular

## 🎯 ¿Para qué sirve este documento?

Este documento explica de forma detallada **cómo funcionan los eventos en Angular** y el **movimiento de datos desde el HTML hacia el componente TypeScript**. Aprenderás a capturar interacciones del usuario (clics, hover, inputs, etc.) y cómo procesar esa información en la lógica de tu aplicación.

**Conceptos clave que veremos:**
- Eventos del DOM (click, mouseover, input, etc.)
- Cómo pasar datos desde el HTML al TypeScript mediante eventos
- Variables de referencia y acceso a propiedades del DOM
- Event binding con paréntesis `()`

---

## 📄 Código Completo de los Ficheros

### **product.ts**
```typescript
import { ApplicationRef, Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Product } from '../data/product.model';
import { FormsModule, NgForm, NgModel } from '@angular/forms';
import { Model } from '../repository/repositorymodel';
 
@Component({
  selector: 'app-product',
  imports: [CommonModule, FormsModule],
  standalone: true,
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
 
  getSelected(product: Product): boolean {
    return product.name === this.selectedProduct;
  }
 
  newProduct: Product = new Product();
 
  get jsonProduct() {
    return JSON.stringify(this.newProduct);
  }
 
  addProduct(p: Product) {
    console.log("New product: " + this.jsonProduct);
    this.newProduct = new Product();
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
}
```

### **product.html**
```html
<div class="text-dark m-2">
  <div class="bg-info text-white mb-2 p-2">
    Model Data: {{jsonProduct}}
  </div>
 
  <form novalidate #form="ngForm" (ngSubmit)="submitForm(form)">
    <div class="form-group">
      <label>Product Name</label>
      <input class="form-control"
             name="name"
             [(ngModel)]="newProduct.name" />
    </div>
 
    <div class="form-group">
      <label>Category</label>
      <input class="form-control"
             name="category"
             [(ngModel)]="newProduct.category" />
    </div>
 
    <div class="form-group">
      <label>Price</label>
      <input class="form-control"
             name="price"
             [(ngModel)]="newProduct.price" />
    </div>
 
    <button class="btn btn-primary" type="submit">
      Create
    </button>
  </form>   
</div>
 
<div class="text-white m-2">
  <div class="bg-info">
    Selected Product: {{selectedProduct ?? '(None)'}}
  </div>
 
  <table class="table table-sm table-bordered mt-1 text-dark">
    <tr>
      <th>-/-</th>
      <th>Name</th>
      <th>Category</th>
      <th>Price</th>
    </tr>
    <tr *ngFor="let item of getProducts(); let i=index;">
      <td (mouseover)="selectedProduct=item.name" 
          [class.bg-info]="getSelected(item)">{{i+1}}</td>
      <td [class.bg-info]="getSelected(item)">{{item.name}}</td>
      <td [class.bg-info]="getSelected(item)">{{item.category}}</td>
      <td [class.bg-info]="getSelected(item)">$ {{item.price}}</td>
    </tr>
  </table>
</div>
```

---

## 🔄 Conceptos Fundamentales

### **REGLA DE ORO: Dirección del Flujo de Datos**

```
🔷 CORCHETES []  →  TypeScript → HTML  (Property Binding)
🔶 PARÉNTESIS () →  HTML → TypeScript  (Event Binding)
🍌 BANANA BOX [()] → Bidireccional (Two-Way Binding)
```

**En este documento nos centramos en los PARÉNTESIS () - Event Binding**

---

## 🖱️ 1. Evento MouseOver - Capturando el Hover

### 📌 Explicación
El evento `(mouseover)` se ejecuta cuando el usuario pasa el ratón por encima de un elemento. Es perfecto para capturar qué elemento está seleccionando el usuario sin necesidad de hacer clic.

### 💻 Código en TypeScript
Primero definimos una variable para almacenar el producto seleccionado:

```typescript
export class ProductComponent {
  selectedProduct: string | undefined;
}
```

**¿Por qué `string | undefined`?**
- Al inicio, no hay ningún producto seleccionado, por lo que la variable es `undefined`
- Cuando el usuario pasa el ratón, guardamos el nombre (un `string`)

### 💻 Código en HTML
```html
<tr *ngFor="let item of getProducts(); let i=index;">
  <td (mouseover)="selectedProduct=item.name">{{i+1}}</td>
  <td>{{item.name}}</td>
  <td>{{item.category}}</td>
  <td>$ {{item.price}}</td>
</tr>
```

**¿Qué está pasando aquí?**
1. `(mouseover)` → Escucha el evento de pasar el ratón
2. `selectedProduct=item.name` → Cuando se dispara el evento, asigna el nombre del producto actual a la variable
3. Los datos fluyen desde el HTML (evento del usuario) hacia TypeScript (variable)

### 📊 Mostrar el Producto Seleccionado
```html
<div class="bg-info">
  Selected Product: {{selectedProduct ?? '(None)'}}
</div>
```

El operador `??` (nullish coalescing) muestra `'(None)'` si `selectedProduct` es `undefined` o `null`.

---

## 🎨 2. Aplicar Estilos Dinámicos según el Producto Seleccionado

### 📌 Explicación
Podemos aplicar clases CSS dinámicamente para resaltar visualmente el elemento seleccionado.

### 💻 Código en TypeScript
Creamos un método que comprueba si un producto está seleccionado:

```typescript
getSelected(product: Product): boolean {
  return product.name === this.selectedProduct;
}
```

Este método devuelve `true` si el nombre del producto coincide con `selectedProduct`.

### 💻 Código en HTML
```html
<tr *ngFor="let item of getProducts(); let i=index;">
  <td (mouseover)="selectedProduct=item.name" 
      [class.bg-info]="getSelected(item)">{{i+1}}</td>
  <td [class.bg-info]="getSelected(item)">{{item.name}}</td>
  <td [class.bg-info]="getSelected(item)">{{item.category}}</td>
  <td [class.bg-info]="getSelected(item)">$ {{item.price}}</td>
</tr>
```

**¿Qué hace `[class.bg-info]`?**
- Es un **Property Binding** (corchetes = TS → HTML)
- Añade la clase `bg-info` **solo si** `getSelected(item)` devuelve `true`
- Resultado: la fila se ilumina cuando pasas el ratón por encima

### 🔄 Flujo Completo
1. Usuario pasa el ratón → `(mouseover)` se dispara
2. `selectedProduct` se actualiza con el nombre del producto
3. Angular detecta el cambio y re-evalúa `[class.bg-info]`
4. Si `getSelected()` devuelve `true`, aplica la clase
5. El estilo visual cambia automáticamente

---

## ⌨️ 3. Evento Input - Capturando Texto del Usuario

### 📌 Explicación
El evento `(input)` se dispara cada vez que el usuario escribe algo en un campo de texto. Es útil para capturar datos en tiempo real.

### 💻 Ejemplo Simple con Event Object
```html
<input type="text" 
       (input)="selectedProduct = $event.target.value" />
```

**Desglosando `$event.target.value`:**
- `$event` → Objeto del evento (proporcionado automáticamente por Angular)
- `.target` → El elemento HTML que disparó el evento (en este caso, el `<input>`)
- `.value` → El valor actual del input

### ⚠️ Problema con TypeScript
Si usas TypeScript estricto, esto puede dar error porque `$event.target` es de tipo `EventTarget`, que no tiene la propiedad `.value`.

### ✅ Solución: Casting a HTMLInputElement
```html
<input type="text" 
       (input)="selectedProduct = ($event.target as HTMLInputElement).value" />
```

Ahora TypeScript sabe que estamos trabajando con un input y permite acceder a `.value`.

### 💡 Ejemplo Completo en un Método
```typescript
// TypeScript
onInputChange(event: Event): void {
  const target = event.target as HTMLInputElement;
  this.selectedProduct = target.value;
  console.log('Texto capturado:', this.selectedProduct);
}
```

```html
<!-- HTML -->
<input type="text" (input)="onInputChange($event)" />
```

---

## 📝 4. Evento Submit - Enviando Formularios

### 📌 Explicación
El evento `(ngSubmit)` es específico de Angular y se dispara cuando se envía un formulario. Es preferible a `(submit)` porque está integrado con el sistema de formularios de Angular.

### 💻 Código en TypeScript
```typescript
submitForm(form: NgForm) {
  this.formSubmitted = true;
  if (form.valid) {
    this.addProduct(this.newProduct);
    this.newProduct = new Product();
    form.resetForm();
    this.formSubmitted = false;
  }
}

addProduct(p: Product) {
  console.log("New product: " + this.jsonProduct);
  this.newProduct = new Product();
}
```

### 💻 Código en HTML
```html
<form novalidate #form="ngForm" (ngSubmit)="submitForm(form)">
  <div class="form-group">
    <label>Product Name</label>
    <input class="form-control"
           name="name"
           [(ngModel)]="newProduct.name" />
  </div>

  <button class="btn btn-primary" type="submit">
    Create
  </button>
</form>
```

**¿Qué está pasando?**
1. `#form="ngForm"` → Crea una variable de referencia al formulario
2. `(ngSubmit)="submitForm(form)"` → Cuando se envía, llama al método y pasa el formulario
3. El método recibe el formulario completo con todos sus datos y estado
4. Podemos validar, procesar y reiniciar el formulario desde TypeScript

---

## 🎯 5. Otros Eventos Comunes

### 🖱️ Click
```html
<button (click)="deleteProduct(item.id)">Eliminar</button>
```

```typescript
deleteProduct(id: number) {
  console.log('Eliminando producto:', id);
  // Lógica para eliminar
}
```

### ⌨️ Keyup / Keydown
```html
<input (keyup.enter)="search()" 
       [(ngModel)]="searchTerm" 
       placeholder="Buscar..." />
```

```typescript
search() {
  console.log('Buscando:', this.searchTerm);
}
```

El modificador `.enter` hace que el evento solo se dispare al pulsar Enter.

### 🔄 Change
```html
<select (change)="onCategoryChange($event)">
  <option value="sports">Deportes</option>
  <option value="tech">Tecnología</option>
</select>
```

```typescript
onCategoryChange(event: Event) {
  const select = event.target as HTMLSelectElement;
  console.log('Categoría seleccionada:', select.value);
}
```

### 🖱️ MouseEnter / MouseLeave
```html
<div (mouseenter)="showDetails(item)" 
     (mouseleave)="hideDetails()">
  Pasa el ratón aquí
</div>
```

```typescript
showDetails(item: Product) {
  console.log('Mostrando detalles de:', item.name);
}

hideDetails() {
  console.log('Ocultando detalles');
}
```

---

## 📊 Resumen Visual

### Flujo de Datos en Eventos

```
┌─────────────────────────────────────────────────────┐
│                    HTML (Vista)                     │
│                                                     │
│  <td (mouseover)="selectedProduct=item.name">      │
│       ▲                                             │
│       │ Usuario interactúa (evento)                │
│       │                                             │
└───────┼─────────────────────────────────────────────┘
        │
        │ Evento se dispara
        │
        ▼
┌─────────────────────────────────────────────────────┐
│              TypeScript (Lógica)                    │
│                                                     │
│  selectedProduct: string | undefined;               │
│                                                     │
│  Se actualiza la variable                          │
└─────────────────────────────────────────────────────┘
```

### Sintaxis de Eventos

| Sintaxis | Dirección | Uso |
|----------|-----------|-----|
| `(evento)` | HTML → TS | Capturar acciones del usuario |
| `[propiedad]` | TS → HTML | Actualizar la vista |
| `[(ngModel)]` | TS ↔ HTML | Sincronización bidireccional |

---

## ✨ Mejores Prácticas

1. **Usa métodos en lugar de lógica inline** cuando la operación sea compleja:
   ```html
   <!-- ❌ Evitar -->
   <button (click)="selectedProduct = item.name; console.log(item)">Click</button>
   
   <!-- ✅ Mejor -->
   <button (click)="handleProductClick(item)">Click</button>
   ```

2. **Tipado correcto en TypeScript:**
   ```typescript
   onInputChange(event: Event): void {
     const target = event.target as HTMLInputElement;
     // Ahora TypeScript sabe que 'target' es un input
   }
   ```

3. **Usa el operador nullish coalescing (`??`)** para valores por defecto:
   ```html
   {{selectedProduct ?? 'Ninguno seleccionado'}}
   ```

4. **Aprovecha los modificadores de eventos:**
   ```html
   <input (keyup.enter)="search()">  <!-- Solo en Enter -->
   <button (click)="save($event.preventDefault())">  <!-- Prevenir default -->
   ```

---

## 🎓 Conclusión

Los eventos son la forma principal de capturar las interacciones del usuario en Angular. Recuerda:

- **Paréntesis `()`** para eventos: HTML → TypeScript
- `$event` te da acceso al objeto del evento nativo
- Combina eventos con Property Binding para crear interfaces reactivas
- Los métodos en TypeScript procesan la información capturada

**¡Ahora puedes crear aplicaciones interactivas capturando y procesando eventos del usuario!** 🚀
