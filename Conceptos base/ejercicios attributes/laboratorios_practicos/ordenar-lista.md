# Ordenar lista (selección y arrastre visual)

## Descripción breve
Este ejercicio muestra una lista de frutas que cambia su estilo al pasar el mouse, al hacer clic y al simular arrastre. La directiva personalizada aplica los estilos interactivos y el componente principal guarda la lista de elementos seleccionados que se ven en la interfaz.

---

## Código completo

### app.ts
```ts
import { Component, signal } from '@angular/core';
import { ResaltarFilasDirective } from '../directives/resaltar-filas';
import { CommonModule } from '@angular/common';
import { BotonesPersonalizadosDirective } from '../directives/botones-personalizados';
import { Form } from 'react-router-dom';
import { ValidacionFormularioDirective } from '../directives/validacion-formulario';
import { FormsModule } from '@angular/forms';
import { TooltipAvanzadoDirective } from '../directives/tooltip';
import { OrdenarListaDirective } from '../directives/ordenar-lista';

@Component({
  selector: 'app-root',
  imports: [ResaltarFilasDirective,CommonModule,BotonesPersonalizadosDirective,
    ValidacionFormularioDirective, FormsModule, TooltipAvanzadoDirective, OrdenarListaDirective
  ],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('laboratorios_practicos');

//------------------------------------------------------
//1. Resaltar filas
personas = [
    { nombre: 'Juan', apellido: "Ramiro", edad: 25 },
    { nombre: 'María', apellido: "González", edad: 30 },
    { nombre: 'Pedro', apellido: "Martínez", edad: 28 },
    { nombre: 'Ana', apellido: "López", edad: 22 },
  ];

  onFilaSeleccionada(filas: string[]) {
    console.log('Filas seleccionadas:', filas);
  }

  //------------------------------------------------------
  //2. Botones personalizados
  onBotonClickeado(mensaje: string) {
    console.log(mensaje);
  }

  //------------------------------------------------------
  // 3. Validación de formulario
  nombre: string = '';
  errors: string[] = [];

  ejecutarValidacion(valor: string, dir: any) {
    this.errors = [];
    const esValido = dir.validar(valor);

    if (!esValido) {
      if (!valor) this.errors.push("No puede estar vacío");
      else if (valor.length < 5) this.errors.push("Debe tener al menos 5 caracteres");
    }
  }

//------------------------------------------------------
//4. Tooltip avanzado
  mensajeDinamico: string = '';

  

//------------------------------------------------------
//5. Ordenar lista
frutas = ['Manzana', 'Plátano', 'Kiwi', 'Fresa', 'Naranja'];
  
  listaSeleccionados: string[] = [];

  actualizarSeleccion(fruta: string) {
    if (this.listaSeleccionados.includes(fruta)) {
      this.listaSeleccionados = this.listaSeleccionados.filter(f => f !== fruta);
    } else {
      this.listaSeleccionados.push(fruta);
    }
  }
}
```

