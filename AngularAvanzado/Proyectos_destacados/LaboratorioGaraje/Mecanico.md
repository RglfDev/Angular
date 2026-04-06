# 🔧 Mecanico.md - Tutorial del Taller Mecánico

## 📋 Descripción general del proyecto

Este proyecto es una aplicación didáctica para la gestión de órdenes de reparación en un taller mecánico. A través de su desarrollo, aprenderás a usar **componentes**, **servicios**, **directivas personalizadas**, **inyección de dependencias** y **data binding** en Angular. 

### 🎯 Aspectos y técnicas tratadas en este proyecto:

- **Servicios (Services)**: Lógica de negocio centralizada y reutilizable
- **Inyección de dependencias**: Patrón de diseño para gestionar dependencias entre clases
- **Directivas personalizadas**: Extensión del comportamiento del DOM
- **Data Binding bidireccional**: Sincronización automática entre modelo y vista con `[(ngModel)]`
- **Detección de cambios**: Uso de `KeyValueDiffers` para detectar cambios en objetos
- **Ciclos de vida**: `ngOnInit` y `ngDoCheck` para gestionar el estado del componente
- **Pipes**: Formateo de datos con `currency` para mostrar precios
- **Directivas estructurales**: `*ngFor` para iterar listas
- **Directivas de atributo**: `[ngClass]` para clases condicionales

---

## 📁 Estructura de carpetas del proyecto

```
LaboratorioGaraje/
├── angular.json
├── package.json
├── README.md
├── tsconfig.app.json
├── tsconfig.json
├── tsconfig.spec.json
├── public/
└── src/
    ├── index.html
    ├── main.ts
    ├── pasos.md
    ├── styles.css
    ├── app/
    │   ├── app.ts
    │   ├── app.html
    │   ├── app.css
    │   └── app.config.ts
    ├── core/
    │   └── services/
    │       └── pricing-police-service.ts
    ├── directives/
    │   └── final-price.directive.ts
    ├── models/
    │   └── repair-order.model.ts
    └── workshop.component/
        ├── workshop.component.ts
        ├── workshop.component.html
        └── workshop.component.css
```

---

## 🚀 Tutorial paso a paso

### Paso 1️⃣: Modelo de datos - `repair-order.model.ts`

**¿Para qué sirve este archivo?**  
Define la estructura de una orden de reparación. Es una interfaz TypeScript que actúa como un contrato de datos, asegurando que todas las órdenes de reparación tengan la misma estructura.

**Código completo:**

```typescript
export interface RepairOrder {
    id:number;
    client: string;
    vehicle: string;
    type: string;
    basePrice: number;
    priority: "low" | "medium" | "high";
}
```

**Explicación bloque por bloque:**

1. **`export interface RepairOrder`**: Declaramos una interfaz exportable que puede ser importada en otros archivos.

2. **Propiedades de la interfaz**:
   - `id: number` - Identificador único de la orden
   - `client: string` - Nombre del cliente
   - `vehicle: string` - Vehículo a reparar
   - `type: string` - Tipo de reparación
   - `basePrice: number` - Precio base sin recargos ni descuentos
   - `priority: "low" | "medium" | "high"` - Prioridad (tipo literal, solo acepta estos valores)

**Ejemplo de uso:**
```typescript
const orden: RepairOrder = {
  id: 1,
  client: 'Juan Pérez',
  vehicle: 'Ford Focus 2020',
  type: 'Cambio de aceite',
  basePrice: 80,
  priority: 'medium'
};
```

**Repercusión en otros archivos:**  
Este modelo se importa en [workshop.component.ts](src/workshop.component/workshop.component.ts) para tipar el array `repairList`, garantizando que cada elemento de la lista tenga estas propiedades.

---

### Paso 2️⃣: Servicio - `pricing-police-service.ts`

**¿Para qué sirve este archivo?**  
Centraliza la lógica de negocio para calcular precios finales. Gestiona el recargo de urgencia y el descuento de fidelidad, aplicando reglas de negocio complejas.

**Código completo:**

```typescript
import { Injectable, KeyValueDiffer } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class PricingPoliceService {

  public emergencyFee : number = 0;
  public loyaltyDiscount : number = 10;

  public get emergency(): number {
    return this.emergencyFee;
  }

  public set emergency(value: number) {
    this.emergencyFee = value;
  }

  public get discount(): number {
    return this.loyaltyDiscount;
  }

  public set discount(value: number) {
    this.loyaltyDiscount = value;
  }

  public calculateFinalPrice(base:number, priority: string): number {
    let finalPrice = base;
    if (priority === 'high') {
      finalPrice += this.emergencyFee;
    }

    if (base > 300){
      // Aplicar descuento de fidelidad
      finalPrice = finalPrice * (1 - this.loyaltyDiscount / 100);
    }

    if(finalPrice < 30){
      finalPrice = 30;
    }
    return finalPrice;
  }
}
```

