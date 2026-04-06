# 📌 Directiva: resaltar-interactivo.ts

## 🎯 ¿Qué hace esta directiva?

La directiva **`ResaltarInteractivo`** es una herramienta que permite **resaltar un elemento HTML con un color de fondo** cuando se pasa el mouse sobre él. Además, detecta cuando el usuario hace click en el elemento y emite un evento con un mensaje.

### 🎪 Objetivo Final
- ✅ Cambiar el color de fondo de un elemento al pasar el mouse
- ✅ Restaurar el color original al salir del elemento
- ✅ Emitir un evento con un mensaje personalizado cuando se hace click
- ✅ Permitir personalizar los colores mediante propiedades de entrada

---

## 📄 Código Completo de la Directiva

```typescript
import { Attribute, Directive, EventEmitter, HostBinding, HostListener, Input, OnChanges, OnInit, Output, SimpleChange, SimpleChanges } from '@angular/core';

@Directive({
  selector: '[appResaltarInteractivo]',
})
export class ResaltarInteractivoDirective implements OnInit, OnChanges {
  //Indica que esta directiva va a usar estos dos ciclos de vida

    @Input() color: string = 'lightyellow';
    @Input() hoverColor: string = 'lightgreen';

    @Output() elementoClickeado = new EventEmitter<string>();

    @HostBinding('style.backgroundColor') backgroundColor!: string;
    @HostBinding('style.cursor') cursor: string = 'pointer';
    @HostBinding('style.padding') padding: string = '8px';


  constructor(
    @Attribute('data-mensaje') private mensaje:string
  ) {}

  ngOnInit():void{
    this.backgroundColor = this.color;

    console.log('Mensaje leido desde el atributo data-mensaje: ',this.mensaje);
  }

  ngOnChanges(changes:SimpleChanges):void{
    if(changes['color'] && !changes['color'].isFirstChange()){
      this.backgroundColor = changes['color'].currentValue;
    }
  }

  @HostListener('mouseenter')
  onMouseEnter():void{
    this.backgroundColor = this.hoverColor;
  }

  @HostListener('mouseleave')
  onMouseLeave():void{
    this.backgroundColor = this.color;
  }

  @HostListener('click')
  onClick():void{
    this.elementoClickeado.emit(this.mensaje);
  }
}
```

---

## 🔧 Código Relevante de app.ts

```typescript
// Primera directiva (resaltar-interactivo)
mostrarMensaje(mensaje:string):void{
  console.log('Mensaje recibido desde la directiva: ',mensaje);
}
```

---

## 🌐 Código Relevante de app.html

```html
<!-- Primera directiva (resaltar-interactivo) -->
<p
appResaltarInteractivo
[color]="'lightblue'"
[hoverColor]="'orange'"
data-mensaje=""Elemento a resaltar
(elementoClickeado)="mostrarMensaje($event)"
>Pasar el mouse y hacer click</p>
```

---

## 📚 Explicación Detallada

### 1️⃣ **Configuración de la Directiva**

```typescript
@Directive({
  selector: '[appResaltarInteractivo]',
})
```

El `selector: '[appResaltarInteractivo]'` indica que esta directiva se aplicará como un **atributo** en elementos HTML:

```html
<!-- ✅ Correcto - se aplica como atributo -->
<p appResaltarInteractivo>Texto resaltado</p>

<!-- ❌ Incorrecto - no es una etiqueta, es un atributo -->
<!-- <app-resaltar-interactivo></app-resaltar-interactivo> -->
```

---

### 2️⃣ **Propiedades de Entrada (@Input)**

Las propiedades `@Input` permiten que el componente padre **pase valores a la directiva** desde el HTML.

```typescript
@Input() color: string = 'lightyellow';
@Input() hoverColor: string = 'lightgreen';
```

**¿Cómo funciona?**

- `color`: Define el color de resalte normal (por defecto es `lightyellow`)
- `hoverColor`: Define el color cuando el mouse está encima (por defecto es `lightgreen`)

**Ejemplos de uso:**

```html
<!-- 1. Usando los colores por defecto -->
<p appResaltarInteractivo>
  Se resaltará con lightyellow y hover con lightgreen
</p>

<!-- 2. Personalizando el color de resalte -->
<p appResaltarInteractivo [color]="'lightblue'">
  Se resaltará con lightblue por defecto
</p>

<!-- 3. Personalizando ambos colores -->
<p
  appResaltarInteractivo
  [color]="'lightblue'"
  [hoverColor]="'orange'"
>
  Color base: lightblue, Hover: orange
</p>
```

---

