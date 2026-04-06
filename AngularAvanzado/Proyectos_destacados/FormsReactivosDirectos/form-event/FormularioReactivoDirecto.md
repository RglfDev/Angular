# Formulario Reactivo Directo

## ¿De qué trata este proyecto?
Este proyecto es una pequeña aplicación en Angular donde creamos un **formulario reactivo** para registrar un evento. El formulario permite introducir la información del evento (nombre, fecha y ubicación) y también gestionar una lista dinámica de **invitados**, donde puedes agregar y eliminar personas.

La idea es practicar **Reactive Forms** con `FormGroup`, `FormArray`, validaciones y mensajes de error, todo **directamente en el componente principal**.

---

## Estructura de carpetas y archivos

```
form-event/
├─ .angular/
├─ .vscode/
├─ node_modules/
├─ public/
├─ src/
│  ├─ app/
│  │  ├─ app.config.ts
│  │  ├─ app.css
│  │  ├─ app.html
│  │  └─ app.ts
│  ├─ index.html
│  ├─ main.ts
│  └─ styles.css
├─ angular.json
├─ package.json
├─ package-lock.json
├─ pasos.md
├─ README.md
├─ tsconfig.json
├─ tsconfig.app.json
└─ tsconfig.spec.json
```

---

## Tutorial paso a paso (muy detallado y para novatos)

A continuación vamos a construir el proyecto siguiendo el contenido de [pasos.md](pasos.md), con código completo y explicación bloque por bloque.

---

### 1) Instalar Bootstrap

Para dar un estilo rápido y agradable, instalamos Bootstrap:

```bash
npm install bootstrap
```

> **¿Qué hace esto?**
> Descarga Bootstrap en tu proyecto para poder usar sus estilos.

---

### 2) Actualizar `tsconfig.json`

Necesitamos habilitar `module` en `esnext` y `moduleResolution` en `node` para que Angular encuentre correctamente los módulos de Bootstrap.

**Contenido completo recomendado de `tsconfig.json`:**

```json
{
  "compilerOptions": {
    "experimentalDecorators": true,
    "importHelpers": true,
    "target": "ES2022",
    "module": "esnext",
    "moduleResolution": "node"
  }
}
```

> **¿Qué significa?**
> - `module: esnext`: usa la sintaxis moderna de módulos.
> - `moduleResolution: node`: hace que la resolución de módulos sea compatible con Node.js.

---

### 3) Preparar el componente `App`

Trabajaremos **todo directamente en el componente principal** (`App`). Para ello importamos **Reactive Forms** y `CommonModule`.

**Archivo completo: `src/app/app.ts`**

```ts
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  AbstractControl,
  FormArray,
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';

@Component({
  selector: 'app-root',
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  formEvento: FormGroup;

  constructor(private fb: FormBuilder) {
    this.formEvento = this.fb.group({
      nombreEvento: ['', [Validators.required, Validators.minLength(5)]],
      fechaEvento: ['', [Validators.required, this.fechaFuturaValidador]],
      ubicacion: ['', Validators.required],
      invitados: this.fb.array([], Validators.required)
    });
  }

  // Acceso fácil al FormArray de invitados
  get invitados(): FormArray {
    return this.formEvento.get('invitados') as FormArray;
  }

  // Validador personalizado: la fecha debe ser futura
  fechaFuturaValidador(control: AbstractControl) {
    if (!control.value) return null;

    const fechaEvento = new Date(control.value);
    const hoy = new Date();

    if (fechaEvento <= hoy) {
      return { fechaInvalida: true };
    }

    return null;
  }

  // Crea un FormGroup para un invitado
  crearInvitado(): FormGroup {
    return this.fb.group({
      nombre: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      edad: ['']
    });
  }

  // Agrega un invitado al FormArray
  agregarInvitado() {
    this.invitados.push(this.crearInvitado());
  }

  // Elimina un invitado por índice
  eliminarInvitado(index: number) {
    this.invitados.removeAt(index);
  }

  // Enviar formulario
  enviar() {
    if (this.formEvento.invalid) {
      this.formEvento.markAllAsTouched();
      return;
    }

    alert('Evento Guardado con éxito!');
  }

  // Evita añadir un nuevo invitado si el último está inválido
  get ultimoInvitadoInvalido(): boolean {
    if (this.invitados.length === 0) return false;
    return this.invitados.at(this.invitados.length - 1)?.invalid ?? true;
  }
}
```

---

#### 3.1) Explicación del bloque de imports

```ts
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  AbstractControl,
  FormArray,
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';
```

