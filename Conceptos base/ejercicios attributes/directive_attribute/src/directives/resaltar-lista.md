# 📌 Directiva: resaltar-lista.ts

## 🎯 ¿Qué hace esta directiva?

La directiva **`ResaltarLista`** permite **resaltar elementos de una lista** cuando el usuario pasa el mouse sobre ellos. Además, permite **seleccionar elementos permanentemente**, cambiando su color cuando se hace click, y emite un evento cada vez que se selecciona un elemento.

### 🎪 Objetivo Final
- ✅ Cambiar el color de fondo al pasar el mouse
- ✅ Mantener el color cuando un elemento está seleccionado
- ✅ Distinguir entre estado "hover" y estado "seleccionado"
- ✅ Emitir eventos cuando se selecciona un elemento
- ✅ Gestionar el estado de selección de forma persistente

---

## 📄 Código Completo de la Directiva

```typescript
import { Directive, EventEmitter, HostBinding, HostListener, Input, Output } from '@angular/core';

@Directive({
  selector: '[appResaltarLista]',
})
export class ResaltarListaDirective {

  @Input() colorHover: string = 'lightgray';
  @Input() colorSeleccionado: string = 'lightblue';

  @Output() itemSeleccionado = new EventEmitter<string>();

  @HostBinding('style.backgroundColor') background!:string;
  @HostBinding('style.cursor') cursor: string = 'pointer';
  @HostBinding('style.padding') padding: string = '5px';

  private seleccionado : boolean = false;

  ngOnInit(): void{
    this.background = '';
  }

  @HostListener('mouseenter')
  onMouseEnter(){
    if(!this.seleccionado) this.background = this.colorHover;
  }

  @HostListener('mouseleave')
  onMouseLeave(){
    this.background = this.seleccionado ? this.colorSeleccionado : '';
  }

  @HostListener('click', ['$event.target'])
  onClick(target:any){
    this.seleccionado = true;
    this.background = this.colorSeleccionado;
    this.itemSeleccionado.emit(target.innerText);
  }

}
```

---

## 🔧 Código Relevante de app.ts

```typescript
// Tercera directiva (resaltar-lista)

items = ['Valor 1', 'Valor 2', 'Valor 3', 'Valor 4', 'Valor 5'];
seleccionados = signal<string[]>([]);

recibirSeleccion(item:string):void{
  this.seleccionados.update(lista => {
    if(!lista.includes(item)){
      return [...lista,item]
    } return lista;
  })
}
```

---

## 🌐 Código Relevante de app.html

```html
<!-- Tercera directiva (resaltar-lista) -->

<h3>Lista con ResaltarListaDirective</h3>
<ul>
  <li *ngFor="let item of items" appResaltarLista
   [colorHover]="'lightyellow'"
  [colorSeleccionado]="'orange'"
  (itemSeleccionado)="recibirSeleccion($event)">
    {{ item }}
  </li>
</ul>

<p *ngIf="seleccionados().length > 0">
Elemento seleccionado: {{ seleccionados().join(', ') }}
</p>
```

---

## 📚 Explicación Detallada

### 1️⃣ **Configuración de la Directiva**

```typescript
@Directive({
  selector: '[appResaltarLista]',
})
export class ResaltarListaDirective {
```

Esta directiva está diseñada específicamente para ser aplicada en elementos `<li>` (items de lista):

```html
<!-- ✅ Forma correcta de usar la directiva -->
<ul>
  <li appResaltarLista>Elemento 1</li>
  <li appResaltarLista>Elemento 2</li>
  <li appResaltarLista>Elemento 3</li>
</ul>

<!-- 🔄 Combinada con *ngFor para listas dinámicas -->
<li *ngFor="let item of items" appResaltarLista>
  {{ item }}
</li>
```

---

### 2️⃣ **Propiedades de Entrada (@Input)**

```typescript
@Input() colorHover: string = 'lightgray';
@Input() colorSeleccionado: string = 'lightblue';
```

Estas propiedades definen los **dos colores principales** de la directiva:

| Propiedad | Tipo | Valor Defecto | Descripción |
|-----------|------|---------------|-------------|
| `colorHover` | `string` | 'lightgray' | Color cuando el mouse pasa sobre el elemento |
| `colorSeleccionado` | `string` | 'lightblue' | Color cuando el elemento está seleccionado |

