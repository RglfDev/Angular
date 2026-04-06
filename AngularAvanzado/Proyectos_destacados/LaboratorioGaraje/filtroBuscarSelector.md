# 🔎 Implementación de Barra de Búsqueda y Selector de Filtrado en Angular

## 📋 Descripción General
Este documento explica cómo se ha implementado en **este proyecto** un sistema de filtrado de una tabla mediante una barra de búsqueda (para filtrar por nombre de cliente) y un selector (para filtrar por prioridad). El filtrado se realiza utilizando una **directiva estructural personalizada** llamada `appFilterClient`.

---

## 🧩 1. Directiva filter-client.ts

### Código completo de la directiva

```typescript
import { Directive, Input, SimpleChanges, TemplateRef, ViewContainerRef } from '@angular/core';

@Directive({
  selector: '[appFilterClient]',
})
export class FilterClientDirective {

  // Los nombres deben empezar por el selector para usar la sintaxis corta
  @Input('appFilterClientOf') items: any[] = []; 
  @Input('appFilterClient') text: string = ''; 
  @Input('appFilterClientPriority') priorityText: string = '';
  @Input('appFilterClientElse') elseTemplate?: TemplateRef<any>

  constructor(private template: TemplateRef<any>, private container: ViewContainerRef) { } 

  ngOnChanges(changes: SimpleChanges): void { 
    this.render(); 
  } 

  private render() { 
    this.container.clear(); 
    
    // Filtramos buscando específicamente en la propiedad 'client'
    const itemsFiltrados = this.items.filter(item => 
      (!this.text || item.client.toLowerCase().includes(this.text.toLowerCase())) && 
      (!this.priorityText || item.priority.toLowerCase() === this.priorityText.toLowerCase())
    ); 
    
    if (itemsFiltrados.length > 0) {
      // Si hay resultados, dibuja las filas
      itemsFiltrados.forEach(item => {
        this.container.createEmbeddedView(this.template, { $implicit: item });
      });
    } else if (this.elseTemplate) {
      // SI NO HAY RESULTADOS, dibuja el template de "Vaya!"
      this.container.createEmbeddedView(this.elseTemplate);
    }
  }


}
```

---

### Explicación bloque por bloque

#### 🔹 Importaciones

```typescript
import { Directive, Input, SimpleChanges, TemplateRef, ViewContainerRef } from '@angular/core';
```

**¿Qué hace este bloque?**
- `Directive`: Decorador que permite crear directivas personalizadas.
- `Input`: Decorador para recibir datos desde el componente padre (el HTML).
- `SimpleChanges`: Interfaz que detecta cambios en los `@Input`.
- `TemplateRef`: Referencia a la plantilla (el `<tr>` que se repite).
- `ViewContainerRef`: Contenedor donde se insertan dinámicamente las vistas (filas de la tabla).

---

#### 🔹 Decorador de la directiva

```typescript
@Directive({
  selector: '[appFilterClient]',
})
export class FilterClientDirective {
```

**¿Qué hace este bloque?**
- Define que esta directiva se usará como atributo en el HTML con el nombre `appFilterClient`.
- Al ser una directiva estructural (usa `*`), se aplica sobre elementos que se repiten, como un `<tr>`.

---

#### 🔹 Inputs (parámetros de entrada)

```typescript
@Input('appFilterClientOf') items: any[] = []; 
@Input('appFilterClient') text: string = ''; 
@Input('appFilterClientPriority') priorityText: string = '';
@Input('appFilterClientElse') elseTemplate?: TemplateRef<any>
```

**¿Qué hace este bloque?**
- `@Input('appFilterClientOf') items`: recibe la lista completa de órdenes (`repairList`). Esta es la lista original sin filtrar.
- `@Input('appFilterClient') text`: recibe el texto que el usuario escribe en la barra de búsqueda.
- `@Input('appFilterClientPriority') priorityText`: recibe la prioridad seleccionada en el selector.
- `@Input('appFilterClientElse') elseTemplate`: recibe una plantilla alternativa (template) que se mostrará cuando no haya resultados.

**Nota importante**: Los nombres de los inputs comienzan con el selector (`appFilterClient`) para poder usar la sintaxis corta en el HTML.

---

#### 🔹 Constructor

```typescript
constructor(private template: TemplateRef<any>, private container: ViewContainerRef) { }
```

**¿Qué hace este bloque?**
- `template`: guarda la referencia al `<tr>` que se va a repetir por cada orden filtrada.
- `container`: es el contenedor donde se insertarán dinámicamente las filas filtradas.

---

#### 🔹 Método ngOnChanges

```typescript
ngOnChanges(changes: SimpleChanges): void { 
  this.render(); 
}
```

**¿Qué hace este bloque?**
- Se ejecuta cada vez que cambia alguno de los `@Input` (cuando el usuario escribe en la barra de búsqueda o cambia el selector).
- Llama al método `render()` para recalcular y redibujar las filas filtradas.

