# 📌 Mostrar Fila Seleccionada - Tutorial y Plantilla

## 📖 Introducción

Este documento sirve como **plantilla y tutorial** para implementar un sistema de **selección de filas en una tabla** y mostrar sus detalles en un componente separado. Este patrón es reutilizable en cualquier proyecto Angular y permite:

- ✅ Detectar clics en filas de una tabla.
- ✅ Aplicar estilos visuales al pasar el ratón (hover).
- ✅ Emitir eventos cuando se selecciona una fila.
- ✅ Mostrar los detalles de la fila seleccionada en un componente independiente.

### 🧩 Aspectos técnicos que se tocan:

1. **Directiva de atributo** (`SelectTableRowDirective`): Para detectar clics y cambios de estado en las filas.
2. **Componente presentacional** (`SelectedRowComponent`): Para mostrar los detalles de la fila seleccionada.
3. **Comunicación entre componentes**: Input/Output y event binding.
4. **Host Bindings y Host Listeners**: Para interacción con el DOM.
5. **Interpolación de datos**: Para mostrar propiedades del objeto seleccionado.

---

## 🎯 1. Directiva SelectTableRowDirective (directives/selected-row.ts)

### Código completo de la directiva

```typescript
import { Directive, EventEmitter, HostBinding, HostListener, Input, Output } from '@angular/core';

@Directive({
  selector: '[appSelectTableRow]',
  standalone: true
})
export class SelectTableRowDirective {

  @Input('appSelectTableRow') clientData: any;
  @Output() selected = new EventEmitter<any>();

  @HostBinding('style.cursor') cursor = 'pointer';

  @HostBinding('class.table-info') isHovered = false;

  @HostListener('mouseenter') onMouseEnter() {
    this.isHovered = true;
  }

  @HostListener('mouseleave') onMouseLeave() {
    this.isHovered = false;
  }

  @HostListener('click') onClick() {
    console.log('Fila seleccionada a través de la directiva');
    this.selected.emit(this.clientData);
  }
  
  constructor() { }

}
```

---

### Explicación bloque por bloque

#### 🔹 Importaciones

```typescript
import { Directive, EventEmitter, HostBinding, HostListener, Input, Output } from '@angular/core';
```

**¿Qué hace este bloque?**

- `Directive`: Decorador para crear una directiva.
- `EventEmitter`: Para emitir eventos personalizados.
- `HostBinding`: Para enlazar propiedades CSS y clases del elemento host (donde se aplica la directiva).
- `HostListener`: Para escuchar eventos del elemento host (click, mouseenter, etc.).
- `Input` y `Output`: Para comunicación entre componentes.

---

#### 🔹 Decorador de la directiva

```typescript
@Directive({
  selector: '[appSelectTableRow]',
  standalone: true
})
export class SelectTableRowDirective {
```

**¿Qué hace este bloque?**

- **`selector: '[appSelectTableRow]'`**: Define que esta directiva se usa como atributo en el HTML (ej: `<tr [appSelectTableRow]="item">`).
- **`standalone: true`**: Indica que la directiva es standalone y no necesita un módulo.

---

#### 🔹 Input para recibir datos

```typescript
@Input('appSelectTableRow') clientData: any;
```

**¿Qué hace este bloque?**

- Recibe los datos de la fila (el objeto `RepairOrder`).
- El nombre `clientData` es la variable interna.
- El alias `'appSelectTableRow'` permite usar la sintaxis `[appSelectTableRow]="item"` en el HTML.
- Cuando se selecciona una fila, estos datos se emitirán en el evento.

---

#### 🔹 Output para emitir el evento

```typescript
@Output() selected = new EventEmitter<any>();
```

**¿Qué hace este bloque?**

- Crea un evento personalizado llamado `selected`.
- Se emitirá cuando el usuario haga clic en la fila.
- El componente padre (workshop) escuchará este evento con `(selected)="onRowSelected($event)"`.

---

#### 🔹 Cursor del ratón

```typescript
@HostBinding('style.cursor') cursor = 'pointer';
```

**¿Qué hace este bloque?**

- `@HostBinding()` enlaza una propiedad CSS del elemento host.
- `style.cursor`: Cambia el cursor a "pointer" (manita) cuando se pasa el ratón.
- Esto indica visualmente que la fila es clickeable.

---

#### 🔹 Clase CSS para hover

```typescript
@HostBinding('class.table-info') isHovered = false;
```

**¿Qué hace este bloque?**

- `@HostBinding('class.table-info')`: Enlaza la clase CSS `table-info` (de Bootstrap) al elemento host.
- `isHovered`: Variable booleana. Cuando es `true`, se aplica la clase; cuando es `false`, se elimina.
- La clase `table-info` de Bootstrap pinta la fila de color azul claro.

