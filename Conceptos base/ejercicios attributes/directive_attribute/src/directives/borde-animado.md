# 📌 Directiva: borde-animado.ts

## 🎯 ¿Qué hace esta directiva?

La directiva **`BordeAnimado`** crea **tarjetas o contenedores con bordes animados** que cambian de color cuando el usuario pasa el mouse sobre ellos. El efecto de cambio es suave gracias a una transición CSS integrada. Además, emite un evento cuando se hace click indicando el color del borde actual.

### 🎪 Objetivo Final
- ✅ Crear bordes coloreados y animados en elementos
- ✅ Cambiar el color del borde al pasar el mouse
- ✅ Restaurar el color original al salir del elemento
- ✅ Aplicar un radio de esquinas redondeadas
- ✅ Emitir eventos cuando se hace click
- ✅ Crear efectos suaves con transiciones CSS

---

## 📄 Código Completo de la Directiva

```typescript
import { Directive, EventEmitter, HostBinding, HostListener, Input, OnInit, Output } from '@angular/core';

@Directive({
  selector: '[appBordeAnimado]',
})
export class BordeAnimadoDirective implements OnInit {

  @Input() colorInicial: string = 'blue';
  @Input() hoverColor: string = 'orange';
  @Input() grosor: string = '2px';
  @Input() radio: string = '5px';

  @Output() tarjetaClick = new EventEmitter<string>();

  @HostBinding('style.border') borde!: string;
  @HostBinding('style.transition') transition: string = 'all 0.3s ease';
  @HostBinding('style.padding') padding: string = '10px';
  @HostBinding('style.borderRadius') borderRadius!: string;
  @HostBinding('style.cursor') cursor: string = 'pointer';

  ngOnInit(): void {
    this.borde = `${this.grosor} solid ${this.colorInicial}`;
    this.borderRadius = this.radio;
  }

  @HostListener('mouseenter')
  onMouseEnter() {
    this.borde = `${this.grosor} solid ${this.hoverColor}`;
  }

  @HostListener('mouseleave')
  onMouseLeave() {
    this.borde = `${this.grosor} solid ${this.colorInicial}`;
  }

  @HostListener('click')
  onClick() {
    const colorActual = this.borde.split(' ')[2];
    this.tarjetaClick.emit(`Tarjeta con borde de color: ${colorActual}`);
  }

}
```

---

## 🔧 Código Relevante de app.ts

```typescript
// Cuarta directiva (borde-animado)

tarjetas = [
  {texto:"Tarjeta 1", color:"red", hover:"lightcoral"},
  {texto:"Tarjeta 2", color:"green", hover:"lightgreen"},
  {texto:"Tarjeta 3", color:"blue", hover:"lightblue"},
  {texto:"Tarjeta 4", color:"purple", hover:"plum"},
  {texto:"Tarjeta 5", color:"orange", hover:"lightsalmon"},
]

logClick:string = '';

manejarClickTarjeta(msg:string):void{
  this.logClick = 'Color de tarjeta clickeada: ' + msg;
}
```

---

## 🌐 Código Relevante de app.html

```html
<!-- Cuarta directiva (borde-animado) -->

<h3>Tarjetas </h3>

<div *ngFor="let t of tarjetas"
 appBordeAnimado
  [colorInicial]="t.color"
  [hoverColor]="t.hover"
  [grosor]="'3px'"
  (tarjetaClick)="manejarClickTarjeta($event)">
  {{t.texto}}
</div>

<p *ngIf="logClick">
  {{ logClick }}
</p>
```

---

## 📚 Explicación Detallada

### 1️⃣ **Configuración de la Directiva**

```typescript
@Directive({
  selector: '[appBordeAnimado]',
})
export class BordeAnimadoDirective implements OnInit {
```

Esta directiva está optimizada para contenedores como `<div>`, pero puede aplicarse a cualquier elemento:

```html
<!-- ✅ Típicamente usado en divs (tarjetas) -->
<div appBordeAnimado [colorInicial]="'blue'">
  Contenido de la tarjeta
</div>

<!-- ✅ También funciona en otros elementos -->
<section appBordeAnimado>Sección</section>
<article appBordeAnimado>Artículo</article>
<button appBordeAnimado>Botón especial</button>
```

Implementa `OnInit` porque necesita inicializar el borde en la carga.

---

### 2️⃣ **Propiedades de Entrada (@Input)**