**Explicación bloque por bloque:**

1. **Decorador `@Injectable`**:
```typescript
@Injectable({
  providedIn: 'root',
})
```
Este decorador marca la clase como un servicio inyectable. `providedIn: 'root'` significa que Angular creará una única instancia del servicio para toda la aplicación (patrón Singleton).

2. **Variables públicas**:
```typescript
public emergencyFee : number = 0;
public loyaltyDiscount : number = 10;
```
Almacenan el recargo de urgencia (en euros) y el descuento de fidelidad (en porcentaje). Son públicas para que puedan ser modificadas desde el componente.

3. **Getters y Setters**:
```typescript
public get emergency(): number {
  return this.emergencyFee;
}

public set emergency(value: number) {
  this.emergencyFee = value;
}
```
Proporcionan acceso controlado a las variables. Aunque aquí solo devuelven/asignan valores, podrían incluir validaciones. El setter `emergency` se usa en el HTML con `[(ngModel)]`.

4. **Método `calculateFinalPrice`**:
```typescript
public calculateFinalPrice(base:number, priority: string): number {
  let finalPrice = base;
  
  // Regla 1: Si prioridad es 'high', sumar recargo
  if (priority === 'high') {
    finalPrice += this.emergencyFee;
  }

  // Regla 2: Si precio base > 300€, aplicar descuento
  if (base > 300){
    finalPrice = finalPrice * (1 - this.loyaltyDiscount / 100);
  }

  // Regla 3: Precio mínimo de 30€
  if(finalPrice < 30){
    finalPrice = 30;
  }
  
  return finalPrice;
}
```

**Ejemplo de cálculo:**
```typescript
// Caso 1: Prioridad alta con recargo de 50€
service.emergencyFee = 50;
service.calculateFinalPrice(100, 'high'); 
// Resultado: 100 + 50 = 150€

// Caso 2: Precio alto con descuento del 10%
service.loyaltyDiscount = 10;
service.calculateFinalPrice(400, 'medium'); 
// Resultado: 400 - (400 * 0.10) = 360€

// Caso 3: Precio muy bajo
service.calculateFinalPrice(20, 'low'); 
// Resultado: 30€ (precio mínimo)
```

**Repercusión en otros archivos:**  
- Se inyecta en [workshop.component.ts](src/workshop.component/workshop.component.ts) mediante el constructor.
- Se inyecta en [final-price.directive.ts](src/directives/final-price.directive.ts) para realizar los cálculos.
- Los valores `emergency` y `discount` se modifican desde [workshop.component.html](src/workshop.component/workshop.component.html) con `[(ngModel)]`.

---

### Paso 3️⃣: Directiva personalizada - `final-price.directive.ts`

**¿Para qué sirve este archivo?**  
Crea una directiva personalizada que detecta cambios en el servicio de precios y recalcula automáticamente el precio final de cada reparación. Encapsula la lógica de detección de cambios y cálculo.

**Código completo:**

```typescript
import { Directive, Input, KeyValueDiffer, KeyValueDiffers } from '@angular/core';
import { PricingPoliceService } from '../core/services/pricing-police-service';

@Directive({
  selector: '[appFinalPriceDirective]',
  exportAs: 'finalPrice'
})
export class FinalPriceDirective {

  private differ?: KeyValueDiffer<any,any>;

  constructor(public policy: PricingPoliceService, public keyValueDiffers: KeyValueDiffers) { }

  @Input('basePrice')
  basePrice?: number;

  @Input('priority')
  priority?: string;

  totalAmount?:number;

  ngOnInit() {
    this.differ = this.keyValueDiffers.find(this.policy).create();
  }

  ngDoCheck() {
    if (this.differ?.diff(this.policy) != null) {
      this.updateValue();
    }
  }
  
  updateValue(){
    this.totalAmount = this.policy.calculateFinalPrice(this.basePrice || 0, this.priority!);
  }
}
```

**Explicación bloque por bloque:**

1. **Decorador `@Directive`**:
```typescript
@Directive({
  selector: '[appFinalPriceDirective]',
  exportAs: 'finalPrice'
})
```
- `selector`: Define cómo usar la directiva en HTML: `<td appFinalPriceDirective>`
- `exportAs`: Permite crear una variable de plantilla: `#finalPrice="finalPrice"` para acceder a propiedades públicas como `totalAmount`

