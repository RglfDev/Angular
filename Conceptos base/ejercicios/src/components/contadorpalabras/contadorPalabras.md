# Explicación del componente ContadorPalabras

Este componente sirve para **contar palabras y letras** en un texto escrito por el usuario. A medida que se escribe, el contador se actualiza en **tiempo real** y, además, se muestra una validación sencilla cuando se alcanza el **límite de 200 caracteres**.

---

## 1) Código completo de contadorpalabras.ts

```ts
import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule, NgModel, ValidationErrors } from '@angular/forms';

@Component({
  selector: 'app-contadorpalabras',
  imports: [CommonModule,FormsModule],
  templateUrl: './contadorpalabras.html',
  styleUrl: './contadorpalabras.css',
})
export class Contadorpalabras {

frase : string = '';
letras:number =0;
palabras:number=0
arrayPalabras:string[] =  []


descifrar() {

this.letras = this.frase.replace(/\s/g, '').length;

  const textoLimpio = this.frase.trim();

  if (textoLimpio === '') {
    this.palabras = 0;
    this.arrayPalabras = [];
  } else {
    this.arrayPalabras = textoLimpio.split(/\s+/);
    this.palabras = this.arrayPalabras.length;
  }
}

resetInput(){
  this.frase=''
  this.letras = 0;
  this.palabras = 0;
  this.arrayPalabras = []
}


}
```

---

## 2) Explicación del archivo contadorpalabras.ts

### 2.1 Importaciones

```ts
import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule, NgModel, ValidationErrors } from '@angular/forms';
```

**Qué hace y por qué:**
- `Component`: permite declarar el componente.
- `CommonModule`: da acceso a directivas comunes como `*ngIf`.
- `FormsModule`: habilita `ngModel` para el enlace bidireccional con el formulario.
- `NgModel` y `ValidationErrors`: están importados, pero **no se usan** en este archivo. Si no los necesitas, se pueden quitar para simplificar.

---

### 2.2 Decorador del componente

```ts
@Component({
  selector: 'app-contadorpalabras',
  imports: [CommonModule,FormsModule],
  templateUrl: './contadorpalabras.html',
  styleUrl: './contadorpalabras.css',
})
```

**Qué hace y por qué:**
- `selector`: etiqueta HTML para usar el componente.
- `imports`: módulos necesarios (`CommonModule` y `FormsModule`).
- `templateUrl`: HTML del componente.
- `styleUrl`: CSS del componente.

---

### 2.3 Estado del componente (propiedades)

```ts
frase : string = '';
letras:number =0;
palabras:number=0
arrayPalabras:string[] =  []
```

**Qué hace y por qué:**
- `frase`: texto que escribe el usuario.
- `letras`: número de letras **sin contar espacios**.
- `palabras`: número de palabras.
- `arrayPalabras`: lista de palabras para contar fácilmente con `length`.

---

### 2.4 Función `descifrar()`

```ts
this.letras = this.frase.replace(/\s/g, '').length;
```

**Qué hace:**
- Elimina los espacios (`\s`) y cuenta solo letras.

**Por qué:**
- Un contador de letras normalmente no cuenta espacios como letras.

---

```ts
const textoLimpio = this.frase.trim();
```

**Qué hace:**
- Elimina espacios al inicio y al final.

**Por qué:**
- Así evitamos contar palabras vacías si el usuario solo pone espacios.

---

```ts
if (textoLimpio === '') {
  this.palabras = 0;
  this.arrayPalabras = [];
} else {
  this.arrayPalabras = textoLimpio.split(/\s+/);
  this.palabras = this.arrayPalabras.length;
}
```

**Qué hace:**
- Si el texto está vacío, las palabras son 0.
- Si hay contenido, divide por espacios (uno o más) y cuenta palabras.

**Por qué:**
- Evita errores cuando el texto está vacío y cuenta correctamente cuando hay múltiples espacios entre palabras.

---

### 2.5 Función `resetInput()`

```ts
resetInput(){
  this.frase=''
  this.letras = 0;
  this.palabras = 0;
  this.arrayPalabras = []
}
```

**Qué hace y por qué:**
- Limpia el texto y reinicia los contadores para empezar de nuevo sin recargar la página.

---

## 3) Código completo de contadorpalabras.html