---

#### 🔹 Evento al entrar el ratón

```typescript
@HostListener('mouseenter') onMouseEnter() {
  this.isHovered = true;
}
```

**¿Qué hace este bloque?**

- `@HostListener('mouseenter')`: Escucha el evento `mouseenter` del elemento (`<tr>`).
- Cuando el ratón entra, `isHovered` se pone en `true`.
- Esto activa la clase `table-info` y la fila se ilumina.

---

#### 🔹 Evento al salir el ratón

```typescript
@HostListener('mouseleave') onMouseLeave() {
  this.isHovered = false;
}
```

**¿Qué hace este bloque?**

- `@HostListener('mouseleave')`: Escucha cuando el ratón sale del elemento.
- `isHovered` se pone en `false`.
- La clase `table-info` se elimina y la fila vuelve a su color normal.

---

#### 🔹 Evento de clic

```typescript
@HostListener('click') onClick() {
  console.log('Fila seleccionada a través de la directiva');
  this.selected.emit(this.clientData);
}
```

**¿Qué hace este bloque?**

- `@HostListener('click')`: Escucha el evento `click` en el elemento (`<tr>`).
- Imprime un mensaje en la consola (útil para debugging).
- **`this.selected.emit(this.clientData)`**: Emite el evento `selected` con los datos de la fila.
  - El componente padre recibe estos datos en el `$event`.

---

#### 🔹 Constructor

```typescript
constructor() { }
```

**¿Qué hace este bloque?**

- Constructor vacío. No hay inyección de dependencias en esta directiva.

---

## 📦 2. Componente SelectedRowComponent (selected-row/selected-row.ts)

### Código completo del componente

```typescript
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { RepairOrder } from '../models/repair-order.model';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-selected-row',
  imports: [CommonModule],
  templateUrl: './selected-row.html',
  styleUrl: './selected-row.css',
})
export class SelectedRowComponent {

  @Input() client: RepairOrder | null = null;
  @Output() close = new EventEmitter<void>();

  onClose() {
    this.close.emit();
  }

}
```

---

### Explicación bloque por bloque

#### 🔹 Importaciones

```typescript
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { RepairOrder } from '../models/repair-order.model';
import { CommonModule } from '@angular/common';
```

**¿Qué hace este bloque?**

- `Component`: Decorador para crear un componente.
- `EventEmitter`, `Input`, `Output`: Para comunicación entre componentes.
- `RepairOrder`: Tipo de datos del objeto que se mostrará.
- `CommonModule`: Módulo de Angular con directivas como `*ngIf`.

---

#### 🔹 Decorador del componente

```typescript
@Component({
  selector: 'app-selected-row',
  imports: [CommonModule],
  templateUrl: './selected-row.html',
  styleUrl: './selected-row.css',
})
export class SelectedRowComponent {
```

**¿Qué hace este bloque?**

- **`selector: 'app-selected-row'`**: Define el nombre del componente. Se usa como `<app-selected-row>` en el HTML.
- **`imports: [CommonModule]`**: Importa directivas comunes de Angular (como `*ngIf`).
- **`templateUrl`**: Ruta del archivo HTML.
- **`styleUrl`**: Ruta del archivo CSS.

---

#### 🔹 Input para recibir la fila seleccionada

```typescript
@Input() client: RepairOrder | null = null;
```

**¿Qué hace este bloque?**

- Recibe el objeto `RepairOrder` seleccionado.
- Es de tipo `RepairOrder | null` porque inicialmente no hay nada seleccionado (`null`).
- El componente padre pasa el valor con `[client]="selectedClient"`.
- Cuando `client` es `null`, el componente no se muestra (controlado con `*ngIf` en el template).

---

#### 🔹 Output para cerrar el componente

```typescript
@Output() close = new EventEmitter<void>();
```

**¿Qué hace este bloque?**

- Crea un evento personalizado llamado `close`.
- Se emitirá cuando el usuario haga clic en el botón "Cerrar".
- El componente padre escucha con `(close)="selectedClient = null"`.
- `void` significa que no emite datos, solo avisa al padre que se cierre.

---

#### 🔹 Método para cerrar

```typescript
onClose() {
  this.close.emit();
}
```

**¿Qué hace este bloque?**

- Se ejecuta cuando el usuario hace clic en el botón "Cerrar".
- Emite el evento `close` al componente padre.
- El padre recibe el evento y pone `selectedClient = null`, lo que oculta este componente.

---

## 🖥️ 3. Template del Componente (selected-row/selected-row.html)