- `ReactiveFormsModule` permite usar formularios reactivos.
- `FormGroup` representa un formulario completo.
- `FormArray` permite manejar una lista dinámica de invitados.
- `Validators` trae validaciones listas para usar (required, email, etc.).
- `AbstractControl` es el tipo base que usamos en el validador personalizado.

---

#### 3.2) Decorador `@Component`

```ts
@Component({
  selector: 'app-root',
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
```

- `imports`: aquí declaramos qué módulos necesita este componente.
- `templateUrl`: el HTML del componente.
- `styleUrl`: estilos propios del componente.

---

#### 3.3) Variable principal del formulario

```ts
formEvento: FormGroup;
```

- Guardamos aquí todo el formulario.
- Es la “raíz” del formulario reactivo.

---

#### 3.4) Constructor y creación del formulario

```ts
constructor(private fb: FormBuilder) {
  this.formEvento = this.fb.group({
    nombreEvento: ['', [Validators.required, Validators.minLength(5)]],
    fechaEvento: ['', [Validators.required, this.fechaFuturaValidador]],
    ubicacion: ['', Validators.required],
    invitados: this.fb.array([], Validators.required)
  });
}
```

- `FormBuilder` simplifica la creación de formularios.
- Cada campo tiene un valor inicial y sus validaciones.

---

#### 3.5) Getter para invitados

```ts
get invitados(): FormArray {
  return this.formEvento.get('invitados') as FormArray;
}
```

- Nos permite escribir `this.invitados` en lugar de buscar el control cada vez.

---

#### 3.6) Validador de fecha futura

```ts
fechaFuturaValidador(control: AbstractControl) {
  if (!control.value) return null;

  const fechaEvento = new Date(control.value);
  const hoy = new Date();

  if (fechaEvento <= hoy) {
    return { fechaInvalida: true };
  }

  return null;
}
```

- Si la fecha es hoy o pasada, devuelve un error `fechaInvalida`.
- Si está correcta, devuelve `null`.

---

#### 3.7) Crear un invitado

```ts
crearInvitado(): FormGroup {
  return this.fb.group({
    nombre: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]],
    edad: ['']
  });
}
```

- Cada invitado es un `FormGroup` independiente.
- Tiene sus propios campos y validaciones.

---

#### 3.8) Agregar y eliminar invitados

```ts
agregarInvitado() {
  this.invitados.push(this.crearInvitado());
}

eliminarInvitado(index: number) {
  this.invitados.removeAt(index);
}
```

- `push` añade un invitado nuevo.
- `removeAt` elimina el invitado según su posición.

---

#### 3.9) Enviar formulario

```ts
enviar() {
  if (this.formEvento.invalid) {
    this.formEvento.markAllAsTouched();
    return;
  }

  alert('Evento Guardado con éxito!');
}
```

- Si hay errores, marcamos todo como tocado para mostrar mensajes.
- Si todo está bien, mostramos un mensaje de éxito.

---

#### 3.10) Controlar si el último invitado es inválido

```ts
get ultimoInvitadoInvalido(): boolean {
  if (this.invitados.length === 0) return false;
  return this.invitados.at(this.invitados.length - 1)?.invalid ?? true;
}
```

- Evita que agregues otro invitado si el último está mal relleno.

---

### 4) Crear el HTML del formulario

**Archivo completo: `src/app/app.html`**

