# 📚 Guía Completa: Directivas en Angular

> **Nivel**: Principiante | **Propósito**: Entender cómo funcionan las directivas de atributo y de dos vías en Angular

---

## 🎯 ¿Qué vas a aprender?

En este documento aprenderás cómo:
1. **Crear directivas de atributo** que modifican la apariencia de elementos HTML
2. **Pasar datos a las directivas** usando `@Input` y `@Output`
3. **Escuchar eventos** con `@HostListener` y `@HostBinding`
4. **Crear directivas de dos vías** que sincronizen datos entre el HTML y el componente
5. **Implementar ciclos de vida** como `ngOnInit` y `ngOnChanges`

---

## 🚀 Paso 1: El Proyecto Base

Tu proyecto es una **aplicación de gestión de productos** que consta de:

```
📦 Angular Project
 ├── 📁 src/
 │   ├── 📁 directives/           ← Aquí crearemos nuestras directivas
 │   │   ├── attr.directive.ts    ← Directiva de atributo
 │   │   └── twoway.directive.ts  ← Directiva de dos vías
 │   ├── 📁 product/              ← Componente principal
 │   │   ├── product.ts
 │   │   ├── product.html
 │   │   └── product.css
 │   ├── 📁 data/                 ← Modelos de datos
 │   │   └── product.model.ts
 │   └── main.ts                  ← Punto de entrada
```

**¿Qué hace este proyecto?**
- Muestra una tabla de productos existentes
- Permite crear nuevos productos mediante un formulario
- Usa directivas personalizadas para mejorar la presentación
- Implementa validación de formularios

---

## 📋 Modelo de Datos: Product

Primero, necesitamos entender la clase `Product` que representa cada producto:

### 📄 Archivo: `src/data/product.model.ts`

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
- Esta es una **clase simple** que define la estructura de un producto
- Tiene 4 propiedades: `id`, `name`, `category` y `price`
- El `?` significa que son **opcionales** (pueden no tener valor)
- Se usa el **constructor** para inicializar los valores

**Ejemplo de uso:**
```typescript
const producto1 = new Product();
const producto2 = new Product(1, "Nike Shoes", "Shoes", 89.99);
```

---

## 🎨 DIRECTIVA 1: Directiva de Atributo (`pa-attr`)

### ¿Qué es una directiva de atributo?

Una **directiva de atributo** es un decorador que modifica la apariencia de un elemento HTML. Funciona aplicando clases CSS, estilos, o escuchando eventos en elementos específicos.

**Flujo conceptual:**

```
┌─────────────────┐
│   HTML Element  │
│  <td pa-attr>   │
└────────┬────────┘
         │
         ├─→ Directiva detecta [pa-attr]
         │
         ├─→ Aplica clases CSS
         │
         └─→ Elemento se modifica visualmente
```

---

### 📄 Archivo Completo: `src/directives/attr.directive.ts`

```typescript
import { 
  Attribute, 
  Directive, 
  ElementRef, 
  EventEmitter, 
  HostBinding, 
  HostListener, 
  Input, 
  Output, 
  SimpleChange 
} from '@angular/core';
import { Product } from '../data/product.model';

@Directive({
  selector: '[pa-attr]', // Selector que detecta <elemento pa-attr>
  standalone: true       // Puede usarse sin NgModule
})
export class PaAttrDirective {

  // 🔹 Construcción de la directiva
  constructor(private element: ElementRef) {
    // En el constructor podemos acceder al elemento HTML nativo
    // element.nativeElement nos da acceso directo al DOM
  }

  // 🔹 Recibir datos del componente padre
  @Input("pa-product")
  product: Product = new Product();

  @Input("pa-attr")
  @HostBinding('class')  // Vincula directamente a la propiedad 'class' del elemento
  bgClass: string | null = null;

  // 🔹 Enviar eventos personalizados al componente padre
  @Output("pa-category")
  click = new EventEmitter<string>();

  // 🔹 Ciclo de vida: Cuando la directiva se inicializa
  ngOnInit() {
    this.element.nativeElement.classList.add(this.bgClass || 'bg-primary');
  }

  // 🔹 Escuchar clics en el elemento
  @HostListener('click')
  triggerCustomEvent() {
    if (this.product != null) {
      this.click.emit(this.product.category);
    }
  }
}
```

---

### 📖 Explicación Bloque por Bloque

#### **Bloque 1: Importaciones**

