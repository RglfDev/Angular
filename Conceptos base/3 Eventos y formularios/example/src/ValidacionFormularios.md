# Validación de Formularios en Angular

## Introducción

La validación de formularios es un componente esencial en cualquier aplicación web. En Angular, se utiliza el módulo `FormsModule` para crear formularios reactivos y validar datos de entrada de manera segura. Este documento te guiará a través del proceso completo de creación y validación de formularios.

---

## Paso 1: Código HTML del Formulario

```html
<div class="text-dark m-2">
  <div class="bg-info text-white mb-2 p-2">
    Model Data: {{jsonProduct}}
  </div>

  <form novalidate #form="ngForm" (ngSubmit)="submitForm(form)">

    <div
      class="bg-danger text-white p-2 mb-2"
      *ngIf="formSubmitted && form.invalid"
    >
      There are problems with the form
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
      <ul class="text-danger list-unstyled mt-1"
        *ngIf="(formSubmitted || name.dirty) && name.invalid">
        <li *ngFor="let error of getValidationMessages(name)">{{error}}</li>
      </ul>
    </div>

    <div class="form-group">
      <label>Category</label>
      <input
        class="form-control"
        name="category"
        [(ngModel)]="newProduct.category" />
    </div>

    <div class="form-group">
      <label>Price</label>
      <input
        class="form-control"
        name="price"
        [(ngModel)]="newProduct.price" />
    </div>

    <button class="btn btn-primary" type="submit">
      Create
    </button>

  </form>
</div>
```

---

## Paso 2: Código TypeScript - Los Tres Métodos

```typescript
// Método 1: Obtiene los mensajes de validación formateados
getValidationMessages(state: NgModel, thingName?: string) {
  let thing: string = state.path?.[0] ?? thingName;
  return this.getMessages(state.errors, thing);
}

// Método 2: Traduce los errores a mensajes legibles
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

// Método 3: Gestiona el envío del formulario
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
```

---