### Código completo del HTML

```html
<div *ngIf="client" class="mt-4 alert alert-success shadow-sm">
    <div class="d-flex justify-content-between align-items-center">
        <h4 class="mb-0"><i class="bi bi-person-check"></i> Detalle de Selección</h4>
        <button class="btn btn-sm btn-outline-secondary" (click)="onClose()">Cerrar</button>
    </div>
    <hr>
    <div class="row">
        <div class="col-md-6"><strong>Cliente:</strong> {{ client.client }}</div>
        <div class="col-md-6"><strong>Vehículo:</strong> {{ client.vehicle }}</div>
    </div>
</div>
```

---

### Explicación bloque por bloque

#### 🔹 Contenedor principal con directiva *ngIf

```html
<div *ngIf="client" class="mt-4 alert alert-success shadow-sm">
```

**¿Qué hace este bloque?**

- **`*ngIf="client"`**: Solo muestra este `<div>` si `client` es `null`. Si es un objeto, se muestra.
  - Cuando `client` es `null`, el componente entero desaparece.
  - Cuando se selecciona una fila, `client` contiene los datos y se muestra.

- **`class="mt-4 alert alert-success shadow-sm"`**: Clases de Bootstrap:
  - `mt-4`: Margen superior.
  - `alert alert-success`: Estilo de alerta con color verde de éxito.
  - `shadow-sm`: Sombra pequeña para profundidad visual.

---

#### 🔹 Encabezado con icono y botón de cerrar

```html
<div class="d-flex justify-content-between align-items-center">
    <h4 class="mb-0"><i class="bi bi-person-check"></i> Detalle de Selección</h4>
    <button class="btn btn-sm btn-outline-secondary" (click)="onClose()">Cerrar</button>
</div>
```

**¿Qué hace este bloque?**

- **`class="d-flex justify-content-between align-items-center"`**: Clases de Bootstrap Flexbox:
  - `d-flex`: Display flex.
  - `justify-content-between`: Espacia el título a la izquierda y el botón a la derecha.
  - `align-items-center`: Alinea verticalmente al centro.

- **`<h4 class="mb-0"><i class="bi bi-person-check"></i> Detalle de Selección</h4>`**:
  - `<i class="bi bi-person-check"></i>`: Icono de Bootstrap Icons (persona con checkmark).
  - `class="mb-0"`: Sin margen inferior.
  - Título del panel.

- **`<button class="btn btn-sm btn-outline-secondary" (click)="onClose()">Cerrar</button>`**:
  - `class="btn btn-sm btn-outline-secondary"`: Clases Bootstrap para un botón secundario pequeño con borde.
  - **`(click)="onClose()"`**: Event binding. Cuando se hace clic, ejecuta el método `onClose()` del componente.

---

#### 🔹 Separador visual

```html
<hr>
```

**¿Qué hace este bloque?**

- Línea horizontal (`<hr>`) que separa visualmente el encabezado del contenido.

---

#### 🔹 Detalles de la fila seleccionada

```html
<div class="row">
    <div class="col-md-6"><strong>Cliente:</strong> {{ client.client }}</div>
    <div class="col-md-6"><strong>Vehículo:</strong> {{ client.vehicle }}</div>
</div>
```

**¿Qué hace este bloque?**

- **`class="row"`**: Contenedor de fila en Bootstrap grid.

- **`class="col-md-6"`**: Cada `<div>` ocupa la mitad del ancho (6 de 12 columnas).

- **`{{ client.client }}`**: Interpolación de Angular. Muestra el nombre del cliente del objeto `client`.

- **`{{ client.vehicle }}`**: Muestra el vehículo del objeto `client`.

**Nota**: Si quisieras mostrar más propiedades (como `type`, `priority`, `basePrice`, etc.), agregabas más `<div>` con el mismo patrón.

---

## 📋 4. Componente Workshop (workshop.component.ts)

### Código completo del componente