```typescript
import { 
  Directive,        // Decorador que define una directiva
  ElementRef,       // Acceso al elemento HTML nativo
  HostBinding,      // Vincular propiedades del host
  HostListener,     // Escuchar eventos del host
  Input,            // Recibir datos
  Output,           // Enviar eventos
  EventEmitter      // Crear eventos personalizados
} from '@angular/core';
import { Product } from '../data/product.model';
```

**¿Qué hace cada uno?**
- `@Directive`: Marca la clase como una directiva
- `ElementRef`: Te da acceso al elemento HTML que usa la directiva
- `Input/Output`: Para comunicación bidireccional
- `HostListener/HostBinding`: Para manejar eventos y propiedades

---

#### **Bloque 2: Declaración de la Directiva**

```typescript
@Directive({
  selector: '[pa-attr]',  // Busca: <elemento pa-attr>
  standalone: true        // No necesita módulo
})
export class PaAttrDirective {
  // ...
}
```

**¿Qué significa?**
- El **selector** `[pa-attr]` es como un "buscador" que activa la directiva
- Se escribe con `[]` porque es un **atributo HTML**
- `standalone: true` permite usarla en componentes modernos sin NgModule

**Ejemplo de uso:**
```html
<!-- La directiva se activa aquí ↓ -->
<td pa-attr>Contenido</td>
<div pa-attr>Otro elemento</div>
```

---

#### **Bloque 3: Constructor**

```typescript
constructor(private element: ElementRef) {
  // element.nativeElement nos da acceso directo al DOM
}
```

**¿Qué hace?**
- Accede al **elemento HTML** que usa la directiva
- `private element` = propiedad privada de la clase
- `nativeElement` = el verdadero elemento del DOM

**Ejemplo:**
```typescript
// Acceder al elemento HTML
const htmlElement = this.element.nativeElement;
// Modificarlo directamente
htmlElement.style.color = 'red';
htmlElement.classList.add('my-class');
```

---

#### **Bloque 4: @Input - Recibir Datos**

```typescript
@Input("pa-product")
product: Product = new Product();

@Input("pa-attr")
@HostBinding('class')
bgClass: string | null = null;
```

**¿Qué es @Input?**
- Es un **canal de entrada** de datos desde el componente padre
- El nombre entre comillas es el **nombre del atributo HTML**
- Permiten pasar valores desde el template

**Explicación de cada Input:**

| Input | Nombre HTML | Tipo | Propósito |
|-------|-------------|------|-----------|
| `product` | `pa-product` | Product | Recibir el producto completo |
| `bgClass` | `pa-attr` | string\|null | Recibir la clase CSS a aplicar |

**¿Qué es @HostBinding?**
- Vincula una propiedad de la directiva con una propiedad del elemento host
- `@HostBinding('class')` = la propiedad `bgClass` controla la clase del elemento

**Ejemplo de uso en HTML:**
```html
<!-- Pasar un producto y una clase CSS -->
<td [pa-product]="item" 
    [pa-attr]="'table-danger'">
    {{item.name}}
</td>

<!-- O con lógica condicional -->
<td [pa-attr]="item.price > 100 ? 'table-warning' : 'table-success'">
    ${{item.price}}
</td>
```

---

#### **Bloque 5: @Output - Enviar Eventos**

```typescript
@Output("pa-category")
click = new EventEmitter<string>();
```

**¿Qué es @Output?**
- Es un **canal de salida** para enviar eventos al componente padre
- `EventEmitter<string>` significa que enviará un valor de tipo `string`
- Se usa con `()` en el template para capturar eventos

**Ejemplo de uso en HTML:**
```html
<!-- Escuchar el evento personalizado -->
<td (pa-category)="onCategorySelected($event)">
    {{item.category}}
</td>
```

En el componente padre:
```typescript
onCategorySelected(category: string) {
  console.log('Categoría seleccionada:', category);
}
```

---

#### **Bloque 6: ngOnInit - Ciclo de Vida**

```typescript
ngOnInit() {
  this.element.nativeElement.classList.add(this.bgClass || 'bg-primary');
}
```

**¿Qué es ngOnInit?**
- Es un **método del ciclo de vida** que se ejecuta cuando la directiva se inicializa
- Se ejecuta **una sola vez** al cargar
- Es el lugar perfecto para configuraciones iniciales

**¿Qué hace este código?**
1. Accede al elemento HTML: `this.element.nativeElement`
2. Obtiene sus clases: `.classList`
3. Agrega una clase CSS: `.add()`
4. Usa la clase del Input o una por defecto: `this.bgClass || 'bg-primary'`