### app.html
```html
<!--Ejercicio 1 (Resaltar filas de una tabla)-->

<h1>Resaltar filas de una tabla</h1>
<div>
  <table class="table table-bordered">
    <thead>
      <tr>
        <th>Nombre</th>
        <th>Apellido</th>
        <th>Edad</th>
      </tr>
    </thead>
    <tbody>
      <tr *ngFor="let persona of personas">
  <td appResaltarFilas 
    [colorHover]="'lightblue'" 
    [colorSeleccionado]="'lightgreen'"
    (filasSeleccionadas)="onFilaSeleccionada($event)">{{persona.nombre}}</td>
  <td appResaltarFilas 
    [colorHover]="'lightblue'" 
    [colorSeleccionado]="'lightgreen'"
    (filasSeleccionadas)="onFilaSeleccionada($event)">{{persona.apellido}}</td>
  <td appResaltarFilas 
    [colorHover]="'lightblue'" 
    [colorSeleccionado]="'lightgreen'"
    (filasSeleccionadas)="onFilaSeleccionada($event)">{{persona.edad}}</td>
</tr>
    </tbody>
  </table>
</div>

<!--Ejercicio 2 (Botones personalizados)-->
<div class="mt-5">
  <h1>Botones personalizados</h1>
  <div>
    <button appBotonesPersonalizados
    (botonClickeado)="onBotonClickeado('Boton clickeado')">Botón 1</button>
  </div>
</div>

<!--Ejercicio 3 (Validacion de Formulario)-->
<div class="mb-3">
  <label class="form-label">Nombre</label>
  <input
    appValidacionFormulario
    #miValidacion="validacionDir" 
    type="text"
    name="nombre"
    class="form-control"
    [(ngModel)]="nombre">
</div>

<p *ngIf="errors.length > 0" class="text-danger">{{errors.join(', ')}}</p>

<button 
  type="button" 
  class="btn btn-primary" 
  (click)="ejecutarValidacion(nombre, miValidacion)">
  Enviar
</button>



<!--Ejercicio 4: Tooltip Dinamico-->
<div style="padding: 20px;">
  <h3>Prueba de Tooltip Dinámico</h3>

  <input type="text" [(ngModel)]="mensajeDinamico" placeholder="Cambia el tooltip...">

  <br><br>

  <button 
    [appTooltipAvanzado]="mensajeDinamico" 
    [colorFondo]="'blue'" 
    [colorTexto]="'white'"
    [tiempoAnimacion]="1000">
    Pasa el ratón
  </button>
</div>

<!--Ejercicio 5 (lista de elementos arrastrables)-->
<div class="container mt-4">
  <h2>Práctica 5: Selección y Arrastre Visual</h2>

  <div class="d-flex gap-4 mt-4"> 
    
    <div style="width: 250px;">
      <h4 class="h5">Lista de Frutas</h4>
      <div 
        *ngFor="let fruta of frutas" 
        appOrdenarLista
        [colorNormal]="'white'"
        [colorSeleccionado]="'red'" 
        [colorArrastre]="'lightblue'"
        (click)="actualizarSeleccion(fruta)"
        class="p-3 border mb-2 user-select-none">
        {{ fruta }}
      </div>
    </div>

    <div class="flex-grow-1 bg-light p-4 rounded shadow-sm border">
      <h4 class="h5">Elementos Seleccionados:</h4>
      <ul class="list-unstyled">
        <li *ngFor="let item of listaSeleccionados" class="py-1 border-bottom">
          {{ item }}
        </li>
      </ul>
      <p *ngIf="listaSeleccionados.length === 0" class="text-secondary small">
        No hay nada seleccionado aún.
      </p>
    </div>
    </div>

</div>
```

### ordenar-lista.ts
```ts
import { Directive, EventEmitter, HostBinding, HostListener, Input, Output } from '@angular/core';

 
@Directive({
  selector: '[appOrdenarLista]',
})
export class OrdenarListaDirective {
  @Input() colorNormal:string = "white";
  @Input() colorSeleccionado:string = "gray";
  @Input() colorArrastre:string = "ligthyellow";
 
  @Output() elementosSeleccionados = new EventEmitter<string[]>();
 
  @HostBinding('style.backgroundColor') bg!:string;
  @HostBinding('style.cursor') cursor!:string;
  @HostBinding('style.boxShadow') shadow!:string;
  @HostBinding('style.transition') transition = 'all 0.2s ease';
 
  private seleccionado: boolean = false;
 
  constructor() { }
 
  @HostListener("mouseenter")
  onMouseEnter():void{
    this.bg = this.colorSeleccionado;
    this.cursor = "pointer";
  }
 
  @HostListener("mouseleave")
  onMouseLeave():void{
    if(this.seleccionado){
      this.bg = this.colorSeleccionado;
    }else{
      this.bg = this.colorNormal;
    }
  }
 
  @HostListener("mousedown")
  onMouseDown():void{
    this.shadow = '0 8px 16px rgba(0,0,0,0.2)';
    this.bg = this.colorArrastre;
  }
 
  @HostListener("mouseup")
  onMouseUp():void{
    this.shadow = "";
    this.bg = this.seleccionado ? this.colorSeleccionado : this.colorNormal;
  }

  @HostListener("click")
  onClick():void{
    this.seleccionado=!this.seleccionado;
  }
 
 
 
 
 
}
```

---

## Pasos para construirlo

### 1) Crear la directiva de la lista

