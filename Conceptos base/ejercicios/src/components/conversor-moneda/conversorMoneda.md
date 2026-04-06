# Explicación del componente Conversor de Monedas

Este proyecto implementa un **conversor de monedas en tiempo real**. El usuario ingresa una cantidad de euros, selecciona una moneda de destino (Dólar, Rublo, Yen, etc.) y el sistema calcula automáticamente la conversión usando tasas de cambio predefinidas. Incluye validación para asegurar que solo se aceptan números.

---

## 1) Código completo de conversor-moneda.ts

```ts
import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-conversor-moneda',
  imports: [CommonModule,FormsModule],
  templateUrl: './conversor-moneda.html',
  styleUrl: './conversor-moneda.css',
})
export class ConversorMoneda {

  cifraInput:number = 0

  esNaN(valor: any): boolean {
    return isNaN(valor);
  }
  
  Monedas = [{
      value:0,
      text:"Selecciona una moneda",
      price:0
    },{
      value:1,
      text:"Dolar Americano",
      price:1.08
    },{
      value:2,
      text:"Rublo Ruso",
      price:1.09
    },{
      value:3,
      text:"Yen Japones",
      price:0.5
    }
  ]

  monedaSeleccionada:any=this.Monedas[0]

  calcularTotal() : any{
    if(this.esNaN(this.cifraInput)){
        return "Error de cifras"
    } else{
        return this.cifraInput * this.monedaSeleccionada.price
    }
    
  }

  reset(){
    this.monedaSeleccionada = this.Monedas[0]
    this.cifraInput=0
  }
}
```

---

## 2) Explicación del archivo conversor-moneda.ts

### 2.1 Importaciones

```ts
import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
```

**Qué hace y por qué:**
- `Component`: permite declarar un componente de Angular.
- `CommonModule`: proporciona directivas como `*ngIf` que usamos en el HTML.
- `FormsModule`: habilita `ngModel` para vincular los inputs y selectores con el componente.

---

### 2.2 Decorador del componente

```ts
@Component({
  selector: 'app-conversor-moneda',
  imports: [CommonModule,FormsModule],
  templateUrl: './conversor-moneda.html',
  styleUrl: './conversor-moneda.css',
})
```

**Qué hace y por qué:**
- `selector`: nombre de la etiqueta HTML para usar este componente.
- `imports`: módulos necesarios.
- `templateUrl`: archivo HTML del componente.
- `styleUrl`: archivo CSS para estilos.

---

### 2.3 Propiedad `cifraInput`

```ts
cifraInput:number = 0
```

**Qué hace:**
- Guarda el valor numérico que el usuario introduce en el input.
- Se inicializa en 0.

**Por qué:**
- Es el "puente" entre el input del HTML y la lógica del componente.
- Cada vez que el usuario escribe, esta variable se actualiza automáticamente.

---

### 2.4 Método `esNaN()`

```ts
esNaN(valor: any): boolean {
  return isNaN(valor);
}
```

**Qué hace:**
- Verifica si un valor **NO es un número**.
- Devuelve `true` si no es número, `false` si lo es.

**¿Qué es `isNaN`?**
- Función de JavaScript que retorna `true` si algo NO es un número.
- Ejemplo:
  - `isNaN(5)` → `false` (es un número)
  - `isNaN("texto")` → `true` (NO es un número)
  - `isNaN("")` → `false` (string vacío se considera número)

**Por qué creamos este método:**
- Para reutilizarlo en el HTML como validación.
- Es más limpio que escribir `isNaN()` directamente en el HTML.

---

### 2.5 Array de monedas: `Monedas`

```ts
Monedas = [{
    value:0,
    text:"Selecciona una moneda",
    price:0
  },{
    value:1,
    text:"Dolar Americano",
    price:1.08
  },{
    value:2,
    text:"Rublo Ruso",
    price:1.09
  },{
    value:3,
    text:"Yen Japones",
    price:0.5
  }
]
```

**Qué hace:**
- Es un array de objetos que contiene todas las monedas disponibles.
- Cada moneda tiene:
  - `value`: identificador único.
  - `text`: nombre para mostrar en el selector.
  - `price`: tasa de cambio (cuántos euros equivale 1 de esa moneda).

**Ejemplo:**
- 1 Dólar Americano = 1.08 euros.
- 1 Yen Japonés = 0.5 euros.