**Ejemplo práctico:**
```typescript
// Si bgClass = "table-info"
// Resultado: <td class="table-info">...</td>

// Si bgClass = null
// Resultado: <td class="bg-primary">...</td>
```

---

#### **Bloque 7: @HostListener - Escuchar Eventos**

```typescript
@HostListener('click')
triggerCustomEvent() {
  if (this.product != null) {
    this.click.emit(this.product.category);
  }
}
```

**¿Qué es @HostListener?**
- Escucha eventos del **elemento HTML** que usa la directiva
- `@HostListener('click')` = escucha clics
- El método se ejecuta cada vez que el evento ocurre

**¿Qué hace este código?**
1. Escucha cuando alguien **hace clic** en el elemento
2. Verifica que `product` no sea null
3. Emite el evento `pa-category` con la categoría del producto
4. El componente padre recibe este evento

**Ejemplo de flujo:**
```
Usuario hace clic en <td>
        ↓
@HostListener detecta 'click'
        ↓
triggerCustomEvent() se ejecuta
        ↓
this.click.emit(this.product.category)
        ↓
Componente padre recibe el evento
        ↓
newProduct.category = $event (actualiza la categoría)
```

---

### 🔄 Ciclos de Vida en Directives

Existen varios métodos que Angular ejecuta automáticamente en diferentes momentos:

| Ciclo | Cuándo se ejecuta | Uso común |
|-------|-------------------|-----------|
| `ngOnInit` | Una vez al inicializar | Configuración inicial |
| `ngOnChanges` | Cuando cambia un `@Input` | Reaccionar a cambios |
| `ngDoCheck` | Con cada detección de cambios | Revisiones manuales |
| `ngOnDestroy` | Justo antes de destruirse | Limpiar recursos |

---

## 🔄 DIRECTIVA 2: Directiva de Dos Vías (`paModel`)

### ¿Qué es una directiva de dos vías?

Una **directiva de dos vías** sincroniza datos **bidireccionalmen** entre el HTML y el componente:

```
Componente (TypeScript)
     ↕
   Directiva
     ↕
   HTML (template)
```

**Flujo visual:**

```
┌─────────────────────────────────────────────────────────────┐
│                    Dos Vías de Datos                        │
├─────────────────────────────────────────────────────────────┤
│                                                              │
│  Componente (product.ts)                                   │
│  newProduct.name = "Nike"                                  │
│       │                                                    │
│       └──> Directiva sincroniza                            │
│            paModel Input recibe el valor                   │
│            fieldValue = "Nike"                             │
│                │                                           │
│                └──> HTML muestra el valor                  │
│                     <input value="Nike">                   │
│                              │                             │
│                              └──> Usuario escribe "Adidas"│
│                                   HostListener detecta     │
│                                   updateValue() emite evento
│                                        │                    │
│                                        └──> paModelChange   │
│                                             Componente      │
│                                             newProduct.name │
│                                             = "Adidas"      │
│                                                              │
└─────────────────────────────────────────────────────────────┘
```

---

### 📄 Archivo Completo: `src/directives/twoway.directive.ts`

```typescript
import { 
  Directive, 
  EventEmitter, 
  HostBinding, 
  HostListener, 
  Input, 
  Output, 
  SimpleChange 
} from '@angular/core';

@Directive({
  selector: 'input[paModel]',  // Se aplica a inputs con paModel
  exportAs: "paModel"          // Nombre para acceso en el template
})
export class PaModel {
  
  // 🔹 Rastrear la dirección del cambio
  direction: string = "none";

  // 🔹 Entrada: Recibir el valor del componente
  @Input("paModel")
  modelProperty: string | undefined = "";

  // 🔹 Propiedad vinculada al atributo 'value' del input
  @HostBinding("value")
  fieldValue: string = ""

  // 🔹 Detectar cambios en el Input
  ngOnChanges(changes: { [property: string]: SimpleChange }) {
    let change = changes['modelProperty'];
    
    // Si el componente cambió el valor
    if (change.currentValue != this.fieldValue) {
      this.fieldValue = changes["modelProperty"].currentValue || "";
      this.direction = "Model";
    }
  }

  // 🔹 Salida: Emitir cambios al componente
  @Output("paModelChange")
  update = new EventEmitter<string>();

  // 🔹 Escuchar cambios en el input
  @HostListener("input", ["$event"])
  updateValue(event: Event) {
    const input = event.target as HTMLInputElement | null;
    const newValue = input?.value ?? '';

    this.fieldValue = newValue;
    this.update.emit(newValue);
    this.direction = 'Element';
  }
}
```