**¿Cuál es la diferencia?**

- **Hover**: Es temporal, desaparece cuando sacas el mouse
- **Seleccionado**: Es persistente, se queda indefinidamente

**Ejemplos de uso:**

```html
<!-- 1. Usar colores por defecto -->
<li appResaltarLista>Elemento</li>

<!-- 2. Personalizar colors -->
<li appResaltarLista [colorHover]="'lightyellow'" [colorSeleccionado]="'orange'">
  Elemento con colores personalizados
</li>

<!-- 3. Dentro de un *ngFor -->
<li *ngFor="let item of items" 
    appResaltarLista 
    [colorHover]="'lightcyan'"
    [colorSeleccionado]="'gold'">
  {{ item }}
</li>
```

---

### 3️⃣ **Propiedad de Salida (@Output)**

```typescript
@Output() itemSeleccionado = new EventEmitter<string>();
```

Esta propiedad emite un evento cuando el usuario hace click en un elemento de la lista.

**¿Qué información envia?**

El texto del elemento seleccionado (extraído de `target.innerText`).

**Uso en HTML:**

```html
<li *ngFor="let item of items" 
    appResaltarLista 
    (itemSeleccionado)="recibirSeleccion($event)">
  {{ item }}
</li>
```

En el componente padre:

```typescript
recibirSeleccion(item: string): void {
  console.log('Item seleccionado:', item);
  // Si clickeaste en "Valor 1", recibes: "Valor 1"
}
```

---

### 4️⃣ **Vinculación de Estilos con @HostBinding**

```typescript
@HostBinding('style.backgroundColor') background!:string;
@HostBinding('style.cursor') cursor: string = 'pointer';
@HostBinding('style.padding') padding: string = '5px';
```

| Propiedad | Vinculación | Efecto |
|-----------|-------------|--------|
| `background` | `style.backgroundColor` | Cambia el color de fondo dinámicamente |
| `cursor` | `style.cursor` | Muestra el cursor de manita |
| `padding` | `style.padding` | Añade espaciado interno |

---

### 5️⃣ **Estado Privado: seleccionado**

```typescript
private seleccionado : boolean = false;
```

Esta variable **privada** almacena el estado de selección de cada elemento:

- `false`: El elemento NO está seleccionado
- `true`: El elemento SÍ está seleccionado

**¿Por qué es privada?**

Solo la directiva debe cambiar este valor. El componente padre no debe tener acceso directo a él.

**Flujo de cambios:**

```typescript
// 1. Al iniciar: seleccionado = false
// 2. Usuario hace click: onClick() -> seleccionado = true
// 3. El estado se mantiene true indefinidamente
```

---

### 6️⃣ **Ciclo de Vida: ngOnInit**

```typescript
ngOnInit(): void{
  this.background = '';
}
```

**¿Cuándo se ejecuta?**

Una sola vez cuando cada elemento de la lista se inicializa.

**¿Qué hace?**

Inicializa el color de fondo como vacío (sin color).

**Razón:**

Los elementos de la lista comienzan **sin color de fondo**. Solo se pintan cuando:
1. El mouse entra (hover)
2. El usuario hace click (seleccionado)

---

### 7️⃣ **Escuchador de Evento: mouseenter**

```typescript
@HostListener('mouseenter')
onMouseEnter(){
  if(!this.seleccionado) this.background = this.colorHover;
}
```

**¿Cuándo se dispara?**

Cuando el mouse entra en el elemento.

**¿Qué hace?**

Verifica si el elemento **NO está seleccionado**. Si es así, lo pinta con el color hover.

**Lógica condicional:**

```typescript
if(!this.seleccionado)
  // ✅ Si NO está seleccionado: aplica colorHover
  // ❌ Si SÍ está seleccionado: no hace nada (respeta el colorSeleccionado)
```

**Ejemplo práctico:**

```html
<li appResaltarLista [colorHover]="'lightyellow'" [colorSeleccionado]="'orange'">
  Elemento 1 - sin seleccionar
</li>

<!-- Usuario pasa el mouse: -->
<!-- 🟡 Se pinta de lightyellow (hover) -->
<!-- Usuario saca el mouse: -->
<!-- ⚪ Vuelve al blanco (sin color) -->

<!-- Usuario hace click: -->
<!-- 🟠 Se pinta de orange (seleccionado) -->
<!-- Usuario pasa el mouse SOBRE elemento seleccionado: -->
<!-- 🟠 Permanece orange (se ignora el hover) -->
```

