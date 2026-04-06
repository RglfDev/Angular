# Ejercicio 5: Componente ej5 - Formulario de Registro con Validación

Este documento proporciona una explicación exhaustiva y detallada del componente `ej5`, que implementa un **formulario de registro interactivo** con validación en tiempo real. Seguiremos los pasos descritos en `pasos5.md` para comprender cada aspecto de su funcionamiento.

---

## Resumen General

El componente `ej5` es un **formulario de registro completo** que permite a los usuarios ingresar su información personal (nombre, email y edad) con validación en cada campo. El formulario muestra errores cuando los datos no son válidos y solo permite enviar cuando todos los campos están correctamente rellenados. Al hacer submit, muestra un alert con los datos ingresados.

**Conceptos clave:**
- Validación de formularios con `ngModel`
- Template references (`#variable`)
- Two-way binding `[(ngModel)]`
- Condicionales `*ngIf`
- Métodos de submit y reset

---

## 1. Estructura HTML (ej5.html)

El archivo HTML define la interfaz del formulario con validaciones y mensajes de error dinámicos.

### Código Completo:

```html
<div class="container mt-4">
    <div class="row justify-content-center">
        <div class="col-md-6">
            <div class="card-shadow p-4">
                <div class="card-body">
                    <h5 class="card-title mb-4 text-center">Formulario de registro</h5>

                    <form #form="ngForm" (ngSubmit)="enviarFormulario()" novalidate>
    <div class="mb-3">
        <label class="form-label">Nombre:</label>
        <input
            type="text"
            class="form-control"
            name="nombre"
            placeholder="Ingrese su nombre"
            #nombre="ngModel"
            [(ngModel)]="usuario.nombre"
            required>
        <div class="text-danger" *ngIf="nombre.invalid && (nombre.touched || nombre.dirty)">
            El nombre es obligatorio
        </div>

        <label class="form-label mt-3">Email:</label>
        <input
            type="email" 
            class="form-control"
            name="email"
            placeholder="Ingrese su email"
            #email="ngModel"
            [(ngModel)]="usuario.email"
            required email>
        <div class="text-danger" *ngIf="email.invalid && (email.touched || email.dirty)">
            Introduce un email válido
        </div>

        <label class="form-label mt-3">Edad:</label>
        <input
            type="number"
            class="form-control"
            name="edad"
            placeholder="Ingrese su edad"
            #edad="ngModel"
            [(ngModel)]="usuario.edad"
            required min="1">
        <div class="text-danger" *ngIf="edad.invalid && (edad.touched || edad.dirty)">
            La edad es obligatoria y debe ser mayor a 0
        </div>
    </div>

    <div class="d-flex gap-2">
        <button type="submit" class="btn btn-primary w-100" [disabled]="form.invalid">
            Enviar
        </button>
        <button type="button" class="btn btn-secondary" (click)="limpiarFormulario(form)">
            Cancelar
        </button>
    </div>
</form>
                </div>
                <div class="alert alert-success mt-4" *ngIf="enviado">
                    <h5>Datos del usuario:</h5>
                    <p class="mb-1"><strong>Nombre:</strong> {{ usuario.nombre }}</p>
                    <p class="mb-1"><strong>Email:</strong> {{ usuario.email }}</p>
                    <p class="mb-1"><strong>Edad:</strong> {{ usuario.edad }}</p>
                </div>
        </div>

    </div>
</div>
```

### Explicación Detallada:

#### 1.1 - Contenedor y Diseño Bootstrap

```html
<div class="container mt-4">
    <div class="row justify-content-center">
        <div class="col-md-6">
            <div class="card-shadow p-4">
```

**Desglose:**
- `container`: Contenedor Bootstrap para ancho máximo responsivo
- `row`: Fila Bootstrap
- `justify-content-center`: Centra el contenido horizontalmente
- `col-md-6`: Ocupa 6 columnas en pantallas medianas (50% del ancho)
- `card-shadow p-4`: Añade sombra a la tarjeta y padding (espaciado interno)

**Efecto visual:**
El formulario aparece centrado en la pantalla, dentro de una tarjeta con sombra elegante.

#### 1.2 - Formulario Principal

```html
<form #form="ngForm" (ngSubmit)="enviarFormulario()" novalidate>
```

**Desglose:**