---

### 📖 Explicación Bloque por Bloque

#### **Bloque 1: Importaciones**

```typescript
import { 
  Directive,
  EventEmitter,     // Para crear eventos personalizados
  HostBinding,      // Vincular a propiedades del host
  HostListener,     // Escuchar eventos del host
  Input,            // Recibir datos
  Output,           // Enviar eventos
  SimpleChange      // Tipo de cambio en @Input
} from '@angular/core';
```

**Nuevas importaciones:**
- `SimpleChange`: Proporciona info sobre cambios en `@Input`
- `EventEmitter`: Para emitir eventos personalizados

---

#### **Bloque 2: Declaración**

```typescript
@Directive({
  selector: 'input[paModel]',  // Se aplica SOLO a inputs
  exportAs: "paModel"          // Acceso por template reference
})
export class PaModel {
  // ...
}
```

**¿Qué significa?**
- `input[paModel]` = solo elementos `<input>` con atributo `paModel`
- `exportAs` = permite usar `#myInput="paModel"` en el template

**Ejemplo:**
```html
<!-- Esta directiva se activa ↓ -->
<input paModel>

<!-- Esta NO (no es input) -->
<div paModel></div>

<!-- Acceso con template reference ↓ -->
<input paModel #myInput="paModel">
```

---

#### **Bloque 3: Variable de Dirección**

```typescript
direction: string = "none";
```

**¿Para qué sirve?**
- Rastrea **de dónde viene** el cambio
- `"Model"` = el componente cambió el valor
- `"Element"` = el usuario escribió en el input
- Útil para debugging

---

#### **Bloque 4: @Input - Recibir del Componente**

```typescript
@Input("paModel")
modelProperty: string | undefined = "";
```

**¿Qué hace?**
- Recibe el valor del componente
- Se vincula a `[paModel]="valor"` en el template
- Cuando el componente cambia el valor, este @Input se actualiza

**Ejemplo:**
```typescript
// En el componente
newProduct.name = "Nike"  // Cambio en el componente
                ↓
// En la directiva
modelProperty = "Nike"    // El @Input recibe el nuevo valor
```

---

#### **Bloque 5: @HostBinding - Vincular al Value**

```typescript
@HostBinding("value")
fieldValue: string = ""
```

**¿Qué hace?**
- `@HostBinding("value")` vincula `fieldValue` al atributo `value` del input
- Cuando `fieldValue` cambia, el input se actualiza automáticamente
- Es lo que ve el usuario en la pantalla

**Ejemplo visual:**
```
fieldValue = "Nike"
     ↓
<input value="Nike">   ← Se ve en pantalla
```

---

#### **Bloque 6: ngOnChanges - Detectar Cambios del Componente**

```typescript
ngOnChanges(changes: { [property: string]: SimpleChange }) {
  let change = changes['modelProperty'];
  
  if (change.currentValue != this.fieldValue) {
    this.fieldValue = changes["modelProperty"].currentValue || "";
    this.direction = "Model";
  }
}
```

**¿Qué hace paso a paso?**

1. **Acceder al cambio:**
   ```typescript
   let change = changes['modelProperty'];
   // change contiene: {previousValue, currentValue, isFirstChange()}
   ```

2. **Comparar valores:**
   ```typescript
   if (change.currentValue != this.fieldValue)
   // ¿El nuevo valor es diferente al que ya tiene?
   ```

3. **Actualizar el campo:**
   ```typescript
   this.fieldValue = change.currentValue || "";
   // Asigna el nuevo valor o vacío por defecto
   ```

4. **Registrar dirección:**
   ```typescript
   this.direction = "Model";
   // Indica que el cambio vino del componente
   ```

**Ejemplo práctico:**
```typescript
// Componente cambia
newProduct.name = "Adidas"

// ngOnChanges se ejecuta
changes = {
  modelProperty: {
    previousValue: "Nike",
    currentValue: "Adidas",
    isFirstChange(): false
  }
}

// fieldValue se actualiza
fieldValue = "Adidas"

// El input muestra el nuevo valor
<input value="Adidas">
```

---

#### **Bloque 7: @Output - Emitir Cambios**

```typescript
@Output("paModelChange")
update = new EventEmitter<string>();
```

