# FiltroLista.md

## Código de `app.ts`
```typescript
import { CommonModule } from '@angular/common';
import { Component, signal } from '@angular/core';
import { PanelinfoDirective } from '../directives/panelinfo';
import { FiltrolistaDirective } from '../directives/filtrolista';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-root',
  imports: [PanelinfoDirective, CommonModule, FiltrolistaDirective, FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('laboratorio-structurales');

  mostrar = true;
  mensaje = '';

  toggleMostrar() {
    if(this.mostrar){
      this.mostrar = false;
    } else {
      this.mostrar = true;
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
import { FiltrolistaDirective } from '../directives/filtrolista';
import { FormsModule } from '@angular/forms';
```
**Línea por línea**
- `import { CommonModule } from '@angular/common';`: importa directivas comunes como `ngIf` y `ngFor`.
- `import { Component, signal } from '@angular/core';`: importa el decorador `@Component` y la función `signal`.
- `import { PanelinfoDirective } from '../directives/panelinfo';`: importa la directiva `PanelinfoDirective`.
- `import { FiltrolistaDirective } from '../directives/filtrolista';`: importa la directiva `FiltrolistaDirective`.
- `import { FormsModule } from '@angular/forms';`: importa soporte para formularios y `ngModel`.

#### Bloque 2: Decorador del componente
```typescript
@Component({
  selector: 'app-root',
  imports: [PanelinfoDirective, CommonModule, FiltrolistaDirective, FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
```
**Línea por línea**
- `@Component({`: inicia la definición del componente.
- `selector: 'app-root',`: define el selector del componente para usarlo en HTML.
- `imports: [PanelinfoDirective, CommonModule, FiltrolistaDirective, FormsModule],`: registra dependencias que el template usará.
- `templateUrl: './app.html',`: indica el archivo HTML del componente.
- `styleUrl: './app.css'`: indica el archivo CSS del componente.
- `})`: cierra la configuración del decorador.

#### Bloque 3: Propiedades de la clase
```typescript
export class App {
  protected readonly title = signal('laboratorio-structurales');

  mostrar = true;
  mensaje = '';
```
**Línea por línea**
- `export class App {`: declara la clase del componente.
- `protected readonly title = signal('laboratorio-structurales');`: crea una señal con el título de la app.
- `mostrar = true;`: bandera booleana para mostrar u ocultar el panel.
- `mensaje = '';`: almacena el texto para el filtro de lista.

#### Bloque 4: Método `toggleMostrar()`
```typescript
  toggleMostrar() {
    if(this.mostrar){
      this.mostrar = false;
    } else {
      this.mostrar = true;
    }
  }
}
```
**Línea por línea**
- `toggleMostrar() {`: define un método para alternar el estado.
- `if(this.mostrar){`: comprueba si el panel está visible.
- `this.mostrar = false;`: lo oculta.
- `} else {`: caso contrario.
- `this.mostrar = true;`: lo muestra.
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
- `<div class="container mt-5">`: crea un contenedor con margen superior usando Bootstrap.
- `<h2 class="text-center mb-4 text-primary">...`: título centrado y con estilos de Bootstrap.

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
- `<h5 class="mb-0">...`: título del panel sin margen inferior.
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
- `<button class="btn" ...>`: crea un botón base.
- `[ngClass]="mostrar ? 'btn-danger' : 'btn-success'"`: cambia la clase según `mostrar`.
- `(click)="toggleMostrar()"`: ejecuta el método al hacer clic.
- `<i class="bi" ...>`: icono con clase dinámica.
- `{{ mostrar ? 'Ocultar' : 'Mostrar' }} panel`: texto dinámico del botón.
- `</button>`: cierra el botón.

#### Bloque 4: Contenido condicionado
```html
      <div class="mt-3 p-3 border rounded bg-white" *appPanelinfo="mostrar">
        <p class="mb-0 text-muted"> Este es el contenido del panel.</p>
      </div>
    </div>
  </div>
</div>
```
**Línea por línea**
- `<div class="mt-3 p-3 border rounded bg-white" *appPanelinfo="mostrar">`: contenedor con directiva estructural que muestra/oculta el bloque.
- `<p class="mb-0 text-muted">...`: texto del panel.
- `</div>`: cierra el contenedor condicionado.
- `</div>`: cierra el cuerpo de la tarjeta.
- `</div>`: cierra la tarjeta.
- `</div>`: cierra el contenedor principal.

