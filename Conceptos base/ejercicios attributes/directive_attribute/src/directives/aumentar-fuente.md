# 📌 Directiva: aumentar-fuente.ts

## 🎯 ¿Qué hace esta directiva?

La directiva **`AumentarFuente`** permite **aumentar dinámicamente el tamaño de la fuente** de un elemento cuando el usuario pasa el mouse sobre él. Además, detecta clicks en el elemento y emite un evento notificando el nuevo tamaño de la fuente.

### 🎪 Objetivo Final
- ✅ Aumentar el tamaño de fuente al pasar el mouse
- ✅ Restaurar el tamaño original al salir del elemento
- ✅ Cambiar el color del texto a azul oscuro al hacer hover
- ✅ Emitir un evento cuando se hace click con información del nuevo tamaño
- ✅ Permitir personalizar el tamaño inicial y el incremento

---

## 📄 Código Completo de la Directiva

```typescript
import { Directive, EventEmitter, HostBinding, HostListener, Input, OnChanges, OnInit, Output, SimpleChanges } from '@angular/core';

@Directive({
  selector: '[appAumentarFuente]',
})
export class AumentarFuenteDirective implements OnInit, OnChanges {

  @Input() tamaño:number = 16;
  @Input() incremento:number = 4;

  @Output() clickNotificado = new EventEmitter<string>();

  @HostBinding('style.fontSize.px') fontSize!:number;
  @HostBinding('style.color') color:string = 'black';
  @HostBinding('style.cursor') cursor:string = 'pointer';

  ngOnInit(): void {
    this.fontSize = this.tamaño;
  }

  ngOnChanges(changes:SimpleChanges): void {
    if (changes['tamaño'] && !changes['tamaño'].isFirstChange()) {
      this.fontSize = changes['tamaño'].currentValue;
    }
  }

   @HostListener('mouseenter')
  onMouseEnter():void{
    this.fontSize = this.tamaño + this.incremento;
    this.color = 'darkblue';
  }

  @HostListener('mouseleave')
  onMouseLeave():void{
    this.fontSize = this.tamaño;
    this.color= 'black';
  }

  @HostListener('click')
  onClick():void{
    this.clickNotificado.emit(`Fuente aumentada a ${this.fontSize}px`);
  }

}
```

---

## 🔧 Código Relevante de app.ts

```typescript
// Segunda directiva (aumentar-fuente) 
manejarClick(msg : string ) : void {
  console.log('Click recibido desde la directiva de Cambio de Fuente: ', msg);
}
```

---

## 🌐 Código Relevante de app.html

```html
<!-- Segunda directiva (aumentar-fuente) -->
<p
appAumentarFuente
[tamaño]="18"
[incremento]="6"
(clickNotificado)="manejarClick($event)"
>Pasar el mouse para aumentar el tamaño de la fuente y luego hacer click</p>
```

---

## 📚 Explicación Detallada

### 1️⃣ **Configuración de la Directiva**

```typescript
@Directive({
  selector: '[appAumentarFuente]',
})
export class AumentarFuenteDirective implements OnInit, OnChanges {
```

Esta directiva implementa dos ciclos de vida:
- **`OnInit`**: Se ejecuta una sola vez cuando la directiva se inicializa
- **`OnChanges`**: Se ejecuta cada vez que sus propiedades `@Input` cambian

---

### 2️⃣ **Propiedades de Entrada (@Input)**

```typescript
@Input() tamaño:number = 16;
@Input() incremento:number = 4;
```

Estas propiedades permiten **personalizar el comportamiento de la directiva**:

| Propiedad | Tipo | Valor por Defecto | Descripción |
|-----------|------|-------------------|-------------|
| `tamaño` | `number` | 16 | Tamaño de fuente inicial en píxeles |
| `incremento` | `number` | 4 | Cuántos píxeles aumentar al hacer hover |

**Ejemplos de uso:**

```html
<!-- 1. Usar valores por defecto (16px inicial, +4px hover) -->
<p appAumentarFuente>
  Texto con fuente de 16px, hover +4px = 20px
</p>

<!-- 2. Personalizar solo el tamaño inicial -->
<p appAumentarFuente [tamaño]="20">
  Texto con fuente de 20px, hover +4px = 24px
</p>

<!-- 3. Personalizar ambos valores -->
<p appAumentarFuente [tamaño]="18" [incremento]="6">
  Texto con fuente de 18px, hover +6px = 24px
</p>

<!-- 4. Con variables del componente -->
<p appAumentarFuente [tamaño]="tamanioBase" [incremento]="incrementoAdicional">
  Ejemplo dinámico
</p>
```

---

### 3️⃣ **Propiedad de Salida (@Output)**

```typescript
@Output() clickNotificado = new EventEmitter<string>();
```

Esta propiedad emite un evento cuando el usuario hace click, enviando un mensaje de tipo `string`.