### 3️⃣ **Propiedad de Salida (@Output)**

El `@Output` es un **comunicador hacia el componente padre**. Emite eventos que el padre puede escuchar.

```typescript
@Output() elementoClickeado = new EventEmitter<string>();
```

**¿Cómo funciona?**

- `elementoClickeado`: Es el nombre del evento que se dispara
- `new EventEmitter<string>()`: Indica que envía un valor de tipo `string`

**Uso en HTML:**

```html
<p
  appResaltarInteractivo
  (elementoClickeado)="mostrarMensaje($event)"
>
  Haz click
</p>
```

Cuando se hace click, se llama a `mostrarMensaje()` en el componente padre, recibiendo el `$event` (el valor emitido).

---

### 4️⃣ **Vinculación de Estilos con @HostBinding**

`@HostBinding` conecta propiedades de la directiva con estilos CSS del elemento anfitrión (el elemento al que se aplica la directiva).

```typescript
@HostBinding('style.backgroundColor') backgroundColor!: string;
@HostBinding('style.cursor') cursor: string = 'pointer';
@HostBinding('style.padding') padding: string = '8px';
```

**¿Cómo funciona?**

Cuando cambias estas propiedades en la directiva, **automáticamente se actualiza el estilo del elemento HTML**:

```typescript
// Cuando haces esto en la directiva:
this.backgroundColor = 'orange';

// Se produce esto en el HTML:
// <p style="background-color: orange; cursor: pointer; padding: 8px;">...</p>
```

**Desglose de cada propiedad:**

| Propiedad | Efecto |
|-----------|--------|
| `backgroundColor` | Cambia el color de fondo |
| `cursor` | Cambia el cursor del mouse a `pointer` (manita) |
| `padding` | Añade espaciado interno de 8px |

---

### 5️⃣ **Inyección de Atributo HTML (@Attribute)**

```typescript
constructor(
  @Attribute('data-mensaje') private mensaje:string
) {}
```

**¿Qué es esto?**

`@Attribute` permite inyectar el valor de un atributo HTML directamente en la directiva. Es similar a `@Input`, pero con una diferencia importante:

- **`@Input`**: Puede cambiar en tiempo de ejecución
- **`@Attribute`**: Se fija una sola vez al inicializar. No cambia después

**Ejemplos:**

```html
<!-- ✅ Correcto - establecer atributo una sola vez -->
<p
  appResaltarInteractivo
  data-mensaje="¡Has clickeado el párrafo!"
>
  Click aquí
</p>

<!-- ✅ También correcto - si no pones el atributo, se usa vacío -->
<p appResaltarInteractivo>
  Aquí mensaje será vacío
</p>
```

El mensaje se extrae y **no puede cambiar después**:

```html
<!-- ❌ Esto NO funcionará como esperarías -->
<p
  appResaltarInteractivo
  [data-mensaje]="mensajeVariable"
>
  El data-mensaje siempre será lo del inicio, no se actualiza
</p>
```

---

### 6️⃣ **Ciclo de Vida: ngOnInit**

```typescript
ngOnInit():void{
  this.backgroundColor = this.color;
  console.log('Mensaje leido desde el atributo data-mensaje: ',this.mensaje);
}
```

**¿Cuándo se ejecuta?**

`ngOnInit()` se ejecuta **una sola vez** cuando la directiva se inicia, después de que todas las propiedades `@Input` han sido inicializadas.

**¿Qué hace aquí?**

1. Establece el color de fondo inicial con el valor de `this.color`
2. Imprime en consola el mensaje que fue inyectado por el atributo

**Ejemplo práctico:**

```typescript
// Si en el HTML tienes:
// <p appResaltarInteractivo [color]="'lightblue'" data-mensaje="¡Hola!">

// El ngOnInit hace esto:
this.backgroundColor = 'lightblue';  // ✅ Se pinta con el color
console.log('Mensaje leido desde el atributo data-mensaje: ', '¡Hola!');  // ✅ Imprime
```

---

### 7️⃣ **Ciclo de Vida: ngOnChanges**

```typescript
ngOnChanges(changes:SimpleChanges):void{
  if(changes['color'] && !changes['color'].isFirstChange()){
    this.backgroundColor = changes['color'].currentValue;
  }
}
```

**¿Cuándo se ejecuta?**

`ngOnChanges()` se ejecuta **cada vez que un `@Input` cambia**.

**¿Por qué está ese `!isFirstChange()`?**

Es importante porque:
- La **primera vez** que se ejecuta corresponde al `ngOnInit()`
- Si no lo comprobamos, pisaríamos la lógica del `ngOnInit()`