## Código de `filtrolista.ts`
```typescript
import { Directive, Input, SimpleChange, SimpleChanges, TemplateRef, ViewContainerRef } from '@angular/core';

@Directive({
  selector: '[appFiltrolista]',
})
export class FiltrolistaDirective {

  @Input('appFiltrolistaOf') items: any[] = [];
  @Input('appFiltrolistaTexto') texto: string = '';
  constructor(private template: TemplateRef<any>, private container: ViewContainerRef) { }

  ngOnChanges(changes:SimpleChanges):void{
      this.render();
  }

  private render(){
    this.container.clear();
    const itemsFiltrados = this.items.filter(item =>
      item.toString().toLowerCase().includes(this.texto.toLowerCase())
    );
    itemsFiltrados.forEach(item => {
      this.container.createEmbeddedView(this.template, {
        $implicit: item
      });
    });
  }
}
```

### Explicación de `filtrolista.ts`

#### Bloque 1: Importaciones
```typescript
import { Directive, Input, SimpleChange, SimpleChanges, TemplateRef, ViewContainerRef } from '@angular/core';
```
**Línea por línea**
- `import { ... } from '@angular/core';`: trae las APIs necesarias para crear la directiva y manipular vistas.

#### Bloque 2: Decorador `@Directive`
```typescript
@Directive({
  selector: '[appFiltrolista]',
})
```
**Línea por línea**
- `@Directive({`: inicia la definición de la directiva.
- `selector: '[appFiltrolista]',`: indica el selector de atributo que activará la directiva.
- `})`: cierra el decorador.

#### Bloque 3: Inputs y constructor
```typescript
export class FiltrolistaDirective {

  @Input('appFiltrolistaOf') items: any[] = [];
  @Input('appFiltrolistaTexto') texto: string = '';
  constructor(private template: TemplateRef<any>, private container: ViewContainerRef) { }
```
**Línea por línea**
- `export class FiltrolistaDirective {`: declara la clase de la directiva.
- `@Input('appFiltrolistaOf') items: any[] = [];`: recibe la lista de elementos.
- `@Input('appFiltrolistaTexto') texto: string = '';`: recibe el texto de filtrado.
- `constructor(...){ }`: inyecta referencias para renderizar el template y manipular el contenedor.

#### Bloque 4: Ciclo de vida `ngOnChanges`
```typescript
  ngOnChanges(changes:SimpleChanges):void{
      this.render();
  }
```
**Línea por línea**
- `ngOnChanges(changes:SimpleChanges):void{`: se ejecuta cuando cambian los inputs.
- `this.render();`: llama a la función que vuelve a dibujar la lista filtrada.
- `}`: cierra el método.

#### Bloque 5: Renderizado con filtro
```typescript
  private render(){
    this.container.clear();
    const itemsFiltrados = this.items.filter(item =>
      item.toString().toLowerCase().includes(this.texto.toLowerCase())
    );
    itemsFiltrados.forEach(item => {
      this.container.createEmbeddedView(this.template, {
        $implicit: item
      });
    });
  }
}
```
**Línea por línea**
- `private render(){`: método privado para reconstruir la vista.
- `this.container.clear();`: limpia el contenido actual.
- `const itemsFiltrados = this.items.filter(item =>`: inicia el filtrado.
- `item.toString().toLowerCase().includes(this.texto.toLowerCase())`: compara cada ítem con el texto, sin distinguir mayúsculas.
- `);`: cierra el filtro.
- `itemsFiltrados.forEach(item => {`: recorre cada ítem filtrado.
- `this.container.createEmbeddedView(this.template, {`: crea una vista del template.
- `$implicit: item`: pasa el ítem como contexto implícito.
- `});`: cierra la creación de la vista.
- `});`: cierra el `forEach`.
- `}`: cierra `render`.
- `}`: cierra la clase.

---