2. **Inyección de dependencias**:
```typescript
constructor(public policy: PricingPoliceService, public keyValueDiffers: KeyValueDiffers) { }
```
- `policy`: Instancia del servicio de precios (la misma que usa el componente)
- `keyValueDiffers`: Servicio de Angular para detectar cambios en objetos

3. **Inputs de la directiva**:
```typescript
@Input('basePrice')
basePrice?: number;

@Input('priority')
priority?: string;
```
Reciben datos desde el HTML: `[basePrice]="item.basePrice"` y `[priority]="item.priority"`

4. **Variable para el resultado**:
```typescript
totalAmount?:number;
```
Almacena el precio final calculado. Se accede desde el HTML con `finalPrice.totalAmount`.

5. **`ngOnInit` - Inicialización**:
```typescript
ngOnInit() {
  this.differ = this.keyValueDiffers.find(this.policy).create();
}
```
Crea un detector de cambios que observa el objeto `policy` (el servicio). Detectará cuando `emergencyFee` o `loyaltyDiscount` cambien.

6. **`ngDoCheck` - Detección de cambios**:
```typescript
ngDoCheck() {
  if (this.differ?.diff(this.policy) != null) {
    this.updateValue();
  }
}
```
Se ejecuta en cada ciclo de detección de cambios. Si detecta cambios en `policy`, llama a `updateValue()`.

7. **`updateValue` - Recálculo**:
```typescript
updateValue(){
  this.totalAmount = this.policy.calculateFinalPrice(this.basePrice || 0, this.priority!);
}
```
Llama al método del servicio para recalcular el precio final con los valores actuales.

**Ejemplo de uso en HTML:**
```html
<td appFinalPriceDirective 
    [basePrice]="item.basePrice" 
    [priority]="item.priority" 
    #finalPrice="finalPrice">
  {{ finalPrice.totalAmount | currency : 'EUR' }}
</td>
```

**Repercusión en otros archivos:**  
- Se importa en [workshop.component.ts](src/workshop.component/workshop.component.ts) en el array `imports`.
- Se usa en [workshop.component.html](src/workshop.component/workshop.component.html) dentro del bucle `*ngFor` en cada celda de precio final.
- Cuando el usuario modifica los inputs de recargo/descuento, esta directiva recalcula automáticamente todos los precios.

---

### Paso 4️⃣: Componente principal - `workshop.component.ts`

**¿Para qué sirve este archivo?**  
Es el componente principal que gestiona la lista de reparaciones y expone el servicio de precios a la vista. Actúa como controlador de la interfaz.

**Código completo:**

```typescript
import { Component } from '@angular/core';
import { RepairOrder } from '../models/repair-order.model';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { PricingPoliceService } from '../core/services/pricing-police-service';
import { FinalPriceDirective } from '../directives/final-price.directive';

@Component({
  selector: 'app-workshop',
  imports: [FormsModule, CommonModule, FinalPriceDirective],
  templateUrl: './workshop.component.html',
  styleUrl: './workshop.component.css',
})
export class WorkshopComponent {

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

**Explicación bloque por bloque:**

1. **Importaciones**:
```typescript
import { Component } from '@angular/core';
import { RepairOrder } from '../models/repair-order.model';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { PricingPoliceService } from '../core/services/pricing-police-service';
import { FinalPriceDirective } from '../directives/final-price.directive';
```
Importa todas las dependencias necesarias: el decorador Component, el modelo, módulos de Angular y nuestros archivos personalizados.

2. **Decorador `@Component`**:
```typescript
@Component({
  selector: 'app-workshop',
  imports: [FormsModule, CommonModule, FinalPriceDirective],
  templateUrl: './workshop.component.html',
  styleUrl: './workshop.component.css',
})
```
- `selector`: Define cómo usar el componente: `<app-workshop></app-workshop>`
- `imports`: Lista de módulos y directivas necesarias (componentes standalone)
  - `FormsModule`: Para usar `[(ngModel)]`
  - `CommonModule`: Para `*ngFor` y `[ngClass]`
  - `FinalPriceDirective`: Nuestra directiva personalizada
- `templateUrl`: Ruta al archivo HTML
- `styleUrl`: Ruta al archivo CSS

3. **Constructor con inyección de dependencias**:
```typescript
constructor(public policy:PricingPoliceService ){}
```
Inyecta el servicio de precios. Es `public` para que pueda accederse desde el HTML con `policy.emergency` y `policy.discount`.

4. **Array de reparaciones**:
```typescript
repairList: RepairOrder[] = [
  {
    id: 1,
    client: 'Rubén Gómez',
    vehicle: 'Opel Corsa 2017',
    type: 'Cambio de Aceite y Filtros',
    basePrice: 90,
    priority: 'medium'
  },
  // ... más elementos
];
```
Lista de órdenes de reparación. En una aplicación real, estos datos vendrían de una API o base de datos.

**Ejemplo de cómo se accede desde el HTML:**
```html
<!-- El bucle *ngFor itera sobre repairList -->
<tr *ngFor="let item of repairList">
  <td>{{ item.client }}</td>
  <td>{{ item.vehicle }}</td>