**¿Qué es?**
- Crea un evento personalizado llamado `paModelChange`
- Se emite cuando el usuario cambia el valor en el input
- El componente padre lo captura con `(paModelChange)="..."`

**Ejemplo:**
```html
<!-- En el HTML del componente -->
<input [(paModel)]="newProduct.name" paModel />

<!-- Es equivalente a: -->
<input [paModel]="newProduct.name" 
       (paModelChange)="newProduct.name = $event" 
       paModel />
```

---

#### **Bloque 8: @HostListener - Escuchar Cambios del Usuario**

```typescript
@HostListener("input", ["$event"])
updateValue(event: Event) {
  const input = event.target as HTMLInputElement | null;
  const newValue = input?.value ?? '';

  this.fieldValue = newValue;
  this.update.emit(newValue);
  this.direction = 'Element';
}
```

**¿Qué hace paso a paso?**

1. **Escuchar el evento:**
   ```typescript
   @HostListener("input", ["$event"])
   // Escucha cada vez que el usuario escribe en el input
   ```

2. **Acceder al input:**
   ```typescript
   const input = event.target as HTMLInputElement | null;
   // Convierte el evento al elemento input
   ```

3. **Obtener el nuevo valor:**
   ```typescript
   const newValue = input?.value ?? '';
   // Usa el optional chaining (?.) por si input es null
   // Si no hay valor, usa vacío ('')
   ```

4. **Actualizar el campo:**
   ```typescript
   this.fieldValue = newValue;
   // Guarda el nuevo valor
   ```

5. **Emitir el evento:**
   ```typescript
   this.update.emit(newValue);
   // Avisa al componente que hubo un cambio
   ```

6. **Registrar dirección:**
   ```typescript
   this.direction = 'Element';
   // Indica que el cambio vino del HTML
   ```

**Ejemplo práctico:**

```
Usuario escribe "Nike" en el input
        ↓
Evento 'input' se dispara
        ↓
@HostListener detecta el evento
        ↓
updateValue() obtiene "Nike"
        ↓
fieldValue = "Nike"
        ↓
update.emit("Nike")
        ↓
Componente recibe en (paModelChange)
        ↓
newProduct.name = "Nike"
```

---

## 💻 Uso en el Componente: `product.ts`

### 📄 Archivo: `src/product/product.ts`

