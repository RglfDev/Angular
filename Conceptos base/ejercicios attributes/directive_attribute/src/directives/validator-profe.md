# 📌 Directiva: validator-profe.ts

## 🎯 ¿Qué hace esta directiva?

La directiva **`ValidarInputDirective`** (también llamada `validator-profe`) permite **validar inputs en tiempo real** comprobando que el texto ingresado cumple con una longitud mínima requerida. Cambia el color del borde del input a **rojo si no es válido** o **verde si es válido**. Además, proporciona métodos que pueden ser llamados desde el componente padre para realizar validaciones de forma programática.

### 🎪 Objetivo Final
- ✅ Validar la longitud mínima del texto en un input
- ✅ Mostrar visualmente si el input es válido (verde) o inválido (rojo)
- ✅ Permitir que el componente padre acceda a métodos de validación
- ✅ Usar `exportAs` para crear una referencia en el HTML
- ✅ Gestionar el estado del borde dinámicamente
- ✅ Implementar un método reset para limpiar el estado

---

## 📄 Código Completo de la Directiva

```typescript
import { Directive, ElementRef, EventEmitter, HostBinding, HostListener, input, Input, Output } from '@angular/core';
import { elementAt } from 'rxjs';
 
@Directive({
  selector: '[appValidarInputDirective]',
  exportAs: 'validacionInput',
  standalone:true
})
export class ValidarInputDirective {
 
  @Input() longitudMin:number = 5;

  @HostBinding('style.border') border:string='';
  @HostBinding('style.padding') padding: string = "5px";
 
  validar(text:string):boolean{
    if(!text || text.length < this.longitudMin){
      this.border ="2px solid red";
      return false;
    }else{
      this.border = "2px solid green";
      return true;
    }
  }
 
 
  reset(){
    this.border = "";
  }
}
```

---

## 🔧 Código Relevante de app.ts

```typescript
// Sexta direciva (validator-profe)

valorInput: string = '';
mensaje: string = '';

@ViewChild('input', {static:true})
inputDirective!: ValidarInputDirective;

validarCampo(){
  if(!this.valorInput){
    this.mensaje = 'El campo no puede estar vacío';
    this.inputDirective.validar(this.valorInput);
  }else if(this.valorInput.length <this.inputDirective.longitudMin){
    this.mensaje = `El campo debe tener al menos ${this.inputDirective.longitudMin} caracteres`;
    this.inputDirective.validar(this.valorInput);
  } else {
    this.mensaje = 'El campo es válido';
    this.inputDirective.validar(this.valorInput);
  }
}

resetearCampo(){
  this.valorInput = '';
  this.mensaje = '';
  this.inputDirective.reset();
}
```

---

## 🌐 Código Relevante de app.html

```html
<!-- Sexta direciva (validator-profe) -->

<h3>Validación de Input</h3>
<input 
  type="text" 
  #input="validacionInput"
  [(ngModel)]="valorInput"
  appValidarInputDirective
  [longitudMin]="5"
/>
<div>
    <button (click)="validarCampo()">Validar</button>
    <button (click)="resetearCampo()">Limpiar</button>
</div>

<p *ngIf="mensaje">{{ mensaje }}</p>
```

---

## 📚 Explicación Detallada

### 1️⃣ **Configuración de la Directiva**

```typescript
@Directive({
  selector: '[appValidarInputDirective]',
  exportAs: 'validacionInput',
  standalone:true
})
```

Esta directiva tiene tres características importantes en su decorador:

| Propiedad | Valor | Descripción |
|-----------|-------|-------------|
| `selector` | `'[appValidarInputDirective]'` | Se aplica como atributo a elementos |
| `exportAs` | `'validacionInput'` | Permite crear referencias en el HTML con `#nombreVar="validacionInput"` |
| `standalone` | `true` | La directiva es independiente (no necesita estar en un módulo) |

**¿Qué es `exportAs`?**

`exportAs` es una característica especial que permite acceder a la instancia de la directiva desde el HTML usando variables de template (`#`).

**Ejemplo normal (sin exportAs):**

```html
<!-- ❌ No puedes acceder a la directiva desde el HTML -->
<input appValidarInputDirective>
```

**Ejemplo con exportAs:**

```html
<!-- ✅ Puedes acceder a la directiva desde el HTML -->
<input appValidarInputDirective #miValidador="validacionInput">

<!-- Ahora puedes usar miValidador en la vista o componente -->
```

---

### 2️⃣ **Directiva Standalone**

```typescript
standalone: true
```

**¿Qué significa?**

Las directivas `standalone` no necesitan ser declaradas en un módulo. Se pueden importar directamente en componentes.