#### Bloque de la directiva OrdenarLista
```ts
import { Directive, EventEmitter, HostBinding, HostListener, Input, Output } from '@angular/core';

 
@Directive({
  selector: '[appOrdenarLista]',
})
export class OrdenarListaDirective {
  @Input() colorNormal:string = "white";
  @Input() colorSeleccionado:string = "gray";
  @Input() colorArrastre:string = "ligthyellow";
 
  @Output() elementosSeleccionados = new EventEmitter<string[]>();
 
  @HostBinding('style.backgroundColor') bg!:string;
  @HostBinding('style.cursor') cursor!:string;
  @HostBinding('style.boxShadow') shadow!:string;
  @HostBinding('style.transition') transition = 'all 0.2s ease';
 
  private seleccionado: boolean = false;
 
  constructor() { }
 
  @HostListener("mouseenter")
  onMouseEnter():void{
    this.bg = this.colorSeleccionado;
    this.cursor = "pointer";
  }
 
  @HostListener("mouseleave")
  onMouseLeave():void{
    if(this.seleccionado){
      this.bg = this.colorSeleccionado;
    }else{
      this.bg = this.colorNormal;
    }
  }
 
  @HostListener("mousedown")
  onMouseDown():void{
    this.shadow = '0 8px 16px rgba(0,0,0,0.2)';
    this.bg = this.colorArrastre;
  }
 
  @HostListener("mouseup")
  onMouseUp():void{
    this.shadow = "";
    this.bg = this.seleccionado ? this.colorSeleccionado : this.colorNormal;
  }

  @HostListener("click")
  onClick():void{
    this.seleccionado=!this.seleccionado;
  }
 
 
 
 
 
}
```
- Línea 1: Importa utilidades de directivas y eventos.
- Línea 4: Declara el selector de la directiva.
- Línea 6: Exporta la clase de la directiva.
- Línea 7: Define el color normal.
- Línea 8: Define el color seleccionado.
- Línea 9: Define el color de arrastre.
- Línea 11: Crea el evento `elementosSeleccionados`.
- Línea 13: Enlaza el color de fondo.
- Línea 14: Enlaza el cursor.
- Línea 15: Enlaza la sombra.
- Línea 16: Enlaza la transición.
- Línea 18: Declara la bandera `seleccionado`.
- Línea 20: Constructor vacío.
- Línea 22: Escucha `mouseenter`.
- Línea 23: Aplica el color seleccionado.
- Línea 24: Cambia el cursor.
- Línea 27: Escucha `mouseleave`.
- Línea 28: Si está seleccionado...
- Línea 29: Mantiene el color seleccionado.
- Línea 30: Si no está seleccionado...
- Línea 31: Vuelve al color normal.
- Línea 35: Escucha `mousedown`.
- Línea 36: Aplica sombra de arrastre.
- Línea 37: Aplica el color de arrastre.
- Línea 40: Escucha `mouseup`.
- Línea 41: Quita la sombra.
- Línea 42: Recupera el color según selección.
- Línea 45: Escucha `click`.
- Línea 46: Alterna el estado de selección.

### 2) Preparar los datos y el manejador en el componente

