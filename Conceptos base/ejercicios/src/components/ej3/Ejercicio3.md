# Ejercicio 3: Componente ej3 - Buscador de Elementos

Este documento proporciona una explicación detallada y minuciosa del componente `ej3`, que implementa un buscador dinámico de elementos en tiempo real. Seguiremos los pasos descritos en `pasos3.md` para comprender cada aspecto de su funcionamiento.

---

## Resumen General

El componente `ej3` es un **buscador dinámico** que permite a los usuarios filtrar una lista de elementos (en este caso, nombres de jugadores) escribiendo en un campo de texto. A medida que escribes, la lista se actualiza automáticamente mostrando solo los elementos que coinciden con tu búsqueda.

**Concepto clave:** Utilizamos la reactividad de Angular mediante `[(ngModel)]` (two-way binding) y un getter (`get`) que filtra la lista en tiempo real.

---

## 1. Estructura HTML (ej3.html)

El archivo HTML define la interfaz del usuario con un campo de entrada y una lista dinámicamente filtrada.

### Código Completo:

```html
<div class="contador">
    <input
    type="text"
    placeholder="Buscar jugador..."
    [(ngModel)]="filtro"
    />
    <ul>
        <li *ngFor="let producto of elementosFiltrados">{{ item }}</li>
    </ul>

    <p *ngIf="elementosFiltrados.length === 0">No se encontraron jugadores.</p>
</div>
```

### Explicación Detallada:

#### 1.1 - El Campo de Búsqueda (Input)

```html
<input
    type="text"
    placeholder="Buscar jugador..."
    [(ngModel)]="filtro"
/>
```

**Desglose:**
- `type="text"`: Define un campo de texto estándar para la entrada de datos.
- `placeholder="Buscar jugador..."`: Muestra un texto de ayuda dentro del input que desaparece cuando el usuario comienza a escribir.
- `[(ngModel)]="filtro"`: **Two-way binding** (banana-in-the-box). Esto significa:
  - Cuando el usuario escribe en el input, automáticamente actualiza la variable `filtro` en TypeScript
  - Cuando `filtro` cambia en TypeScript, el input se actualiza visualmente

**Ejemplo de flujo:**
```
Usuario escribe "Juan" en el input
         ↓
[(ngModel)] detecta el cambio
         ↓
La variable 'filtro' en TypeScript se actualiza a "Juan"
         ↓
El getter elementosFiltrados() se ejecuta automáticamente
         ↓
La lista se actualiza mostrando solo a "Juan"
```

#### 1.2 - La Lista Filtrada

```html
<ul>
    <li *ngFor="let producto of elementosFiltrados">{{ item }}</li>
</ul>
```

**Desglose:**
- `<ul>`: Crea una lista desordenada (unordered list).
- `<li>`: Cada elemento de la lista.
- `*ngFor="let producto of elementosFiltrados"`: Directiva de Angular que **itera** sobre la colección `elementosFiltrados`:
  - `let producto`: Crea una variable local llamada `producto` para cada iteración
  - `of elementosFiltrados`: Itera sobre los elementos del array `elementosFiltrados`
  - Esta directiva se ejecuta **cada vez que el array cambia**

- `{{ item }}`: Interpolación de Angular que muestra el valor actual del producto.

**Ejemplo de iteración:**
Si `elementosFiltrados` contiene `['Juan', 'Isi']`, se crearán dos `<li>`:
```html
<li>Juan</li>
<li>Isi</li>
```

#### 1.3 - Mensaje de No Resultados

```html
<p *ngIf="elementosFiltrados.length === 0">No se encontraron jugadores.</p>
```

**Desglose:**
- `*ngIf="elementosFiltrados.length === 0"`: Renderiza este párrafo **solo si** la lista filtrada está vacía
- Cuando se muestra: Si la búsqueda no coincide con ningún elemento
- Ejemplo: Si escribes "Xyz" y no hay ningún jugador con ese nombre, aparecerá el mensaje