```html
<div class="container">
  <h1>Eventos</h1>
  <form [formGroup]="formEvento" (ngSubmit)="enviar()">

    <h4>Informacion del Evento</h4>
    <div class="seccion-info">
      <label>Evento:
        <input type="text" formControlName="nombreEvento">
      </label>
      <div class="error" *ngIf="formEvento.get('nombreEvento')?.touched && formEvento.get('nombreEvento')?.invalid">
        <small *ngIf="formEvento.get('nombreEvento')?.errors?.['required']">El nombre es requerido.</small>
        <small *ngIf="formEvento.get('nombreEvento')?.errors?.['minlength']">Mínimo 5 caracteres.</small>
      </div>

      <label>Fecha del Evento:
        <input type="date" formControlName="fechaEvento">
      </label>
      <div class="error" *ngIf="formEvento.get('fechaEvento')?.touched && formEvento.get('fechaEvento')?.invalid">
        <small *ngIf="formEvento.get('fechaEvento')?.errors?.['required']">La fecha es obligatoria.</small>
        <small *ngIf="formEvento.get('fechaEvento')?.errors?.['fechaInvalida']">Debe ser posterior a hoy.</small>
      </div>

      <label>Ubicación del Evento:
        <input type="text" formControlName="ubicacion">
      </label>
      <div class="error" *ngIf="formEvento.get('ubicacion')?.touched && formEvento.get('ubicacion')?.invalid">
        <small *ngIf="formEvento.get('ubicacion')?.errors?.['required']">La ubicación es requerida.</small>
      </div>
    </div>

    <hr>

    <div class="header-invitados">
      <h4>Invitados</h4>
      <button class="btn-add" [disabled]="ultimoInvitadoInvalido" type="button" (click)="agregarInvitado()">Añadir Invitado</button>
    </div>

    <div formArrayName="invitados">
      <div class="invitado" *ngFor="let invitado of invitados.controls; let i = index" [formGroupName]="i">

        <h5>Invitado {{ i + 1 }}</h5>

        <label>Nombre:
          <input type="text" placeholder="Nombre del Invitado" formControlName="nombre">
        </label>
        <div class="error" *ngIf="invitado.get('nombre')?.touched && invitado.get('nombre')?.invalid">
          <small *ngIf="invitado.get('nombre')?.errors?.['required']">El nombre es requerido.</small>
        </div>

        <label>Email:
          <input type="email" placeholder="Email del Invitado" formControlName="email">
        </label>
        <div class="error" *ngIf="invitado.get('email')?.touched && invitado.get('email')?.invalid">
          <small *ngIf="invitado.get('email')?.errors?.['required']">El email es requerido.</small>
          <small *ngIf="invitado.get('email')?.errors?.['email']">Email no válido.</small>
        </div>

        <label>Edad:
          <input type="number" placeholder="Edad del Invitado" formControlName="edad">
        </label>
        <div class="error" *ngIf="invitado.get('edad')?.touched && invitado.get('edad')?.invalid">
          <small *ngIf="invitado.get('edad')?.errors?.['min']">La edad debe ser mayor que 0.</small>
        </div>

        <button type="button" class="btn-delete" (click)="eliminarInvitado(i)">Eliminar Invitado</button>
      </div>
    </div>

    <div class="actions mt-3">
      <button class="btn-submit" type="submit" [disabled]="formEvento.invalid || invitados.length === 0">Guardar Evento</button>
    </div>

  </form>
</div>
```

---

#### 4.1) Enlace del formulario

```html
<form [formGroup]="formEvento" (ngSubmit)="enviar()">
```

- `formGroup` conecta el HTML con el `FormGroup` del componente.
- `ngSubmit` llama al método `enviar()`.

---

#### 4.2) Campos del evento

```html
<input type="text" formControlName="nombreEvento">
<input type="date" formControlName="fechaEvento">
<input type="text" formControlName="ubicacion">
```

- Cada input está conectado a su control con `formControlName`.

---

#### 4.3) Mensajes de error

```html
<div class="error" *ngIf="formEvento.get('nombreEvento')?.touched && formEvento.get('nombreEvento')?.invalid">
  <small *ngIf="formEvento.get('nombreEvento')?.errors?.['required']">El nombre es requerido.</small>
  <small *ngIf="formEvento.get('nombreEvento')?.errors?.['minlength']">Mínimo 5 caracteres.</small>
</div>
```

- Solo se muestran si el campo fue tocado y es inválido.

---

#### 4.4) FormArray de invitados

```html
<div formArrayName="invitados">
  <div class="invitado" *ngFor="let invitado of invitados.controls; let i = index" [formGroupName]="i">
```

- `formArrayName` conecta el array.
- `*ngFor` crea un bloque por cada invitado.
- `formGroupName` enlaza el `FormGroup` individual.

---

#### 4.5) Botones

```html
<button class="btn-add" [disabled]="ultimoInvitadoInvalido" type="button" (click)="agregarInvitado()">Añadir Invitado</button>
<button type="button" class="btn-delete" (click)="eliminarInvitado(i)">Eliminar Invitado</button>
<button class="btn-submit" type="submit" [disabled]="formEvento.invalid || invitados.length === 0">Guardar Evento</button>
```

- **Añadir**: crea un invitado nuevo.
- **Eliminar**: borra el invitado elegido.
- **Guardar**: solo se habilita si el formulario es válido.

---

## ¡Listo!

Con esto tienes un **formulario reactivo completo**, validaciones, mensajes de error y una lista dinámica de invitados. Es una base perfecta para aprender Reactive Forms en Angular.

Si quieres, puedo añadir estilos en [src/app/app.css](src/app/app.css) y mejorar la UI con Bootstrap para dejarlo todavía más bonito.