**En app.ts:**

```typescript
@Component({
  imports: [ValidarInputDirective],  // ✅ Se importa directamente
  // ...
})
```

**Comparación:**

```typescript
// ❌ Antiguo (con módulo):
@NgModule({
  declarations: [ValidarInputDirective],
})

// ✅ Moderno (standalone):
@Directive({
  standalone: true
})
```

---

### 3️⃣ **Propiedad de Entrada (@Input)**

```typescript
@Input() longitudMin: number = 5;
```

Define la **longitud mínima requerida** para que el input sea válido.

| Propiedad | Tipo | Valor Defecto | Descripción |
|-----------|------|---------------|-------------|
| `longitudMin` | `number` | 5 | Número mínimo de caracteres requeridos |

**Ejemplos de uso:**

```html
<!-- 1. Usar el valor por defecto (5 caracteres) -->
<input appValidarInputDirective>

<!-- 2. Personalizar la longitud mínima -->
<input appValidarInputDirective [longitudMin]="3">

<!-- 3. Con variables del componente -->
<input appValidarInputDirective [longitudMin]="minimoCaracteres">

<!-- 4. Longitud mayor -->
<input appValidarInputDirective [longitudMin]="10">
```

**Lógica de validación basada en longitudMin:**

```typescript
// Si longitudMin = 5:
// ✅ "Hola!" (5 caracteres) → válido
// ✅ "Holaaaa" (7 caracteres) → válido
// ❌ "Hola" (4 caracteres) → inválido
// ❌ "" (0 caracteres) → inválido
```

---

### 4️⃣ **Vinculación de Estilos con @HostBinding**

```typescript
@HostBinding('style.border') border:string='';
@HostBinding('style.padding') padding: string = "5px";
```

| Propiedad | Vinculación CSS | Valor Inicial | Efecto |
|-----------|-----------------|---------------|--------|
| `border` | `style.border` | `''` (vacío) | Cambia dinámicamente según validación |
| `padding` | `style.padding` | `'5px'` | Espaciado interno fijo |

**¿Cómo cambia el borde?**

```typescript
// Cuando el texto NO es válido:
this.border = "2px solid red";      // 🔴 Borde rojo

// Cuando el texto SÍ es válido:
this.border = "2px solid green";    // 🟢 Borde verde

// Cuando se limpia:
this.border = "";                   // ⚪ Sin borde
```

---

### 5️⃣ **Método de Validación: validar()**

```typescript
validar(text:string):boolean{
  if(!text || text.length < this.longitudMin){
    this.border ="2px solid red";
    return false;
  }else{
    this.border = "2px solid green";
    return true;
  }
}
```

Este es el **método principal** de la directiva que valida el texto.

**Parámetros:**

```typescript
text: string  // El texto a validar
```

**Retorno:**

```typescript
boolean  // true si es válido, false si no
```

**Lógica condicional:**

```typescript
if(!text || text.length < this.longitudMin)
// ✅ Si el texto está vacío O es más corto que longitudMin:
//    - Borde rojo 🔴
//    - Retorna false

else
// ✅ Si el texto tiene la longitud mínima:
//    - Borde verde 🟢
//    - Retorna true
```

**Ejemplo paso a paso:**

```typescript
// Configuración:
longitudMin = 5;

// Caso 1: Texto vacío
validar('')
// ❌ !'' es true → entra en if
// 🔴 border = "2px solid red"
// return false

// Caso 2: Texto muy corto
validar('Hola')  // 4 caracteres
// ❌ 4 < 5 → entra en if
// 🔴 border = "2px solid red"
// return false

// Caso 3: Texto correcto
validar('Hola!')  // 5 caracteres
// ✅ 5 >= 5 → entra en else
// 🟢 border = "2px solid green"
// return true

// Caso 4: Texto largo
validar('Hola mundo!')  // 11 caracteres
// ✅ 11 >= 5 → entra en else
// 🟢 border = "2px solid green"
// return true
```

---

### 6️⃣ **Método Reset: reset()**

```typescript
reset(){
  this.border = "";
}
```

Este método **limpia el estado** de la directiva, removiendo el borde.

**¿Cuándo se usa?**

Típicamente cuando el usuario quiere limpiar el formulario.

**Efecto:**

```typescript
// Antes:
border = "2px solid red"    // 🔴 o 🟢

// Después de reset():
border = ""                 // ⚪ Sin borde (estado inicial)
```

**Ejemplo en el componente:**

```typescript
resetearCampo(){
  this.valorInput = '';          // Limpia el valor del input
  this.mensaje = '';             // Limpia el mensaje
  this.inputDirective.reset();   // Limpia el borde (sin color)
}
```