**Condición lógica:**
```
Si la cantidad de elementos filtrados = 0
         ↓
Mostrar el párrafo "No se encontraron jugadores."
         ↓
Si la cantidad de elementos filtrados > 0
         ↓
Ocultar el párrafo
```

---

## 2. Lógica TypeScript (ej3.ts)

El archivo TypeScript contiene toda la lógica del componente, incluyendo los datos y la lógica de filtrado.

### Código Completo:

```typescript
import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-ej3',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './ej3.html',
  styleUrl: './ej3.css',
})
export class Ej3 {
  filtro: string = '';

  elementos: string[] = [
    'Isi',
    'Pepe',
    'Juan',
    'Ana',
    'Maria',
    'Pablo',
    'Sofia',
    'Luis',
    'Marta',
    'Carlos',
  ];

  get elementosFiltrados(): string[] {
    return this.elementos.filter((elemento) =>
      elemento.toLowerCase().includes(this.filtro.toLowerCase())
    );
  }
}
```

### Explicación Detallada:

#### 2.1 - Importaciones

```typescript
import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
```

**¿Por qué importamos esto?**
- `CommonModule`: Proporciona directivas como `*ngIf` y `*ngFor`
- `Component`: Decorador de Angular para crear un componente
- `FormsModule`: **Esencial para usar `[(ngModel)]`**, permite el two-way binding

**Importante:** Si no importas `FormsModule`, el `[(ngModel)]` en el HTML no funcionará.

#### 2.2 - Decorador del Componente

```typescript
@Component({
  selector: 'app-ej3',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './ej3.html',
  styleUrl: './ej3.css',
})
```

**Desglose:**
- `selector: 'app-ej3'`: Define cómo usar el componente en HTML: `<app-ej3></app-ej3>`
- `standalone: true`: Este componente es "standalone", no necesita un módulo NgModule
- `imports: [CommonModule, FormsModule]`: Lista los módulos necesarios para este componente
- `templateUrl`: Ruta al archivo HTML
- `styleUrl`: Ruta al archivo CSS

#### 2.3 - Propiedades del Componente

```typescript
filtro: string = '';
```

**Explicación:**
- `filtro`: Variable que almacena el texto de búsqueda
- `string`: Tipo de dato (cadena de texto)
- `= ''`: Se inicializa vacía

**¿Cómo funciona?**
```
Usuario escribe en el input
         ↓
[(ngModel)]="filtro" detecta el cambio
         ↓
this.filtro = "lo que escribió el usuario"
         ↓
El getter elementosFiltrados() se ejecuta
```

#### 2.4 - Array de Elementos

```typescript
elementos: string[] = [
  'Isi',
  'Pepe',
  'Juan',
  'Ana',
  'Maria',
  'Pablo',
  'Sofia',
  'Luis',
  'Marta',
  'Carlos',
];
```

**Explicación:**
- `elementos`: Array que almacena la lista completa de jugadores
- `string[]`: Array de cadenas de texto
- Estos son los datos que se mostrarán en la lista

**Nota:** Este array es **constante** y nunca cambia. Lo que cambia es el resultado del filtrado.

#### 2.5 - Método Getter para Filtrado

```typescript
get elementosFiltrados(): string[] {
  return this.elementos.filter((elemento) =>
    elemento.toLowerCase().includes(this.filtro.toLowerCase())
  );
}
```

**¿Qué es un `getter`?**
Un getter es una propiedad que se calcula dinámicamente. Cada vez que accedes a `elementosFiltrados`, se ejecuta este código automáticamente.

**Explicación paso a paso:**

1. **`this.elementos.filter(...)`**: 
   - Itera sobre cada elemento del array `elementos`
   - `filter()` crea un nuevo array con solo los elementos que cumplen una condición

2. **`(elemento) =>`**: 
   - `elemento` es cada jugador de la lista
   - Ejemplo: en la primera iteración, `elemento = 'Isi'`

3. **`elemento.toLowerCase()`**: 
   - Convierte el nombre a minúsculas
   - Ejemplo: `'Isi'` se convierte en `'isi'`
   - **¿Por qué?** Para hacer la búsqueda insensible a mayúsculas/minúsculas

