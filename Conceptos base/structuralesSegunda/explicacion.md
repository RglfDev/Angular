# Explicación del proyecto

Este ejercicio muestra un carrito de compra simple en Angular. Usa un componente padre para gestionar una lista de productos y un componente hijo que calcula el total con el ciclo de vida `DoCheck` y `IterableDiffers`. En la interfaz se ven un título, tres botones (Agregar, Eliminar, Ordenar), la lista de productos y el total.

## Código completo de archivos

### [src/app/app.ts](src/app/app.ts)

```ts
import { CommonModule } from '@angular/common';
import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CarritoComponent } from '../carrito.component/carrito.component';

@Component({
  selector: 'app-root',
  imports: [CommonModule, FormsModule, CarritoComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('structuralesSegunda');

  carrito = [
    { nombre: 'Producto 1', precio: 10 },
    { nombre: 'Producto 2', precio: 20 },
    { nombre: 'Producto 3', precio: 30 },
  ]

  agregar(){
    this.carrito.push({
      nombre: 'Corner Flag',
      precio: 32
    });
  }

  eliminar(){
    this.carrito.splice(0,1);
  }

  ordenar(){
    this.carrito.sort((a,b) => a.precio - b.precio);
  }


}
```

### [src/app/app.html](src/app/app.html)

```html
<h1>MINI TIENDA</h1>

<button (click)="agregar()">Agregar</button>
<button (click)="eliminar()">Eliminar</button>
<button (click)="ordenar()">Ordenar</button>

<app-carrito [productos]="carrito"></app-carrito>
```

### [src/carrito.component/carrito.component.ts](src/carrito.component/carrito.component.ts)

```ts
import { CommonModule } from '@angular/common';
import { Component, DoCheck, Input, IterableDiffers } from '@angular/core';

@Component({
  selector: 'app-carrito',
  imports: [CommonModule],
  templateUrl: './carrito.component.html',
  styleUrl: './carrito.component.css',
})
export class CarritoComponent implements DoCheck {

  @Input()
  productos!:any[];

  total : number = 0;

  private differ : any;

  constructor ( private differs : IterableDiffers){
    this.differ = this.differs.find([]).create();
  }

  ngDoCheck(){
    if(!this.productos){
      return;
    }
    const cambios = this.differ.diff(this.productos);
    if(cambios){
      console.log("cambios en el carrito");
      this.calcularTotal();
    }
  }

  private calcularTotal(){
    this.total = this.productos.reduce((sum,p) => sum + p.precio,0);
  }

}
```

### [src/carrito.component/carrito.component.html](src/carrito.component/carrito.component.html)

```html
<h2> Carrito de compra</h2>

<ul>
    <li *ngFor="let p of productos">{{ p.nombre }} - {{ p.precio }}</li>

</ul>

<p><strong>Total: </strong>{{ total }}</p>
```

## Explicación paso a paso (siguiendo el orden de pasos.md)

### Archivo [src/carrito.component/carrito.component.ts](src/carrito.component/carrito.component.ts)

Código completo del archivo:

```ts
import { CommonModule } from '@angular/common';
import { Component, DoCheck, Input, IterableDiffers } from '@angular/core';

@Component({
  selector: 'app-carrito',
  imports: [CommonModule],
  templateUrl: './carrito.component.html',
  styleUrl: './carrito.component.css',
})
export class CarritoComponent implements DoCheck {

  @Input()
  productos!:any[];

  total : number = 0;

  private differ : any;

  constructor ( private differs : IterableDiffers){
    this.differ = this.differs.find([]).create();
  }

  ngDoCheck(){
    if(!this.productos){
      return;
    }
    const cambios = this.differ.diff(this.productos);
    if(cambios){
      console.log("cambios en el carrito");
      this.calcularTotal();
    }
  }

  private calcularTotal(){
    this.total = this.productos.reduce((sum,p) => sum + p.precio,0);
  }

}
```

#### Bloque de la implementación de DoCheck

```ts
import { Component, DoCheck, Input, IterableDiffers } from '@angular/core';

export class CarritoComponent implements DoCheck {
```

- `import { Component, DoCheck, Input, IterableDiffers } from '@angular/core';` importa las herramientas de Angular que se van a usar.
- `DoCheck` es el ciclo de vida que permite reaccionar a cambios manualmente.
- `export class CarritoComponent implements DoCheck {` crea el componente e indica que usará `DoCheck`.

#### Bloque del input de productos y el total

```ts
  @Input()
  productos!:any[];

  total : number = 0;
```

- `@Input()` marca una propiedad que recibirá datos del componente padre.
- `productos!: any[];` define la lista de productos que llega desde fuera.
- `total : number = 0;` crea el total inicial en cero.

#### Bloque del detector de cambios (IterableDiffers)

```ts
  private differ : any;

  constructor ( private differs : IterableDiffers){
    this.differ = this.differs.find([]).create();
  }
```

- `private differ : any;` declara un detector de cambios interno.
- `constructor ( private differs : IterableDiffers){` inyecta el servicio `IterableDiffers`.
- `this.differ = this.differs.find([]).create();` crea el detector con una colección base vacía.

#### Bloque del ngDoCheck y la detección de cambios

```ts
  ngDoCheck(){
    if(!this.productos){
      return;
    }
    const cambios = this.differ.diff(this.productos);
    if(cambios){
      console.log("cambios en el carrito");
      this.calcularTotal();
    }
  }
```