**Desglose:**

```typescript
if(changes['color'] && !changes['color'].isFirstChange()){
  // ✅ El Input 'color' ha cambiado
  // ✅ Y NO es el primer cambio
  // ✅ Entonces actualiza el backgroundColor
  this.backgroundColor = changes['color'].currentValue;
}
```

**Ejemplo práctico:**

```html
<!-- Imaginemos que en el componente padre tienes: -->
<p
  appResaltarInteractivo
  [color]="colorDinamico"
>
  Texto
</p>

<!-- Y en el TypeScript del padre cambias el valor: -->
export class App {
  colorDinamico = 'lightblue';
  
  cambiarColor() {
    this.colorDinamico = 'orange';  // ✅ Trigger: ngOnChanges se dispara
  }
}
```

---

### 8️⃣ **Escuchadores de Eventos: @HostListener**

Los `@HostListener` permiten que la directiva **escuche eventos del elemento HTML** donde se aplica.

#### **Evento: mouseenter**

```typescript
@HostListener('mouseenter')
onMouseEnter():void{
  this.backgroundColor = this.hoverColor;
}
```

**¿Qué ocurre?**

Cuando el mouse entra en el elemento, cambia el color de fondo al color de hover.

```html
<!-- El usuario pasa el mouse aquí -->
<p appResaltarInteractivo [color]="'lightblue'" [hoverColor]="'orange'">
  <!-- 🎨 El backgroundColor cambia automáticamente a 'orange' -->
</p>
```

#### **Evento: mouseleave**

```typescript
@HostListener('mouseleave')
onMouseLeave():void{
  this.backgroundColor = this.color;
}
```

**¿Qué ocurre?**

Cuando el mouse sale del elemento, vuelve al color original.

```html
<p appResaltarInteractivo [color]="'lightblue'" [hoverColor]="'orange'">
  <!-- El usuario mueve el mouse fuera -->
  <!-- 🎨 El backgroundColor vuelve a 'lightblue' -->
</p>
```

#### **Evento: click**

```typescript
@HostListener('click')
onClick():void{
  this.elementoClickeado.emit(this.mensaje);
}
```

**¿Qué ocurre?**

Cuando el usuario hace click en el elemento, **emite el evento** con el mensaje que fue inyectado:

```html
<p
  appResaltarInteractivo
  data-mensaje="¡Has clickeado!"
  (elementoClickeado)="mostrarMensaje($event)"
>
  Haz click
</p>
```

Cuando clickeas:
1. `onClick()` se dispara
2. `this.elementoClickeado.emit(this.mensaje)` envía "¡Has clickeado!"
3. `mostrarMensaje($event)` se ejecuta en el componente padre
4. En consola ves: "Mensaje recibido desde la directiva: ¡Has clickeado!"

---

## 🎬 Flujo Completo de Ejecución

```
1. Usuario abre la página
   ↓
2. Angular detecta [appResaltarInteractivo] en el HTML
   ↓
3. Crea una instancia de ResaltarInteractivoDirective
   ↓
4. ngOnInit() se ejecuta:
   - backgroundColor = 'lightblue'
   - Imprime en consola el mensaje
   ↓
5. Usuario pasa el mouse sobre el elemento
   ↓
6. @HostListener('mouseenter') se dispara
   - backgroundColor = 'orange'
   - 🎨 El elemento cambia a color orange
   ↓
7. Usuario mueve el mouse fuera
   ↓
8. @HostListener('mouseleave') se dispara
   - backgroundColor = 'lightblue'
   - 🎨 El elemento vuelve a color lightblue
   ↓
9. Usuario hace click
   ↓
10. @HostListener('click') se dispara
    - Emite el evento con el mensaje
    - mostrarMensaje() se ejecuta en el padre
    - 💬 Mensaje aparece en consola
```

---

## 📋 Resumen de Conceptos

| Concepto | Propósito |
|----------|-----------|
| `@Input()` | Recibe valores del componente padre |
| `@Output()` | Envía eventos al componente padre |
| `@HostBinding()` | Vincula propiedades a estilos CSS |
| `@Attribute()` | Lee atributos HTML (una sola vez) |
| `@HostListener()` | Escucha eventos del elemento |
| `ngOnInit()` | Se ejecuta una vez al inicializar |
| `ngOnChanges()` | Se ejecuta cuando cambian los `@Input` |

---

## ✨ Conclusión

Esta directiva es perfecta para aprender cómo **los eventos y estilos se pueden manejar dinámicamente** en Angular. Es la base para crear experiencias interactivas donde los elementos responden a la interacción del usuario de forma elegante y automática.
