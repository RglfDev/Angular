# Directiva Buscador - Tutorial Paso a Paso

## ¿Para qué sirve este proyecto?

Este proyecto tiene como objetivo crear una **directiva estructural personalizada** en Angular que permita filtrar una lista de usuarios en tiempo real según lo que escriba el usuario en un campo de búsqueda. Es similar a cómo funciona `*ngFor`, pero con la capacidad adicional de filtrar elementos dinámicamente.

---

## Código Completo de los Archivos

### 📄 filtrar-lista.ts
```typescript
import { Directive, Input, OnChanges, SimpleChanges, TemplateRef, ViewContainerRef } from '@angular/core';

@Directive({
  selector: '[appFiltrarLista]',
})
export class FiltrarListaDirective implements OnChanges {

  @Input('appFiltrarListaOf') items: any[] = [];
  @Input('appFiltrarListaTexto') texto: string = '';

  constructor(
    private template: TemplateRef<any>,
    private container: ViewContainerRef
  ) { }

  ngOnChanges(changes:SimpleChanges): void {
    this.render();
  }

  private render(){
    this.container.clear();
    const itemsFiltrados = this.items.filter(item => item.toString().toLowerCase().includes(this.texto.toLowerCase()));

    itemsFiltrados.forEach(item => {
      this.container.createEmbeddedView(this.template, { $implicit: item });
    })
  }
}
```

### 📄 app.ts
```typescript
import { CommonModule } from '@angular/common';
import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { FiltrarListaDirective } from '../directives/filtrar-lista';

@Component({
  selector: 'app-root',
  imports: [FormsModule, CommonModule, FiltrarListaDirective],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  buscar = '';
  usuarios = [
    'Pedro',
    'María',
    'Juan',
    'Ana',
    'Luis',
    'Sofía',
    'Carlos',
    'Lucía',
    'Miguel',
    'Isabella'
  ]
}
```

### 📄 app.html
```html
<h2>Pane de Gestion de Usuarios</h2>

<input type="text"
[(ngModel)]="buscar"
placeholder="Buscar usuario por nombre"
/>

<hr>
<ul>
  <li *appFiltrarLista="let user of usuarios; texto: buscar">{{ user }}</li>
</ul>

<p>Aqui buscamos para el criterio de busqueda "{{buscar}}"</p>
```

---

## Paso a Paso: Creación del Proyecto

### 📝 Paso 1: Crear la Directiva

Primero creamos la directiva `filtrar-lista.ts`. Esta directiva se encargará de filtrar una lista de elementos según un criterio específico.

**Código inicial (filtrar-lista.ts):**

```typescript
import { Directive } from '@angular/core';

@Directive({
  selector: '[appFiltrarLista]',
})
export class FiltrarListaDirective {
}
```

**¿Qué hace esto?**
- `@Directive`: Es un decorador que le dice a Angular que esta clase es una directiva.
- `selector`: Define cómo vamos a usar la directiva en el HTML (con `*appFiltrarLista`).

---

### 📝 Paso 2: Implementar OnChanges y el Constructor

Una vez creada la estructura básica, implementamos el ciclo de vida `OnChanges` y creamos el constructor con los elementos necesarios:

**Código completo hasta este paso (filtrar-lista.ts):**

```typescript
import { Directive, Input, OnChanges, SimpleChanges, TemplateRef, ViewContainerRef } from '@angular/core';

@Directive({
  selector: '[appFiltrarLista]',
})
export class FiltrarListaDirective implements OnChanges {

  constructor(
    private template: TemplateRef<any>,
    private container: ViewContainerRef
  ) { }

  ngOnChanges(changes:SimpleChanges): void {
    // Aquí detectamos cambios
  }
}
```

**¿Qué hace esto?**
- `OnChanges`: Nos permite detectar cuando cambian los valores de entrada de la directiva.
- `TemplateRef`: Es una referencia al template HTML que queremos repetir (en este caso, el `<li>`).
- `ViewContainerRef`: Es el contenedor donde vamos a insertar dinámicamente los elementos filtrados.

---

### 📝 Paso 3: Crear los Inputs