</tr>

<!-- Los inputs modifican el servicio directamente -->
<input [(ngModel)]="policy.emergency">
```

**Repercusión en otros archivos:**  
- La propiedad `repairList` se usa en [workshop.component.html](src/workshop.component/workshop.component.html) con `*ngFor`.
- La propiedad `policy` se vincula a los inputs del HTML con `[(ngModel)]="policy.emergency"`.

---

### Paso 5️⃣: Vista (HTML) - `workshop.component.html`

**¿Para qué sirve este archivo?**  
Define la interfaz de usuario: una tabla con las reparaciones y dos inputs para modificar recargo y descuento. Combina todas las piezas anteriores.

**Código completo:**

```html
<div class="container mt-4">
    <div class="mb-4">
        <h1 class="display-5">Ordenes del Taller mecánico</h1>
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
                <tr *ngFor="let item of repairList">
                    <td>{{ item.client }}</td>
                    <td>{{ item.vehicle }}</td>
                    <td>{{ item.type }}</td>
                    <td [ngClass]="{'text-danger': item.priority === 'high' }">{{ item.priority }}</td>
                    <td>{{ item.basePrice | currency : 'EUR' }}</td>
                    <td appFinalPriceDirective
                        [basePrice]="item.basePrice"
                        [priority]="item.priority"
                        #finalPrice="finalPrice">
                        {{ finalPrice.totalAmount | currency : 'EUR' : 'symbol' : '1.2-2' }}
                    </td>
                </tr>
            </tbody>
        </table>
    </div>

    <div class="row g-3 mt-3">
        <div class="col-md-6">
            <label class="form-label">Recargo de urgencia (€)</label>
            <input 
                type="number" 
                class="form-control" 
                placeholder="50€" 
                [(ngModel)]="policy.emergency">
        </div>
        <div class="col-md-6">
            <label class="form-label">Descuento fidelidad (%)</label>
            <input 
                type="number" 
                class="form-control" 
                placeholder="10%" 
                [(ngModel)]="policy.discount">
        </div>
    </div>
</div>
```

**Explicación bloque por bloque:**

1. **Encabezado de la tabla**:
```html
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
```
Define las columnas de la tabla con clases de Bootstrap para el estilo.

2. **Bucle `*ngFor`**:
```html
<tr *ngFor="let item of repairList">
```
Directiva estructural que itera sobre el array `repairList` del componente. Crea una fila `<tr>` por cada elemento.

**Ejemplo:** Si `repairList` tiene 5 elementos, Angular genera 5 filas automáticamente.

3. **Interpolación de datos**:
```html
<td>{{ item.client }}</td>
<td>{{ item.vehicle }}</td>
<td>{{ item.type }}</td>
```
Muestra los valores de cada propiedad del objeto `item` actual.

4. **Directiva `[ngClass]` condicional**:
```html
<td [ngClass]="{'text-danger': item.priority === 'high' }">{{ item.priority }}</td>
```
Aplica la clase CSS `text-danger` (texto rojo) solo si la prioridad es 'high'.

**Ejemplo:**
- Si `item.priority === 'high'` → `<td class="text-danger">high</td>` (texto rojo)
- Si `item.priority === 'medium'` → `<td>medium</td>` (texto normal)

5. **Pipe `currency`**:
```html
<td>{{ item.basePrice | currency : 'EUR' }}</td>
```
Formatea el número como moneda en euros.

**Ejemplo:** `90` se muestra como `90,00 €`

6. **Uso de la directiva personalizada**:
```html
<td appFinalPriceDirective
    [basePrice]="item.basePrice"
    [priority]="item.priority"
    #finalPrice="finalPrice">
    {{ finalPrice.totalAmount | currency : 'EUR' : 'symbol' : '1.2-2' }}
</td>
```
- `appFinalPriceDirective`: Activa la directiva en este elemento
- `[basePrice]` y `[priority]`: Pasa datos a los inputs de la directiva
- `#finalPrice="finalPrice"`: Crea una variable de plantilla que referencia la directiva
- `finalPrice.totalAmount`: Accede a la propiedad pública de la directiva
- `currency : 'EUR' : 'symbol' : '1.2-2'`: Formatea con símbolo € y 2 decimales