## Flujo de Funcionamiento: Esquema Visual

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                        FLUJO COMPLETO DE VALIDACIÓN                         │
└─────────────────────────────────────────────────────────────────────────────┘

                         ┌──────────────────────────┐
                         │   USUARIO ESCRIBE EN EL  │
                         │      INPUT (HTML)        │
                         └───────────┬──────────────┘
                                     │
                                     ▼
                    ┌────────────────────────────────┐
                    │  Angular detecta el cambio     │
                    │  El Vigilante (#name="ngModel")│
                    │  Analiza el valor              │
                    └───────────┬────────────────────┘
                                │
                                ▼
                   ┌──────────────────────────────────┐
                   │  Se generan VALIDACIONES:        │
                   │  • required                      │
                   │  • minlength                     │
                   │  • pattern                       │
                   └───────────┬──────────────────────┘
                               │
                    ¿Hay errores de validación?
                               │
                ┌──────────────┴──────────────┐
                │                             │
                ▼ SÍ                         ▼ NO
        ┌─────────────────┐            ┌──────────────┐
        │ Objeto NgModel  │            │  valid: true │
        │ recibe:         │            │  errors: {}  │
        │                 │            └──────────────┘
        │ valid: false    │
        │ errors: {       │
        │   minlength: {  │
        │     required: 5 │
        │     actual: 3   │
        │   }             │
        │ }               │
        └────────┬────────┘
                 │
                 ▼
      ┌────────────────────────────────────┐
      │  *ngFor llama a:                   │
      │  getValidationMessages(#name)      │
      │  [MÉTODO 1 - RECEPTOR]             │
      └────────────┬─────────────────────┘
                   │
                   ▼
      ┌──────────────────────────────────────┐
      │ getValidationMessages() extrae:      │
      │ • El nombre del campo (path[0])      │
      │ • Los errores (state.errors)         │
      │                                      │
      │ Llama a: getMessages(errors, name)   │
      │ [MÉTODO 2 - TRADUCTOR]               │
      └────────────┬───────────────────────┘
                   │
                   ▼
      ┌──────────────────────────────────────┐
      │  getMessages() itera sobre errores:  │
      │  1. Crea array vacío: messages = []  │
      │  2. Para cada error, hace switch     │
      │  3. Si minlength:                    │
      │     "A Name must be at least 5 chars"│
      │  4. Push al array messages           │
      │  5. Devuelve messages al HTML        │
      └────────────┬───────────────────────┘
                   │
                   ▼
      ┌──────────────────────────────────────┐
      │  HTML muestra los mensajes en la     │
      │  lista (<ul>) dentro del componente  │
      │                                      │
      │  El usuario VE el error en ROJO      │
      └──────────────────────────────────────┘


                         USUARIO HACE CLIC EN "CREATE"
                                   │
                                   ▼
                    ┌──────────────────────────────┐
                    │   submitForm(form)           │
                    │   [MÉTODO 3 - JUEZ FINAL]    │
                    └───────────┬──────────────────┘
                                │
                                ▼
                    ┌──────────────────────────────┐
                    │  this.formSubmitted = true   │
                    │  (Enciende los focos)        │
                    └───────────┬──────────────────┘
                                │
                                ▼
                    ┌──────────────────────────────────┐
                    │  if (form.valid)?                │
                    │                                  │
                    │  ¿Todos los campos válidos?      │
                    └───────────┬──────────────────────┘
                                │
                ┌───────────────┴────────────────┐
                │                                │
                ▼ NO (form.invalid)              ▼ SÍ (form.valid)
        ┌──────────────────┐           ┌──────────────────────────┐
        │ El método termina │           │ ✓ Agrega el producto     │
        │ Los datos NO se   │           │ ✓ Crea uno nuevo         │
        │ envían            │           │ ✓ Limpia el formulario   │
        │                   │           │ ✓ Reinicia la validación │
        │ El usuario debe   │           │ ✓ formSubmitted = false  │
        │ corregir errores  │           │                          │
        └──────────────────┘           └──────────────────────────┘
```

---

## Explicación Detallada por Fases

### **Fase 1: El Punto de Control (HTML)**

Lo primero que debemos entender es cómo Angular maneja la validación en el formulario. Cuando escribimos `#name="ngModel"`, estamos creando un **Vigilante** (una instancia del objeto `NgModel`) que observa constantemente qué ocurre en ese input.

#### Estructura del Formulario Completo

Aquí está el código completo del formulario que usaremos como referencia:

```html
<div class="text-dark m-2">
  <div class="bg-info text-white mb-2 p-2">
    Model Data: {{jsonProduct}}
  </div>

  <form novalidate #form="ngForm" (ngSubmit)="submitForm(form)">

    <div
      class="bg-danger text-white p-2 mb-2"
      *ngIf="formSubmitted && form.invalid"
    >
      There are problems with the form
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
      <ul class="text-danger list-unstyled mt-1"
        *ngIf="(formSubmitted || name.dirty) && name.invalid">
        <li *ngFor="let error of getValidationMessages(name)">{{error}}</li>
      </ul>
    </div>

    <div class="form-group">
      <label>Category</label>
      <input
        class="form-control"
        name="category"
        [(ngModel)]="newProduct.category" />
    </div>

    <div class="form-group">
      <label>Price</label>
      <input
        class="form-control"
        name="price"
        [(ngModel)]="newProduct.price" />
    </div>

    <button class="btn btn-primary" type="submit">
      Create
    </button>

  </form>
</div>
```

#### Explicación Línea por Línea del Formulario

**1. El contenedor principal:**

```html
<div class="text-dark m-2">
```

- Crea un contenedor `div` con clases Bootstrap
- `text-dark`: Texto oscuro
- `m-2`: Margen de 2 unidades

---

**2. Mostrar los datos en JSON:**

```html
<div class="bg-info text-white mb-2 p-2">
  Model Data: {{jsonProduct}}
</div>
```

- `bg-info`: Fondo azul informativo
- `text-white`: Texto blanco
- `mb-2`: Margen inferior
- `p-2`: Padding (relleno interno)
- `{{jsonProduct}}`: Interpolación Angular que muestra el objeto como JSON

---

**3. Declaración del formulario:**

```html
<form novalidate #form="ngForm" (ngSubmit)="submitForm(form)">
```

- `novalidate`: Desactiva la validación por defecto del navegador (dejamos que Angular maneje todo)
- `#form="ngForm"`: Crea una referencia de plantilla llamada `#form` que Angular vincula a la directiva `ngForm`. Esta referencia contiene toda la información del formulario
- `(ngSubmit)="submitForm(form)"`: Captura el evento submit del formulario y llama al método `submitForm()` pasando la referencia del formulario como parámetro

**Ejemplo de lo que #form contiene:**
```javascript
{
  value: { name: "...", category: "...", price: "..." },
  valid: true/false,
  invalid: true/false,
  submitted: boolean,
  // ... más propiedades
}
```

---

**4. Alerta de errores del formulario:**

```html
<div
  class="bg-danger text-white p-2 mb-2"
  *ngIf="formSubmitted && form.invalid"
>
  There are problems with the form
</div>
```

- `bg-danger`: Fondo rojo para indicar error
- `text-white`: Texto blanco
- `p-2`: Padding interno
- `mb-2`: Margen inferior
- `*ngIf="formSubmitted && form.invalid"`: Esta alerta SOLO se muestra cuando:
  - El usuario ha hecho clic en Create (`formSubmitted === true`)
  - Y el formulario tiene errores (`form.invalid === true`)

---

**5. Grupo del input "Product Name" (con validaciones):**

```html
<div class="form-group">
```

- Contenedor para organizar el campo visualmente

```html
  <label>Product Name</label>
```

- Etiqueta descriptiva para el usuario

```html
  <input class="form-control"
    name="name"
    [(ngModel)]="newProduct.name"
    #name="ngModel"
    required
    minlength="5"
    pattern="^[A-Za-z ]+$" />
```

- `class="form-control"`: Estilo Bootstrap para inputs
- `name="name"`: Nombre del campo (usado internamente por ngForm). **Importante**: Este nombre es único en el formulario
- `[(ngModel)]="newProduct.name"`: **BANANA IN A BOX** (bidireccional)
  - `[ngModel]`: Lee el valor desde TypeScript `newProduct.name` hacia el HTML
  - `(ngModelChange)`: Cuando el usuario escribe, envía el valor hacia TypeScript
  - Se simplifica en `[(ngModel)]`
- `#name="ngModel"`: Crea una referencia al Vigilante de este input específico. Así accedemos a `name.valid`, `name.invalid`, `name.errors`, etc.
- `required`: Validación - el campo no puede estar vacío
- `minlength="5"`: Validación - mínimo 5 caracteres
- `pattern="^[A-Za-z ]+$"`: Validación - solo letras (A-Z, a-z) y espacios

**Cuando el usuario escribe "Hol" (3 caracteres):**
```javascript
// El Vigilante #name contiene:
{
  value: "Hol",
  valid: false,
  invalid: true,
  errors: {
    minlength: {
      requiredLength: 5,
      actualLength: 3
    }
  }
}
```

---

**6. Lista de errores del campo:**

```html
  <ul class="text-danger list-unstyled mt-1"
    *ngIf="(formSubmitted || name.dirty) && name.invalid">
    <li *ngFor="let error of getValidationMessages(name)">{{error}}</li>
  </ul>
```

- `class="text-danger"`: Texto rojo para indicar error
- `list-unstyled`: Remove bullets de la lista
- `mt-1`: Margen superior
- `*ngIf="(formSubmitted || name.dirty) && name.invalid"`: Muestra la lista SOLO cuando:
  - **Se cumple al menos una de estas condiciones:**
    - El usuario ya hizo clic en Create (`formSubmitted === true`)
    - O el campo ya ha sido modificado (`name.dirty === true`)
  - **Y además:**
    - El campo es inválido (`name.invalid === true`)

- `*ngFor="let error of getValidationMessages(name)"`: Por cada error devuelto por el método `getValidationMessages()`, crea un `<li>`
- `{{error}}`: Interpola (muestra) el texto del error

**Flujo exacto:**
1. Usuario enfoca el input (no pasa nada)
2. Usuario escribe "Ho" (no pasa nada, porque aún no está sucio o no se ha enviado)
3. Usuario escribe más caracteres (ahora `name.dirty = true`, lista aparece)
4. O usuario hace clic en Create (`formSubmitted = true`, lista aparece)
5. Si hay errores, aparece la lista roja bajo el input

---

**7. Grupos de Category y Price (sin validación adicional):**

```html
<div class="form-group">
  <label>Category</label>
  <input
    class="form-control"
    name="category"
    [(ngModel)]="newProduct.category" />
</div>
```

- Similar a Product Name, pero **sin validaciones** (sin `required`, `minlength`, `pattern`)
- Simplemente captura y bindeá el valor a `newProduct.category`
- No tiene `#category="ngModel"` porque no necesitamos validaciones

```html
<div class="form-group">
  <label>Price</label>
  <input
    class="form-control"
    name="price"
    [(ngModel)]="newProduct.price" />
</div>
```

- Mismo patrón para el precio
- Sin validaciones específicas (podrías agregar `required`, `pattern` si lo necesitas)

---

**8. Botón de envío:**

```html
<button class="btn btn-primary" type="submit">
  Create
</button>
```

- `type="submit"`: Especifica que es un botón de envío (dispara el evento `(ngSubmit)` del formulario)
- `class="btn btn-primary"`: Estilos Bootstrap
- Al hacer clic, se ejecuta `(ngSubmit)="submitForm(form)"` definido en el `<form>`

---

#### ¿Qué es ngModel en profundidad?

`ngModel` es una directiva que pertenece al módulo `FormsModule`. Su función es actuar como un controlador para elementos de formulario individuales (`<input>`, `<select>` o `<textarea>`).

Cuando aplicas `ngModel` a un input, Angular crea un objeto que se coloca "encima" del elemento HTML y tiene la capacidad de:

- **Leer** el valor que el usuario escribe en el DOM
- **Escribir** valores desde TypeScript hacia el DOM
- **Analizar** el estado del elemento (tocado, válido, modificado)

#### La asignación `#name="ngModel"`

En Angular, las directivas pueden "exportarse". Los creadores de Angular definieron `ngModel` con una propiedad `exportAs: 'ngModel'`.

Cuando escribes `#name="ngModel"`, haces lo siguiente:

1. Creas una **Variable de Referencia de Plantilla** llamada `#name`
2. Le dices a Angular: "No quiero que esta variable apunte al elemento HTML. Quiero que apunte a la instancia de la directiva `ngModel`"

#### Las propiedades que gestiona ngModel

Una vez que tienes acceso a `ngModel`, cuentas con estas propiedades:

| Propiedad | Descripción |
|-----------|-------------|
| `value` | El dato actual del input |
| `valid` / `invalid` | Booleanos que resultan de ejecutar validadores |
| `dirty` / `pristine` | Indican si el valor original ha sido modificado |
| `touched` / `untouched` | Indican si el usuario ha enfocado y desenfocado |
| `errors` | Objeto con detalles de por qué es inválido |

#### Ejemplo: El Informe Técnico

Mientras el usuario escribe "Hola" (solo 4 letras) en un campo que requiere mínimo 5, el Vigilante genera este informe:

```javascript
// Objeto NgModel generado por Angular
{
  value: "Hola",
  invalid: true,        // ¡Alarma encendida!
  dirty: true,          // El usuario ya lo tocó
  touched: true,        // El usuario enfocó el campo
  errors: {             // La "Lista Negra"
    minlength: { 
      requiredLength: 5, 
      actualLength: 4 
    }
  }
}
```

#### El formulario contenedor

```html
<form novalidate #form="ngForm" (ngSubmit)="submitForm(form)">
```

- `novalidate`: Desactiva la validación predeterminada del navegador
- `#form="ngForm"`: Crea una referencia al formulario completo
- `(ngSubmit)="submitForm(form)"`: Captura el evento submit y llama al método TypeScript

---

### **Fase 2: El Viaje por los Métodos (TypeScript)**

Aquí es donde entran los tres métodos. Vamos a ver cómo interactúan con el informe técnico generado por el Vigilante.

#### 1. La llamada desde el HTML

En el HTML, el `*ngFor` llama constantemente al primer método:

```html
<li *ngFor="let error of getValidationMessages(name)">{{error}}</li>
```

#### 2. Primer Método: `getValidationMessages()` - El Receptor

```typescript
getValidationMessages(state: NgModel, thingName?: string) {
  let thing: string = state.path?.[0] ?? thingName;
  return this.getMessages(state.errors, thing);
}
```

**¿Qué hace?**

- Recibe el informe del Vigilante (parámetro `state`)
- Extrae el nombre del campo desde `state.path[0]` (por ejemplo, "name")
- Si no hay nombre en `path`, usa el parámetro opcional `thingName`
- Envía los errores y el nombre al siguiente método

**Analogía:** Es como el **Recepcionista** de un hospital. Recibe el formulario del paciente y lo envía al médico.

#### 3. Segundo Método: `getMessages()` - El Traductor

```typescript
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
```

**¿Qué hace?**

1. **Crea un array vacío** para guardar los mensajes: `let messages = []`
2. **Itera sobre cada error** con un `for...in` loop
3. **Para cada error**, ejecuta un `switch` para traducirlo:
   - Si es "required": añade "You must enter a name"
   - Si es "minlength": obtiene `requiredLength` del objeto error y construye el mensaje
   - Si es "pattern": añade un mensaje sobre caracteres ilegales
4. **Devuelve el array** con todos los mensajes traducidos

**Propiedades accesibles:** Cuando accedes a `errs['minlength']`, puedes obtener:
- `requiredLength`: El número mínimo de caracteres requeridos
- `actualLength`: El número de caracteres que escribió el usuario

**Analogía:** Es como el **Traductor** que convierte diagnósticos médicos complejos en explicaciones que el paciente entienda.

#### 4. Tercer Método: `submitForm()` - El Juez Final

```typescript
formSubmitted: boolean = false;

submitForm(form: NgForm) {
  this.formSubmitted = true;
  if (form.valid) {
    this.addProduct(this.newProduct);
    this.newProduct = new Product();
    form.resetForm();
    this.formSubmitted = false;
  }
}
```

**¿Qué hace?**

- **Línea 1:** `this.formSubmitted = true;`
  - Enciendo los "focos del estadio"
  - Al cambiar a `true`, el HTML muestra TODOS los mensajes de error
  - Incluso los campos que el usuario ni tocó ahora muestran sus errores

- **Línea 2:** `if (form.valid)`
  - El Juez pregunta: "¿Todos los campos están en verde?"
  - Si NO: El método termina, no pasa nada, el usuario debe corregir

- **Línea 3: El Éxito** (si pasa el `if`)
  - `this.addProduct()`: Los datos finalmente se envían a la base de datos
  - `new Product()`: Se crea un objeto nuevo vacío
  - `form.resetForm()`: Borra todos los valores del formulario
  - Los Vigilantes tiran sus informes a la basura y el formulario vuelve limpio
  - `formSubmitted = false`: Apagamos los focos

**Analogía:** Es como el **Juez Final** que decide si el caso va a juicio (datos válidos) o necesita más evidencia (errores).

---

## Resumen del Flujo Completo

```
1. Usuario escribe en el input
   ↓
2. El Vigilante (#name) detecta cambios
   ↓
3. ngModel analiza contra las validaciones (required, minlength, pattern)
   ↓
4. Si hay errores → Se crea el objeto "errors"
   ↓
5. *ngFor en el HTML llama constantemente a getValidationMessages()
   ↓
6. getValidationMessages() recibe el objeto y llama a getMessages()
   ↓
7. getMessages() traduce los errores a frases legibles
   ↓
8. El HTML muestra los mensajes en rojo bajo el input
   ↓
9. Usuario hace clic en "Create"
   ↓
10. submitForm() se ejecuta
    ↓
    ├─ formSubmitted = true (muestra todos los errores)
    │
    └─ if(form.valid)?
       ├─ SÍ → Agrega producto, limpia formulario
       └─ NO → Nada sucede, usuario debe corregir
```

---

## Puntos Clave a Recordar

✓ **FormsModule es obligatorio** para utilizar `ngModel` y `ngForm`  
✓ **standalone: true** debe estar activado en el decorador `@Component`  
✓ **[(ngModel)]** es la abreviatura de `[ngModel]` + `(ngModelChange)` (Banana in a Box)  
✓ **#nombre="ngModel"** crea un Vigilante que monitorea el estado  
✓ **Los validadores** (required, minlength, pattern) se aplican en el HTML  
✓ **Los tres métodos** trabajan juntos: Recepción → Traducción → Decisión  
✓ **formSubmitted** controla cuándo mostrar todos los errores  
✓ **form.resetForm()** limpia completamente el formulario después del envío exitoso  

---

## Ejemplo Completo de Componente

```typescript
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, NgForm, NgModel } from '@angular/forms';
import { ValidationErrors } from '@angular/forms';
import { Product } from '../data/product.model';

@Component({
  selector: 'app-product',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './product.html',
  styleUrl: './product.css',
})
export class ProductComponent {
  newProduct: Product = new Product();
  formSubmitted: boolean = false;
  jsonProduct: string = '';

  getValidationMessages(state: NgModel, thingName?: string) {
    let thing: string = state.path?.[0] ?? thingName;
    return this.getMessages(state.errors, thing);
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

  submitForm(form: NgForm) {
    this.formSubmitted = true;
    if (form.valid) {
      this.addProduct(this.newProduct);
      this.newProduct = new Product();
      form.resetForm();
      this.formSubmitted = false;
    }
  }

  addProduct(product: Product) {
    this.jsonProduct = JSON.stringify(product);
    console.log('Producto añadido:', product);
  }
}
```

---

## Conclusión

La validación de formularios en Angular es un sistema elegante que combina:

- **Vigilancia constante** (ngModel) en el HTML
- **Traducción inteligente** (getMessages) en TypeScript
- **Control final** (submitForm) para decidir si guardar o rechazar

Entender cómo estos componentes interactúan te permitirá crear formularios robustos, seguros y fáciles de usar para tus aplicaciones Angular.
