# Explicación del componente Filtro de Tarjetas

Este componente muestra una lista de **tarjetas** (cards) que representan contenidos de distintas categorías (recetas, deporte, tecnología). El usuario puede seleccionar una categoría en un **selector** y el listado se filtra automáticamente para mostrar solo las tarjetas que pertenecen a esa categoría. Incluye un modo "Todas" para ver el listado completo.

---

## 1) Código completo de filtro-categorias.ts

```ts
import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-filtro-categorias',
  imports: [CommonModule,FormsModule],
  templateUrl: './filtro-categorias.html',
  styleUrl: './filtro-categorias.css',
})
export class FiltroCategorias {
  
    tarjetas = [
    {titulo:'Tortilla', descripcion:'Como hacer una tortilla de patata', categoria:'recetas'},
    {titulo:'Pasta Carbonara', descripcion:'Receta original italiana con huevo y guanciale', categoria:'recetas'},
    {titulo:'Rutina de Abdominales', descripcion:'Ejercicios para fortalecer el core en 15 minutos', categoria:'deporte'},
    {titulo:'Tarta de Queso', descripcion:'Receta de tarta de queso al horno estilo La Viña', categoria:'recetas'},
    {titulo:'Plan de Running', descripcion:'Entrenamiento para correr tus primeros 5km', categoria:'deporte'},
    {titulo:'Gazpacho Andaluz', descripcion:'Sopa fría de tomate, pepino y pimiento', categoria:'recetas'},
    {titulo:'Introducción a Angular', descripcion:'Aprende los conceptos básicos de componentes y rutas', categoria:'tecnología'},
    {titulo:'Configuración de VS Code', descripcion:'Los mejores plugins para programar en TypeScript', categoria:'tecnología'}
  
  ]

  categoriasUnicas = ['Todas', ...new Set(this.tarjetas.map(t => t.categoria))];
  
  categoriaSeleccionada: string = 'Todas';

  filtrado(): any[] {
    if (this.categoriaSeleccionada === 'Todas') {
      return this.tarjetas;
    }
    return this.tarjetas.filter(c => c.categoria === this.categoriaSeleccionada);
  }

}
```

---

## 2) Explicación del archivo filtro-categorias.ts

### 2.1 Importaciones

```ts
import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
```

**Qué hace y por qué:**
- `Component`: permite declarar un componente de Angular.
- `CommonModule`: proporciona directivas como `*ngFor`.
- `FormsModule`: habilita `ngModel` para enlazar el selector con el componente.

---

### 2.2 Decorador del componente

```ts
@Component({
  selector: 'app-filtro-categorias',
  imports: [CommonModule,FormsModule],
  templateUrl: './filtro-categorias.html',
  styleUrl: './filtro-categorias.css',
})
```

**Qué hace y por qué:**
- `selector`: etiqueta HTML para usar el componente.
- `imports`: módulos necesarios.
- `templateUrl`: archivo HTML del componente.
- `styleUrl`: CSS del componente.

---

### 2.3 Lista de tarjetas: `tarjetas`

```ts
tarjetas = [
  {titulo:'Tortilla', descripcion:'Como hacer una tortilla de patata', categoria:'recetas'},
  {titulo:'Pasta Carbonara', descripcion:'Receta original italiana con huevo y guanciale', categoria:'recetas'},
  {titulo:'Rutina de Abdominales', descripcion:'Ejercicios para fortalecer el core en 15 minutos', categoria:'deporte'},
  {titulo:'Tarta de Queso', descripcion:'Receta de tarta de queso al horno estilo La Viña', categoria:'recetas'},
  {titulo:'Plan de Running', descripcion:'Entrenamiento para correr tus primeros 5km', categoria:'deporte'},
  {titulo:'Gazpacho Andaluz', descripcion:'Sopa fría de tomate, pepino y pimiento', categoria:'recetas'},
  {titulo:'Introducción a Angular', descripcion:'Aprende los conceptos básicos de componentes y rutas', categoria:'tecnología'},
  {titulo:'Configuración de VS Code', descripcion:'Los mejores plugins para programar en TypeScript', categoria:'tecnología'}
]
```

**Qué hace:**
- Define los datos de las tarjetas.
- Cada tarjeta contiene `titulo`, `descripcion` y `categoria`.

**Por qué:**
- Tener los datos en un array hace fácil listarlos con `*ngFor` y filtrarlos.

---

### 2.4 Categorías únicas: `categoriasUnicas`

```ts
categoriasUnicas = ['Todas', ...new Set(this.tarjetas.map(t => t.categoria))];
```

**Qué hace:**
- Extrae las categorías únicas desde las tarjetas.
- Añade una opción especial llamada `Todas` al principio.

**Explicación paso a paso:**

1) Extraer categorías
```ts
this.tarjetas.map(t => t.categoria)
```
- Resultado: `['recetas', 'recetas', 'deporte', ...]`

2) Eliminar duplicados
```ts
new Set([...])
```
- Un `Set` solo guarda valores únicos.
- Resultado: `{'recetas', 'deporte', 'tecnología'}`

