# PanelInfo.md

## Código de `app.ts`
```typescript
import { CommonModule } from '@angular/common';
import { Component, signal } from '@angular/core';
import { PanelinfoDirective } from '../directives/panelinfo';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-root',
  imports: [PanelinfoDirective, CommonModule, FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('laboratorio-structurales');

  mostrar = true;
  mensaje = '';

  toggleMostrar() {
    if(this.mostrar){
      this.mostrar=false;
      this.mensaje='Mensaje Oculto';
    }else{
      this.mensaje='';
      this.mostrar=true;
    }
  }
}
```

### Explicación de `app.ts`

#### Bloque 1: Importaciones
```typescript
import { CommonModule } from '@angular/common';
import { Component, signal } from '@angular/core';
import { PanelinfoDirective } from '../directives/panelinfo';
import { FormsModule } from '@angular/forms';
```
**Línea por línea**
- `import { CommonModule } from '@angular/common';`: importa directivas comunes como `ngIf`.
- `import { Component, signal } from '@angular/core';`: importa el decorador `@Component` y la función `signal`.
- `import { PanelinfoDirective } from '../directives/panelinfo';`: importa la directiva `PanelinfoDirective`.
- `import { FormsModule } from '@angular/forms';`: habilita características de formularios si se usan en el template.

#### Bloque 2: Decorador del componente
```typescript
@Component({
  selector: 'app-root',
  imports: [PanelinfoDirective, CommonModule, FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
```
**Línea por línea**
- `@Component({`: inicia la configuración del componente.
- `selector: 'app-root',`: define el selector del componente.
- `imports: [PanelinfoDirective, CommonModule, FormsModule],`: registra dependencias usadas en el template.
- `templateUrl: './app.html',`: apunta al archivo HTML del componente.
- `styleUrl: './app.css'`: apunta al archivo CSS del componente.
- `})`: cierra el decorador.

#### Bloque 3: Propiedades del componente
```typescript
export class App {
  protected readonly title = signal('laboratorio-structurales');

  mostrar = true;
  mensaje = '';
```
**Línea por línea**
- `export class App {`: declara la clase del componente.
- `protected readonly title = signal('laboratorio-structurales');`: crea una señal con el título.
- `mostrar = true;`: indica si el panel se muestra.
- `mensaje = '';`: almacena el mensaje cuando el panel se oculta.

#### Bloque 4: Método `toggleMostrar()`
```typescript
  toggleMostrar() {
    if(this.mostrar){
      this.mostrar=false;
      this.mensaje='Mensaje Oculto';
    }else{
      this.mensaje='';
      this.mostrar=true;
    }
  }
}
```
**Línea por línea**
- `toggleMostrar() {`: define el método que alterna el estado.
- `if(this.mostrar){`: evalúa si el panel está visible.
- `this.mostrar=false;`: cambia a oculto.
- `this.mensaje='Mensaje Oculto';`: asigna un mensaje cuando se oculta.
- `}else{`: si estaba oculto...
- `this.mensaje='';`: limpia el mensaje.
- `this.mostrar=true;`: vuelve a mostrar el panel.
- `}`: cierra el método.
- `}`: cierra la clase.

## Código de `app.html`
```html
<div class="container mt-5">
  <h2 class="text-center mb-4 text-primary">Laboratorio de Directivas Estructurales</h2>

  <div class="card shadow-sm mb-4">
    <div class="card-header bg-light">
      <h5 class="mb-0">Panel mostrar / ocultar</h5>
    </div>
    <div class="card-body">
      <button class="btn" 
              [ngClass]="mostrar ? 'btn-danger' : 'btn-success'"
              (click)="toggleMostrar()">
        <i class="bi" [ngClass]="mostrar ? 'bi-eye-slash' : 'bi-eye'"></i>
        {{ mostrar ? 'Ocultar' : 'Mostrar' }} panel
      </button>

      <div class="mt-3 p-3 border rounded bg-white" *appPanelinfo="mostrar">
        <p class="mb-0 text-muted"> Este es el contenido del panel.</p>
      </div>
      
      <div class="mt-3 alert alert-danger" *ngIf="!mostrar">
        <strong>Aviso:</strong> {{ mensaje }}
      </div>
    </div>
  </div>
</div>
```

### Explicación de `app.html`

#### Bloque 1: Contenedor y título
```html
<div class="container mt-5">
  <h2 class="text-center mb-4 text-primary">Laboratorio de Directivas Estructurales</h2>
```
**Línea por línea**
- `<div class="container mt-5">`: contenedor principal con margen superior.
- `<h2 class="text-center mb-4 text-primary">...`: título centrado con estilos.

#### Bloque 2: Card y encabezado
```html
  <div class="card shadow-sm mb-4">
    <div class="card-header bg-light">
      <h5 class="mb-0">Panel mostrar / ocultar</h5>
    </div>
```
**Línea por línea**
- `<div class="card shadow-sm mb-4">`: tarjeta con sombra y margen inferior.
- `<div class="card-header bg-light">`: cabecera con fondo claro.
- `<h5 class="mb-0">...`: título del panel.
- `</div>`: cierra la cabecera.