```typescript
import { ApplicationRef, Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Product } from '../data/product.model';
import { FormsModule, NgForm, NgModel, ValidationErrors } from '@angular/forms';
import { Model } from '../repository/repositorymodel';
import { PaAttrDirective } from '../directives/attr.directive';
import { PaModel } from '../directives/twoway.directive';

@Component({
  selector: 'app-product',
  imports: [CommonModule, FormsModule, PaAttrDirective, PaModel],
  standalone: true,
  templateUrl: './product.html',
  styleUrl: './product.css',
})
export class ProductComponent {
  // 🔹 Datos
  model: Model = new Model();
  newProduct: Product = new Product();
  formSubmitted: boolean = false;

  // 🔹 Métodos para obtener datos
  getProduct(key: number): Product {
    return this.model.getProduct(key)
  }

  getProducts(): Product[] {
    return this.model.getProducts();
  }

  // 🔹 Agregar producto
  addProduct(p: Product) {
    this.model.saveProduct(p)
  }

  // 🔹 Validación de formularios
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

  // 🔹 Manejar envío del formulario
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

**¿Qué es importante aquí?**

1. **Importar las directivas:**
   ```typescript
   import { PaAttrDirective } from '../directives/attr.directive';
   import { PaModel } from '../directives/twoway.directive';
   ```

2. **Registrarlas en el componente:**
   ```typescript
   imports: [CommonModule, FormsModule, PaAttrDirective, PaModel],
   ```

3. **Datos a compartir:**
   ```typescript
   newProduct: Product = new Product();
   // Las directivas accederán a este objeto
   ```

---

## 📝 Uso en el Template: `product.html`

### 📄 Archivo: `src/product/product.html`

```html
<div class="container-fluid">
  <div class="row p-2">
    <!-- COLUMNA 1: Formulario -->
    <div class="col-6">
      <form novalidate #form="ngForm" (ngSubmit)="submitForm(form)">
        <!-- Mensajes de error -->
        <div class="bg-danger text-white p-2 mb-2"
             *ngIf="formSubmitted && form.invalid">
          There are problems with the form
          <ul>
            <li *ngFor="let error of getFormValidationMessages(form)">
              {{error}}
            </li>
          </ul>
        </div>

        <!-- Campo: Nombre -->
        <div class="form-group">
          <label>Product Name:</label>
          <input class="form-control"
            [(ngModel)]="newProduct.name"
            name="name"
            #name="ngModel"
            required
            minlength="5"
            pattern="^[A-Za-z ]+$" />
        </div>

        <!-- Campo: Categoría -->
        <div class="form-group">
          <label>Category</label>
          <input class="form-control" name="category"
            [(ngModel)]="newProduct.category" required />
        </div>

        <!-- Campo: Precio -->
        <div class="form-group">
          <label>Price</label>
          <input class="form-control" name="price"
            [(ngModel)]="newProduct.price" required type="number" />
        </div>

        <!-- Botón enviar -->
        <button class="btn btn-primary" type="submit"
          [disabled]="formSubmitted && form.invalid"
          [class.btn-secondary]="formSubmitted && form.invalid">
          Create
        </button>
      </form>
    </div>

    <!-- COLUMNA 2: Tabla y Directiva Two-Way -->
    <div class="col-6">
      <!-- Demo de la directiva paModel (dos vías) -->
      <div class="form-group bg-info text-white p-2">
        <label>Name (Con Directiva paModel):</label>
        <!-- 
          Esto usa la directiva paModel de dos vías
          [paModel]="newProduct.name" → Pasa el valor
          (paModelChange)="newProduct.name = $event" → Recibe cambios
        -->
        <input class="bg-primary text-white form-control" 
          [(ngModel)]="newProduct.name" 
          paModel />
      </div>

      <!-- Tabla con directiva pa-attr -->
      <table class="table table-bordered table-striped">
        <thead>
          <tr>
            <th></th>
            <th>Name</th>
            <th>Category</th>
            <th>Price</th>
          </tr>
        </thead>
        <tbody>
          <!-- 
            Cada fila usa la directiva pa-attr
            [pa-attr] = Clase CSS a aplicar
            [pa-product] = Objeto product
            (pa-category) = Evento personalizado
          -->
          <tr *ngFor="let item of getProducts(); let i = index">
            <td>{{i + 1}}</td>
            
            <!-- Nombre con directiva básica -->
            <td pa-attr>{{item.name}}</td>
            
            <!-- Categoría con clase dinámica y evento personalizado -->
            <td [pa-attr]="getProducts().length < 6 ? 'table-success' : 'table-warning'"
              [pa-product]="item"
              (pa-category)="newProduct.category = $event">
              {{item.category}}
            </td>
            
            <!-- Precio con clase fija -->
            <td [pa-attr]="'table-info'">${{item.price}}</td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</div>
```

---

## 📖 Explicación del Uso en HTML

### **Directiva `pa-attr` - Línea 70 (Nombre)**

```html
<td pa-attr>{{item.name}}</td>
```

**¿Qué hace?**
- Aplica la directiva sin parámetros
- Usa el color por defecto: `bg-primary`

**Flujo:**
```
<td pa-attr>
   ↓
Directiva detecta [pa-attr]
   ↓
ngOnInit() se ejecuta
   ↓
classList.add('bg-primary')  ← Color por defecto
   ↓
<td class="bg-primary">Nike</td>
```

---

### **Directiva `pa-attr` - Línea 73-77 (Categoría)**

```html
<td [pa-attr]="getProducts().length < 6 ? 'table-success' : 'table-warning'"
  [pa-product]="item"
  (pa-category)="newProduct.category = $event">
  {{item.category}}
</td>
```

**¿Qué hace?**

1. **[pa-attr]** - Clase dinámica basada en condición
   ```typescript
   // Si hay menos de 6 productos: verde (success)
   if (getProducts().length < 6) → 'table-success'
   // Si hay 6 o más: naranja (warning)
   else → 'table-warning'
   ```

2. **[pa-product]** - Pasa el objeto completo
   ```typescript
   [pa-product]="item"
   // item = { id: 1, name: "Nike", category: "Shoes", price: 89.99 }
   ```

3. **(pa-category)** - Escucha el evento personalizado
   ```html
   (pa-category)="newProduct.category = $event"
   // Cuando el usuario hace clic:
   // - Directiva emite la categoría
   // - Componente recibe en $event
   // - Se actualiza newProduct.category
   ```

**Flujo completo:**
```
Usuario hace clic en <td class="table-success">Soccer</td>
        ↓
@HostListener('click') en la directiva detecta
        ↓