#### Bloque de la lógica del componente en app.ts
```ts
import { Component, signal } from '@angular/core';
import { ResaltarFilasDirective } from '../directives/resaltar-filas';
import { CommonModule } from '@angular/common';
import { BotonesPersonalizadosDirective } from '../directives/botones-personalizados';
import { Form } from 'react-router-dom';
import { ValidacionFormularioDirective } from '../directives/validacion-formulario';
import { FormsModule } from '@angular/forms';
import { TooltipAvanzadoDirective } from '../directives/tooltip';
import { OrdenarListaDirective } from '../directives/ordenar-lista';

@Component({
  selector: 'app-root',
  imports: [ResaltarFilasDirective,CommonModule,BotonesPersonalizadosDirective,
    ValidacionFormularioDirective, FormsModule, TooltipAvanzadoDirective, OrdenarListaDirective
  ],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('laboratorios_practicos');

//------------------------------------------------------
//1. Resaltar filas
personas = [
    { nombre: 'Juan', apellido: "Ramiro", edad: 25 },
    { nombre: 'María', apellido: "González", edad: 30 },
    { nombre: 'Pedro', apellido: "Martínez", edad: 28 },
    { nombre: 'Ana', apellido: "López", edad: 22 },
  ];

  onFilaSeleccionada(filas: string[]) {
    console.log('Filas seleccionadas:', filas);
  }

  //------------------------------------------------------
  //2. Botones personalizados
  onBotonClickeado(mensaje: string) {
    console.log(mensaje);
  }

  //------------------------------------------------------
  // 3. Validación de formulario
  nombre: string = '';
  errors: string[] = [];

  ejecutarValidacion(valor: string, dir: any) {
    this.errors = [];
    const esValido = dir.validar(valor);

    if (!esValido) {
      if (!valor) this.errors.push("No puede estar vacío");
      else if (valor.length < 5) this.errors.push("Debe tener al menos 5 caracteres");
    }
  }

//------------------------------------------------------
//4. Tooltip avanzado
  mensajeDinamico: string = '';

  

//------------------------------------------------------
//5. Ordenar lista
frutas = ['Manzana', 'Plátano', 'Kiwi', 'Fresa', 'Naranja'];
  
  listaSeleccionados: string[] = [];

  actualizarSeleccion(fruta: string) {
    if (this.listaSeleccionados.includes(fruta)) {
      this.listaSeleccionados = this.listaSeleccionados.filter(f => f !== fruta);
    } else {
      this.listaSeleccionados.push(fruta);
    }
  }
}
```
- Línea 1: Importa `Component` y `signal`.
- Línea 2: Importa la directiva `ResaltarFilasDirective`.
- Línea 3: Importa `CommonModule` para usar directivas comunes.
- Línea 4: Importa la directiva de botones personalizados.
- Línea 5: Importa `Form` (no se usa en este ejercicio).
- Línea 6: Importa la directiva de validación.
- Línea 7: Importa `FormsModule` para `ngModel`.
- Línea 8: Importa la directiva de tooltip.
- Línea 9: Importa la directiva de ordenar lista.
- Línea 11: Abre el decorador `@Component`.
- Línea 12: Define el selector del componente.
- Línea 13: Inicia la lista de `imports`.
- Línea 14: Continúa la lista de `imports` con más directivas.
- Línea 15: Cierra la lista de `imports`.
- Línea 16: Declara la plantilla externa.
- Línea 17: Declara el estilo externo.
- Línea 18: Cierra el decorador `@Component`.
- Línea 19: Declara la clase `App`.
- Línea 20: Crea el `signal` del título.
- Línea 22: Separador visual de secciones.
- Línea 23: Comentario del ejercicio 1.
- Línea 24: Declara el arreglo `personas`.
- Línea 25: Agrega la persona Juan.
- Línea 26: Agrega la persona María.
- Línea 27: Agrega la persona Pedro.
- Línea 28: Agrega la persona Ana.
- Línea 29: Cierra el arreglo.
- Línea 31: Declara el método `onFilaSeleccionada`.
- Línea 32: Muestra en consola las filas seleccionadas.
- Línea 33: Cierra el método.
- Línea 35: Separador visual de secciones.
- Línea 36: Comentario del ejercicio 2.
- Línea 37: Declara el método `onBotonClickeado`.
- Línea 38: Muestra el mensaje en consola.
- Línea 39: Cierra el método.
- Línea 41: Separador visual de secciones.
- Línea 42: Comentario del ejercicio 3.
- Línea 43: Declara la propiedad `nombre`.
- Línea 44: Declara el arreglo de errores.
- Línea 46: Declara el método `ejecutarValidacion`.
- Línea 47: Limpia el arreglo de errores.
- Línea 48: Ejecuta la validación de la directiva.
- Línea 50: Verifica si no es válido.
- Línea 51: Agrega error si está vacío.
- Línea 52: Agrega error si tiene menos de 5 caracteres.
- Línea 53: Cierra el `if`.
- Línea 54: Cierra el método.
- Línea 56: Separador visual de secciones.
- Línea 57: Comentario del ejercicio 4.
- Línea 58: Declara `mensajeDinamico`.
- Línea 62: Separador visual de secciones.
- Línea 63: Comentario del ejercicio 5.
- Línea 64: Declara el arreglo `frutas`.
- Línea 66: Declara `listaSeleccionados`.
- Línea 68: Declara el método `actualizarSeleccion`.
- Línea 69: Verifica si la fruta ya está seleccionada.
- Línea 70: Quita la fruta de la lista.
- Línea 71: Si no estaba seleccionada...
- Línea 72: Agrega la fruta a la lista.
- Línea 73: Cierra el `if`.
- Línea 74: Cierra el método.
- Línea 75: Cierra la clase.

### 3) Usar la directiva en la plantilla