- `ngDoCheck(){` define el método que se ejecuta en cada ciclo de detección.
- `if(!this.productos){ return; }` corta si no hay productos todavía.
- `const cambios = this.differ.diff(this.productos);` calcula si hubo cambios en la lista.
- `if(cambios){` entra solo si se detectaron cambios.
- `console.log("cambios en el carrito");` muestra un mensaje en consola.
- `this.calcularTotal();` recalcula el total cuando hay cambios.

#### Bloque de la función calcularTotal

```ts
  private calcularTotal(){
    this.total = this.productos.reduce((sum,p) => sum + p.precio,0);
  }
```

- `private calcularTotal(){` define un método interno.
- `this.total = this.productos.reduce((sum,p) => sum + p.precio,0);` suma todos los precios y guarda el total.

### Archivo [src/carrito.component/carrito.component.html](src/carrito.component/carrito.component.html)

Código completo del archivo:

```html
<h2> Carrito de compra</h2>

<ul>
    <li *ngFor="let p of productos">{{ p.nombre }} - {{ p.precio }}</li>

</ul>

<p><strong>Total: </strong>{{ total }}</p>
```

#### Bloque del título del carrito

```html
<h2> Carrito de compra</h2>
```

- `<h2>` muestra el título del carrito en la interfaz.

#### Bloque de la lista con `ngFor`

```html
<ul>
    <li *ngFor="let p of productos">{{ p.nombre }} - {{ p.precio }}</li>

</ul>
```

- `<ul>` inicia una lista.
- `*ngFor="let p of productos"` recorre la lista de productos.
- `{{ p.nombre }} - {{ p.precio }}` imprime el nombre y el precio.
- `</ul>` cierra la lista.

#### Bloque del total

```html
<p><strong>Total: </strong>{{ total }}</p>
```

- `<p>` crea un párrafo con el total.
- `{{ total }}` muestra la suma calculada.

### Archivo [src/app/app.ts](src/app/app.ts)

Código completo del archivo:

```ts
import { CommonModule } from '@angular/common';
import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CarritoComponent } from '../carrito.component/carrito.component';

@Component({
  selector: 'app-root',
  imports: [CommonModule, FormsModule, CarritoComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('structuralesSegunda');

  carrito = [
    { nombre: 'Producto 1', precio: 10 },
    { nombre: 'Producto 2', precio: 20 },
    { nombre: 'Producto 3', precio: 30 },
  ]

  agregar(){
    this.carrito.push({
      nombre: 'Corner Flag',
      precio: 32
    });
  }

  eliminar(){
    this.carrito.splice(0,1);
  }

  ordenar(){
    this.carrito.sort((a,b) => a.precio - b.precio);
  }


}
```

#### Bloque de la importación del componente hijo

```ts
import { CarritoComponent } from '../carrito.component/carrito.component';
```

- `import { CarritoComponent ... }` permite usar el componente hijo en el padre.

#### Bloque de la lista de productos

```ts
  carrito = [
    { nombre: 'Producto 1', precio: 10 },
    { nombre: 'Producto 2', precio: 20 },
    { nombre: 'Producto 3', precio: 30 },
  ]
```

- `carrito = [` define la lista inicial de productos.
- Cada objeto tiene `nombre` y `precio`.

#### Bloque de la función agregar

```ts
  agregar(){
    this.carrito.push({
      nombre: 'Corner Flag',
      precio: 32
    });
  }
```

- `agregar(){` define la acción para añadir un producto.
- `this.carrito.push(...)` agrega un nuevo objeto al arreglo.

#### Bloque de la función eliminar

```ts
  eliminar(){
    this.carrito.splice(0,1);
  }
```

- `eliminar(){` define la acción para quitar un producto.
- `this.carrito.splice(0,1);` borra el primer elemento del arreglo.

#### Bloque de la función ordenar

```ts
  ordenar(){
    this.carrito.sort((a,b) => a.precio - b.precio);
  }
```

- `ordenar(){` define la acción para ordenar.
- `sort((a,b) => a.precio - b.precio)` ordena por precio ascendente.

### Archivo [src/app/app.html](src/app/app.html)

Código completo del archivo:

```html
<h1>MINI TIENDA</h1>

<button (click)="agregar()">Agregar</button>
<button (click)="eliminar()">Eliminar</button>
<button (click)="ordenar()">Ordenar</button>

<app-carrito [productos]="carrito"></app-carrito>
```

#### Bloque del título principal

```html
<h1>MINI TIENDA</h1>
```

- `<h1>` muestra el título principal en pantalla.

#### Bloque de los botones del CRUD

```html
<button (click)="agregar()">Agregar</button>
<button (click)="eliminar()">Eliminar</button>
<button (click)="ordenar()">Ordenar</button>
```

- Cada `<button>` llama a una función del componente padre.
- `(click)="agregar()"` añade un producto.
- `(click)="eliminar()"` elimina un producto.
- `(click)="ordenar()"` ordena la lista.

#### Bloque de la inserción del componente carrito

```html
<app-carrito [productos]="carrito"></app-carrito>
```

- `<app-carrito>` renderiza el componente hijo.
- `[productos]="carrito"` pasa la lista al `@Input` del hijo.
- Esto es imprescindible para que el hijo reciba sus datos.