---

#### 🔹 Método render (lógica del filtrado)

```typescript
private render() { 
  this.container.clear(); 
  
  // Filtramos buscando específicamente en la propiedad 'client'
  const itemsFiltrados = this.items.filter(item => 
    (!this.text || item.client.toLowerCase().includes(this.text.toLowerCase())) && 
    (!this.priorityText || item.priority.toLowerCase() === this.priorityText.toLowerCase())
  ); 
  
  if (itemsFiltrados.length > 0) {
    // Si hay resultados, dibuja las filas
    itemsFiltrados.forEach(item => {
      this.container.createEmbeddedView(this.template, { $implicit: item });
    });
  } else if (this.elseTemplate) {
    // SI NO HAY RESULTADOS, dibuja el template de "Vaya!"
    this.container.createEmbeddedView(this.elseTemplate);
  }
}
```

**¿Qué hace este bloque?**

1. **`this.container.clear()`**: Limpia todas las filas anteriores antes de redibujar.

2. **Filtrado**:
   ```typescript
   const itemsFiltrados = this.items.filter(item => 
     (!this.text || item.client.toLowerCase().includes(this.text.toLowerCase())) && 
     (!this.priorityText || item.priority.toLowerCase() === this.priorityText.toLowerCase())
   );
   ```
   - Filtra la lista `items` (órdenes de reparación):
     - **Por texto**: Si `text` tiene valor, busca si `item.client` contiene ese texto (sin importar mayúsculas/minúsculas).
     - **Por prioridad**: Si `priorityText` tiene valor, compara si `item.priority` es igual a la prioridad seleccionada.
   - Ambos filtros se aplican a la vez (operador `&&`).

3. **Si hay resultados**:
   ```typescript
   if (itemsFiltrados.length > 0) {
     itemsFiltrados.forEach(item => {
       this.container.createEmbeddedView(this.template, { $implicit: item });
     });
   }
   ```
   - Por cada orden filtrada, crea una vista (fila) usando la plantilla `template` y pasa el `item` como variable local.

4. **Si NO hay resultados**:
   ```typescript
   else if (this.elseTemplate) {
     this.container.createEmbeddedView(this.elseTemplate);
   }
   ```
   - Si no hay coincidencias y existe una plantilla alternativa (`elseTemplate`), la muestra (el mensaje "¡Vaya!").

---

## 📦 2. Componente workshop.component.ts

### Código completo del componente

```typescript
import { Component } from '@angular/core';
import { RepairOrder } from '../models/repair-order.model';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { PricingPoliceService } from '../core/services/pricing-police-service';
import { FinalPriceDirective } from '../directives/final-price.directive';
import { FilterClientDirective } from '../directives/filter-client';

@Component({
  selector: 'app-workshop',
  imports: [FormsModule, CommonModule, FinalPriceDirective, FilterClientDirective],
  templateUrl: './workshop.component.html',
  styleUrl: './workshop.component.css',
})
export class WorkshopComponent {

  text: string = '';
  selectedPriority: string = '';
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

}
```

---

### Variables necesarias para el buscador y selector

#### 🔹 Variable `text`

```typescript
text: string = '';
```

**¿Para qué sirve?**
- Almacena el texto que el usuario escribe en la barra de búsqueda.
- Se enlaza con el input mediante `[(ngModel)]="text"`.
- La directiva `appFilterClient` recibe este valor para filtrar por nombre de cliente.

---

#### 🔹 Variable `selectedPriority`

```typescript
selectedPriority: string = '';
```

**¿Para qué sirve?**
- Almacena la prioridad seleccionada en el selector (dropdown).
- Se enlaza con el `<select>` mediante `[(ngModel)]="selectedPriority"`.
- La directiva `appFilterClient` recibe este valor para filtrar por prioridad.
- Cuando está vacío (`""`), significa "Todas las prioridades".

---

#### 🔹 Variable `repairList`

```typescript
repairList: RepairOrder[] = [ ... ];
```

**¿Para qué sirve?**
- Contiene la lista completa de órdenes de reparación.
- Se pasa a la directiva `appFilterClient` mediante el atributo `Of: repairList`.
- Es la fuente de datos original que se filtrará.

---

## 🖥️ 3. Template workshop.component.html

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
                <tr *appFilterClient="text; Of: repairList; Priority: selectedPriority; else: sinResultados; let item">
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
</div>
```

---

## 🔍 Explicación de elementos clave

### 🔹 Barra de búsqueda

```html
<div class="mb-3">
    <input type="text"
           placeholder="Buscar cliente..."
           [(ngModel)]="text"
           class="form-control" />