#### Bloque 3: Botón de alternancia
```html
    <div class="card-body">
      <button class="btn" 
              [ngClass]="mostrar ? 'btn-danger' : 'btn-success'"
              (click)="toggleMostrar()">
        <i class="bi" [ngClass]="mostrar ? 'bi-eye-slash' : 'bi-eye'"></i>
        {{ mostrar ? 'Ocultar' : 'Mostrar' }} panel
      </button>
```
**Línea por línea**
- `<div class="card-body">`: cuerpo de la tarjeta.
- `<button class="btn" ...>`: botón con clase base.
- `[ngClass]="mostrar ? 'btn-danger' : 'btn-success'"`: cambia color según el estado.
- `(click)="toggleMostrar()"`: ejecuta el método al hacer clic.
- `<i class="bi" ...>`: icono dinámico.
- `{{ mostrar ? 'Ocultar' : 'Mostrar' }} panel`: texto dinámico del botón.
- `</button>`: cierra el botón.

#### Bloque 4: Panel con directiva estructural
```html
      <div class="mt-3 p-3 border rounded bg-white" *appPanelinfo="mostrar">
        <p class="mb-0 text-muted"> Este es el contenido del panel.</p>
      </div>
```
**Línea por línea**
- `<div class="mt-3 p-3 border rounded bg-white" *appPanelinfo="mostrar">`: contenedor que se muestra/oculta con la directiva.
- `<p class="mb-0 text-muted">...`: contenido del panel.
- `</div>`: cierra el contenedor.

#### Bloque 5: Aviso cuando el panel está oculto
```html
      <div class="mt-3 alert alert-danger" *ngIf="!mostrar">
        <strong>Aviso:</strong> {{ mensaje }}
      </div>
    </div>
  </div>
</div>
```
**Línea por línea**
- `<div class="mt-3 alert alert-danger" *ngIf="!mostrar">`: muestra el aviso cuando `mostrar` es falso.
- `<strong>Aviso:</strong> {{ mensaje }}`: etiqueta y texto del aviso.
- `</div>`: cierra el aviso.
- `</div>`: cierra el cuerpo de la tarjeta.
- `</div>`: cierra la tarjeta.
- `</div>`: cierra el contenedor principal.

## Código de `panelinfo.ts`
```typescript
import { Directive, Input, TemplateRef, ViewContainerRef } from '@angular/core';

@Directive({
  selector: '[appPanelinfo]',
})
export class PanelinfoDirective {

  private visible = false;
  constructor(private template:TemplateRef<any>,private container:ViewContainerRef) { }

  @Input()
  set appPanelinfo(condition: boolean) {
    if (condition && !this.visible) {
      this.container.createEmbeddedView(this.template);
      this.visible = true;
    } else if (!condition && this.visible) {
      this.container.clear();
      this.visible = false;
    }
  }

}
```

### Explicación de `panelinfo.ts`

#### Bloque 1: Importaciones
```typescript
import { Directive, Input, TemplateRef, ViewContainerRef } from '@angular/core';
```
**Línea por línea**
- `import { ... } from '@angular/core';`: importa APIs para crear la directiva y manipular vistas.

#### Bloque 2: Decorador `@Directive`
```typescript
@Directive({
  selector: '[appPanelinfo]',
})
```
**Línea por línea**
- `@Directive({`: inicia la configuración de la directiva.
- `selector: '[appPanelinfo]',`: selector de atributo para usar en el template.
- `})`: cierra el decorador.

#### Bloque 3: Estado interno y constructor
```typescript
export class PanelinfoDirective {

  private visible = false;
  constructor(private template:TemplateRef<any>,private container:ViewContainerRef) { }
```
**Línea por línea**
- `export class PanelinfoDirective {`: declara la clase de la directiva.
- `private visible = false;`: guarda si el contenido ya está renderizado.
- `constructor(...){ }`: inyecta referencias para crear y limpiar vistas.

#### Bloque 4: Setter `appPanelinfo`
```typescript
  @Input()
  set appPanelinfo(condition: boolean) {
    if (condition && !this.visible) {
      this.container.createEmbeddedView(this.template);
      this.visible = true;
    } else if (!condition && this.visible) {
      this.container.clear();
      this.visible = false;
    }
  }

}
```
**Línea por línea**
- `@Input()`: marca la propiedad como entrada desde el template.
- `set appPanelinfo(condition: boolean) {`: recibe la condición para mostrar u ocultar.
- `if (condition && !this.visible) {`: si debe mostrarse y aún no se muestra...
- `this.container.createEmbeddedView(this.template);`: crea la vista del contenido.
- `this.visible = true;`: actualiza el estado interno.
- `} else if (!condition && this.visible) {`: si debe ocultarse y está visible...
- `this.container.clear();`: elimina la vista.
- `this.visible = false;`: actualiza el estado interno.
- `}`: cierra el setter.
- `}`: cierra la clase.

---