---

### 7️⃣ **Referencia a la Directiva: @ViewChild**

```typescript
@ViewChild('input', {static:true})
inputDirective!: ValidarInputDirective;
```

**¿Qué es esto?**

`@ViewChild` permite al componente padre **acceder a la instancia** de la directiva para llamar sus métodos.

**Desglose:**

```typescript
@ViewChild('input', {static:true})
//          ↑ Busca una variable de template llamada 'input'
//                       ↑ {static:true} = disponible en ngOnInit

inputDirective!: ValidarInputDirective
// Almacena la referencia a la directiva
// El ! indica que se asigna definidamente (TypeScript)
```

**En el HTML:**

```html
<input 
  type="text" 
  #input="validacionInput"    <!-- ✅ Variable de template 'input' -->
  appValidarInputDirective
/>
```

**Cómo funciona el matching:**

```
HTML:                    TypeScript:
#input="validacionInput" ← búsqueda → @ViewChild('input')
                                        ↓
                                    Acceso a inputDirective
```

---

### 8️⃣ **Uso de `[(ngModel)]`**

```html
<input 
  type="text" 
  [(ngModel)]="valorInput"
  appValidarInputDirective
/>
```

**¿Qué es `[(ngModel)]`?**

Es **two-way binding** (vinculación bidireccional):

- **Dirección 1:** Input → Componente
  - Cuando escribes en el input, `valorInput` se actualiza
  
- **Dirección 2:** Componente → Input
  - Cuando cambias `valorInput` en el TypeScript, el input se actualiza

**Ejemplo práctico:**

```typescript
// En app.ts:
valorInput: string = '';

resetearCampo() {
  this.valorInput = '';  // ← Cambias la variable
}

// En el HTML, el input se actualiza automáticamente:
// [(ngModel)] detecta el cambio y limpia el campo ✨
```

---

### 9️⃣ **Flujo de Validación: validarCampo()**

```typescript
validarCampo(){
  if(!this.valorInput){
    this.mensaje = 'El campo no puede estar vacío';
    this.inputDirective.validar(this.valorInput);
  }else if(this.valorInput.length < this.inputDirective.longitudMin){
    this.mensaje = `El campo debe tener al menos ${this.inputDirective.longitudMin} caracteres`;
    this.inputDirective.validar(this.valorInput);
  } else {
    this.mensaje = 'El campo es válido';
    this.inputDirective.validar(this.valorInput);
  }
}
```

Este método ejecuta **tres tipos de validación**:

**Caso 1: Campo vacío**

```typescript
if(!this.valorInput)
// Si está vacío:
// - Muestra mensaje: "El campo no puede estar vacío"
// - Llama validar('') → borde rojo 🔴
// - Retorna false
```

**Caso 2: Texto muy corto**

```typescript
else if(this.valorInput.length < this.inputDirective.longitudMin)
// Si tiene menos caracteres que longitudMin (5):
// - Mensaje: "El campo debe tener al menos 5 caracteres"
// - Llama validar('Hola') → borde rojo 🔴
// - Retorna false
```

**Caso 3: Texto válido**

```typescript
else
// Si tiene al menos longitudMin caracteres:
// - Mensaje: "El campo es válido"
// - Llama validar('Hola!') → borde verde 🟢
// - Retorna true
```

---

## 🎬 Flujo Completo de Ejecución

```
1. Angular renderiza el input con la directiva
   ↓
2. ValidarInputDirective se inicializa
   ↓
3. Input visible sin borde inicial
   ↓
4. Usuario escribe en el input (ej: "Hola")
   ↓
5. [(ngModel)] detecta el cambio
   ↓
6. valorInput = "Hola" se actualiza en el componente
   ↓
7. Usuario hace click en botón "Validar"
   ↓
8. validarCampo() se ejecuta
   ↓
9. Verifica: ¿"Hola" (4 caracteres) < 5?
   ↓
10. Entra en else if (es más corto)
    ↓
11. mensaje = "El campo debe tener al menos 5 caracteres"
    ↓
12. Llama: inputDirective.validar("Hola")
    ↓
13. Dentro de validar():
    - 4 < 5 → entra en if
    - border = "2px solid red" 🔴
    - return false
    ↓
14. El input aparece con borde ROJO
    ↓
15. El mensaje de error aparece debajo ← ← ← ← ← ← ← ← ← ← ← ← ← ← ← ← ← ← ← ← ← ← ← ← ← ← ← ← ← ← ← ← ← ← ← ← ← ← ← ← ← ← ← ← ← ← ← ← ← ← ← ← ← ← ← ← ← ← ← ← ← ← ← ← ← ← ← ←
```