```html
<div class="container mt-4">
  <div class="card p-4 shadow-sm">
    <h2 class="text-center mb-4">Contador de palabras y letras</h2>
    
    <div class="mb-3">
      <input
        type="text"
        maxlength="200"
        name="inputFrase"
        #textarea="ngModel"
        [(ngModel)]="frase"
        (ngModelChange)="descifrar()"
        class="form-control"
        [class.is-invalid]="letras == 200"
        rows="10" 
        cols="50"/>

      <ul class="text-danger list-unstyled mt-2" 
          *ngIf="(textarea.dirty || textarea.touched) && letras == 200"> 
          <li><i class="bi bi-exclamation-triangle"></i> Solo puedes poner hasta 200 caracteres</li> 
      </ul>
    </div>
    
    <div class="mt-3 p-3 bg-light border rounded">
      <h3 class="h5">Número de palabras: <span class="badge bg-primary">{{ palabras }}</span></h3>
      <h3 class="h5">Número de letras: <span class="badge bg-secondary">{{ letras }}</span></h3>
      
      <button type="button" class="btn btn-danger mt-3" (click)="resetInput()">Reset</button>
    </div>
  </div>
</div>
```

---

## 4) Explicación del HTML (bloque por bloque)

### 4.1 Contenedor principal

```html
<div class="container mt-4">
  <div class="card p-4 shadow-sm">
```

**Qué hace:**
- Crea un contenedor con margen superior.
- La tarjeta (`card`) agrupa todo el contenido con un estilo limpio y ligero.

---

### 4.2 Título

```html
<h2 class="text-center mb-4">Contador de palabras y letras</h2>
```

**Qué hace:**
- Muestra el título del componente centrado.

---

### 4.3 Zona del input (lo más importante)

```html
<input
  type="text"
  maxlength="200"
  name="inputFrase"
  #textarea="ngModel"
  [(ngModel)]="frase"
  (ngModelChange)="descifrar()"
  class="form-control"
  [class.is-invalid]="letras == 200"
  rows="10" 
  cols="50"/>
```

**Qué hace cada atributo y por qué es necesario:**
- `type="text"`: indica que el input recibe texto.
- `maxlength="200"`: limita a 200 caracteres.
- `name="inputFrase"`: obligatorio para que `ngModel` funcione en formularios de plantilla.
- `#textarea="ngModel"`: crea una referencia local al control para poder consultar su estado (`touched`, `dirty`).
- `[(ngModel)]="frase"`: **enlace bidireccional**.
  - Lo que escribes va a `frase`.
  - Si `frase` cambia, el input se actualiza.
- `(ngModelChange)="descifrar()"`: **evento de cambio**.
  - Cada pulsación llama a `descifrar()` para recalcular letras y palabras en tiempo real.
- `class="form-control"`: estilo de Bootstrap.
- `[class.is-invalid]="letras == 200"`: añade una clase de error cuando llegas a 200 letras.
- `rows` y `cols`: en un `input` no tienen efecto visual (se usan en `textarea`). Están aquí, pero no afectan.

---

### 4.4 Validación visual (límite de caracteres)

```html
<ul class="text-danger list-unstyled mt-2" 
    *ngIf="(textarea.dirty || textarea.touched) && letras == 200"> 
    <li><i class="bi bi-exclamation-triangle"></i> Solo puedes poner hasta 200 caracteres</li> 
</ul>
```

**Qué hace:**
- Muestra un aviso solo cuando el usuario ha interactuado con el input y llega al límite.

**Por qué:**
- Evita mostrar el mensaje antes de escribir.
- La condición usa `dirty` o `touched` para asegurar que hubo interacción real.

---

### 4.5 Bloque de resultados

```html
<div class="mt-3 p-3 bg-light border rounded">
  <h3 class="h5">Número de palabras: <span class="badge bg-primary">{{ palabras }}</span></h3>
  <h3 class="h5">Número de letras: <span class="badge bg-secondary">{{ letras }}</span></h3>
```

**Qué hace:**
- Muestra el total de palabras y letras en tiempo real.
- Usa `badge` para destacar los números.

---

### 4.6 Botón de reset

```html
<button type="button" class="btn btn-danger mt-3" (click)="resetInput()">Reset</button>
```

**Qué hace:**
- Llama a `resetInput()` para limpiar el formulario.

---

**Por qué:**
- Permite empezar de cero sin recargar la página.

---

## 5) Resumen sencillo

1. El usuario escribe en el input.
2. `ngModel` actualiza `frase`.
3. `(ngModelChange)` llama a `descifrar()`.
4. Se recalculan letras y palabras.
5. El HTML muestra los resultados y la validación en tiempo real.

---

Si quieres, puedo simplificar aún más la explicación o añadir un diagrama del flujo para novatos.