```typescript
import { Component } from '@angular/core';
import { RepairOrder } from '../models/repair-order.model';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { PricingPoliceService } from '../core/services/pricing-police-service';
import { FinalPriceDirective } from '../directives/final-price.directive';
import { FilterClientDirective } from '../directives/filter-client';
import { SelectTableRowDirective } from '../directives/selected-row';
import { SelectedRowComponent } from '../selected-row/selected-row';

@Component({
  selector: 'app-workshop',
  imports: [FormsModule, CommonModule,
     FinalPriceDirective, FilterClientDirective,
      SelectTableRowDirective, SelectedRowComponent],
  templateUrl: './workshop.component.html',
  styleUrl: './workshop.component.css',
})
export class WorkshopComponent {

  text: string = '';
  selectedPriority: string = '';
  
  selectedClient: RepairOrder | null = null;

  constructor(public policy:PricingPoliceService ){}

  repairList: RepairOrder[] = [
  {
    id: 1,
    client: 'Rubén Gómez',
    vehicle: 'Opel Corsa 2017',
    type: 'Cambio de Aceite y Filtros',
    basePrice: 90,
    priority: 'medium'
  },
  {
    id: 2,
    client: 'Pedro Sánchez',
    vehicle: 'Limusina Hummer H2',
    type: 'Cambio cristales blindados',
    basePrice: 550,
    priority: 'high'
  },
  {
    id: 3,
    client: 'Laura Castazaro',
    vehicle: 'Ford Fiesta',
    type: 'Pastillas de freno',
    basePrice: 95,
    priority: 'medium' 
  },
  {
    id: 4,
    client: 'Francisco Martínez',
    vehicle: 'Bmw X5',
    type: 'Chapa y pintura',
    basePrice: 280, 
    priority: 'low' 
  },
  {
    id: 5,
    client: 'Julio López',
    vehicle: 'Renault Clio',
    type: 'Cambio de ruedas',
    basePrice: 260,
    priority: 'high' 
  }
];

onRowSelected(client:RepairOrder) {
  this.selectedClient = client;
}

}
```

---

### Bloque de código necesario para que SelectedRowComponent funcione

#### 🔹 Importaciones del componente

```typescript
import { SelectTableRowDirective } from '../directives/selected-row';
import { SelectedRowComponent } from '../selected-row/selected-row';
```

**¿Qué hace este bloque?**

- Importa la directiva `SelectTableRowDirective` para usarla en las filas.
- Importa el componente `SelectedRowComponent` para mostrarlo en el template.

---

#### 🔹 Registro en imports

```typescript
@Component({
  selector: 'app-workshop',
  imports: [FormsModule, CommonModule,
     FinalPriceDirective, FilterClientDirective,
      SelectTableRowDirective, SelectedRowComponent],
  templateUrl: './workshop.component.html',
  styleUrl: './workshop.component.css',
})
```

**¿Qué hace este bloque?**

- **`SelectTableRowDirective`**: Se declara en `imports` para usarla en el HTML (`[appSelectTableRow]`).
- **`SelectedRowComponent`**: Se declara en `imports` para usarlo como componente (`<app-selected-row>`).

---

#### 🔹 Variable para guardar la fila seleccionada

```typescript
selectedClient: RepairOrder | null = null;
```

**¿Qué hace este bloque?**

- Almacena el objeto `RepairOrder` de la fila seleccionada.
- Inicialmente es `null` (no hay fila seleccionada).
- Se pasa al componente `SelectedRowComponent` mediante `[client]="selectedClient"`.
- Se actualiza cuando el usuario hace clic en una fila.

---

#### 🔹 Método para manejar la selección de fila

```typescript
onRowSelected(client:RepairOrder) {
  this.selectedClient = client;
}
```

**¿Qué hace este bloque?**

- Se ejecuta cuando la directiva emite el evento `selected`.
- Recibe el objeto `client` (la fila seleccionada).
- Guarda ese objeto en `selectedClient`.
- Esto hace que el componente `SelectedRowComponent` se muestre con los datos.

---

## 🖥️ 5. Template Workshop (workshop.component.html)

### Código completo del HTML

