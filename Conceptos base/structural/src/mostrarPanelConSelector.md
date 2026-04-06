# Mostrar panel con selector (directiva estructural)

## Descripción breve del ejercicio

Este ejercicio muestra cómo usar directivas estructurales en Angular para **mostrar u ocultar contenido**, **recorrer colecciones** y **cambiar vistas según una selección**. Se crea una **directiva estructural personalizada** (`appMostrarPanel`) que controla el DOM creando o limpiando una plantilla. En la interfaz verás:

- Un panel que se muestra/oculta con un botón.
- Una lista de cursos renderizada con `*ngFor`.
- Un selector que cambia el contenido con `ngSwitch`.
- Un panel controlado por la directiva estructural personalizada.

---

## Código completo (estado final)

### app.ts

```ts
import { Component, signal } from '@angular/core';
import { MostrarPanelDirective } from '../directives/mostrar-panel';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-root',
  imports: [MostrarPanelDirective, CommonModule, FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('structural');

  mostrar: boolean = true;

  modulo:string = "angular";

  cursos = [
    "Angular",
    "React",
    "Vue"
  ]

  toggle() {
    this.mostrar = !this.mostrar;
  }
}
```

### app.html

```html
<h2>Panel de gestion de Cursos</h2>

<h3>Panel de ngIf</h3>

<button
 (click)="toggle()">Mostrar/Ocultar</button>
<div *ngIf="mostrar">Panel a mostrar u ocultar</div>


<h3>Recorrido por coleccion</h3>

<ul>
  <li *ngFor="let curso of cursos; let i = index">{{i + 1}}. {{curso}}</li>
</ul>


<select [(ngModel)]="modulo">
  <option value="">Seleccione un modulo</option>
  <option value="angular">Angular</option>
  <option value="react">React</option> 
  <option value="componentes">Componentes</option>
</select>

<div [ngSwitch]="modulo">
  <p *ngSwitchCase="'angular'">Modulo de Angular</p>
  <p *ngSwitchCase="'react'">Modulo de React</p>
  <p *ngSwitchCase="'componentes'">Modulo de Componentes</p>
  <p *ngSwitchDefault>Seleccione un modulo</p>


  <h2>Elementos que usan la directiva estructural:</h2>

  <h3>Panel de directiva</h3>

<button
 (click)="toggle()">Mostrar/Ocultar</button>
<div *appMostrarPanel="mostrar">Panel a mostrar u ocultar</div>
```

### mostrar-panel.ts

```ts
import { Directive, Input, input, TemplateRef, ViewContainerRef } from '@angular/core';

@Directive({
  selector: '[appMostrarPanel]',
})
export class MostrarPanelDirective {

  constructor(private template: TemplateRef<any>, private container: ViewContainerRef) { }

  private visible : boolean = false;

  @Input()
  set appMostrarPanel(condition: boolean) {
    if (condition && !this.visible) {
      this.container.createEmbeddedView(this.template);
      this.visible = true;
    } else if(!condition && this.visible) {
      this.container.clear();
      this.visible = false;
    }
  }

}
```

---

## Explicación paso a paso siguiendo el orden de pasos.md

### 1) Crear la directiva mostrar-panel

**Qué se hizo:**

Se generó una directiva estructural:

```bash
ng generate directive mostrar-panel
```

**Idea clave:** Esta directiva podrá añadir o eliminar elementos del DOM según una condición.

---

### 2) Selector y nombre de la clase

**Qué se hizo:**

En la directiva se usa el selector `appMostrarPanel` y la clase `MostrarPanelDirective`.

**Por qué importa:** El selector es el nombre que usarás en el HTML para controlar la directiva.

---

### 3) Plantilla y contenedor (TemplateRef + ViewContainerRef)

#### Código completo de mostrar-panel.ts (para este paso)