```typescript
@Input() colorInicial: string = 'blue';
@Input() hoverColor: string = 'orange';
@Input() grosor: string = '2px';
@Input() radio: string = '5px';
```

Estas propiedades controlan todos los aspectos visuales del borde:

| Propiedad | Tipo | Valor Defecto | Descripción |
|-----------|------|---------------|-------------|
| `colorInicial` | `string` | 'blue' | Color del borde en estado normal |
| `hoverColor` | `string` | 'orange' | Color del borde al pasar el mouse |
| `grosor` | `string` | '2px' | Grosor del borde en píxeles |
| `radio` | `string` | '5px' | Radio de esquinas redondeadas |

**Ejemplos de uso:**

```html
<!-- 1. Valores por defecto -->
<div appBordeAnimado>
  Borde azul de 2px, hover naranja, esquinas 5px
</div>

<!-- 2. Personalización completa -->
<div appBordeAnimado
     [colorInicial]="'red'"
     [hoverColor]="'yellow'"
     [grosor]="'4px'"
     [radio]="'10px'">
  Tarjeta roja muy gruesa
</div>

<!-- 3. Con datos del componente -->
<div *ngFor="let t of tarjetas"
     appBordeAnimado
     [colorInicial]="t.color"
     [hoverColor]="t.hover"
     [grosor]="'3px'"
     [radio]="'8px'">
  {{ t.texto }}
</div>

<!-- 4. Valores dinámicos -->
<div appBordeAnimado
     [colorInicial]="colorActual"
     [hoverColor]="colorHover"
     [grosor]="grosorPx"
     [radio]="radioPx">
  Tarjeta dinámicamente personalizada
</div>
```

---

### 3️⃣ **Propiedad de Salida (@Output)**

```typescript
@Output() tarjetaClick = new EventEmitter<string>();
```

Este evento se dispara cuando el usuario hace click en la tarjeta.

**¿Qué información envía?**

Un mensaje que contiene el color actual del borde.

**Uso en HTML:**

```html
<div appBordeAnimado
     [colorInicial]="'red'"
     [hoverColor]="'yellow'"
     (tarjetaClick)="manejarClickTarjeta($event)">
  Tarjeta clickeable
</div>
```

En el componente padre:

```typescript
manejarClickTarjeta(msg: string): void {
  console.log(msg);
  // Si clickeas en hover: "Tarjeta con borde de color: yellow"
  // Si clickeas sin hover: "Tarjeta con borde de color: red"
}
```

---

### 4️⃣ **Vinculación de Estilos con @HostBinding**

```typescript
@HostBinding('style.border') borde!: string;
@HostBinding('style.transition') transition: string = 'all 0.3s ease';
@HostBinding('style.padding') padding: string = '10px';
@HostBinding('style.borderRadius') borderRadius!: string;
@HostBinding('style.cursor') cursor: string = 'pointer';
```

| Propiedad | Vinculación CSS | Efecto | Tipo |
|-----------|-----------------|--------|------|
| `borde` | `style.border` | Define color, grosor y estilo del borde | Dinámico |
| `transition` | `style.transition` | Hace que los cambios sean suaves | Fijo |
| `padding` | `style.padding` | Espaciado interno | Fijo |
| `borderRadius` | `style.borderRadius` | Esquinas redondeadas | Dinámico |
| `cursor` | `style.cursor` | Muestra cursor de manita | Fijo |

---

### 5️⃣ **Ciclo de Vida: ngOnInit**

```typescript
ngOnInit(): void {
  this.borde = `${this.grosor} solid ${this.colorInicial}`;
  this.borderRadius = this.radio;
}
```

**¿Cuándo se ejecuta?**

Una sola vez cuando la directiva se inicializa, después de que los `@Input` han sido asignados.

**¿Qué hace?**

Construye dos propiedades CSS compuestas:

1. **Borde:**
```typescript
`${this.grosor} solid ${this.colorInicial}`
// Ejemplo resultado: "3px solid red"
```

2. **Radio de esquinas:**
```typescript
this.borderRadius = this.radio;
// Ejemplo resultado: "8px"
```

**Ejemplo práctico:**

```typescript
// Entrada:
// [colorInicial]="'red'"
// [hoverColor]="'yellow'"
// [grosor]="'3px'"
// [radio]="'8px'"

// En ngOnInit:
this.borde = `3px solid red`;
this.borderRadius = '8px';

// Resultado en HTML:
// <div style="border: 3px solid red; border-radius: 8px; ..."></div>
```

---

### 6️⃣ **Composición de Strings: Interpolación**

