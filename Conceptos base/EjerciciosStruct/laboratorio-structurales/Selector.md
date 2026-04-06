# Selector.md

## Código de `app.ts`
```typescript
import { CommonModule } from '@angular/common';
import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-root',
  imports: [CommonModule, FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('laboratorio-structurales');

  categorias: string = "Default";
}
```

### Explicación de `app.ts`

#### Bloque 1: Importaciones
```typescript
import { CommonModule } from '@angular/common';
import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
```
**Línea por línea**
- `import { CommonModule } from '@angular/common';`: importa directivas comunes como `ngSwitch`.
- `import { Component, signal } from '@angular/core';`: importa el decorador `@Component` y la función `signal`.
- `import { FormsModule } from '@angular/forms';`: habilita `ngModel` para el `<select>`.

#### Bloque 2: Decorador del componente
```typescript
@Component({
  selector: 'app-root',
  imports: [CommonModule, FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
```
**Línea por línea**
- `@Component({`: inicia la configuración del componente.
- `selector: 'app-root',`: define el selector del componente.
- `imports: [CommonModule, FormsModule],`: registra módulos usados en el template.
- `templateUrl: './app.html',`: indica el HTML del componente.
- `styleUrl: './app.css'`: indica el CSS del componente.
- `})`: cierra el decorador.

#### Bloque 3: Propiedades del componente
```typescript
export class App {
  protected readonly title = signal('laboratorio-structurales');

  categorias: string = "Default";
}
```
**Línea por línea**
- `export class App {`: declara la clase del componente.
- `protected readonly title = signal('laboratorio-structurales');`: señal con el título de la app.
- `categorias: string = "Default";`: valor inicial del selector.
- `}`: cierra la clase.

## Código de `app.html`
```html
<div class="card shadow-sm mb-5">
  <div class="card-header bg-light">
    <h5 class="mb-0">Selector de categorías</h5>
  </div>
  <div class="card-body">
    <div class="mb-4">
      <label class="form-label fw-bold text-secondary">Categoría:</label>
      <select class="form-select" [(ngModel)]="categorias">
        <option value="Default">Seleccione una categoría</option>
        <option value="Electronica">Electrónica</option>
        <option value="Ropa">Ropa</option>
        <option value="Alimentos">Alimentos</option>
      </select>
    </div>

    <div class="alert alert-info d-flex align-items-center">
      <span class="me-2 text-dark">Categoría seleccionada:</span>
      <strong class="text-uppercase">{{ categorias }}</strong>
    </div>

    <div [ngSwitch]="categorias" class="p-3 border-start border-4 border-info bg-light">
      <p *ngSwitchCase="'Electronica'" class="mb-0"> Has seleccionado la categoría de <strong>Electrónica</strong>.</p>
      <p *ngSwitchCase="'Ropa'" class="mb-0"> Has seleccionado la categoría de <strong>Ropa</strong>.</p>
      <p *ngSwitchCase="'Alimentos'" class="mb-0"> Has seleccionado la categoría de <strong>Alimentos</strong>.</p>
      <p *ngSwitchDefault class="mb-0 italic text-muted text-center">Por favor, elige una opción del menú superior.</p>
    </div>
  </div>
</div>
```

### Explicación de `app.html`

#### Bloque 1: Card y encabezado
```html
<div class="card shadow-sm mb-5">
  <div class="card-header bg-light">
    <h5 class="mb-0">Selector de categorías</h5>
  </div>
```
**Línea por línea**
- `<div class="card shadow-sm mb-5">`: tarjeta con sombra y margen inferior.
- `<div class="card-header bg-light">`: cabecera con fondo claro.
- `<h5 class="mb-0">...`: título del bloque.
- `</div>`: cierra la cabecera.

#### Bloque 2: Selector con `ngModel`
```html
  <div class="card-body">
    <div class="mb-4">
      <label class="form-label fw-bold text-secondary">Categoría:</label>
      <select class="form-select" [(ngModel)]="categorias">
        <option value="Default">Seleccione una categoría</option>
        <option value="Electronica">Electrónica</option>
        <option value="Ropa">Ropa</option>
        <option value="Alimentos">Alimentos</option>
      </select>
    </div>
```
**Línea por línea**
- `<div class="card-body">`: cuerpo de la tarjeta.
- `<div class="mb-4">`: contenedor con margen inferior.
- `<label ...>`: etiqueta del selector.
- `<select class="form-select" [(ngModel)]="categorias">`: enlaza el valor del `<select>` a `categorias`.
- `<option value="Default">...`: opción por defecto.
- `<option value="Electronica">...`: opción electrónica.
- `<option value="Ropa">...`: opción ropa.
- `<option value="Alimentos">...`: opción alimentos.
- `</select>`: cierra el selector.
- `</div>`: cierra el contenedor.

#### Bloque 3: Muestra la categoría seleccionada
```html
    <div class="alert alert-info d-flex align-items-center">
      <span class="me-2 text-dark">Categoría seleccionada:</span>
      <strong class="text-uppercase">{{ categorias }}</strong>
    </div>
```
**Línea por línea**
- `<div class="alert alert-info d-flex align-items-center">`: alert informativo con alineación.
- `<span ...>`: etiqueta de texto.
- `<strong ...>{{ categorias }}</strong>`: muestra la categoría actual.
- `</div>`: cierra el alert.

#### Bloque 4: `ngSwitch` para mostrar el resultado
```html
    <div [ngSwitch]="categorias" class="p-3 border-start border-4 border-info bg-light">
      <p *ngSwitchCase="'Electronica'" class="mb-0"> Has seleccionado la categoría de <strong>Electrónica</strong>.</p>
      <p *ngSwitchCase="'Ropa'" class="mb-0"> Has seleccionado la categoría de <strong>Ropa</strong>.</p>
      <p *ngSwitchCase="'Alimentos'" class="mb-0"> Has seleccionado la categoría de <strong>Alimentos</strong>.</p>
      <p *ngSwitchDefault class="mb-0 italic text-muted text-center">Por favor, elige una opción del menú superior.</p>
    </div>
  </div>
</div>
```
**Línea por línea**
- `<div [ngSwitch]="categorias" ...>`: evalúa el valor de `categorias`.
- `<p *ngSwitchCase="'Electronica'" ...>`: contenido para la opción electrónica.
- `<p *ngSwitchCase="'Ropa'" ...>`: contenido para la opción ropa.
- `<p *ngSwitchCase="'Alimentos'" ...>`: contenido para la opción alimentos.
- `<p *ngSwitchDefault ...>`: contenido por defecto.
- `</div>`: cierra el bloque `ngSwitch`.
- `</div>`: cierra el cuerpo de la tarjeta.
- `</div>`: cierra la tarjeta.

---