```ts
import { Directive, Input, input, TemplateRef, ViewContainerRef } from '@angular/core';

@Directive({
  selector: '[appMostrarPanel]',
})
export class MostrarPanelDirective {

  constructor(private template: TemplateRef<any>, private container: ViewContainerRef) { }

  private visible : boolean = false;

  @Input()
  set appMostrarPanel(condition: boolean) {
    if (condition && !this.visible) {
      this.container.createEmbeddedView(this.template);
      this.visible = true;
    } else if(!condition && this.visible) {
      this.container.clear();
      this.visible = false;
    }
  }

}
```

#### Bloque de plantilla y contenedor

```ts
constructor(private template: TemplateRef<any>, private container: ViewContainerRef) { }
```

#### Explicación línea por línea

- `constructor(...)` define el constructor de la directiva.
- `private template: TemplateRef<any>` recibe la plantilla del elemento sobre el que se aplica la directiva.
- `private container: ViewContainerRef` es el contenedor donde se insertará o se limpiará la plantilla.

**Resumen:** la plantilla es lo que se muestra/oculta y el contenedor es el “lugar” donde aparece.

---

### 4) Variable de visibilidad + Input con setter

#### Código completo de mostrar-panel.ts (para este paso)

```ts
import { Directive, Input, input, TemplateRef, ViewContainerRef } from '@angular/core';

@Directive({
  selector: '[appMostrarPanel]',
})
export class MostrarPanelDirective {

  constructor(private template: TemplateRef<any>, private container: ViewContainerRef) { }

  private visible : boolean = false;

  @Input()
  set appMostrarPanel(condition: boolean) {
    if (condition && !this.visible) {
      this.container.createEmbeddedView(this.template);
      this.visible = true;
    } else if(!condition && this.visible) {
      this.container.clear();
      this.visible = false;
    }
  }

}
```

#### Bloque del Input y visibilidad

```ts
private visible : boolean = false;

@Input()
set appMostrarPanel(condition: boolean) {
  if (condition && !this.visible) {
    this.container.createEmbeddedView(this.template);
    this.visible = true;
  } else if(!condition && this.visible) {
    this.container.clear();
    this.visible = false;
  }
}
```

#### Explicación línea por línea

- `private visible : boolean = false;` define si la plantilla ya está visible.
- `@Input()` permite recibir un valor desde el HTML.
- `set appMostrarPanel(...)` crea un setter que se ejecuta cuando cambia la condición.
- `if (condition && !this.visible)` si la condición es `true` y aún no está visible...
- `createEmbeddedView(...)` crea la vista a partir de la plantilla y la inserta en el DOM.
- `this.visible = true;` marca que ahora está visible.
- `else if(!condition && this.visible)` si la condición es `false` y estaba visible...
- `this.container.clear();` elimina la vista del contenedor.
- `this.visible = false;` actualiza el estado.

---

### 5) Botón y variable para mostrar/ocultar

#### Código completo de app.ts (para este paso)

```ts
import { Component, signal } from '@angular/core';
import { MostrarPanelDirective } from '../directives/mostrar-panel';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-root',
  imports: [MostrarPanelDirective, CommonModule, FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('structural');

  mostrar: boolean = true;

  modulo:string = "angular";

  cursos = [
    "Angular",
    "React",
    "Vue"
  ]

  toggle() {
    this.mostrar = !this.mostrar;
  }
}
```

#### Bloque de variable `mostrar` y función `toggle`

```ts
mostrar: boolean = true;

toggle() {
  this.mostrar = !this.mostrar;
}
```

#### Explicación línea por línea

- `mostrar: boolean = true;` controla si el panel se ve o no.
- `toggle()` es un método que invierte el valor.
- `this.mostrar = !this.mostrar;` cambia de `true` a `false` y viceversa.

---

### 6) HTML con botón y panel

#### Código completo de app.html (para este paso)