```typescript
this.borde = `${this.grosor} solid ${this.colorInicial}`;
```

**¿Cómo funciona?**

Usa backticks (`` ` ``) y `${}` para incrustar variables en un string:

```typescript
// Desglose:
const grosor = '3px';
const colorInicial = 'red';

// Sin interpolación (❌ no funciona):
const borde = grosor + ' solid ' + colorInicial;

// Con interpolación (✅ más limpio):
const borde = `${grosor} solid ${colorInicial}`;

// Ambos producen: "3px solid red"
```

---

### 7️⃣ **Escuchador de Evento: mouseenter**

```typescript
@HostListener('mouseenter')
onMouseEnter() {
  this.borde = `${this.grosor} solid ${this.hoverColor}`;
}
```

**¿Cuándo se dispara?**

Cuando el mouse entra en la tarjeta.

**¿Qué hace?**

Cambia el borde al color de hover, manteniendo el grosor.

**Efecto visual:**

```
ANTES (sin mouse):
┌──────────────────────────┐  ← borde rojo
│  Tarjeta                 │
│                          │
└──────────────────────────┘

DESPUÉS (mouse dentro):
┌──────────────────────────┐  ← borde amarillo (transición suave)
│  Tarjeta                 │
│                          │
└──────────────────────────┘
```

**Transición suave:**

Gracias a esta línea de código, el cambio de color es gradual:

```typescript
@HostBinding('style.transition') transition: string = 'all 0.3s ease';
//                                                     ↑ 0.3 segundos
```

---

### 8️⃣ **Escuchador de Evento: mouseleave**

```typescript
@HostListener('mouseleave')
onMouseLeave() {
  this.borde = `${this.grosor} solid ${this.colorInicial}`;
}
```

**¿Cuándo se dispara?**

Cuando el mouse sale de la tarjeta.

**¿Qué hace?**

Restaura el borde al color original.

**Efecto visual:**

```
ANTES (en hover):
┌──────────────────────────┐  ← borde amarillo
│  Tarjeta                 │
└──────────────────────────┘

DESPUÉS (mouse sale):
┌──────────────────────────┐  ← vuelve a rojo (transición suave)
│  Tarjeta                 │
└──────────────────────────┘
```

---

### 9️⃣ **Escuchador de Evento: click**

```typescript
@HostListener('click')
onClick() {
  const colorActual = this.borde.split(' ')[2];
  this.tarjetaClick.emit(`Tarjeta con borde de color: ${colorActual}`);
}
```

**¿Cuándo se dispara?**

Cuando el usuario hace click en la tarjeta.

**¿Qué hace?**

1. Extrae el color actual del string del borde
2. Emite un evento con ese color

**¿Cómo extrae el color?**

```typescript
// El borde tiene este formato:
// "3px solid red"

// .split(' ') lo divide en partes:
const partes = "3px solid red".split(' ');
// partes = ["3px", "solid", "red"]

// [2] accede al tercer elemento (índice 2):
const colorActual = partes[2];
// colorActual = "red"
```

**Desglose visual:**

```
String: "3px solid red"
         ↓
        split(' ')
         ↓
Array: ["3px", "solid", "red"]
        [0]    [1]      [2]
         ↓      ↓        ↓
       grosor  tipo    COLOR ← lo que buscamos
```

**Ejemplo de ejecución:**

```
Usuario clickea tarjeta en hover (color amarillo):

1. onClick() se dispara
2. this.borde = "3px solid yellow"
3. colorActual = "3px solid yellow".split(' ')[2] = "yellow"
4. Emite: "Tarjeta con borde de color: yellow"
5. manejarClickTarjeta recibe: "Tarjeta con borde de color: yellow"
```

---

## 🎬 Flujo Completo de Ejecución

```
1. Angular renderiza <div appBordeAnimado ...>
   ↓
2. Crea instancia de BordeAnimadoDirective
   ↓
3. Lee los @Input:
   - colorInicial = "red"
   - hoverColor = "yellow"
   - grosor = "3px"
   - radio = "8px"
   ↓
4. ngOnInit() se ejecuta:
   - borde = "3px solid red"
   - borderRadius = "8px"
   ↓
5. Tarjeta aparece con borde rojo ↓
┌──────────────────────┐
│ Tarjeta con          │ ← borde rojo
│ borde rojo           │
└──────────────────────┘
   ↓
6. Usuario pasa mouse sobre tarjeta
   ↓
7. mouseenter se dispara:
   - borde = "3px solid yellow"
   ↓
8. Transición suave de rojo a amarillo (0.3 segundos) ↓
┌──────────────────────┐
│ Tarjeta con          │ ← borde amarillo
│ borde amarillo       │
└──────────────────────┘
   ↓
9. Usuario saca mouse de tarjeta
   ↓
10. mouseleave se dispara:
    - borde = "3px solid red"
    ↓
11. Transición suave de amarillo a rojo (0.3 segundos) ↓
┌──────────────────────┐
│ Tarjeta con          │ ← borde rojo
│ borde rojo           │
└──────────────────────┘
    ↓
12. Usuario hace click (mientras está en hover)
    ↓
13. click se dispara:
    - colorActual = "yellow"
    - Emite: "Tarjeta con borde de color: yellow"
    ↓
14. manejarClickTarjeta recibe el evento
    ↓
15. logClick = "Color de tarjeta clickeada: Tarjeta con borde de color: yellow"
    ↓
16. Mensaje aparece en la pantalla
```

---

## 🎨 Transiciones CSS Explicadas

```typescript
@HostBinding('style.transition') transition: string = 'all 0.3s ease';
```

**Desglose:**

```
all      → Aplica transición a TODAS las propiedades que cambian
0.3s     → La transición dura 0.3 segundos
ease     → El movimiento es suave (acelera al principio, desacelera al final)
```

**Sin transición (resultado abrupt):**
```
ROJO ─── AMARILLO (cambio inmediato)
```

**Con transición de 0.3s (resultado suave):**
```
ROJO ─→ ROJO-NARANJA ─→ NARANJA-AMARILLO ─→ AMARILLO
(0.1s)          (0.2s)              (0.3s)
```

---

## 📊 Estados de la Tarjeta

| Estado | Borde | Cursor | Descripción |
|--------|-------|--------|-------------|
| 🔴 Normal | Rojo (3px) | Manita | Sin interacción |
| 🟡 Hover | Amarillo (3px) | Manita | Mouse sobre tarjeta |
| 📝 Después Click | Se reporta el color actual | Manita | Evento emitido |

---

## 💡 Casos de Uso Prácticos

```html
<!-- 1. Galería de productos -->
<div appBordeAnimado
     [colorInicial]="'#ddd'"
     [hoverColor]="'#007bff'"
     [grosor]="'2px'"
     [radio]="'8px'"
     (tarjetaClick)="seleccionarProducto($event)">
  Producto 1
</div>

<!-- 2. Tarjetas de servicio -->
<div appBordeAnimado
     [colorInicial]="'#666'"
     [hoverColor]="'#ff6b6b'"
     [grosor]="'3px'"
     [radio]="'15px'"
     (tarjetaClick)="detallesServicio($event)">
  Nuestros Servicios
</div>

<!-- 3. Panel de información -->
<section appBordeAnimado
         [colorInicial]="'green'"
         [hoverColor]="'lightgreen'"
         [grosor]="'4px'"
         [radio]="'0px'">
  Información importante
</section>

<!-- 4. Con datos dinámicos de un array -->
<div *ngFor="let tarjeta of tarjetas"
     appBordeAnimado
     [colorInicial]="tarjeta.colorBase"
     [hoverColor]="tarjeta.colorHover"
     [grosor]="'2px'"
     (tarjetaClick)="procesarTarjeta($event)">
  {{ tarjeta.titulo }}
</div>
```

---

## 📋 Estructura CSS que Genera

La directiva genera esto en el HTML final:

```html
<div appBordeAnimado 
     [colorInicial]="'red'"
     [hoverColor]="'yellow'"
     [grosor]="'3px'"
     [radio]="'8px'"
     style="
       border: 3px solid red;
       transition: all 0.3s ease;
       padding: 10px;
       border-radius: 8px;
       cursor: pointer;
     ">
  Contenido de la tarjeta
</div>
```

---

## ✨ Conclusión

Esta directiva es perfecta para **crear tarjetas y contenedores visualmente atractivos** con efectos interactivos suaves. Combina:

- **Propiedades CSS dinámicas** (borde, radio)
- **Transiciones suaves** (cambios graduales)
- **Interactividad clara** (hover y click)
- **Flexibilidad total** (personalizable completamente)

Es especialmente útil cuando necesitas crear **interfaces de usuario profesionales** sin escribir CSS complicado. La lógica de animación está completamente encapsulada en la directiva, lo que hace el código HTML limpio y mantenible.