4. **`this.filtro.toLowerCase()`**: 
   - Convierte el texto de búsqueda a minúsculas
   - Ejemplo: Si escribes `'ISI'`, se convierte en `'isi'`

5. **`.includes(...)`**: 
   - Verifica si el nombre contiene el texto de búsqueda
   - Devuelve `true` o `false`

**Ejemplo práctico completo:**

Supongamos que:
- `elementos = ['Isi', 'Pepe', 'Juan', 'Ana', 'Maria']`
- `filtro = 'a'` (el usuario escribió "a")

Entonces:
```
1️⃣  'Isi'.toLowerCase().includes('a')      → 'isi'.includes('a')      → false
2️⃣  'Pepe'.toLowerCase().includes('a')     → 'pepe'.includes('a')     → false
3️⃣  'Juan'.toLowerCase().includes('a')     → 'juan'.includes('a')     → true ✓
4️⃣  'Ana'.toLowerCase().includes('a')      → 'ana'.includes('a')      → true ✓
5️⃣  'Maria'.toLowerCase().includes('a')    → 'maria'.includes('a')    → true ✓

Resultado: ['Juan', 'Ana', 'Maria']
```

El HTML entonces mostraría:
```html
<li>Juan</li>
<li>Ana</li>
<li>Maria</li>
```

---

## 3. Estilos CSS (ej3.css)

El archivo CSS está actualmente vacío, pero aquí te muestro cómo podrías mejorarlo:

### Estilos Recomendados:

```css
.contador {
  max-width: 500px;
  margin: 20px auto;
  padding: 20px;
  background-color: #f5f5f5;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

input {
  width: 100%;
  padding: 10px;
  margin-bottom: 15px;
  border: 1px solid #ddd;
  border-radius: 4px;
  font-size: 16px;
  box-sizing: border-box;
}

input:focus {
  outline: none;
  border-color: #007bff;
  box-shadow: 0 0 5px rgba(0, 123, 255, 0.5);
}

ul {
  list-style-type: none;
  padding: 0;
  margin: 0;
}

li {
  padding: 10px;
  margin-bottom: 5px;
  background-color: white;
  border-left: 4px solid #007bff;
  border-radius: 4px;
}

li:hover {
  background-color: #f0f0f0;
  transition: background-color 0.2s ease;
}

p {
  color: #666;
  text-align: center;
  font-style: italic;
  margin-top: 15px;
}
```

**Explicación de los estilos:**
- `.contador`: Contenedor principal con un fondo gris y sombra
- `input`: Campo de búsqueda con bordes redondeados
- `input:focus`: Estilos cuando el input está seleccionado (azul oscuro)
- `ul` y `li`: Lista sin viñetas, con un borde azul a la izquierda
- `li:hover`: Cambio visual suave al pasar el ratón
- `p`: Mensaje de "no encontrados" en gris cursiva

---

## 4. Flujo Completo de Ejecución

Veamos paso a paso cómo funciona el componente cuando un usuario interactúa con él:

### Escenario: El usuario busca "Mar"