```html
<h2>Panel de gestion de Cursos</h2>

<h3>Panel de ngIf</h3>

<button
 (click)="toggle()">Mostrar/Ocultar</button>
<div *ngIf="mostrar">Panel a mostrar u ocultar</div>


<h3>Recorrido por coleccion</h3>

<ul>
  <li *ngFor="let curso of cursos; let i = index">{{i + 1}}. {{curso}}</li>
</ul>


<select [(ngModel)]="modulo">
  <option value="">Seleccione un modulo</option>
  <option value="angular">Angular</option>
  <option value="react">React</option> 
  <option value="componentes">Componentes</option>
</select>

<div [ngSwitch]="modulo">
  <p *ngSwitchCase="'angular'">Modulo de Angular</p>
  <p *ngSwitchCase="'react'">Modulo de React</p>
  <p *ngSwitchCase="'componentes'">Modulo de Componentes</p>
  <p *ngSwitchDefault>Seleccione un modulo</p>


  <h2>Elementos que usan la directiva estructural:</h2>

  <h3>Panel de directiva</h3>

<button
 (click)="toggle()">Mostrar/Ocultar</button>
<div *appMostrarPanel="mostrar">Panel a mostrar u ocultar</div>
```

#### Bloque del botón y panel con `ngIf`

```html
<button
 (click)="toggle()">Mostrar/Ocultar</button>
<div *ngIf="mostrar">Panel a mostrar u ocultar</div>
```

#### Explicación línea por línea

- `<button ...>` crea un botón en la interfaz.
- `(click)="toggle()"` ejecuta el método `toggle` al hacer clic.
- `<div *ngIf="mostrar">...` muestra el panel solo cuando `mostrar` es `true`.

---

### 7) Variable y método en el .ts

Ya lo hicimos en el paso 5: la variable `mostrar` y el método `toggle`.

---

### 8) ngIf para entender el comportamiento

#### Bloque del `ngIf`

```html
<div *ngIf="mostrar">Panel a mostrar u ocultar</div>
```

#### Explicación línea por línea

- `*ngIf="mostrar"` funciona como un **if** en el HTML: si es `true`, se muestra; si es `false`, no.

---

### 9) ngFor con colección de cursos

#### Bloque del `ngFor` de cursos

```html
<ul>
  <li *ngFor="let curso of cursos; let i = index">{{i + 1}}. {{curso}}</li>
</ul>
```

#### Explicación línea por línea

- `<ul>` crea una lista.
- `*ngFor="let curso of cursos; let i = index"` recorre el array `cursos`.
- `{{i + 1}}` muestra el número de posición (empezando en 1).
- `{{curso}}` muestra el nombre del curso.

---

### 10) Selector con ngModel + ngSwitch

#### Bloque del selector y `ngSwitch`

```html
<select [(ngModel)]="modulo">
  <option value="">Seleccione un modulo</option>
  <option value="angular">Angular</option>
  <option value="react">React</option> 
  <option value="componentes">Componentes</option>
</select>

<div [ngSwitch]="modulo">
  <p *ngSwitchCase="'angular'">Modulo de Angular</p>
  <p *ngSwitchCase="'react'">Modulo de React</p>
  <p *ngSwitchCase="'componentes'">Modulo de Componentes</p>
  <p *ngSwitchDefault>Seleccione un modulo</p>
```

#### Explicación línea por línea

- `<select [(ngModel)]="modulo">` conecta el select con la variable `modulo`.
- Cada `<option>` define un valor posible.
- `[ngSwitch]="modulo"` observa el valor seleccionado.
- `*ngSwitchCase="'angular'"` muestra el texto si el valor es `angular`.
- `*ngSwitchDefault` muestra un mensaje por defecto.

---

### 11) Reemplazar ngIf por la directiva estructural

#### Bloque de la directiva `appMostrarPanel`

```html
<div *appMostrarPanel="mostrar">Panel a mostrar u ocultar</div>
```

#### Explicación línea por línea

- `*appMostrarPanel="mostrar"` usa la directiva personalizada.
- Cuando `mostrar` es `true`, la directiva crea la vista.
- Cuando `mostrar` es `false`, la directiva limpia el contenedor.

---

## Resultado final en la interfaz

- Un botón que alterna la visibilidad de un panel.
- Una lista dinámica de cursos.
- Un selector que cambia el contenido según la opción.
- Un panel controlado por la directiva `appMostrarPanel`.

Si quieres, puedo añadir imágenes, estilos o una versión aún más paso a paso.