- **`#form="ngForm"`**: **Template reference variable**
  - `#form`: Crea una variable local llamada `form`
  - `="ngForm"`: Le asigna el valor de la directiva ngForm de Angular
  - **¿Para qué sirve?** Nos permite acceder a todo el formulario desde TypeScript
  - Ejemplo: `form.invalid`, `form.resetForm()`, etc.

- **`(ngSubmit)="enviarFormulario()"`**: Event binding
  - Se ejecuta cuando el usuario hace submit en el formulario
  - Llama al método `enviarFormulario()` en TypeScript
  - Solo se ejecuta si el formulario es válido

- **`novalidate`**: Desactiva la validación HTML5 nativa
  - Permite usar solo la validación de Angular

**Flujo cuando el usuario hace click en "Enviar":**
```
Usuario hace click en "Enviar"
         ↓
El navegador intenta hacer submit
         ↓
Angular verifica si (ngSubmit) está presente
         ↓
Si está presente, ejecuta: enviarFormulario()
         ↓
Si el formulario es inválido, previene el envío
```

#### 1.3 - Input de Nombre

```html
<label class="form-label">Nombre:</label>
<input
    type="text"
    class="form-control"
    name="nombre"
    placeholder="Ingrese su nombre"
    #nombre="ngModel"
    [(ngModel)]="usuario.nombre"
    required>
<div class="text-danger" *ngIf="nombre.invalid && (nombre.touched || nombre.dirty)">
    El nombre es obligatorio
</div>
```

**Desglose línea por línea:**

1. **`<label>`**: Etiqueta visual del input
   - Mejora la accesibilidad

2. **`type="text"`**: Tipo de input (texto plano)

3. **`class="form-control"`**: Clase Bootstrap para estilos predefinidos

4. **`name="nombre"`**: Identificador único del campo en el formulario
   - **Importante:** Necesario para que Angular reconozca el campo

5. **`placeholder="Ingrese su nombre"`**: Texto gris de ayuda que desaparece al escribir

6. **`#nombre="ngModel"`**: **Template reference variable para el campo**
   - Crea una variable local `nombre` que representa el estado del input
   - Nos permite acceder a propiedades como:
     - `nombre.value` - valor actual
     - `nombre.valid/invalid` - si es válido
     - `nombre.touched/untouched` - si fue tocado
     - `nombre.dirty/pristine` - si fue modificado

7. **`[(ngModel)]="usuario.nombre"`**: **Two-way binding**
   - Vincula el input al campo `usuario.nombre`
   - Cuando escribes, actualiza `usuario.nombre`
   - Cuando `usuario.nombre` cambia, actualiza el input

8. **`required`**: Validación de Angular
   - El campo es obligatorio
   - Si está vacío, `nombre.invalid = true`

9. **Mensaje de error:**
```html
<div class="text-danger" *ngIf="nombre.invalid && (nombre.touched || nombre.dirty)">
    El nombre es obligatorio
</div>
```

**Explicación de la lógica:**
- `nombre.invalid`: El campo no pasa la validación (está vacío)
- `nombre.touched`: El usuario hizo click en el input y lo dejó
- `nombre.dirty`: El usuario escribió algo en el input
- `(nombre.invalid && (nombre.touched || nombre.dirty))`: Muestra el error solo si:
  - El campo es inválido **Y**
  - (El usuario lo tocó **O** el usuario escribió algo)

**¿Por qué esta lógica?**
Sin esta lógica, verías el error antes de que el usuario siquiera interactúe con el campo. Esto proporciona una mejor experiencia de usuario.

**Ejemplo de estados:**
```
1️⃣  Campo vacío + sin tocar           → Sin error visible
2️⃣  Campo vacío + tocado              → Error visible ✓
3️⃣  Campo con texto + sin tocar       → Sin error (porque no es inválido)
4️⃣  Campo con texto + tocado          → Sin error (porque es válido)
5️⃣  Usuario borra el texto + tocado   → Error visible ✓
```

#### 1.4 - Input de Email

```html
<label class="form-label mt-3">Email:</label>
<input
    type="email" 
    class="form-control"
    name="email"
    placeholder="Ingrese su email"
    #email="ngModel"
    [(ngModel)]="usuario.email"
    required email>
<div class="text-danger" *ngIf="email.invalid && (email.touched || email.dirty)">
    Introduce un email válido
</div>
```