```
┌─────────────────────────────────────────────────────────────┐
│ 1. El usuario ve el input vacío y la lista completa:        │
│    - Isi, Pepe, Juan, Ana, Maria, Pablo, Sofia, Luis, ...  │
└─────────────────────────────────────────────────────────────┘
                           ↓
┌─────────────────────────────────────────────────────────────┐
│ 2. El usuario escribe "M" en el input                        │
└─────────────────────────────────────────────────────────────┘
                           ↓
┌─────────────────────────────────────────────────────────────┐
│ 3. [(ngModel)]="filtro" actualiza:                          │
│    this.filtro = "M"                                        │
└─────────────────────────────────────────────────────────────┘
                           ↓
┌─────────────────────────────────────────────────────────────┐
│ 4. Angular detecta el cambio y ejecuta elementosFiltrados() │
└─────────────────────────────────────────────────────────────┘
                           ↓
┌─────────────────────────────────────────────────────────────┐
│ 5. El getter filtra el array:                               │
│    - 'Maria'.toLowerCase().includes('m')  → true ✓          │
│    - 'Marta'.toLowerCase().includes('m')  → true ✓          │
│    - Otros nombres no contienen 'm'       → false           │
│    Resultado: ['Maria', 'Marta']                            │
└─────────────────────────────────────────────────────────────┘
                           ↓
┌─────────────────────────────────────────────────────────────┐
│ 6. El HTML se actualiza automáticamente:                    │
│    <li>Maria</li>                                           │
│    <li>Marta</li>                                           │
└─────────────────────────────────────────────────────────────┘
                           ↓
┌─────────────────────────────────────────────────────────────┐
│ 7. El usuario continúa escribiendo "Mar"                    │
│    - this.filtro = "Mar"                                    │
│    - elementosFiltrados() se ejecuta nuevamente             │
│    - Resultado: ['Maria', 'Marta']                          │
│    - La lista sigue igual                                   │
└─────────────────────────────────────────────────────────────┘
```

---

## 5. Conceptos Clave Aprendidos

### 5.1 - Two-Way Binding (Two-Way Data Binding)
```typescript
[(ngModel)]="filtro"
```
Permite que los datos fluyan en **ambas direcciones**:
- **Del HTML al TypeScript:** Cuando escribes, actualiza `filtro`
- **Del TypeScript al HTML:** Cuando `filtro` cambia, actualiza el input

### 5.2 - Getters Reactivos
```typescript
get elementosFiltrados(): string[] {
  // Se ejecuta automáticamente cuando algo cambia
}
```
Los getters son útiles para **lógica que debe actualizarse automáticamente** cuando sus dependencias cambian.

### 5.3 - Método `filter()`
```typescript
this.elementos.filter((elemento) => elemento.toLowerCase().includes(this.filtro.toLowerCase()))
```
El método `filter()` crea un nuevo array con solo los elementos que cumplen la condición.

### 5.4 - Directiva `*ngFor`
```html
<li *ngFor="let producto of elementosFiltrados">{{ item }}</li>
```
Itera dinámicamente sobre un array y renderiza HTML para cada elemento.

### 5.5 - Directiva `*ngIf`
```html
<p *ngIf="elementosFiltrados.length === 0">No se encontraron jugadores.</p>
```
Renderiza HTML condicionalmente basado en una expresión booleana.

---

## 6. Casos de Uso y Ejemplos

### Caso 1: Búsqueda vacía
```
Búsqueda: "" (vacío)
Resultado: Se muestran todos los elementos
```

### Caso 2: Búsqueda con una letra
```
Búsqueda: "a"
Resultado: Ana, Maria, Pablo, Marta, Carlos
```

### Caso 3: Búsqueda con múltiples letras
```
Búsqueda: "ar"
Resultado: Carlos, Marta, Pablo
```

### Caso 4: Búsqueda sin resultados
```
Búsqueda: "xyz"
Resultado: Mensaje "No se encontraron jugadores."
```

### Caso 5: Búsqueda con mayúsculas
```
Búsqueda: "ISI"
Resultado: Isi (funciona porque usamos .toLowerCase())
```

---

## 7. Resumen Final

El componente `ej3` demuestra:

✅ **Two-way binding** con `[(ngModel)]`
✅ **Renderizado condicional** con `*ngIf`
✅ **Iteración dinámica** con `*ngFor`
✅ **Lógica reactiva** con getters
✅ **Búsqueda insensible a mayúsculas** con `toLowerCase()`
✅ **Métodos de array** como `filter()`
✅ **Importación de módulos necesarios** (FormsModule, CommonModule)

Este es un componente fundamental que enseña conceptos esenciales de Angular como la reactividad y el data binding bidireccional.

---

**📌 Nota:** Recuerda que este componente es un excelente punto de partida para crear funcionalidades más complejas como filtrado avanzado, paginación o búsqueda en tiempo real de APIs externas.