Necesitamos dos propiedades de entrada para que la directiva reciba datos desde el componente:

**Código completo hasta este paso (filtrar-lista.ts):**

```typescript
import { Directive, Input, OnChanges, SimpleChanges, TemplateRef, ViewContainerRef } from '@angular/core';

@Directive({
  selector: '[appFiltrarLista]',
})
export class FiltrarListaDirective implements OnChanges {

  @Input('appFiltrarListaOf') items: any[] = [];
  @Input('appFiltrarListaTexto') texto: string = '';

  constructor(
    private template: TemplateRef<any>,
    private container: ViewContainerRef
  ) { }

  ngOnChanges(changes:SimpleChanges): void {
    // Aquí detectamos cambios
  }
}
```

**¿Qué hace esto?**
**Código completo hasta este paso (filtrar-lista.ts):**

```typescript
import { Directive, Input, OnChanges, SimpleChanges, TemplateRef, ViewContainerRef } from '@angular/core';

@Directive({
  selector: '[appFiltrarLista]',
})
export class FiltrarListaDirective implements OnChanges {

  @Input('appFiltrarListaOf') items: any[] = [];
  @Input('appFiltrarListaTexto') texto: string = '';

  constructor(
    private template: TemplateRef<any>,
    private container: ViewContainerRef
  ) { }

  ngOnChanges(changes:SimpleChanges): void {
    this.render();
  }

  private render(){
    this.container.clear();
    const itemsFiltrados = this.items.filter(item => 
      item.toString().toLowerCase().includes(this.texto.toLowerCase())
    );

    itemsFiltrados.forEach(item => {
      this.container.createEmbeddedView(this.template, { $implicit: item });
    })
  }
-

### 📝 Paso 4: Crear el Método Render

Este es el método que se encarga de:
1. Limpiar el contenedor
2. Filtrar la lista según el criterio
3. Pintar solo los elementos que cumplen el criterio

```typescript
private render(){
    this.container.clear();
    const itemsFiltrados = this.items.filter(item => 
      item.toString().toLowerCase().includes(this.texto.toLowerCase())
    );

    itemsFiltrados.forEach(item => {
      this.container.createEmbeddedView(this.template, { $implicit: item });
    })
  }
```

**¿Qué hace esto paso por paso?**

1. **`this.container.clear()`**: Borra todos los elementos que había pintados anteriormente.

2. **Filtrar la lista**:
   ```typescript
   const itemsFiltrados = this.items.filter(item => 
     item.toString().toLowerCase().includes(this.texto.toLowerCase())
   );
**Código completo de la directiva (filtrar-lista.ts):**

```typescript
import { Directive, Input, OnChanges, SimpleChanges, TemplateRef, ViewContainerRef } from '@angular/core';

@Directive({
  selector: '[appFiltrarLista]',
})
export class FiltrarListaDirective implements OnChanges {

  @Input('appFiltrarListaOf') items: any[] = [];
  @Input('appFiltrarListaTexto') texto: string = '';

  constructor(
    private template: TemplateRef<any>,
    private container: ViewContainerRef
  ) { }
**Código completo del componente (app.ts):**

```typescript
import { CommonModule } from '@angular/common';
import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { FiltrarListaDirective } from '../directives/filtrar-lista';