triggerCustomEvent() se ejecuta
        ↓
this.product.category = "Soccer"
        ↓
this.click.emit("Soccer")  → Emite evento pa-category
        ↓
Componente recibe en (pa-category)="..."
        ↓
newProduct.category = "Soccer"
        ↓
El input del formulario se actualiza con "Soccer"
```

---

### **Directiva `paModel` - Línea 51-55 (Two-Way)**

```html
<input class="bg-primary text-white form-control" 
  [(ngModel)]="newProduct.name" 
  paModel />
```

**¿Qué hace?**
- `[(ngModel)]` = Two-way binding de Angular (banana-in-box)
- `paModel` = Activa nuestra directiva personalizada
- Sincroniza automáticamente en ambas direcciones

**Flujo de cambios:**

```
ESCENARIO 1: El componente cambia el valor
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
newProduct.name = "Adidas"  (En el componente)
        ↓
Directiva recibe el nuevo valor en @Input
        ↓
ngOnChanges(changes) se ejecuta
        ↓
change.currentValue = "Adidas"
        ↓
fieldValue = "Adidas"
        ↓
@HostBinding('value') actualiza el input
        ↓
<input value="Adidas">  (Usuario lo ve en pantalla)


ESCENARIO 2: El usuario escribe en el input
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Usuario escribe "Puma"
        ↓
Evento 'input' se dispara
        ↓
@HostListener("input") detecta
        ↓
updateValue() obtiene "Puma" del input
        ↓
fieldValue = "Puma"
        ↓
this.update.emit("Puma")  → Emite evento paModelChange
        ↓
ngModel captura el evento
        ↓
newProduct.name = "Puma"  (Actualiza en el componente)
```

---

## 🔄 Ciclos de Vida - Orden de Ejecución

Cuando un componente se carga y una directiva se aplica, Angular ejecuta esto en orden:

```
1️⃣ Constructor
   └─ Se crea la instancia de la directiva

2️⃣ @Input se asignan
   └─ Los valores se reciben del componente padre

3️⃣ ngOnInit()
   └─ Inicialización (se ejecuta UNA SOLA VEZ)

4️⃣ ngOnChanges()
   └─ Se ejecuta cada vez que un @Input cambia (incluyendo la primera vez)

5️⃣ @HostListener eventos
   └─ Se ejecutan cuando ocurren eventos (clicks, escritura, etc.)

6️⃣ ngOnDestroy()
   └─ Se ejecuta justo antes de destruir la directiva
```

**Ejemplo visual con datos reales:**

```typescript
// MOMENTO 1: Constructor
export class PaModel {
  direction: string = "none";  // ← Se inicializa
  modelProperty: string | undefined = "";
  fieldValue: string = ""
}

// MOMENTO 2: @Input se asignan
@Input("paModel")
modelProperty: string = "";  // ← Recibe el valor del componente

// MOMENTO 3: ngOnInit() se ejecuta
ngOnInit() {
  this.element.nativeElement.classList.add(this.bgClass || 'bg-primary');
  // Se aplican clases iniciales
}

// MOMENTO 4: ngOnChanges() se ejecuta
ngOnChanges(changes: { [property: string]: SimpleChange }) {
  // Se reacciona a cambios en el @Input
}

// MOMENTO 5: Usuario interactúa
@HostListener("input", ["$event"])
updateValue(event: Event) {
  // Se ejecuta cada vez que el usuario escribe
}

// MOMENTO 6: Al destruir (al cambiar de página, por ejemplo)
ngOnDestroy() {
  // Limpiar recursos si es necesario
}
```

---

## 🎓 Resumen Visual

### **Diagrama de Arquitectura Completa**

```
┌─────────────────────────────────────────────────────────────┐
│                   COMPONENTE (product.ts)                   │
│                                                              │
│  data: {                                                    │
│    newProduct: {                                            │
│      name: "Nike",                                          │
│      category: "Shoes",                                     │
│      price: 89.99                                           │
│    },                                                       │
│    getProducts(): Product[]                                 │
│  }                                                          │
└─────────────────────────────────────────────────────────────┘
     ↕ Datos y Eventos ↕