**Por qué:**
- Centraliza todas las monedas en un solo lugar.
- Fácil de actualizar las tasas de cambio.
- Se usa con `*ngFor` en el HTML para crear las opciones del selector.

---

### 2.6 Moneda seleccionada: `monedaSeleccionada`

```ts
monedaSeleccionada:any=this.Monedas[0]
```

**Qué hace:**
- Guarda la moneda actualmente seleccionada.
- Se inicializa con `Monedas[0]`, que es "Selecciona una moneda".

**Por qué:**
- Es el "puente" entre el selector HTML y la lógica.
- Cuando el usuario selecciona una moneda, esta variable se actualiza.
- `calcularTotal()` la usa para obtener la tasa de cambio.

---

### 2.7 Función `calcularTotal()`

```ts
calcularTotal() : any{
  if(this.esNaN(this.cifraInput)){
      return "Error de cifras"
  } else{
      return this.cifraInput * this.monedaSeleccionada.price
  }
}
```

**Qué hace:**
- Calcula la conversión de moneda.
- Si el input no es un número, devuelve "Error de cifras".
- Si es un número, multiplica el input por la tasa de cambio.

**Ejemplo:**
- Usuario escribe 100 y selecciona "Dolar Americano" (price: 1.08).
- `calcularTotal()` retorna: `100 * 1.08` = `108`.

**Por qué:**
- Valida que el usuario ingresó un número.
- Realiza la conversión usando la fórmula: `cantidad × tasa`.

---

### 2.8 Función `reset()`

```ts
reset(){
  this.monedaSeleccionada = this.Monedas[0]
  this.cifraInput=0
}
```

**Qué hace:**
- Reinicia el conversor al estado inicial.
- Vuelve a "Selecciona una moneda".
- Pone el input a 0.

**Por qué:**
- Permite al usuario empezar una nueva conversión sin recargar la página.

---

## 3) Código completo de conversor-moneda.html

```html
<div>
    <h1>Conversor de moneda</h1>
    <div>
        <label>Introduce una cantidad</label>
        <input
        type="text"
        name="coinInput"
        #coinInput="ngModel"
        [(ngModel)]="cifraInput"
        />
        <div *ngIf="esNaN(cifraInput)"
         [ngClass]="{'text-danger': esNaN(cifraInput)}">Solo se permiten numeros</div>
    </div>
    <div>
        <select
        name="selectorMoneda"
        #selectorMoneda="ngModel"
        [(ngModel)]="monedaSeleccionada">
            <option *ngFor="let moneda of Monedas" [ngValue]="moneda">
                {{moneda.text}}
            </option>
        </select>
    </div>
    <div>
        <h3>Resultado: {{calcularTotal()}}</h3>
    </div>
    <div>
        <button (click)="reset()">Reset</button>
    </div>
</div>
```

---

## 4) Explicación del HTML (bloque por bloque)

### 4.1 Título

```html
<h1>Conversor de moneda</h1>
```

**Qué hace:**
- Muestra el título del componente.

---

### 4.2 Input de cantidad (lo más importante)

```html
<label>Introduce una cantidad</label>
<input
  type="text"
  name="coinInput"
  #coinInput="ngModel"
  [(ngModel)]="cifraInput"
/>
```

**Qué atributos tiene y por qué:**

#### `type="text"`
- Aunque acepta números, usamos `text` para permitir mejor validación.

#### `name="coinInput"`
- Identificador del input.
- Obligatorio para que `ngModel` funcione.

#### `#coinInput="ngModel"`
- Crea una **referencia local** al control del input.
- Permite acceder al estado del input (tocado, sucio, etc.).
- En este caso, no se usa directamente, pero podría servir para validaciones avanzadas.

#### `[(ngModel)]="cifraInput"`
- **Enlace bidireccional** clave.
- Lo que hace:
  - Cuando el usuario escribe, `cifraInput` se actualiza automáticamente.
  - Cuando `cifraInput` cambia (ej: en `reset()`), el input se actualiza.

**Ejemplo:**
- Usuario escribe "100" → `cifraInput` = 100.
- Usuario borra y escribe "50" → `cifraInput` = 50.
- Se llama a `reset()` → `cifraInput` = 0 → el input muestra vacío.

---

### 4.3 Validación de números