---

### 8️⃣ **Escuchador de Evento: mouseleave**

```typescript
@HostListener('mouseleave')
onMouseLeave(){
  this.background = this.seleccionado ? this.colorSeleccionado : '';
}
```

**¿Cuándo se dispara?**

Cuando el mouse sale del elemento.

**¿Qué hace?**

Usa un operador ternario para decidir:
- Si está **seleccionado**: mantén el colorSeleccionado
- Si **NO** está seleccionado: vuelve a blanco

**Desglose:**

```typescript
this.background = 
  this.seleccionado         // ¿Está seleccionado?
    ? this.colorSeleccionado  // Sí → usa colorSeleccionado
    : '';                      // No → vacío (blanco)
```

**Ejemplo visual:**

```
Escenario 1: Elemento NO seleccionado
┌─────────────────────────────┐
│ Elemento 1 (sin fondo)      │  ← Mouse aquí
└─────────────────────────────┘
         ↓ mouseenter
┌─────────────────────────────┐
│ Elemento 1 (fondo amarillo) │  ← colorHover
└─────────────────────────────┘
         ↓ mouseleave
┌─────────────────────────────┐
│ Elemento 1 (sin fondo)      │  ← vuelve a blanco
└─────────────────────────────┘

Escenario 2: Elemento SÍ seleccionado
┌─────────────────────────────┐
│ Elemento 1 (fondo naranja)  │  ← seleccionado=true
└─────────────────────────────┘
         ↓ mouseleave
┌─────────────────────────────┐
│ Elemento 1 (fondo naranja)  │  ← mantiene colorSeleccionado
└─────────────────────────────┘
```

---

### 9️⃣ **Escuchador de Evento: click**

```typescript
@HostListener('click', ['$event.target'])
onClick(target:any){
  this.seleccionado = true;
  this.background = this.colorSeleccionado;
  this.itemSeleccionado.emit(target.innerText);
}
```

**¿Cuándo se dispara?**

Cuando el usuario hace click en el elemento.

**¿Qué hace?**

```typescript
// 1. Marca el elemento como seleccionado
this.seleccionado = true;

// 2. Cambia el fondo al color de selección
this.background = this.colorSeleccionado;

// 3. Emite el evento con el texto del elemento
this.itemSeleccionado.emit(target.innerText);
```

**¿Qué es `target.innerText`?**

Es el **texto visible** del elemento HTML:

```html
<li>Valor 1</li>
<!-- target.innerText = "Valor 1" -->

<li>
  <span>Elemento</span> <strong>especial</strong>
</li>
<!-- target.innerText = "Elemento especial" -->
```

**Flujo completo de click:**

```
1. Usuario hace click en <li>Valor 1</li>
   ↓
2. onClick() se ejecuta con target = elemento clickeado
   ↓
3. seleccionado = true
   ↓
4. background = 'orange'
   ↓
5. itemSeleccionado.emit('Valor 1')
   ↓
6. recibirSeleccion('Valor 1') en el componente padre
   ↓
7. Se agrega a la lista de seleccionados en el signal
```

---

## 🎬 Flujo Completo de Ejecución

```
1. Página carga
   ↓
2. Angular renderiza <li *ngFor="let item of items">
   ↓
3. Para cada <li>, crea una instancia de ResaltarListaDirective
   ↓
4. ngOnInit(): background = '' (sin color inicial)
   ↓
5. Elemento está listo sin color
   ↓
6. Usuario pasa mouse sobre "Valor 1"
   ↓
7. mouseenter: seleccionado=false → background = 'lightyellow' 🟡
   ↓
8. Usuario saca mouse de "Valor 1"
   ↓
9. mouseleave: seleccionado=false → background = '' (blanco) ⚪
   ↓
10. Usuario hace click sobre "Valor 1"
    ↓
11. click: seleccionado = true, background = 'orange' 🟠
    ↓
12. Emite: itemSeleccionado.emit('Valor 1')
    ↓
13. recibirSeleccion('Valor 1') en el padre
    ↓
14. Signal actualiza: seleccionados = ['Valor 1']
    ↓
15. Usuario pasa mouse sobre "Valor 1" (ahora seleccionado)
    ↓
16. mouseenter: seleccionado=true → NO cambia fondo (mantiene 'orange')
    ↓
17. Usuario saca mouse de "Valor 1"
    ↓
18. mouseleave: seleccionado=true → background = 'orange' (mantiene) 🟠
```