#### Bloque de la plantilla principal en app.html
```html
<!--Ejercicio 1 (Resaltar filas de una tabla)-->

<h1>Resaltar filas de una tabla</h1>
<div>
  <table class="table table-bordered">
    <thead>
      <tr>
        <th>Nombre</th>
        <th>Apellido</th>
        <th>Edad</th>
      </tr>
    </thead>
    <tbody>
      <tr *ngFor="let persona of personas">
  <td appResaltarFilas 
    [colorHover]="'lightblue'" 
    [colorSeleccionado]="'lightgreen'"
    (filasSeleccionadas)="onFilaSeleccionada($event)">{{persona.nombre}}</td>
  <td appResaltarFilas 
    [colorHover]="'lightblue'" 
    [colorSeleccionado]="'lightgreen'"
    (filasSeleccionadas)="onFilaSeleccionada($event)">{{persona.apellido}}</td>
  <td appResaltarFilas 
    [colorHover]="'lightblue'" 
    [colorSeleccionado]="'lightgreen'"
    (filasSeleccionadas)="onFilaSeleccionada($event)">{{persona.edad}}</td>
</tr>
    </tbody>
  </table>
</div>

<!--Ejercicio 2 (Botones personalizados)-->
<div class="mt-5">
  <h1>Botones personalizados</h1>
  <div>
    <button appBotonesPersonalizados
    (botonClickeado)="onBotonClickeado('Boton clickeado')">Botón 1</button>
  </div>
</div>

<!--Ejercicio 3 (Validacion de Formulario)-->
<div class="mb-3">
  <label class="form-label">Nombre</label>
  <input
    appValidacionFormulario
    #miValidacion="validacionDir" 
    type="text"
    name="nombre"
    class="form-control"
    [(ngModel)]="nombre">
</div>

<p *ngIf="errors.length > 0" class="text-danger">{{errors.join(', ')}}</p>

<button 
  type="button" 
  class="btn btn-primary" 
  (click)="ejecutarValidacion(nombre, miValidacion)">
  Enviar
</button>



<!--Ejercicio 4: Tooltip Dinamico-->
<div style="padding: 20px;">
  <h3>Prueba de Tooltip Dinámico</h3>

  <input type="text" [(ngModel)]="mensajeDinamico" placeholder="Cambia el tooltip...">

  <br><br>

  <button 
    [appTooltipAvanzado]="mensajeDinamico" 
    [colorFondo]="'blue'" 
    [colorTexto]="'white'"
    [tiempoAnimacion]="1000">
    Pasa el ratón
  </button>
</div>

<!--Ejercicio 5 (lista de elementos arrastrables)-->
<div class="container mt-4">
  <h2>Práctica 5: Selección y Arrastre Visual</h2>

  <div class="d-flex gap-4 mt-4"> 
    
    <div style="width: 250px;">
      <h4 class="h5">Lista de Frutas</h4>
      <div 
        *ngFor="let fruta of frutas" 
        appOrdenarLista
        [colorNormal]="'white'"
        [colorSeleccionado]="'red'" 
        [colorArrastre]="'lightblue'"
        (click)="actualizarSeleccion(fruta)"
        class="p-3 border mb-2 user-select-none">
        {{ fruta }}
      </div>
    </div>

    <div class="flex-grow-1 bg-light p-4 rounded shadow-sm border">
      <h4 class="h5">Elementos Seleccionados:</h4>
      <ul class="list-unstyled">
        <li *ngFor="let item of listaSeleccionados" class="py-1 border-bottom">
          {{ item }}
        </li>
      </ul>
      <p *ngIf="listaSeleccionados.length === 0" class="text-secondary small">
        No hay nada seleccionado aún.
      </p>
    </div>
    </div>

</div>
```
- Línea 1: Comentario del ejercicio 1.
- Línea 3: Título principal.
- Línea 4: Contenedor de la tabla.
- Línea 5: Inicia la tabla con clases.
- Línea 6: Encabezado de la tabla.
- Línea 7: Fila de encabezado.
- Línea 8: Columna “Nombre”.
- Línea 9: Columna “Apellido”.
- Línea 10: Columna “Edad”.
- Línea 11: Cierra la fila de encabezado.
- Línea 12: Cierra el `thead`.
- Línea 13: Abre el cuerpo de la tabla.
- Línea 14: Inicia una fila por cada `persona`.
- Línea 15: Aplica la directiva en la celda de nombre.
- Línea 16: Pasa el color hover.
- Línea 17: Pasa el color de selección.
- Línea 18: Escucha el evento y muestra `persona.nombre`.
- Línea 19: Aplica la directiva en la celda de apellido.
- Línea 20: Pasa el color hover.
- Línea 21: Pasa el color de selección.
- Línea 22: Escucha el evento y muestra `persona.apellido`.
- Línea 23: Aplica la directiva en la celda de edad.
- Línea 24: Pasa el color hover.
- Línea 25: Pasa el color de selección.
- Línea 26: Escucha el evento y muestra `persona.edad`.
- Línea 27: Cierra la fila.
- Línea 28: Cierra el `tbody`.
- Línea 29: Cierra la tabla.
- Línea 30: Cierra el contenedor.
- Línea 32: Comentario del ejercicio 2.
- Línea 33: Contenedor con margen superior.
- Línea 34: Título del ejercicio 2.
- Línea 35: Contenedor interno.
- Línea 36: Botón con la directiva `appBotonesPersonalizados`.
- Línea 37: Maneja el evento `botonClickeado`.
- Línea 38: Cierra el botón.
- Línea 39: Cierra el contenedor interno.
- Línea 40: Cierra el contenedor del ejercicio 2.
- Línea 42: Comentario del ejercicio 3.
- Línea 43: Contenedor con margen inferior.
- Línea 44: Etiqueta del campo.
- Línea 45: Abre el input.
- Línea 46: Aplica `appValidacionFormulario`.
- Línea 47: Define la referencia `miValidacion`.
- Línea 48: Define el tipo de input.
- Línea 49: Define el nombre del input.
- Línea 50: Aplica la clase de Bootstrap.
- Línea 51: Enlaza el valor con `ngModel`.
- Línea 52: Cierra el contenedor del input.
- Línea 54: Muestra errores si hay.
- Línea 56: Abre el botón de envío.
- Línea 57: Tipo de botón.
- Línea 58: Clase de Bootstrap.
- Línea 59: Maneja el clic con `ejecutarValidacion`.
- Línea 60: Texto del botón.
- Línea 61: Cierra el botón.
- Línea 65: Comentario del ejercicio 4.
- Línea 66: Contenedor con padding.
- Línea 67: Título del tooltip.
- Línea 69: Input para el mensaje dinámico.
- Línea 71: Salto de línea doble.
- Línea 73: Abre el botón con la directiva de tooltip.
- Línea 74: Enlaza el texto del tooltip.
- Línea 75: Enlaza el color de fondo.
- Línea 76: Enlaza el color de texto.
- Línea 77: Enlaza el tiempo de animación.
- Línea 78: Texto del botón.
- Línea 79: Cierra el botón.
- Línea 80: Cierra el contenedor del tooltip.
- Línea 82: Comentario del ejercicio 5.
- Línea 83: Contenedor principal.
- Línea 84: Título del ejercicio 5.
- Línea 86: Contenedor flex con separación.
- Línea 88: Contenedor de ancho fijo.
- Línea 89: Título de la lista.
- Línea 90: Abre el `div` por cada fruta.
- Línea 91: Recorre `frutas` con `*ngFor`.
- Línea 92: Aplica la directiva `appOrdenarLista`.
- Línea 93: Enlaza el color normal.
- Línea 94: Enlaza el color seleccionado.
- Línea 95: Enlaza el color de arrastre.
- Línea 96: Maneja el clic para actualizar selección.
- Línea 97: Aplica clases de estilo.
- Línea 98: Muestra la fruta.
- Línea 99: Cierra el `div` de la fruta.
- Línea 100: Cierra el contenedor de la lista.
- Línea 102: Contenedor de seleccionados.
- Línea 103: Título de seleccionados.
- Línea 104: Abre la lista sin estilos.
- Línea 105: Recorre `listaSeleccionados`.
- Línea 106: Muestra cada elemento.
- Línea 107: Cierra el `li`.
- Línea 108: Cierra la lista.
- Línea 109: Muestra mensaje si no hay seleccionados.
- Línea 110: Texto del mensaje vacío.
- Línea 111: Cierra el `p`.
- Línea 112: Cierra el contenedor de seleccionados.
- Línea 113: Cierra el contenedor flex.
- Línea 115: Cierra el contenedor principal.