**Diferencias respecto al campo anterior:**

- **`type="email"`**: Cambia el tipo de input a email
  - El navegador puede mostrar un teclado específico en móviles
  - Angular valida el formato de email automáticamente

- **`required email`**: Dos validaciones:
  - `required`: El campo no puede estar vacío
  - `email`: Debe ser un email válido (contener @)

**Validaciones automáticas:**
```
✓ usuario@email.com          → Válido
✓ juan.perez@empresa.co.uk   → Válido
✗ usuario                     → Inválido (falta @)
✗ usuario@                    → Inválido (falta dominio)
✗ usuario@.com               → Inválido (falta nombre de dominio)
```

#### 1.5 - Input de Edad

```html
<label class="form-label mt-3">Edad:</label>
<input
    type="number"
    class="form-control"
    name="edad"
    placeholder="Ingrese su edad"
    #edad="ngModel"
    [(ngModel)]="usuario.edad"
    required min="1">
<div class="text-danger" *ngIf="edad.invalid && (edad.touched || edad.dirty)">
    La edad es obligatoria y debe ser mayor a 0
</div>
```

**Características especiales:**

- **`type="number"`**: Input numérico
  - Solo permite números
  - El navegador muestra controles de más/menos
  - En móviles, muestra teclado numérico

- **`required min="1"`**: Dos validaciones:
  - `required`: No puede estar vacío
  - `min="1"`: Debe ser mayor o igual a 1 (no permite 0 ni negativos)

**Validaciones:**
```
✓ 25                         → Válido
✓ 1                          → Válido
✗ 0                          → Inválido (menor que 1)
✗ -5                         → Inválido (menor que 1)
✗ (vacío)                    → Inválido (required)
```

#### 1.6 - Botones

```html
<div class="d-flex gap-2">
    <button type="submit" class="btn btn-primary w-100" [disabled]="form.invalid">
        Enviar
    </button>
    <button type="button" class="btn btn-secondary" (click)="limpiarFormulario(form)">
        Cancelar
    </button>
</div>
```

**Desglose:**

**Botón Enviar:**
- `type="submit"`: Hace submit del formulario
- `class="btn btn-primary w-100"`: Botón primario Bootstrap, ancho completo
- **`[disabled]="form.invalid"`**: Property binding
  - Si el formulario es inválido, el botón está deshabilitado
  - El usuario no puede hacer click hasta que todos los campos sean válidos
  - Proporciona feedback visual inmediato

**Botón Cancelar:**
- `type="button"`: No hace submit, solo ejecuta un evento
- `(click)="limpiarFormulario(form)"`: Event binding
  - Cuando hace click, ejecuta `limpiarFormulario(form)`
  - Pasa el objeto `form` como parámetro

#### 1.7 - Alert de Confirmación

```html
<div class="alert alert-success mt-4" *ngIf="enviado">
    <h5>Datos del usuario:</h5>
    <p class="mb-1"><strong>Nombre:</strong> {{ usuario.nombre }}</p>
    <p class="mb-1"><strong>Email:</strong> {{ usuario.email }}</p>
    <p class="mb-1"><strong>Edad:</strong> {{ usuario.edad }}</p>
</div>
```

**Explicación:**
- `class="alert alert-success"`: Alerta de éxito Bootstrap (fondo verde)
- **`*ngIf="enviado"`**: Solo se muestra cuando `enviado === true`
- **Interpolación `{{ }}`**: Muestra los valores del objeto usuario
- Se actualiza automáticamente cuando los datos del usuario cambian

**Ejemplo de visualización:**
```
Datos del usuario:
Nombre: Juan Pérez
Email: juan@example.com
Edad: 28
```

---

## 2. Lógica TypeScript (ej5.ts)

El archivo TypeScript contiene la lógica del componente, incluyendo los datos y los métodos.

### Código Completo:

```typescript
import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-ej5',
  imports: [CommonModule, FormsModule],
  templateUrl: './ej5.html',
  styleUrl: './ej5.css',
})
export class Ej5 {

usuario = {
    nombre: '',
    email: '',
    edad: 0
  }

  enviado : boolean = false;

  enviarFormulario(){
    this.enviado = true;
  }

  limpiarFormulario(form: any){
    form.resetForm();
    this.enviado = false;
  }
}
```

### Explicación Detallada:

#### 2.1 - Importaciones