---

## 📊 Estados del Input

| Estado | Borde | Mensaje | Acción |
|--------|-------|---------|--------|
| 🔤 Normal | Sin borde | - | Escribiendo |
| 🔴 Inválido | Rojo (2px) | Error | Texto muy corto/vacío |
| 🟢 Válido | Verde (2px) | Exitoso | Texto cumple requisito |
| ⚪ Limpiado | Sin borde | - | Click en "Limpiar" |

---

## 🔄 Integración de Componentes

**Relación entre HTML, Componente y Directiva:**

```
HTML Input
  ↓
#input="validacionInput" ← Referencia para @ViewChild
  ↓
[(ngModel)]="valorInput" ← Two-way binding
  ↓
appValidarInputDirective ← Aplica validación
  ↓
[longitudMin]="5" ← Configura longitud mínima
  ↓
  ↓ Usuario clickea "Validar"
  ↓
validarCampo() en TypeScript
  ↓
inputDirective.validar(valorInput) ← Llama método de directiva
  ↓
border cambia a rojo 🔴 o verde 🟢
  ↓
Mensaje se actualiza
```

---

## 💡 Casos de Uso Prácticos

```html
<!-- 1. Formulario de registro -->
<h3>Registro de Usuario</h3>
<label>Nombre de usuario (mínimo 5 caracteres):</label>
<input 
  type="text" 
  #usuario="validacionInput"
  [(ngModel)]="nombreUsuario"
  appValidarInputDirective
  [longitudMin]="5"
/>
<button (click)="validarCampo()">Crear Usuario</button>
<p *ngIf="mensaje">{{ mensaje }}</p>

<!-- 2. Búsqueda con validación -->
<h3>Búsqueda</h3>
<input 
  type="text" 
  #busqueda="validacionInput"
  [(ngModel)]="termino"
  appValidarInputDirective
  [longitudMin]="3"
  placeholder="Mínimo 3 caracteres"
/>
<button (click)="buscar()">Buscar</button>

<!-- 3. Validación de contraseña -->
<h3>Nueva Contraseña</h3>
<input 
  type="password" 
  #password="validacionInput"
  [(ngModel)]="nuevaPassword"
  appValidarInputDirective
  [longitudMin]="8"
/>
<button (click)="cambiarPassword()">Cambiar</button>
<p *ngIf="mensaje">{{ mensaje }}</p>
```

---

## 🎨 Detalles Visuales

**Borde rojo (inválido):**

```css
border: 2px solid red;
padding: 5px;
```

```
┌─────────────────────────┐
│ Hola                    │ ← Borde ROJO
└─────────────────────────┘
```

**Borde verde (válido):**

```css
border: 2px solid green;
padding: 5px;
```

```
┌─────────────────────────┐
│ Hola world              │ ← Borde VERDE
└─────────────────────────┘
```

**Sin borde (inicial/limpiado):**

```css
border: '';
padding: 5px;
```

```
┌─────────────────────────┐
│ Texto                   │ ← Sin borde
└─────────────────────────┘
```

---

## 🔧 Conceptos Avanzados Utilizados

| Concepto | Explicación |
|----------|-------------|
| **exportAs** | Permite acceder a la directiva desde el HTML con `#variable="nombreExport"` |
| **standalone** | Directiva independiente que no requiere módulo |
| **@ViewChild** | Accede a elementos/directivas hijos desde el componente padre |
| **Two-way binding** | `[(ngModel)]` - actualización bidireccional |
| **@HostBinding** | Vincula propiedades a atributos/estilos del elemento anfitrión |

---

## ✨ Conclusión

Esta directiva demuestra conceptos **más avanzados** que las anteriores:

- ✅ Uso de `exportAs` para crear referencias de template
- ✅ Métodos públicos que pueden ser llamados desde el componente padre
- ✅ Directivas standalone (enfoque moderno de Angular)
- ✅ Comunicación bidireccional con `[(ngModel)]`
- ✅ Acceso a instancias de directivas con `@ViewChild`

Es especialmente útil para **validación de formularios** donde necesitas control tanto desde el HTML como desde el TypeScript. El patrón de usar `exportAs` es muy poderoso para crear **interfaces de usuario controladas y validadas**.

### 🎓 Lo que aprendiste:

1. Cómo crear directivas que el componente padre puede acceder y controlar
2. Cómo usar `exportAs` para referencias de template
3. Cómo combinar validación visual (colores) con mensajes al usuario
4. Cómo implementar métodos reset para limpiar estados
5. Cómo trabajar con directivas standalone modernas
