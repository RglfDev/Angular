# Pipes en Angular (Guía para principiantes)

## ¿Para qué sirven las Pipes?
Las **Pipes** sirven para **transformar** datos **solo en la vista** (HTML) sin modificar el valor original en el componente. Son ideales para formatear números, fechas, textos, listas, etc.

Ejemplos típicos:
- Convertir un precio a moneda.
- Formatear una fecha en un formato legible.
- Filtrar una lista por una categoría.

---

## Tipos de Pipes: puras e impuras
- **Pipe pura**: solo se ejecuta cuando **cambia el valor de entrada**. Es más eficiente.
- **Pipe impura**: se ejecuta **en cada ciclo de detección de cambios**, aunque el valor no cambie. Útil cuando la colección puede cambiar internamente.

---

## Código completo de las Pipes del proyecto

### add-tax-pipe.ts
```ts
import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'addTax',
})
export class AddTaxPipe implements PipeTransform {
  defaultRate : number = 10;

  transform(value: any, rate?: any): number {

    let valueNumber = Number.parseFloat(value);
    let rateNumber = rate === undefined?
      this.defaultRate : Number.parseInt(rate);
    
    let returnValue = valueNumber + (valueNumber * (rateNumber / 100))
    
    
    return parseFloat(returnValue.toFixed(2));
  }
  

}
```

### category-filter-pipe.ts
```ts
import { Pipe, PipeTransform } from '@angular/core';
import { Product } from '../data/product.model';

@Pipe({
  name: 'categoryFilter',
  pure : false
})
export class CategoryFilterPipe implements PipeTransform {

  transform(products: Product[] | undefined, category: string | undefined): Product[] {
    if(!products) return [];
    if(category === 'None' || category === undefined) return products;

    return products.filter(p=> p.category === category);
  }

}
```

---

## Implementación paso a paso (siguiendo pasos.md)

### 1) ¿Cómo se usan las Pipes en HTML?
En Angular se usan con el símbolo `|` (pipe). Por ejemplo, para formatear un precio como moneda:

```html
<td>{{ item.price | currency:"USD" : "symbol" }}</td>
```

**¿Qué hace cada parte?**
- `item.price`: es el valor original.
- `| currency`: aplica la pipe incorporada de Angular.
- `"USD" : "symbol"`: configura la moneda y el símbolo mostrado.

---

### 2) Crear una Pipe personalizada
Para crear una pipe propia se usa el comando `ng generate pipe` y luego se implementa el método `transform()`.

Base de una pipe personalizada:

```ts
@Pipe({
  name: 'addTax',
})
export class AddTaxPipe implements PipeTransform {
  transform(value: unknown, ...args: unknown[]): unknown {
    return null;
  }
}
```

**¿Qué hace cada parte?**
- `@Pipe`: define la clase como una pipe.
- `name: 'addTax'`: será el nombre que usamos en el HTML.
- `transform()`: recibe el valor original y devuelve el transformado.

---

### 3) Implementar la lógica de AddTax
Primero se define el porcentaje por defecto:

```ts
defaultRate : number = 10;
```

Luego se tipan los parámetros y se calcula el nuevo precio:

```ts
transform(value: any, rate?: any): number {
  let valueNumber = Number.parseFloat(value);
  let rateNumber = rate === undefined?
    this.defaultRate : Number.parseInt(rate);
  
  let returnValue = valueNumber + (valueNumber * (rateNumber / 100))
  
  return parseFloat(returnValue.toFixed(2));
}
```

**¿Qué hace cada parte?**
- `valueNumber`: convierte el precio a número.
- `rateNumber`: usa el porcentaje recibido o el valor por defecto.
- `returnValue`: suma el impuesto al precio original.
- `toFixed(2)`: redondea a 2 decimales.

---

### 4) Usar AddTax en el componente y en la vista
Se crea una variable para guardar el porcentaje:

```ts
taxRate: number = 0;
```

Se crea un selector en HTML para elegir el porcentaje:

```html
<div>
  <label>Tax Rate:</label>
  <select class="form-select" [(ngModel)]="taxRate">
    <option value="0">None</option>
    <option value="10">10%</option>
    <option value="20">20%</option>
    <option value="50">50%</option>
  </select>
</div>
```

**¿Qué hace cada parte?**
- `[(ngModel)]="taxRate"`: enlaza el select con la variable del componente.
- Cada `option` cambia el porcentaje.

Y se aplica la pipe en la tabla:

```html
<td>{{ item.price | addTax:(taxRate || 0) | currency:"USD" : "symbol" }}</td>
```