```html
<div *ngIf="esNaN(cifraInput)"
 [ngClass]="{'text-danger': esNaN(cifraInput)}">Solo se permiten numeros</div>
```

**Qué hace:**
- Muestra el mensaje solo si `esNaN(cifraInput)` es `true` (valor NO es número).
- Añade la clase `text-danger` (rojo) cuando el valor no es válido.

**¿Por qué `esNaN(cifraInput)`?**
- `isNaN("")` devuelve `false` (string vacío se considera número).
- Cuando el input está vacío, no muestra error.
- Cuando escribes algo que no es número, sí muestra error.

**Ejemplo:**
- Input vacío → no muestra nada.
- Usuario escribe "hola" → muestra "Solo se permiten numeros" en rojo.
- Usuario escribe "123" → no muestra nada.

---

### 4.4 Selector de moneda

```html
<select
  name="selectorMoneda"
  #selectorMoneda="ngModel"
  [(ngModel)]="monedaSeleccionada">
    <option *ngFor="let moneda of Monedas" [ngValue]="moneda">
        {{moneda.text}}
    </option>
</select>
```

**Qué atributos tiene y por qué:**

#### `name="selectorMoneda"`
- Identificador del selector.
- Obligatorio para que `ngModel` funcione.

#### `#selectorMoneda="ngModel"`
- Referencia local al selector.

#### `[(ngModel)]="monedaSeleccionada"`
- **Enlace bidireccional**.
- Cuando el usuario selecciona una moneda, `monedaSeleccionada` se actualiza.
- Cuando `monedaSeleccionada` cambia (ej: en `reset()`), el selector cambia.

#### `*ngFor="let moneda of Monedas"`
- **Itera sobre todas las monedas**.
- Crea una opción por cada moneda en el array `Monedas`.

#### `[ngValue]="moneda"`
- Vincula el **objeto completo** a la opción.
- Cuando se selecciona, `monedaSeleccionada` recibe todo el objeto (incluyendo `value`, `text` y `price`).

#### `{{moneda.text}}`
- Muestra el nombre de la moneda en la opción.
- Ejemplo: "Dolar Americano", "Rublo Ruso", etc.

---

### 4.5 Resultado de la conversión

```html
<h3>Resultado: {{calcularTotal()}}</h3>
```

**Qué hace:**
- Llama a `calcularTotal()` cada vez que se re-renderiza.
- Muestra el resultado de la conversión en tiempo real.

**¿Por qué funciona en tiempo real?**
- `calcularTotal()` depende de `cifraInput` y `monedaSeleccionada`.
- Cuando cualquiera de estas dos cambia, Angular se da cuenta.
- Re-renderiza el HTML y vuelve a llamar a `calcularTotal()`.
- El resultado se actualiza automáticamente.

**Ejemplo:**
- Usuario escribe "100" → resultado = 108 (si está en Dólar).
- Usuario selecciona "Yen" → resultado recalcula al instante.

---

### 4.6 Botón de reset

```html
<button (click)="reset()">Reset</button>
```

**Qué hace:**
- Al pulsar, ejecuta `reset()`.
- Limpia el input y vuelve a "Selecciona una moneda".
- El resultado se actualiza.

---

## 5) Flujo completo de funcionamiento

```
1. Usuario abre el componente
   ↓
2. Escribe una cantidad en el input
   [(ngModel)] actualiza cifraInput
   ↓
3. Selecciona una moneda
   [(ngModel)] actualiza monedaSeleccionada
   ↓
4. calcularTotal() se ejecuta automáticamente
   Multiplica: cifraInput × monedaSeleccionada.price
   ↓
5. El resultado aparece en tiempo real
   ↓
6. Usuario pulsa Reset
   reset() pone todo a valores iniciales
   ↓
7. Los bindings se actualizan automáticamente
```

---

## 6) Resumen clave

**El conversor funciona gracias a:**
- `[(ngModel)]` en el input → vincula cantidad.
- `[(ngModel)]` en el selector → vincula moneda.
- `calcularTotal()` → multiplica cantidad × tasa.
- El resultado se muestra en tiempo real porque Angular detecta cambios en las propiedades.

**Validación:**
- `esNaN()` verifica que la cantidad sea un número.
- `*ngIf` muestra/oculta el mensaje de error.

**Reset:**
- Reinicia todo a valores iniciales sin recargar la página.