@Component({
  selector: 'app-root',
  imports: [FormsModule, CommonModule, FiltrarListaDirective],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  buscar = '';
  usuarios = [
    'Pedro',
    'María',
    'Juan',
    'Ana',
    'Luis',
    'Sofía',
    'Carlos',
    'Lucía',
    'Miguel',
    'Isabella'
  ]
}
```

**¿Qué hace esto?**
- `buscar`: Variable que almacena lo que el usuario escribe en el input.
- `usuarios`: Array con los nombres que queremos filtrar.

**Importante**: Fíjate en la sección `imports`:
```typescript
imports: [FormsModule, CommonModule, FiltrarListaDirective]
```
Aquí importamos:
- `FormsModule`: Para usar `[(ngModel)]` en el template.
- `CommonModule`: Para directivas como `*ngIf`.
- `FiltrarListaDirective`: Nuestra directiva personalizada.Qué es `$implicit`?**
Es una forma de pasar datos al template. Cuando usamos `let user` en el HTML, Angular automáticamente toma el valor de `$implicit` y lo asigna a `user`.

---

### 📝 Paso 5: Llamar a Render cuando Cambien los Datos

Necesitamos actualizar la vista cada vez que cambie el criterio de búsqueda o la lista de items:

```typescript
ngOnChanges(changes:SimpleChanges): void {
    this.render();
}
**Código completo del template (app.html):**

```html
<h2>Pane de Gestion de Usuarios</h2>

<input type="text"
[(ngModel)]="buscar"
placeholder="Buscar usuario por nombre"
/>

<hr>
<ul>
  <li *appFiltrarLista="let user of usuarios; texto: buscar">{{ user }}</li>
</ul>

<p>Aqui buscamos para el criterio de busqueda "{{buscar}}"</p>
```

**¿Qué hace esto?**

#### El Input de Búsqueda:
```html
<input type="text"
[(ngModel)]="buscar"
placeholder="Buscar usuario por nombre"
/>
```
- `[(ngModel)]="buscar"`: Vincula el valor del input con la variable `buscar` del componente.
- Cada vez que escribas algo, automáticamente se actualiza la variable `buscar`.

#### La Lista con la Directiva:
```html
<ul>
  <li *appFiltrarLista="let user of usuarios; texto: buscar">{{ user }}</li>
</ul>
```
- `*appFiltrarLista`: Usamos nuestra directiva personalizada (el `*` indica que es una directiva estructural).
- `let user of usuarios`: Iteramos sobre la lista de usuarios (similar a `*ngFor`).
- `texto: buscar`: Pasamos el criterio de búsqueda a la directiva.
- `{{ user }}`: Mostramos el nombre del usuario.

**El resultado**: Solo se mostrarán los usuarios que contengan el texto que escribiste en el input.

#### Mensaje informativo:
```html
<p>Aqui buscamos para el criterio de busqueda "{{buscar}}"</p>
```**¿Qué hace esto?**
- `buscar`: Variable que almacena lo que el usuario escribe en el input.
- `usuarios`: Array con los nombres que queremos filtrar.

**Importante**: No olvides importar la directiva en el componente:
```typescript
imports: [FormsModule, CommonModule, FiltrarListaDirective]
```

---

### 📝 Paso 7: Crear la Vista HTML (app.html)

Ahora vamos a usar la directiva en el HTML:

#### El Input de Búsqueda:
```html
<input type="text"
[(ngModel)]="buscar"
placeholder="Buscar usuario por nombre"
/>
```

**¿Qué hace esto?**
- `[(ngModel)]="buscar"`: Vincula el valor del input con la variable `buscar` del componente.
- Cada vez que escribas algo, automáticamente se actualiza la variable `buscar`.

#### La Lista con la Directiva:
```html
<ul>
  <li *appFiltrarLista="let user of usuarios; texto: buscar">{{ user }}</li>
</ul>
```

**¿Qué hace esto?**
- `*appFiltrarLista`: Usamos nuestra directiva personalizada (el `*` indica que es una directiva estructural).
- `let user of usuarios`: Iteramos sobre la lista de usuarios (similar a `*ngFor`).
- `texto: buscar`: Pasamos el criterio de búsqueda a la directiva.
- `{{ user }}`: Mostramos el nombre del usuario.

**El resultado**: Solo se mostrarán los usuarios que contengan el texto que escribiste en el input.

#### Mensaje informativo:
```html
<p>Aqui buscamos para el criterio de busqueda "{{buscar}}"</p>
```

Esto simplemente muestra el texto actual de búsqueda.

---

## 🎯 Resumen del Flujo Completo

1. El usuario escribe en el input → se actualiza la variable `buscar`
2. La directiva detecta el cambio (gracias a `OnChanges`)
3. Se ejecuta el método `render()`
4. Se limpian los elementos anteriores
5. Se filtran los usuarios según el texto buscado
6. Se pintan solo los usuarios que coinciden con la búsqueda

**¡Y listo!** Tienes una directiva personalizada que filtra listas en tiempo real. 🚀