**¿Qué hace cada parte?**
- `item.price`: precio base.
- `addTax:(taxRate || 0)`: aplica el impuesto elegido.
- `currency`: formatea el resultado como moneda.

---

### 5) Pipes puras e impuras y el filtro por categoría
Se crea una pipe que filtra productos por categoría. En este proyecto es **impura** (`pure: false`), por lo que se ejecuta en cada cambio de vista.

```ts
@Pipe({
  name: 'categoryFilter',
  pure : false
})
```

**¿Qué hace?**
- Si no hay productos, devuelve una lista vacía.
- Si la categoría es `None` o `undefined`, devuelve todo.
- Si hay categoría, filtra por esa categoría.

Se usa en el HTML:

```html
<tr *paFor="let item of getProducts() | categoryFilter:categoryFilter;
        let i = index;
        let odd = odd;
        let even = even">
```

**¿Qué hace cada parte?**
- `getProducts()` trae la lista original.
- `| categoryFilter:categoryFilter` filtra según la selección del usuario.

---

### 6) Pipe de porcentaje (percent)
Se usa la pipe `percent` para mostrar el porcentaje de forma bonita:

```html
<option value="10">{{0.1 | percent}}</option>
```

**¿Qué hace?**
- `0.1` se transforma en `10%`.

Para evitar errores con cero se usa el operador `??`:

```html
<td>{{ item.price | addTax:(taxRate ?? 0) | currency:"EUR" : "symbol" : "1.0-2" }}</td>
```

**¿Qué hace?**
- Si `taxRate` es `null` o `undefined`, se usa `0`.

---

### 7) Pipes de fecha
Se definen 3 tipos de fechas:

```ts
dateObject: Date = new Date(2020,1,20);
dateString: string = "2020-02-20t00:00:00.000Z";
dateNumber : number = 1582156800000;
```

Y se muestran con la pipe `date`:

```html
<div class="bg-info p-2 text-white">
  <div> Fecha formateada desde object : {{ dateObject | date }}</div>
  <div> Fecha formateada desde string : {{ dateString | date }}</div>
  <div> Fecha formateada desde number : {{ dateNumber | date }}</div>
</div>
```

**¿Qué hace?**
- Angular interpreta diferentes tipos de fechas y las formatea.

Para localización en español:

```ts
import localEs from '@angular/common/locales/es';
registerLocaleData(localEs, 'es')

@Component({
  providers: [{provide: LOCALE_ID, useValue: 'es'}],
})
```

**¿Qué hace?**
- Cambia la configuración regional a español para fechas y números.

---

### 8) Otras Pipes útiles
**Mayúsculas y minúsculas**
```html
{{ item.name | uppercase }}
{{ item.category | lowercase }}
```

**JSON (para depurar)**
```html
{{ getProducts() | json }}
```

**Slice (recortar texto o listas)**
```html
{{ item.name | slice:0:5 }}
```

Para limitar el número de productos mostrados:

```ts
itemCount: number = 3;
```

```html
<select class="form-select" [(ngModel)]="itemCount" (change)="itemCount = $any($event.target).value">
  <option *ngFor="let item of getProducts(); let i = index" [value]="i">{{i + 1}}</option>
</select>

<tr *paFor="let item of (getProducts() ?? []) | slice:0:(itemCount || 1)  | categoryFilter:categoryFilter;">
```

**¿Qué hace?**
- `slice:0:(itemCount || 1)` limita la cantidad de elementos mostrados.

---

### 9) Pipe async (para datos asíncronos)
Se crea un `Subject` y se emite un número cada 2 segundos. La pipe `async` se encarga de suscribirse y mostrar el valor.

```ts
numbers : Subject<number> = new Subject<number>();
```

```html
<div class="bg-info text-white p-2">
  <div>Counter: {{ numbers | async | currency: "USD":"symbol": "1.0-2" }}</div>
</div>
```

**¿Qué hace cada parte?**
- `numbers`: flujo asíncrono de datos.
- `| async`: se suscribe automáticamente.
- `| currency`: formatea el número emitido.

---

## Resumen rápido (para novatos)
- Las pipes **transforman datos en el HTML** sin tocar el valor original.
- **Puras**: solo cambian si cambia el dato de entrada.
- **Impuras**: se recalculan siempre.
- Puedes usar pipes **integradas** (`currency`, `date`, `percent`, etc.) o crear **tuyas** (`addTax`, `categoryFilter`).
- Son una forma fácil, limpia y segura de mostrar datos bonitos en la vista.