3) Convertir a array y añadir `Todas`
```ts
['Todas', ...new Set(...)]
```
- Resultado final: `['Todas', 'recetas', 'deporte', 'tecnología']`

**Por qué:**
- Así el selector no repite categorías.
- La opción `Todas` permite ver todo sin filtrar.

---

### 2.5 Categoría seleccionada: `categoriaSeleccionada`

```ts
categoriaSeleccionada: string = 'Todas';
```

**Qué hace:**
- Guarda la categoría seleccionada en el selector.
- Se inicializa en `Todas`.

**Por qué:**
- Controla qué tarjetas se muestran.
- Se enlaza con el selector en el HTML.

---

### 2.6 Función `filtrado()`

```ts
filtrado(): any[] {
  if (this.categoriaSeleccionada === 'Todas') {
    return this.tarjetas;
  }
  return this.tarjetas.filter(c => c.categoria === this.categoriaSeleccionada);
}
```

**Qué hace:**
- Si la categoría es `Todas`, devuelve todas las tarjetas.
- Si no, filtra el array por la categoría seleccionada.

**Ejemplo:**
- `categoriaSeleccionada = 'deporte'` → devuelve solo tarjetas de deporte.
- `categoriaSeleccionada = 'recetas'` → devuelve solo recetas.

**Por qué:**
- Es la lógica principal del filtro.
- Se ejecuta automáticamente cuando cambia la selección.

---

## 3) Código completo de filtro-categorias.html

```html
<div class="container mt-4">
    <h1 class="mb-4">Filtrado de tarjetas por categoría</h1>

    <div class="mb-4">
        <label class="form-label">Filtrar por:</label>
        <select
          name="selectorCategoria"
          class="form-select"
          [(ngModel)]="categoriaSeleccionada">
            <option *ngFor="let cat of categoriasUnicas" [value]="cat">
                {{ cat }}
            </option>
        </select>
    </div>

    <div class="row">
        <div class="col-md-4 mb-3" *ngFor="let c of filtrado()">
            <div class="card h-100 shadow-sm">
                <div class="card-header bg-primary text-white">
                    {{ c.titulo }}
                </div>
                <div class="card-body">
                    <p class="card-text">{{ c.descripcion }}</p>
                </div>
                <div class="card-footer text-muted small">
                    Categoría: {{ c.categoria }}
                </div>
            </div>
        </div>
    </div>
</div>
```

---

## 4) Explicación del HTML (bloque por bloque)

### 4.1 Contenedor y título

```html
<div class="container mt-4">
  <h1 class="mb-4">Filtrado de tarjetas por categoría</h1>
```

**Qué hace:**
- Muestra el título del componente.
- Usa clases Bootstrap para espaciado y estilo.

---

### 4.2 Selector de categorías

```html
<label class="form-label">Filtrar por:</label>
<select
  name="selectorCategoria"
  class="form-select"
  [(ngModel)]="categoriaSeleccionada">
  <option *ngFor="let cat of categoriasUnicas" [value]="cat">
    {{ cat }}
  </option>
</select>
```

**Qué hace y por qué:**
- `name="selectorCategoria"`: identificador necesario para `ngModel`.
- `class="form-select"`: estilos de Bootstrap.
- `[(ngModel)]="categoriaSeleccionada"`: **enlace bidireccional** con la categoría seleccionada.
- `*ngFor`: crea una opción por cada categoría.
- `[value]="cat"`: asigna el valor real de la categoría.

**Resultado:**
- El selector se llena con: "Todas", "recetas", "deporte", "tecnología".

---

### 4.3 Listado de tarjetas filtradas

```html
<div class="row">
  <div class="col-md-4 mb-3" *ngFor="let c of filtrado()">
    <div class="card h-100 shadow-sm">
      <div class="card-header bg-primary text-white">
        {{ c.titulo }}
      </div>
      <div class="card-body">
        <p class="card-text">{{ c.descripcion }}</p>
      </div>
      <div class="card-footer text-muted small">
        Categoría: {{ c.categoria }}
      </div>
    </div>
  </div>
</div>
```

**Qué hace:**
- Recorre el array devuelto por `filtrado()`.
- Muestra una tarjeta por cada elemento.
- Cada tarjeta presenta su título, descripción y categoría.

**Por qué:**
- Así el listado se actualiza automáticamente cuando cambias de categoría.

---

## 5) Flujo de funcionamiento

```
1. El usuario abre el componente
2. El selector se llena con las categorías únicas
3. La categoría por defecto es "Todas"
4. Se muestran todas las tarjetas
5. El usuario elige "deporte"
6. categoriaSeleccionada cambia
7. filtrado() devuelve solo tarjetas de deporte
8. El HTML se actualiza automáticamente
```

---

## 6) Resumen clave

- `categoriasUnicas` genera dinámicamente las categorías.
- `[(ngModel)]` conecta el selector con `categoriaSeleccionada`.
- `filtrado()` decide qué tarjetas se muestran.
- `*ngFor` renderiza el listado según la categoría elegida.
