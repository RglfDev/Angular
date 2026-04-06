# Ejercicio 1: Componente ej1

Este documento explica detalladamente la implementación del componente `ej1` siguiendo los pasos descritos en `pasosej1.md`. A continuación, se describen los archivos involucrados y su funcionalidad.

## 1. Configuración del Proyecto

Antes de comenzar con la implementación del componente, es necesario realizar algunas configuraciones en los archivos del proyecto.

### tsconfig.json

En el archivo `tsconfig.json`, asegúrate de incluir los siguientes parámetros:

```json
{
  "compilerOptions": {
    "module": "esnext",
    "moduleResolution": "node"
  }
}
```

Estos parámetros permiten que TypeScript reconozca los módulos de ESNext y resuelva correctamente las dependencias.

### angular.json

En el archivo `angular.json`, es importante agregar Bootstrap a la sección de estilos. Esto se hace de la siguiente manera:

```json
"styles": [
  "src/styles.css",
  "node_modules/bootstrap/dist/css/bootstrap.min.css"
]
```

Bootstrap proporciona estilos predefinidos que mejoran la apariencia de nuestra aplicación.

### index.html y main.ts

Modifica el archivo `index.html` y `main.ts` para asegurarte de que todo coincida con nuestro componente. Esto incluye la inclusión de scripts y estilos necesarios para el funcionamiento del componente.

## 2. Creación del Componente

### Estructura del Componente

En el componente `ej1`, se deben crear los siguientes archivos:
- `ej1.html`
- `ej1.ts`
- `ej1.css`

### ej1.html

En el archivo `ej1.html`, comenzamos creando la estructura básica del componente. Aquí se incluye un título y tres botones para controlar un contador. El párrafo mostrará el número actual del contador.

```html
<div class="container">
  <h1>Contador</h1>
  <button (click)="increment()">+</button>
  <button (click)="decrement()">-</button>
  <button (click)="reset()">Reset</button>
  <p>Contador: {{ counter }}</p>
</div>
```

### ej1.ts

En el archivo `ej1.ts`, implementamos la lógica del contador. Aquí se definen los métodos para incrementar, decrementar y reiniciar el contador.

```typescript
import { Component } from '@angular/core';

@Component({
  selector: 'app-ej1',
  templateUrl: './ej1.html',
  styleUrls: ['./ej1.css']
})
export class Ej1Component {
  counter: number = 0;

  increment() {
    this.counter++;
  }

  decrement() {
    this.counter--;
  }

  reset() {
    this.counter = 0;
  }
}
```

### ej1.css

En el archivo `ej1.css`, puedes agregar estilos personalizados para mejorar la apariencia del componente. Por ejemplo:

```css
.container {
  text-align: center;
  margin-top: 20px;
}
button {
  margin: 5px;
}
```

## Conclusión

Este ejercicio demuestra cómo crear un componente básico en Angular que incluye interactividad mediante botones. Asegúrate de seguir cada paso cuidadosamente y de probar el componente en tu aplicación para verificar su funcionamiento.

---