```typescript
import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
```

**¿Por qué cada uno?**

- **`CommonModule`**: Proporciona directivas como `*ngIf`
  - Necesario para `*ngIf="enviado"`

- **`Component`**: Decorador para crear el componente

- **`FormsModule`**: Esencial para formularios con `ngModel`
  - Proporciona `ngForm` y `ngModel`
  - Sin esto, el formulario no funcionará

#### 2.2 - Decorador del Componente

```typescript
@Component({
  selector: 'app-ej5',
  imports: [CommonModule, FormsModule],
  templateUrl: './ej5.html',
  styleUrl: './ej5.css',
})
```

**Desglose:**
- `selector: 'app-ej5'`: Usa el componente como `<app-ej5></app-ej5>`
- `imports: [...]`: Módulos necesarios (standalone component)
- `templateUrl`: Ruta al archivo HTML
- `styleUrl`: Ruta al archivo CSS

#### 2.3 - Objeto Usuario

```typescript
usuario = {
    nombre: '',
    email: '',
    edad: 0
}
```

**Explicación:**
- Objeto que almacena los datos del usuario
- **`nombre: ''`**: String vacío inicialmente
- **`email: ''`**: String vacío inicialmente
- **`edad: 0`**: Número 0 inicialmente

**¿Cómo se llena?**
Mediante `[(ngModel)]="usuario.nombre"` en el HTML. Cuando el usuario escribe, estos valores se actualizan automáticamente.

**Ejemplo de flujo:**
```
Estado inicial:
usuario = { nombre: '', email: '', edad: 0 }

Usuario escribe "Juan" en el input de nombre
         ↓
[(ngModel)]="usuario.nombre" detecta el cambio
         ↓
usuario.nombre = "Juan"
usuario = { nombre: 'Juan', email: '', edad: 0 }

Usuario escribe "juan@email.com" en el input de email
         ↓
usuario.email = "juan@email.com"
usuario = { nombre: 'Juan', email: 'juan@email.com', edad: 0 }

Usuario escribe "28" en el input de edad
         ↓
usuario.edad = 28
usuario = { nombre: 'Juan', email: 'juan@email.com', edad: 28 }
```

#### 2.4 - Variable de Control

```typescript
enviado : boolean = false;
```

**Explicación:**
- Variable booleana que controla si el formulario fue enviado
- Se inicializa en `false` (formulario no enviado)
- Controla si se muestra el alert de confirmación

**Estados:**
```
enviado = false → Alert oculto (no se muestra)
enviado = true  → Alert visible (se muestra)
```

#### 2.5 - Método Enviar Formulario

```typescript
enviarFormulario(){
    this.enviado = true;
}
```

**Explicación:**
- Método muy simple que cambia `enviado` a `true`
- Se ejecuta cuando el usuario hace click en "Enviar"
- Causa que el alert de confirmación se muestre

**Flujo completo:**
```
Usuario hace click en "Enviar"
         ↓
(ngSubmit)="enviarFormulario()" se ejecuta
         ↓
this.enviado = true
         ↓
Angular detecta el cambio
         ↓
*ngIf="enviado" ahora es true
         ↓
El alert se renderiza en la pantalla
         ↓
Se muestran los datos: usuario.nombre, usuario.email, usuario.edad
```

#### 2.6 - Método Limpiar Formulario

```typescript
limpiarFormulario(form: any){
    form.resetForm();
    this.enviado = false;
}
```

**Explicación:**

- **Parámetro `form: any`**: Recibe el objeto formulario que pasamos desde el HTML
  - En el HTML: `(click)="limpiarFormulario(form)"`
  - `form` es la variable template reference `#form="ngForm"`

- **`form.resetForm()`**: Método de NgForm que:
  - Vacía todos los campos del formulario
  - Reestablece las propiedades de validación (`touched`, `dirty`, `valid`, etc.)
  - Deja el formulario como nuevo

- **`this.enviado = false`**: Oculta el alert de confirmación

**Flujo completo:**
```
Usuario hace click en "Cancelar"
         ↓
(click)="limpiarFormulario(form)" se ejecuta
         ↓
form.resetForm() vacía todos los campos
  - usuario.nombre = ''
  - usuario.email = ''
  - usuario.edad = 0
  
this.enviado = false oculta el alert
         ↓
El formulario vuelve a su estado inicial
```