**¿Cómo se usa?**

```html
<p
  appAumentarFuente
  [tamaño]="18"
  [incremento]="6"
  (clickNotificado)="manejarClick($event)"
>
  Haz click
</p>
```

Cuando se hace click:
1. Se emite el evento con el mensaje
2. `manejarClick($event)` se ejecuta en el componente padre
3. Recibe el mensaje en la consola

**En el componente (app.ts):**

```typescript
manejarClick(msg: string): void {
  console.log('Click recibido desde la directiva: ', msg);
  // Output: "Click recibido desde la directiva: Fuente aumentada a 24px"
}
```

---

### 4️⃣ **Vinculación de Estilos con @HostBinding**

```typescript
@HostBinding('style.fontSize.px') fontSize!:number;
@HostBinding('style.color') color:string = 'black';
@HostBinding('style.cursor') cursor:string = 'pointer';
```

Estos bindings conectan las propiedades de la directiva con los estilos CSS del elemento:

| Propiedad | Vinculación CSS | Efecto |
|-----------|-----------------|--------|
| `fontSize` | `style.fontSize` | Controla el tamaño de la fuente |
| `color` | `style.color` | Controla el color del texto |
| `cursor` | `style.cursor` | Cambia el cursor a manita |

**¿Cómo funciona?**

```typescript
// Cuando cambias esto en la directiva:
this.fontSize = 24;
this.color = 'darkblue';

// Se produce esto en el HTML:
// <p style="font-size: 24px; color: darkblue; cursor: pointer;">...</p>
```

**Nota importante sobre `.px`:**

```typescript
// ✅ Correcto - especifica que la unidad es píxeles
@HostBinding('style.fontSize.px') fontSize!:number;

// ❌ Incorrecto - sería una cadena
// @HostBinding('style.fontSize') fontSize!:number;
```

---

### 5️⃣ **Ciclo de Vida: ngOnInit**

```typescript
ngOnInit(): void {
  this.fontSize = this.tamaño;
}
```

**¿Cuándo se ejecuta?**

Se ejecuta **una sola vez** cuando la directiva se inicializa, después de que los `@Input` han sido asignados.

**¿Qué hace?**

Establece el tamaño inicial de la fuente con el valor del `@Input tamaño`.

**Flujo práctico:**

```html
<!-- HTML con [tamaño]="18" -->
<p appAumentarFuente [tamaño]="18" [incremento]="6">Texto</p>

<!-- Al cargar la página: -->
<!-- 1. Se lee tamaño = 18 -->
<!-- 2. ngOnInit se ejecuta -->
<!-- 3. fontSize = 18 -->
<!-- 4. La fuente se pinta con 18px -->
```

---

### 6️⃣ **Ciclo de Vida: ngOnChanges**

```typescript
ngOnChanges(changes:SimpleChanges): void {
  if (changes['tamaño'] && !changes['tamaño'].isFirstChange()) {
    this.fontSize = changes['tamaño'].currentValue;
  }
}
```

**¿Cuándo se ejecuta?**

Se ejecuta **cada vez que un `@Input` cambia** (después del primer cambio inicial que maneja `ngOnInit`).

**¿Qué hace?**

Comprueba si el `@Input tamaño` ha cambiado, y si es un cambio posterior al inicial, actualiza `fontSize`.

**¿Por qué `!isFirstChange()`?**

```typescript
if (changes['tamaño'] && !changes['tamaño'].isFirstChange()) {
  // ✅ Evita duplicar la lógica del ngOnInit
  // ✅ Solo maneja cambios posteriores
}
```

**Ejemplo práctico con cambios dinámicos:**

```typescript
// En el componente padre (app.ts):
export class App {
  tamanioActual = 18;
  
  aumentarTamanio() {
    this.tamanioActual = 24;  // ✅ Trigger: ngOnChanges se dispara
  }
}
```

```html
<!-- En el HTML: -->
<p appAumentarFuente [tamaño]="tamanioActual" (click)="aumentarTamanio()">
  Click para aumentar el tamaño
</p>

<!-- Primera carga: ngOnInit ejecuta fontSize = 18 -->
<!-- Al clickear: ngOnChanges ejecuta fontSize = 24 -->
```

---

### 7️⃣ **Escuchador de Evento: mouseenter**

```typescript
@HostListener('mouseenter')
onMouseEnter():void{
  this.fontSize = this.tamaño + this.incremento;
  this.color = 'darkblue';
}
```

**¿Cuándo se dispara?**

Cuando el mouse entra en el elemento.

**¿Qué hace?**

- Aumenta el tamaño de la fuente: `tamaño + incremento`
- Cambia el color a azul oscuro

**Ejemplo visual:**

```html
<p appAumentarFuente [tamaño]="18" [incremento]="6">
  Texto normal (18px, negro)
  <!-- ↓ Usuario pasa el mouse aquí ↓ -->
  <!-- Texto GRANDE (24px, azul oscuro) -->
</p>
```

