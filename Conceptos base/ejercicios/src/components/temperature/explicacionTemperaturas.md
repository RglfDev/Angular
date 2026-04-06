# Explicación del componente de temperaturas

Este proyecto trata de construir un **conversor de temperaturas en tiempo real** entre **Fahrenheit** y **Celsius**. La idea es que, al escribir en un campo, el otro se actualice automáticamente, sin necesidad de pulsar un botón de “convertir”.

---

## 1) Archivo TypeScript: temperature.ts

Este archivo define el componente y la lógica de conversión.

### 1.1 Importaciones

```ts
import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
```

**¿Qué hace cada import?**
- `Component`: permite declarar un componente de Angular.
- `CommonModule`: habilita directivas comunes (`ngIf`, `ngFor`, etc.).
- `FormsModule`: habilita **formularios de plantilla** y especialmente `ngModel`, que es clave para el enlace bidireccional en los inputs.

**¿Por qué es necesario?**
- Sin `FormsModule`, `[(ngModel)]` no funcionaría y no tendríamos actualización en tiempo real.

---

### 1.2 Decorador del componente

```ts
@Component({
  selector: 'app-temperature',
  imports: [CommonModule,FormsModule],
  templateUrl: './temperature.html',
  styleUrl: './temperature.css',
})
export class Temperature {
```

**¿Qué significa?**
- `selector`: nombre de la etiqueta HTML del componente.
- `imports`: módulos necesarios para este componente.
- `templateUrl`: el HTML del componente.
- `styleUrl`: los estilos del componente.

**¿Por qué?**
- Angular necesita saber qué HTML y CSS usar para renderizar el componente.

---

### 1.3 Propiedades (estado)

```ts
fahrenheit : number | null = null
celsius: number | null = null
```

**¿Qué hace?**
- Guarda los valores que el usuario escribe en los inputs.

**¿Por qué es importante?**
- Estos valores están enlazados con el HTML mediante `[(ngModel)]`.
- Cuando cambian aquí, el HTML se actualiza. Cuando el usuario escribe, el valor aquí también se actualiza.

---

### 1.4 Conversión a Celsius

```ts
convertToCelsius(){
  if(this.fahrenheit !==null){
    this.celsius = Number(((this.fahrenheit - 32) * 5 / 9).toFixed(2));
  }else{
    this.celsius = 0
  }
}
```

**¿Qué hace?**
- Si hay un valor en Fahrenheit, lo convierte a Celsius con la fórmula:
  $$C = (F - 32) * 5/9$$
- `toFixed(2)` limita a 2 decimales y `Number(...)` vuelve a convertir a número.

**¿Por qué así?**
- Para que el resultado sea claro y no tenga demasiados decimales.
- Si no hay valor, se pone 0 para evitar errores visuales.

---

### 1.5 Conversión a Fahrenheit

```ts
convertToFahrenheit(){
  if(this.celsius !== null){
    this.fahrenheit = Number(((this.celsius * 9 / 5) + 32).toFixed(2));
    } else {
      this.fahrenheit = null;
    }
  }
```

**¿Qué hace?**
- Si hay un valor en Celsius, lo convierte a Fahrenheit con la fórmula:
  $$F = (C * 9/5) + 32$$

**¿Por qué?**
- Es la conversión inversa y permite que el segundo input actualice el primero en tiempo real.

---

### 1.6 Reset

```ts
resetForm(){
  this.fahrenheit = 0
  this.celsius = 0
}
```

**¿Qué hace?**
- Restablece ambos valores a 0.

**¿Por qué?**
- Sirve para volver a empezar sin recargar la página.

---

## 2) Interfaz: temperature.html

El HTML define el formulario y los inputs enlazados con el componente.

### 2.1 Estructura general

```html
<div>
    <form #form="ngForm">
        ...
    </form>
</div>
```

**¿Qué significa?**
- `#form="ngForm"` crea una referencia al formulario de Angular. En este caso no se usa directamente, pero habilita el manejo de formularios de plantilla.

---

### 2.2 Input de Fahrenheit

```html
<label>Fahrenheit</label>
<input
  type="number"
  name="fahrenheit"
  [(ngModel)]="fahrenheit"
  (ngModelChange)="convertToCelsius()"
  placeholder="Ej...45"/>
```

**¿Qué hace cada parte?**
- `type="number"`: solo permite números.
- `name="fahrenheit"`: necesario para que `ngModel` funcione en formularios de plantilla.
- `[(ngModel)]="fahrenheit"`: **enlace bidireccional**.
  - Cuando escribes, `fahrenheit` cambia en el componente.
  - Cuando `fahrenheit` cambia en el componente, el input se actualiza.
- `(ngModelChange)="convertToCelsius()"`: **evento de cambio**.
  - Cada vez que el usuario escribe, se ejecuta la conversión a Celsius.
- `placeholder`: texto guía en el input.

**¿Por qué es clave para el tiempo real?**
- `[(ngModel)]` mantiene los datos sincronizados.
- `(ngModelChange)` dispara la conversión en cada pulsación, así el otro campo se actualiza inmediatamente.

---

### 2.3 Input de Celsius

```html
<label>Celsius</label>
<input
  type="number"
  name="celsius"
  [(ngModel)]="celsius"
  (ngModelChange)="convertToFahrenheit()"
  placeholder="Ej...45"/>
```

**¿Qué hace?**
- Exactamente lo mismo que el input anterior, pero en sentido inverso.
- Cuando escribes en Celsius, se calcula Fahrenheit al instante.

**¿Por qué hay dos conversiones?**
- Para que la app funcione en ambos sentidos: puedes escribir en cualquiera de los dos campos.

---

### 2.4 Botón de reset

```html
<button class="reset" (onclick)="resetForm()">Reset</button>
```

**¿Qué hace?**
- Ejecuta `resetForm()` para limpiar ambos valores.

**Idea clave:**
- En Angular normalmente se usa `(click)` para manejar eventos del botón. Aquí se usa `(onclick)` para intentar disparar el método cuando se pulsa.

---

## 3) Resumen rápido (cómo funciona todo junto)

1. El usuario escribe en un input.
2. `ngModel` actualiza la propiedad en el componente.
3. `ngModelChange` ejecuta la conversión correspondiente.
4. La propiedad convertida se refleja en el otro input.
5. El resultado aparece **en tiempo real**.

---

Si quieres, puedo mejorar el botón de reset o añadir validaciones para evitar valores vacíos o negativos.