**Ejemplo visual:**

Antes de limpiar:
```
Nombre: Juan
Email: juan@email.com
Edad: 28
[Alert visible con los datos]
```

Después de limpiar:
```
Nombre: [vacío]
Email: [vacío]
Edad: [vacío]
[Alert oculto]
```

---

## 3. Estilos CSS (ej5.css)

El archivo CSS está actualmente vacío. Aquí te proporciono estilos recomendados para mejorar la apariencia:

### Estilos Recomendados:

```css
/* Contenedor principal */
.container {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
}

/* Tarjeta del formulario */
.card-shadow {
  background: white;
  border-radius: 12px;
  box-shadow: 0 10px 40px rgba(0, 0, 0, 0.2);
  transition: transform 0.3s ease, box-shadow 0.3s ease;
}

.card-shadow:hover {
  transform: translateY(-5px);
  box-shadow: 0 15px 50px rgba(0, 0, 0, 0.3);
}

/* Título del formulario */
.card-title {
  color: #333;
  font-weight: 600;
  font-size: 24px;
  letter-spacing: 0.5px;
}

/* Etiquetas */
.form-label {
  color: #555;
  font-weight: 500;
  margin-bottom: 8px;
  display: block;
}

/* Inputs */
.form-control {
  border: 2px solid #e0e0e0;
  border-radius: 8px;
  padding: 12px;
  font-size: 16px;
  transition: border-color 0.3s ease, box-shadow 0.3s ease;
}

.form-control:focus {
  border-color: #667eea;
  box-shadow: 0 0 0 4px rgba(102, 126, 234, 0.1);
  outline: none;
}

/* Mensajes de error */
.text-danger {
  color: #dc3545;
  font-size: 14px;
  margin-top: 5px;
  display: block;
  font-weight: 500;
}

/* Botones */
.btn {
  border-radius: 8px;
  font-weight: 600;
  padding: 12px 24px;
  transition: all 0.3s ease;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  font-size: 14px;
}

.btn-primary {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border: none;
  color: white;
}

.btn-primary:hover:not(:disabled) {
  transform: translateY(-2px);
  box-shadow: 0 5px 15px rgba(102, 126, 234, 0.4);
}

.btn-primary:disabled {
  opacity: 0.6;
  cursor: not-allowed;
  background: #ccc;
}

.btn-secondary {
  background-color: #6c757d;
  border: none;
  color: white;
}

.btn-secondary:hover {
  background-color: #5a6268;
  transform: translateY(-2px);
}

/* Alert de éxito */
.alert {
  border-radius: 8px;
  border: none;
  animation: slideIn 0.3s ease;
}

.alert-success {
  background-color: #d4edda;
  color: #155724;
  padding: 20px;
}

.alert-success h5 {
  color: #155724;
  font-weight: 600;
  margin-bottom: 15px;
}

.alert-success p {
  color: #155724;
  font-size: 15px;
  line-height: 1.8;
}

/* Animación de entrada */
@keyframes slideIn {
  from {
    opacity: 0;
    transform: translateY(-10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

/* Responsive */
@media (max-width: 768px) {
  .card-title {
    font-size: 20px;
  }

  .btn {
    padding: 10px 16px;
    font-size: 12px;
  }

  .d-flex {
    flex-direction: column;
  }

  .gap-2 {
    gap: 10px !important;
  }

  .btn {
    width: 100% !important;
  }
}
```

**Explicación de los estilos principales:**

- **Gradiente de fondo**: Crea un fondo atractivo con degradado de colores
- **Tarjeta elevada**: Sombra y efecto hover que hace la tarjeta más interactiva
- **Inputs mejorados**: Bordes suaves y efecto de enfoque azul
- **Botones con gradiente**: Botones modernos y responsivos
- **Animación de alerta**: El alert entra suavemente con una animación
- **Responsive**: Adaptable a dispositivos móviles

---

## 4. Flujo Completo de Ejecución

Veamos paso a paso cómo funciona el componente cuando un usuario interactúa con él:

### Escenario: Un usuario llena el formulario y hace submit