**Ejemplo de flujo:**
1. La directiva recibe `basePrice=90` y `priority='medium'`
2. Llama a `policy.calculateFinalPrice(90, 'medium')`
3. El resultado se guarda en `totalAmount`
4. Se muestra formateado: `90,00 €`

7. **Inputs con `[(ngModel)]`**:
```html
<input 
    type="number" 
    class="form-control" 
    placeholder="50€" 
    [(ngModel)]="policy.emergency">
```
Data binding bidireccional: cuando el usuario escribe, actualiza `policy.emergency`, y cuando `policy.emergency` cambia, actualiza el input.

**Ejemplo de flujo completo:**
1. Usuario escribe `50` en el input de recargo
2. `policy.emergencyFee` se actualiza a `50`
3. `ngDoCheck` de la directiva detecta el cambio en `policy`
4. Todas las directivas recalculan el precio final
5. Los precios se actualizan automáticamente en la tabla

**Repercusión:**  
Este HTML conecta todos los elementos:
- Lee datos del componente (`repairList`)
- Usa la directiva personalizada para cálculos
- Modifica el servicio mediante `[(ngModel)]`
- Todo está sincronizado gracias a la detección de cambios de Angular

---

## 🎯 Flujo de funcionamiento para el usuario novato

### Experiencia del usuario:

1. **Al cargar la aplicación**: Ve una tabla con 5 órdenes de reparación mostrando cliente, vehículo, tipo de reparación, prioridad, precio base y precio final.

2. **Precios iniciales**: 
   - Recargo de urgencia: 0€
   - Descuento de fidelidad: 10%
   - Los precios finales ya están calculados según estas reglas

3. **Modificar el recargo de urgencia**:
   - Usuario escribe `50` en el input "Recargo de urgencia"
   - Automáticamente, las reparaciones con prioridad 'high' aumentan su precio en 50€
   - Las demás permanecen igual

4. **Modificar el descuento**:
   - Usuario escribe `15` en el input "Descuento fidelidad"
   - Las reparaciones con precio base > 300€ reciben un 15% de descuento
   - Los cambios se reflejan instantáneamente

### Recorrido técnico del código:

```
1. CARGA INICIAL
   └─> WorkshopComponent se inicializa
       └─> Inyecta PricingPoliceService (valores por defecto: recargo=0, descuento=10)
       └─> repairList contiene 5 órdenes

2. RENDERIZADO HTML
   └─> *ngFor crea 5 filas
       └─> Cada fila activa FinalPriceDirective
           └─> Directiva llama a policy.calculateFinalPrice()
           └─> Resultado se guarda en totalAmount
           └─> Se muestra en pantalla formateado

3. USUARIO MODIFICA RECARGO
   └─> Escribe en input con [(ngModel)]="policy.emergency"
       └─> policy.emergencyFee se actualiza
       └─> ngDoCheck de TODAS las directivas detecta el cambio
           └─> Cada directiva llama a updateValue()
           └─> Recalculan con el nuevo recargo
           └─> Angular actualiza la vista automáticamente

4. USUARIO MODIFICA DESCUENTO
   └─> Escribe en input con [(ngModel)]="policy.discount"
       └─> policy.loyaltyDiscount se actualiza
       └─> ngDoCheck detecta cambios
           └─> Precios > 300€ se recalculan con nuevo descuento
           └─> Vista se actualiza
```

### Conceptos clave para entender:

- **Inyección de dependencias**: El servicio es una única instancia compartida entre componente y directivas
- **Detección de cambios**: Angular vigila automáticamente cambios en las propiedades
- **Data binding bidireccional**: Los inputs y el servicio están sincronizados
- **Directivas**: Encapsulan lógica reutilizable (cálculo de precios)
- **Separación de responsabilidades**: 
  - Modelo: estructura de datos
  - Servicio: lógica de negocio
  - Directiva: lógica de presentación y detección de cambios
  - Componente: gestión de estado
  - Vista: presentación

---

## 🎓 Conclusión

Este proyecto demuestra cómo construir una aplicación Angular modular y mantenible:

✅ **Modelos** para estructurar datos  
✅ **Servicios** para centralizar lógica de negocio  
✅ **Directivas** para extender el comportamiento del DOM  
✅ **Componentes** para gestionar estado y vista  
✅ **Data binding** para sincronización automática  
✅ **Detección de cambios** para actualizaciones reactivas  

Cada pieza tiene una responsabilidad clara y se comunican mediante inyección de dependencias, creando una arquitectura escalable y fácil de mantener.
