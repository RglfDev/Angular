# Explicación del componente Generador de Contraseñas

Este proyecto implementa un **generador automático de contraseñas seguras**. El usuario especifica la longitud deseada, y el sistema genera una contraseña aleatoria usando mayúsculas, minúsculas y números. Además, incluye un botón para copiar la contraseña generada al portapapeles.

---

## 1) Código completo de generador-contrasenas.ts

```ts
import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-generador-contrasenas',
  imports: [CommonModule,FormsModule],
  templateUrl: './generador-contrasenas.html',
  styleUrl: './generador-contrasenas.css',
})
export class GeneradorContrasenas {

  private caracteres: string = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
  longitud : number = 8
  nuevaContrasena: string = ''

  generarContrasena(){
    let resultado = ''
    for(let i = 0; i<this.longitud; i++){
      const randomIndex = Math.floor(Math.random() * this.caracteres.length);
      resultado += this.caracteres.charAt(randomIndex);
    }
    this.nuevaContrasena = resultado
  }

  submitForm(){
    this.nuevaContrasena = ''
    this.generarContrasena()
  }

  copy(){
    
  if (!this.nuevaContrasena) return;

       navigator.clipboard.writeText(this.nuevaContrasena);
  }

}
```

---

## 2) Explicación del archivo generador-contrasenas.ts

### 2.1 Importaciones

```ts
import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
```

**Qué hace y por qué:**
- `Component`: permite declarar un componente de Angular.
- `CommonModule`: proporciona directivas como `*ngIf`.
- `FormsModule`: habilita `ngModel` para vincular el input con el componente.

---

### 2.2 Decorador del componente

```ts
@Component({
  selector: 'app-generador-contrasenas',
  imports: [CommonModule,FormsModule],
  templateUrl: './generador-contrasenas.html',
  styleUrl: './generador-contrasenas.css',
})
```

**Qué hace y por qué:**
- `selector`: nombre de la etiqueta HTML para usar este componente.
- `imports`: módulos necesarios.
- `templateUrl`: archivo HTML del componente.
- `styleUrl`: archivo CSS para estilos.

---

### 2.3 Pool de caracteres: `caracteres`

```ts
private caracteres: string = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
```

**Qué hace:**
- Almacena todos los caracteres disponibles para generar la contraseña.
- Incluye: mayúsculas (A-Z), minúsculas (a-z) y números (0-9).

**¿Por qué `private`?**
- `private` significa que esta variable solo se puede usar dentro del componente.
- No se puede acceder desde el HTML ni desde otros componentes.
- Es una buena práctica para variables que son solo internas.