```
┌─────────────────────────────────────────────────────────────┐
│ 1. Carga inicial del componente                             │
│    - usuario = { nombre: '', email: '', edad: 0 }          │
│    - enviado = false                                        │
│    - Formulario visible con campos vacíos                   │
│    - Botón "Enviar" DESHABILITADO (form.invalid = true)   │
│    - Alert oculto                                           │
└─────────────────────────────────────────────────────────────┘
                           ↓
┌─────────────────────────────────────────────────────────────┐
│ 2. Usuario escribe "Juan" en el campo de nombre             │
│    - Evento: (input) detecta el cambio                      │
│    - [(ngModel)]="usuario.nombre" actualiza                │
│    - usuario.nombre = "Juan"                                │
│    - nombre.dirty = true (campo modificado)                 │
│    - nombre.valid = true (no está vacío)                    │
│    - nombre.touched puede ser true si dejó el campo        │
└─────────────────────────────────────────────────────────────┘
                           ↓
┌─────────────────────────────────────────────────────────────┐
│ 3. Usuario escribe "juan@email.com" en email               │
│    - email.valid = true (es un email válido)               │
│    - usuario.email = "juan@email.com"                      │
│    - email.dirty = true                                     │
│    - Los mensajes de error NO se muestran porque:          │
│      email.invalid = false                                  │
└─────────────────────────────────────────────────────────────┘
                           ↓
┌─────────────────────────────────────────────────────────────┐
│ 4. Usuario escribe "28" en el campo de edad                 │
│    - edad.valid = true (28 >= 1)                           │
│    - usuario.edad = 28                                      │
│    - edad.dirty = true                                      │
│    - Ahora: form.invalid = false (todos los campos válidos)│
│    - Botón "Enviar" HABILITADO ✓                           │
└─────────────────────────────────────────────────────────────┘
                           ↓
┌─────────────────────────────────────────────────────────────┐
│ 5. Usuario hace click en "Enviar"                           │
│    - Event: (ngSubmit)="enviarFormulario()"                │
│    - this.enviado = true                                    │
│    - Angular detecta el cambio                              │
└─────────────────────────────────────────────────────────────┘
                           ↓
┌─────────────────────────────────────────────────────────────┐
│ 6. Alert de confirmación aparece                            │
│    - *ngIf="enviado" es ahora true                         │
│    - Se muestra:                                            │
│      Nombre: Juan                                           │
│      Email: juan@email.com                                  │
│      Edad: 28                                               │
└─────────────────────────────────────────────────────────────┘
                           ↓
┌─────────────────────────────────────────────────────────────┐
│ 7. Usuario hace click en "Cancelar"                         │
│    - Event: (click)="limpiarFormulario(form)"             │
│    - form.resetForm() vacía todos los campos               │
│    - usuario = { nombre: '', email: '', edad: 0 }         │
│    - this.enviado = false                                   │
│    - Formulario vuelve al estado inicial                    │
│    - Alert desaparece                                       │
└─────────────────────────────────────────────────────────────┘
```

### Escenario: Usuario intenta enviar sin llenar el formulario

```
┌─────────────────────────────────────────────────────────────┐
│ 1. Carga inicial                                            │
│    - Todos los campos vacíos                                │
│    - form.invalid = true                                    │
│    - Botón "Enviar" DESHABILITADO                          │
└─────────────────────────────────────────────────────────────┘
                           ↓
┌─────────────────────────────────────────────────────────────┐
│ 2. Usuario hace click en el campo de nombre y lo deja      │
│    - nombre.touched = true                                  │
│    - nombre.invalid = true (vacío)                          │
│    - Se muestra el error: "El nombre es obligatorio"       │
│    - El resto de campos también muestran errores            │
│    - Botón "Enviar" sigue DESHABILITADO                    │
└─────────────────────────────────────────────────────────────┘
                           ↓
┌─────────────────────────────────────────────────────────────┐
│ 3. Usuario no puede hacer click en "Enviar"                │
│    - El botón está [disabled]="form.invalid"              │
│    - No pasa nada si intenta hacer click                    │
└─────────────────────────────────────────────────────────────┘
```

---

## 5. Conceptos Clave Aprendidos

### 5.1 - Template Reference Variables (#variable)

```html
<input #nombre="ngModel" [(ngModel)]="usuario.nombre">
```

Permite acceder al control del input desde TypeScript:
- `nombre.value` - valor actual
- `nombre.valid/invalid` - si pasa validaciones
- `nombre.touched/untouched` - si fue interactuado
- `nombre.dirty/pristine` - si fue modificado