---

## 🔄 Integración con el Componente Padre

El componente padre utiliza un **Signal** para almacenar los elementos seleccionados:

```typescript
// En app.ts
items = ['Valor 1', 'Valor 2', 'Valor 3', 'Valor 4', 'Valor 5'];
seleccionados = signal<string[]>([]);

recibirSeleccion(item: string): void {
  this.seleccionados.update(lista => {
    // Si el item NO está en la lista, lo agrega
    if(!lista.includes(item)) {
      return [...lista, item];  // Crea nueva lista con el item
    }
    // Si ya está, retorna la lista sin cambios
    return lista;
  });
}
```

**¿Cómo funciona el Signal?**

```typescript
// Estado inicial
seleccionados() // → []

// Usuario clickea "Valor 1"
recibirSeleccion('Valor 1')
seleccionados() // → ['Valor 1']

// Usuario clickea "Valor 3"
recibirSeleccion('Valor 3')
seleccionados() // → ['Valor 1', 'Valor 3']

// Usuario clickea "Valor 1" de nuevo
recibirSeleccion('Valor 1')
seleccionados() // → ['Valor 1', 'Valor 3'] (no se duplica)
```

---

## 📊 Estados Posibles de cada <li>

| Estado | Visual | Condición |
|--------|--------|-----------|
| 🔤 Normal | Sin fondo | `seleccionado=false`, mouse fuera |
| 🟡 Hover | Amarillo | `seleccionado=false`, mouse dentro |
| 🟠 Seleccionado | Naranja | `seleccionado=true` (siempre) |

---

## 📋 Render en el HTML

```html
<!-- HTML template -->
<ul>
  <li *ngFor="let item of items" 
      appResaltarLista 
      [colorHover]="'lightyellow'"
      [colorSeleccionado]="'orange'"
      (itemSeleccionado)="recibirSeleccion($event)">
    {{ item }}
  </li>
</ul>

<!-- Se expande a: -->
<!-- Para cada item en items: -->
<li appResaltarLista 
    [colorHover]="'lightyellow'"
    [colorSeleccionado]="'orange'"
    (itemSeleccionado)="recibirSeleccion($event)">
  Valor 1
</li>
<li appResaltarLista 
    [colorHover]="'lightyellow'"
    [colorSeleccionado]="'orange'"
    (itemSeleccionado)="recibirSeleccion($event)">
  Valor 2
</li>
<!-- ... más items ... -->
```

---

## 💡 Casos de Uso Prácticos

```html
<!-- 1. Menú de navegación -->
<ul>
  <li *ngFor="let opcion of menu" 
      appResaltarLista
      [colorHover]="'lightblue'"
      [colorSeleccionado]="'blue'"
      (itemSeleccionado)="seleccionarOpcion($event)">
    {{ opcion }}
  </li>
</ul>

<!-- 2. Selector de categorías -->
<ul>
  <li *ngFor="let categoria of categorias" 
      appResaltarLista
      [colorHover]="'#f0f0f0'"
      [colorSeleccionado]="'#e0e0e0'"
      (itemSeleccionado)="filtrarPorCategoria($event)">
    {{ categoria }}
  </li>
</ul>

<!-- 3. Lista de tareas seleccionables -->
<ul>
  <li *ngFor="let tarea of tareas" 
      appResaltarLista
      [colorHover]="'#fff3cd'"
      [colorSeleccionado]="'#ffc107'"
      (itemSeleccionado)="marcarTarea($event)">
    {{ tarea }}
  </li>
</ul>
```

---

## ✨ Conclusión

Esta directiva es **fundamental para crear listas interactivas** en Angular. Combina elegantemente:

- **Estados visuales claros** (hover vs seleccionado)
- **Persistencia de selección** (el elemento permanece resaltado)
- **Comunicación con el padre** (emite eventos)
- **Código limpio y reutilizable** (sin necesidad de CSS especial)

Es perfecta para aprender cómo manejar **estado interno** en directivas y cómo **diferenciar entre interacciones temporales y permanentes**.