**Por qué:**
- Centraliza el pool de caracteres en un solo lugar.
- Fácil de modificar si quieres añadir caracteres especiales (!, @, #, etc.).

---

### 2.4 Longitud de la contraseña: `longitud`

```ts
longitud : number = 8
```

**Qué hace:**
- Guarda la longitud deseada de la contraseña.
- Se inicializa en 8 caracteres.

**Por qué:**
- El usuario puede cambiar este valor desde el input HTML.
- Se usa en el bucle para saber cuántos caracteres generar.

---

### 2.5 Contraseña generada: `nuevaContrasena`

```ts
nuevaContrasena: string = ''
```

**Qué hace:**
- Guarda la contraseña generada.
- Se inicializa vacía.

**Por qué:**
- Se muestra en el HTML después de generar.
- Es la contraseña que el usuario puede copiar.

---

### 2.6 Función `generarContrasena()`

```ts
generarContrasena(){
  let resultado = ''
  for(let i = 0; i<this.longitud; i++){
    const randomIndex = Math.floor(Math.random() * this.caracteres.length);
    resultado += this.caracteres.charAt(randomIndex);
  }
  this.nuevaContrasena = resultado
}
```

**Qué hace:**
- Genera una contraseña aleatoria con la longitud especificada.

**Explicación paso a paso:**

#### 1. Inicializar variable vacía
```ts
let resultado = ''
```
- Empieza con una cadena vacía que iremos rellenando.

#### 2. Bucle: repetir `longitud` veces
```ts
for(let i = 0; i<this.longitud; i++){
```
- Si `longitud = 8`, el bucle itera 8 veces.
- Cada iteración añade un carácter aleatorio.

#### 3. Generar índice aleatorio
```ts
const randomIndex = Math.floor(Math.random() * this.caracteres.length);
```

**¿Qué hace?**
- `Math.random()` genera un decimal entre 0 y 1 (ej: 0.34567).
- `this.caracteres.length` es la cantidad de caracteres disponibles (62).
- `Math.random() * 62` genera un decimal entre 0 y 62 (ej: 21.4).
- `Math.floor()` redondea hacia abajo (21).
- Resultado: índice aleatorio entre 0 y 61.

**Ejemplo:**
- `caracteres.length = 62` (26 mayúsculas + 26 minúsculas + 10 números).
- `Math.random() = 0.5`.
- `0.5 * 62 = 31`.
- `Math.floor(31) = 31`.
- Seleccionamos el carácter en posición 31.

#### 4. Añadir carácter a la contraseña
```ts
resultado += this.caracteres.charAt(randomIndex);
```

**¿Qué hace?**
- `charAt(randomIndex)` obtiene el carácter en esa posición.
- `+=` lo añade a la cadena `resultado`.

**Ejemplo:**
- Si `randomIndex = 5` → `charAt(5) = 'F'`.
- `resultado = 'F'`.
- En la siguiente iteración, podría ser `'Fa'`, luego `'Fa3'`, etc.

#### 5. Guardar resultado
```ts
this.nuevaContrasena = resultado
```
- La contraseña generada se guarda en `nuevaContrasena`.
- Se muestra en el HTML.

---

### 2.7 Función `submitForm()`

```ts
submitForm(){
  this.nuevaContrasena = ''
  this.generarContrasena()
}
```

**Qué hace:**
- Se ejecuta cuando el usuario pulsa el botón "Generar".
- Limpia la contraseña anterior (la pone en blanco).
- Genera una nueva contraseña.

**Por qué:**
- Así el usuario ve claramente que se generó una nueva.
- Es el handler del evento `(ngSubmit)` del formulario.

---

### 2.8 Función `copy()`

```ts
copy(){
  if (!this.nuevaContrasena) return;
  navigator.clipboard.writeText(this.nuevaContrasena);
}
```

**Qué hace:**
- Copia la contraseña al portapapeles.

**Explicación:**

#### 1. Validar que hay contraseña
```ts
if (!this.nuevaContrasena) return;
```
- Si `nuevaContrasena` está vacía, la función se detiene.
- No intenta copiar nada.

**¿Por qué?**
- Evita errores si el usuario pulsa "Copiar" sin generar nada primero.

#### 2. Copiar al portapapeles
```ts
navigator.clipboard.writeText(this.nuevaContrasena);
```

**¿Qué es `navigator.clipboard`?**
- Es una API del navegador que accede al portapapeles.
- `writeText()` copia texto al portapapeles.

**Ejemplo:**
- Usuario pulsa "Copiar".
- `navigator.clipboard.writeText('aB3xYz9K')` copia esa contraseña.
- El usuario puede pegarla con Ctrl+V en cualquier lugar.

---

## 3) Código completo de generador-contrasenas.html

```html
<div>
    <div>
        <h1>Generador automático de contraseñas</h1>
    </div>
    <form #form="ngForm" (ngSubmit)="submitForm()">
        <label>Introduce el numero de caracteres de largo</label>
    <input
    type="number"
    name="inputLong"
    #inputLong="ngModel"
    [(ngModel)]="longitud"/>

    <button type="submit">Generar</button>
    </form>
    <div>
        <h4>Contraseña generada: {{nuevaContrasena}}</h4>
    </div>
    <div>
        <button (click)="copy()">Copiar</button>
    </div>
</div>
```

---

## 4) Explicación del HTML (bloque por bloque)

### 4.1 Título

```html
<h1>Generador automático de contraseñas</h1>
```

**Qué hace:**
- Muestra el título del componente.

---

### 4.2 Formulario

```html
<form #form="ngForm" (ngSubmit)="submitForm()">
```

**Qué atributos tiene y por qué:**

#### `#form="ngForm"`
- Crea una referencia local al formulario.
- Permite acceder al estado del formulario si lo necesitamos.

#### `(ngSubmit)="submitForm()"`
- Se ejecuta cuando el usuario pulsa el botón "Generar" o presiona Enter.
- Llama a la función `submitForm()`.

**¿Por qué usar formulario?**
- Es la forma correcta en Angular para manejar envíos de datos.
- Permite usar validaciones y mejor control del flujo.

---

### 4.3 Etiqueta e input de longitud

```html
<label>Introduce el numero de caracteres de largo</label>
<input
  type="number"
  name="inputLong"
  #inputLong="ngModel"
  [(ngModel)]="longitud"/>
```

**Qué atributos tiene y por qué:**

#### `type="number"`
- Solo permite números.
- Muestra un spinner para incrementar/decrementar.

#### `name="inputLong"`
- Identificador del input.
- Obligatorio para que `ngModel` funcione en formularios.

#### `#inputLong="ngModel"`
- Crea una referencia local al control del input.
- Podría usarse para validaciones avanzadas.

#### `[(ngModel)]="longitud"`
- **Enlace bidireccional**.
- Cuando el usuario escribe, `longitud` se actualiza automáticamente.
- Cuando `longitud` cambia, el input se actualiza.

**¿Cómo funciona?**
- Usuario escribe "12" → `longitud = 12`.
- La siguiente contraseña tendrá 12 caracteres.

---

### 4.4 Botón de generación

```html
<button type="submit">Generar</button>
```

**Qué hace:**
- Al pulsarlo, dispara el evento `(ngSubmit)` del formulario.
- Ejecuta `submitForm()`.

**¿Por qué `type="submit"`?**
- Es la forma correcta de enviar un formulario.
- Permite que Enter también genere la contraseña.

---

### 4.5 Mostrar la contraseña

```html
<h4>Contraseña generada: {{nuevaContrasena}}</h4>
```

**Qué hace:**
- Muestra la contraseña generada en tiempo real.
- Si `nuevaContrasena` está vacía, solo muestra "Contraseña generada:".

**Ejemplo:**
- Sin generar: "Contraseña generada: ".
- Después de generar: "Contraseña generada: aB3xYz9K".

---

### 4.6 Botón de copiar

```html
<button (click)="copy()">Copiar</button>
```

**Qué hace:**
- Al pulsarlo, ejecuta `copy()`.
- Copia la contraseña al portapapeles.

**¿Por qué `(click)` en lugar de `(ngSubmit)`?**
- No es parte de un formulario.
- Es solo un evento de botón normal.

---

## 5) Flujo completo de funcionamiento

```
1. Usuario abre el componente
   ↓
2. Ve el input con valor por defecto (8)
   ↓
3. Opcionalmente cambia el número (ej: 16)
   [(ngModel)] actualiza longitud a 16
   ↓
4. Pulsa "Generar"
   (ngSubmit) ejecuta submitForm()
   ↓
5. submitForm() limpia nuevaContrasena y llama a generarContrasena()
   ↓
6. generarContrasena() genera 16 caracteres aleatorios
   ↓
7. La contraseña aparece en el HTML
   ↓
8. Usuario pulsa "Copiar"
   (click) ejecuta copy()
   ↓
9. navigator.clipboard copia al portapapeles
   ↓
10. Usuario puede pegarla en cualquier lugar
```

---

## 6) Conceptos clave

**Aleatoriedad:**
- `Math.random()` genera decimales entre 0 y 1.
- Se multiplica por la cantidad de caracteres.
- Se redondea con `Math.floor()` para obtener un índice.

**Bucles:**
- `for` repite la generación de caracteres.
- Número de repeticiones = longitud deseada.

**Concatenación:**
- `+=` añade caracteres uno a uno.
- Resultado final es la contraseña completa.

**Portapapeles:**
- `navigator.clipboard.writeText()` es una API moderna.
- Permite copiar texto sin necesidad de librerías externas.

---

## 7) Mejoras posibles

Si quieres mejorar este generador, podrías:
- Añadir caracteres especiales (!@#$%^&*).
- Permitir incluir/excluir mayúsculas, minúsculas o números.
- Mostrar la fortaleza de la contraseña (débil, media, fuerte).
- Generar múltiples contraseñas a la vez.