**Cálculo matemático:**

```typescript
// Configuración:
@Input() tamaño = 18;
@Input() incremento = 6;

// Al mouseenter:
this.fontSize = 18 + 6 = 24;  // 🔤 Texto más grande
this.color = 'darkblue';      // 🎨 Azul oscuro
```

---

### 8️⃣ **Escuchador de Evento: mouseleave**

```typescript
@HostListener('mouseleave')
onMouseLeave():void{
  this.fontSize = this.tamaño;
  this.color= 'black';
}
```

**¿Cuándo se dispara?**

Cuando el mouse sale del elemento.

**¿Qué hace?**

- Restaura el tamaño original
- Restaura el color a negro

**Ejemplo visual:**

```html
<p appAumentarFuente [tamaño]="18" [incremento]="6">
  Texto GRANDE (24px, azul oscuro)
  <!-- ↓ Usuario saca el mouse ↓ -->
  <!-- Texto normal (18px, negro) -->
</p>
```

---

### 9️⃣ **Escuchador de Evento: click**

```typescript
@HostListener('click')
onClick():void{
  this.clickNotificado.emit(`Fuente aumentada a ${this.fontSize}px`);
}
```

**¿Cuándo se dispara?**

Cuando el usuario hace click en el elemento.

**¿Qué hace?**

Emite un evento con un mensaje que incluye el tamaño actual de la fuente.

**Ejemplo de ejecución:**

```html
<!-- Supongamos que el tamaño actual es 24px (porque está en hover) -->
<p appAumentarFuente [tamaño]="18" [incremento]="6">
  <!-- Usuario hace click aquí mientras está en hover -->
</p>

<!-- En el componente (app.ts): -->
manejarClick(msg: string): void {
  console.log(msg);
  // Output: "Fuente aumentada a 24px"
}
```

**Nota importante:**

El mensaje emitido depende del tamaño **actual** en ese momento:

```typescript
// Si clickeas en hover (fontSize = 24):
// "Fuente aumentada a 24px"

// Si clickeas sin hover (fontSize = 18):
// "Fuente aumentada a 18px"
```

---

## 🎬 Flujo Completo de Ejecución

```
1. Usuario abre la página
   ↓
2. Angular detecta [appAumentarFuente] en el HTML
   ↓
3. Crea una instancia de AumentarFuenteDirective
   ↓
4. Lee los valores: tamaño=18, incremento=6
   ↓
5. ngOnInit() se ejecuta:
   - fontSize = 18
   - 🔤 El texto se pinta con 18px
   ↓
6. Usuario pasa el mouse sobre el elemento
   ↓
7. @HostListener('mouseenter') se dispara:
   - fontSize = 18 + 6 = 24
   - color = 'darkblue'
   - 🔤🎨 Texto grande y azul
   ↓
8. Usuario mueve el mouse fuera
   ↓
9. @HostListener('mouseleave') se dispara:
   - fontSize = 18
   - color = 'black'
   - 🔤 Vuelve al tamaño normal
   ↓
10. Usuario hace click (mientras está en hover)
    ↓
11. @HostListener('click') se dispara:
    - Emite: "Fuente aumentada a 24px"
    - manejarClick() se ejecuta en el padre
    - 💬 Aparece en consola
```

---

## 📊 Comparativa: Tamaños y Colores

| Estado | Tamaño Fuente | Color |
|--------|---------------|-------|
| 🔤 Normal (sin hover) | 18px | Negro |
| 🔤🎨 Hover | 24px | Azul oscuro |
| 💬 Después de click | Se emite el tamaño actual | No cambia |

---

## 💡 Casos de Uso

```html
<!-- 1. Botón interactivo que aumenta fuente al pasar mouse -->
<button appAumentarFuente [tamaño]="14" [incremento]="4">
  Click aquí
</button>

<!-- 2. Enlace que cambia tamaño dinámicamente -->
<a appAumentarFuente [tamaño]="16" [incremento]="5" (clickNotificado)="logClick($event)">
  Link interactivo
</a>

<!-- 3. Título con efecto hover suave -->
<h2 appAumentarFuente [tamaño]="24" [incremento]="3">
  Título dinámico
</h2>
```

---

## ✨ Conclusión

Esta directiva es excelente para **mejorar la interactividad de la interfaz de usuario**. Mediante eventos simples (`mouseenter`, `mouseleave`, `click`), logra crear efectos visuales atractivos que mejoran la experiencia del usuario sin necesidad de CSS complicado.

**Lo que aprendiste:**
- Cómo vincular propiedades de directiva a estilos CSS
- Cómo usar eventos del DOM con `@HostListener`
- Cómo personalizar comportamientos con `@Input`
- Cómo comunicar eventos con `@Output`
- Cómo manejar ciclos de vida correctamente