```html
<div class="container mt-4">
    <div class="mb-4">
        <h1 class="display-5">Ordenes del Taller mecánico</h1>
    </div>

    <div class="mb-3">
        <input type="text"
               placeholder="Buscar cliente..."
               [(ngModel)]="text"
               class="form-control" />
    </div>

    <div class="col-md-4">
            <select [(ngModel)]="selectedPriority" class="form-select">
                <option value="">Todas las prioridades</option>
                <option value="high">Alta (High)</option>
                <option value="medium">Media (Medium)</option>
                <option value="low">Baja (Low)</option>
            </select>
        </div>

    <div class="table-responsive">
        <table class="table table-striped table-bordered table-hover">
            <thead class="table-dark">
                <tr>
                    <th>Cliente</th>
                    <th>Vehículo</th>
                    <th>Reparación</th>
                    <th>Prioridad</th>
                    <th>Precio Base</th>
                    <th>Precio Final</th>
                </tr>
            </thead>
            <tbody>
                <tr *appFilterClient="text; Of: repairList;
                 Priority: selectedPriority;
                  else: sinResultados;
                   let item"
                   [appSelectTableRow]="item"
                    (selected)="onRowSelected($event)">
                    <td>{{ item.client }}</td>
                    <td>{{ item.vehicle }}</td>
                    <td>{{ item.type }}</td>
                    <td [ngClass]="{'text-danger': item.priority === 'high' }">{{ item.priority }}</td>
                    <td>{{ item.basePrice | currency : 'EUR' }}</td>
                    <td appFinalPriceDirective [basePrice]="item.basePrice" [priority]="item.priority" #finalPrice="finalPrice">
                        {{ finalPrice.totalAmount | currency : 'EUR' }}
                    </td>
                </tr>
            </tbody>

            <ng-template #sinResultados>
                <tr>
                    <td colspan="6" class="text-center py-4 text-muted">
                        <h3>¡Vaya!</h3>
                        <p>No hay órdenes de reparación que coincidan con los filtros.</p>
                    </td>
                </tr>
            </ng-template>
        </table>
    </div>

    <div class="row g-3 mt-3">
        <div class="col-md-6">
            <label class="form-label">Recargo de urgencia (%)</label>
            <input 
                type="number" 
                class="form-control" 
                placeholder="100€" 
                [(ngModel)]="policy.emergency">
        </div>
        <div class="col-md-6">
            <label class="form-label">Descuento fidelidad (%)</label>
            <input 
                type="number" 
                class="form-control" 
                placeholder="100€" 
                [(ngModel)]="policy.discount">
        </div>
    </div>

    <app-selected-row 
        [client]="selectedClient" 
        (close)="selectedClient = null">
    </app-selected-row>
</div>
```

---

### Explicación de las partes correspondientes a SelectedRowComponent

#### 🔹 Directiva en la fila de la tabla

```html
<tr *appFilterClient="text; Of: repairList;
     Priority: selectedPriority;
      else: sinResultados;
       let item"
     [appSelectTableRow]="item"
      (selected)="onRowSelected($event)">
```

**¿Qué hace este bloque?**

- **`[appSelectTableRow]="item"`**: Property binding. Pasa el objeto `item` (la fila actual) a la directiva.
  - La directiva recibe este dato en su `@Input('appSelectTableRow') clientData`.

- **`(selected)="onRowSelected($event)"`**: Event binding. Escucha el evento `selected` emitido por la directiva.
  - Cuando el usuario hace clic en una fila, la directiva emite `this.selected.emit(this.clientData)`.
  - El evento se captura en `$event` y se pasa al método `onRowSelected($event)`.
  - El método actualiza `selectedClient` con el objeto de la fila seleccionada.

**Comportamiento visual:**
- Cuando el ratón entra en la fila: Se ilumina de azul (clase `table-info`).
- Cuando se hace clic: Se emite el evento y se muestra el componente `SelectedRowComponent` con los detalles.

---

#### 🔹 Componente SelectedRowComponent

```html
<app-selected-row 
    [client]="selectedClient" 
    (close)="selectedClient = null">
</app-selected-row>
```

**¿Qué hace este bloque?**

- **`<app-selected-row>`**: Usar el componente. Es como un elemento HTML personalizado.

- **`[client]="selectedClient"`**: Property binding. Pasa el objeto seleccionado al componente.
  - El componente recibe este dato en su `@Input() client`.
  - Si `selectedClient` es `null`, el componente no muestra nada.
  - Si `selectedClient` contiene un objeto, el componente muestra sus detalles.

- **`(close)="selectedClient = null"`**: Event binding. Escucha el evento `close` emitido por el componente.
  - Cuando el usuario hace clic en "Cerrar" en el componente, se emite `this.close.emit()`.
  - El evento se captura y se ejecuta `selectedClient = null`.
  - Esto oculta el componente nuevamente.

---

## ✅ Flujo completo de funcionamiento

1. **Usuario hace clic en una fila** → La directiva `SelectTableRowDirective` detecta el click.
2. **Directiva emite evento** → `this.selected.emit(this.clientData)` con los datos de la fila.
3. **Componente padre recibe evento** → `onRowSelected($event)` se ejecuta.
4. **Se actualiza `selectedClient`** → Ahora contiene los datos de la fila seleccionada.
5. **Componente `SelectedRowComponent` se muestra** → Porque recibe datos en `[client]="selectedClient"`.
6. **Usuario hace clic en "Cerrar"** → El componente emite el evento `close`.
7. **Componente padre recibe evento** → `selectedClient = null`.
8. **Componente `SelectedRowComponent` desaparece** → Porque `client` es `null` y `*ngIf="client"` oculta el HTML.

---

✨ **Tutorial completo sobre cómo mostrar una fila seleccionada en tu proyecto. ¡Reutilizable en cualquier otro proyecto!**