### 5.2 - Two-Way Binding

```html
[(ngModel)]="usuario.nombre"
```

Sincronización automática en ambas direcciones:
- HTML → TypeScript: Cuando escribes, `usuario.nombre` se actualiza
- TypeScript → HTML: Cuando `usuario.nombre` cambia, el input se actualiza

### 5.3 - Validaciones de Angular

```html
required          <!-- Campo obligatorio -->
email             <!-- Debe ser email válido -->
min="1"           <!-- Mayor o igual a 1 -->
max="100"         <!-- Menor o igual a 100 -->
minlength="5"     <!-- Mínimo 5 caracteres -->
maxlength="50"    <!-- Máximo 50 caracteres -->
pattern="[0-9]+"  <!-- Patrón regex personalizado -->
```

### 5.4 - Condicionales en HTML

```html
*ngIf="nombre.invalid && (nombre.touched || nombre.dirty)"
```

Solo muestra el error si se cumple la condición.

### 5.5 - Property Binding para Deshabilitar

```html
[disabled]="form.invalid"
```

El botón está deshabilitado mientras el formulario sea inválido.

### 5.6 - Event Binding

```html
(ngSubmit)="enviarFormulario()"
(click)="limpiarFormulario(form)"
```

Ejecuta métodos cuando ocurren eventos específicos.

### 5.7 - NgForm y Métodos

```typescript
form.resetForm()   <!-- Limpia todo el formulario -->
form.invalid       <!-- Devuelve true si hay errores -->
form.valid         <!-- Devuelve true si todo es válido -->
```

---

## 6. Casos de Uso y Ejemplos

### Caso 1: Validación de Nombre
```
Entrada: "" (vacío)
Estado: nombre.invalid = true, nombre.touched = true
Resultado: Error "El nombre es obligatorio"
```

### Caso 2: Validación de Email
```
Entrada: "usuario@email.com"
Estado: email.valid = true
Resultado: Sin error, campo aceptado

Entrada: "usuario@"
Estado: email.invalid = true
Resultado: Error "Introduce un email válido"
```

### Caso 3: Validación de Edad
```
Entrada: 0
Estado: edad.invalid = true (min="1")
Resultado: Error "La edad es obligatoria y debe ser mayor a 0"

Entrada: 25
Estado: edad.valid = true
Resultado: Sin error, campo aceptado
```

### Caso 4: Submit Completo
```
Entrada válida:
- nombre: "Juan García"
- email: "juan@example.com"
- edad: 30

Resultado:
- Alert muestra: "Datos del usuario: Juan García, juan@example.com, 30"
- enviado = true
```

### Caso 5: Reseteo del Formulario
```
Estado anterior al reset:
- usuario = { nombre: 'Juan', email: 'juan@email.com', edad: 28 }
- enviado = true

Click en "Cancelar"
- form.resetForm()
- usuario = { nombre: '', email: '', edad: 0 }
- enviado = false

Resultado: Formulario limpio, alert oculto
```

---

## 7. Resumen Final

El componente `ej5` demuestra:

✅ **Formularios reactivos** con `ngForm`
✅ **Two-way binding** con `[(ngModel)]`
✅ **Validaciones múltiples** (required, email, min)
✅ **Template reference variables** para acceder a controles
✅ **Condicionales dinámicos** para mostrar errores
✅ **Property binding** para deshabilitar botones
✅ **Event binding** para submit y reset
✅ **Objeto de datos** que se sincroniza automáticamente
✅ **Control de estado** con variables booleanas
✅ **Métodos reutilizables** (enviarFormulario, limpiarFormulario)

Este es un componente fundamental que enseña cómo manejar formularios completos en Angular con validación profesional y feedback visual al usuario.

---

## 8. Mejoras Futuras Posibles

- Agregar validación personalizada
- Implementar peticiones HTTP para guardar datos
- Añadir campos adicionales (teléfono, dirección, etc.)
- Mostrar errores más específicos por tipo de validación
- Agregar loading mientras se envían los datos
- Implementar confirmación antes de enviar
- Guardar borradores automáticamente

---

**📌 Nota Final:** Este formulario es un excelente punto de partida para aprender cómo trabajar con formularios en Angular. Recuerda que en proyectos más grandes, es recomendable usar Reactive Forms en lugar de Template-Driven Forms para mayor control y escalabilidad.