</div>
```

**Explicación de cada atributo:**

- **`type="text"`**: Define que es un campo de texto.
- **`placeholder="Buscar cliente..."`**: Muestra un texto de ayuda dentro del input cuando está vacío.
- **`[(ngModel)]="text"`**: Enlace bidireccional (two-way binding) con la variable `text` del componente. Cuando el usuario escribe, `text` se actualiza automáticamente, y viceversa.
- **`class="form-control"`**: Clase de Bootstrap para dar estilo al input.

**Funcionamiento:** Cada vez que el usuario escribe, la variable `text` cambia, lo que dispara `ngOnChanges` en la directiva y recalcula el filtro.

---

### 🔹 Selector de prioridad

```html
<div class="col-md-4">
    <select [(ngModel)]="selectedPriority" class="form-select">
        <option value="">Todas las prioridades</option>
        <option value="high">Alta (High)</option>
        <option value="medium">Media (Medium)</option>
        <option value="low">Baja (Low)</option>
    </select>
</div>
```

**Explicación de cada atributo y opción:**

- **`[(ngModel)]="selectedPriority"`**: Enlace bidireccional con la variable `selectedPriority`. Cuando el usuario selecciona una opción, esta variable se actualiza.
- **`class="form-select"`**: Clase de Bootstrap para estilizar el selector.

**Opciones:**
- **`<option value="">`**: Cuando está vacío, no filtra por prioridad (muestra todas).
- **`<option value="high">`**: Filtra solo las órdenes con prioridad `high`.
- **`<option value="medium">`**: Filtra solo las órdenes con prioridad `medium`.
- **`<option value="low">`**: Filtra solo las órdenes con prioridad `low`.

**Funcionamiento:** Al cambiar la selección, `selectedPriority` se actualiza, dispara `ngOnChanges` en la directiva y recalcula el filtro.

---

### 🔹 Tabla con directiva de filtrado

```html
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
            <tr *appFilterClient="text; Of: repairList; Priority: selectedPriority; else: sinResultados; let item">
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
```

---

### 📌 Explicación de la directiva en el `<tr>`

```html
<tr *appFilterClient="text; Of: repairList; Priority: selectedPriority; else: sinResultados; let item">
```

**Desglose de cada parte:**

#### 🔸 `*appFilterClient`
- El asterisco (`*`) indica que es una **directiva estructural** (como `*ngFor` o `*ngIf`).
- Aplica la lógica de filtrado personalizada de la directiva `FilterClientDirective`.

#### 🔸 `text`
- Valor que se pasa al `@Input('appFilterClient')` de la directiva.
- Contiene el texto de búsqueda escrito por el usuario.

#### 🔸 `Of: repairList`
- Se traduce a `appFilterClientOf="repairList"`.
- Pasa la lista completa de órdenes (`repairList`) al `@Input('appFilterClientOf')`.

#### 🔸 `Priority: selectedPriority`
- Se traduce a `appFilterClientPriority="selectedPriority"`.
- Pasa la prioridad seleccionada al `@Input('appFilterClientPriority')`.

#### 🔸 `else: sinResultados`
- Se traduce a `appFilterClientElse="sinResultados"`.
- Indica qué plantilla (`ng-template`) mostrar cuando NO hay resultados.
- `#sinResultados` es la referencia al template alternativo.

#### 🔸 `let item`
- Crea una variable local `item` que contiene cada orden filtrada.
- Funciona igual que en `*ngFor="let item of list"`.

---

### 📌 Template alternativo (sin resultados)

```html
<ng-template #sinResultados>
    <tr>
        <td colspan="6" class="text-center py-4 text-muted">
            <h3>¡Vaya!</h3>
            <p>No hay órdenes de reparación que coincidan con los filtros.</p>
        </td>
    </tr>
</ng-template>
```

**¿Qué hace este bloque?**

- **`<ng-template #sinResultados>`**: Define una plantilla con la referencia `sinResultados`.
- **`<td colspan="6">`**: La celda ocupa las 6 columnas de la tabla.
- **`class="text-center py-4 text-muted"`**: Clases de Bootstrap para centrar el texto y darle formato.
- **Contenido**: Muestra el mensaje "¡Vaya! No hay órdenes de reparación que coincidan con los filtros."

**¿Cuándo se muestra?**
- Cuando el filtrado no devuelve ningún resultado (array vacío).
- La directiva detecta esto en el método `render()` y dibuja este template en lugar de las filas.

---

## ✅ Resumen del flujo de funcionamiento

1. **Usuario escribe** en la barra de búsqueda → `text` cambia.
2. **Usuario selecciona** una prioridad → `selectedPriority` cambia.
3. **`ngOnChanges`** detecta el cambio en los inputs de la directiva.
4. **`render()`** se ejecuta:
   - Filtra `repairList` por `text` (nombre del cliente) y `selectedPriority` (prioridad).
   - Si hay resultados, crea filas (`<tr>`) para cada orden filtrada.
   - Si NO hay resultados, muestra el template `sinResultados`.
5. **La tabla se actualiza** dinámicamente con los resultados filtrados.

---

✨ **Documentación completa basada en tu código real. ¡Listo para usar!**