┌─────────────────────────────────────────────────────────────┐
│                     TEMPLATE (HTML)                         │
│                                                              │
│  <input [(ngModel)]="newProduct.name" paModel>             │
│         ↕ Dos vías (paModel directive)                     │
│         ├─ Recibe: newProduct.name                          │
│         └─ Emite: (paModelChange)                           │
│                                                              │
│  <td [pa-attr]="'table-info'" (pa-category)="...">        │
│      ↕ Unidireccional (pa-attr directive)                 │
│      ├─ Recibe: [pa-attr], [pa-product]                    │
│      └─ Emite: (pa-category)                                │
└─────────────────────────────────────────────────────────────┘
     ↕ Instancia ↕
┌─────────────────────────────────────────────────────────────┐
│              DIRECTIVAS (TypeScript Classes)                │
│                                                              │
│  ┌─────────────────────────────────────────────────────┐  │
│  │ PaAttrDirective                                     │  │
│  │ ├─ @Input("pa-product") product                    │  │
│  │ ├─ @Input("pa-attr") bgClass                       │  │
│  │ ├─ @Output("pa-category") click                    │  │
│  │ ├─ ngOnInit()                                      │  │
│  │ └─ @HostListener('click')                          │  │
│  └─────────────────────────────────────────────────────┘  │
│                                                              │
│  ┌─────────────────────────────────────────────────────┐  │
│  │ PaModel                                             │  │
│  │ ├─ @Input("paModel") modelProperty                 │  │
│  │ ├─ @Output("paModelChange") update                 │  │
│  │ ├─ @HostBinding("value") fieldValue                │  │
│  │ ├─ ngOnChanges()                                   │  │
│  │ └─ @HostListener("input")                          │  │
│  └─────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────┘
     ↕ Modifica elementos HTML ↕
┌─────────────────────────────────────────────────────────────┐
│              DOM (Lo que ve el usuario)                     │
│                                                              │
│  <input value="Nike" class="bg-primary">                   │
│  <td class="table-info">Soccer</td>                        │
└─────────────────────────────────────────────────────────────┘
```

---

## ✅ Checklist de Comprensión

Marca con ✅ cuando entiendas cada concepto:

- [ ] ¿Qué es una directiva y cómo se define con `@Directive`?
- [ ] ¿Qué diferencia hay entre `@Input` y `@Output`?
- [ ] ¿Qué hace `@HostBinding` y `@HostListener`?
- [ ] ¿Cómo funciona `ngOnInit` vs `ngOnChanges`?
- [ ] ¿Cuál es la diferencia entre la directiva `pa-attr` y `paModel`?
- [ ] ¿Cómo se sincroniza el data binding en dos vías con `ngOnChanges` y `@HostListener`?
- [ ] ¿Qué es `EventEmitter` y cómo se usa?
- [ ] ¿Cómo se registran las directivas en el componente?
- [ ] ¿Cuál es el flujo completo de datos desde el componente hasta el DOM?

---

## 🎯 Ejemplos Adicionales

### Ejemplo 1: Usar la directiva con múltiples clases

```html
<!-- Basado en precio -->
<td [pa-attr]="item.price > 100 ? 'table-danger text-white' : 'table-success'">
  ${{item.price}}
</td>
```

### Ejemplo 2: Emitir eventos desde la directiva

```html
<!-- Escuchar el evento personalizado -->
<tr (pa-category)="handleCategoryClick($event)">
  <td>{{item.category}}</td>
</tr>
```

```typescript
// En el componente
handleCategoryClick(category: string) {
  console.log('Categoría clickeada:', category);
  this.newProduct.category = category;
}
```

### Ejemplo 3: Dos vías con validación

```html
<!-- La directiva paModel sincroniza automáticamente -->
<input [(ngModel)]="newProduct.name" 
       paModel
       [disabled]="newProduct.name === ''">
```

---

## 📚 Recursos Útiles

- **Angular Official Docs**: https://angular.io/guide/attribute-directives
- **EventEmitter**: https://angular.io/api/core/EventEmitter
- **Lifecycle Hooks**: https://angular.io/guide/lifecycle-hooks

---

## 🎓 Conclusión

Has aprendido:
1. ✅ Cómo crear **directivas de atributo** que modifican elementos
2. ✅ Cómo pasar datos con `@Input` y eventos con `@Output`
3. ✅ Cómo escuchar eventos con `@HostListener`
4. ✅ Cómo vincularse al DOM con `@HostBinding`
5. ✅ Cómo implementar **data binding de dos vías**
6. ✅ Cómo usar los **ciclos de vida** para reaccionar a cambios

**Siguiente paso**: Experimenta creando tus propias directivas y combinándolas con diferentes componentes.

---

**Documento creado para aprendices de Angular**  
*Última actualización: Febrero 2026*
