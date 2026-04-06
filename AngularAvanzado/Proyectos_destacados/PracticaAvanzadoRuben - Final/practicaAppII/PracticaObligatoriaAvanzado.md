# 📘 Práctica Obligatoria Avanzado — Guía paso a paso (novatos)

> Fecha: 17 de febrero de 2026

## 🧭 Índice
- [🚀 Comandos para crear y ejecutar](#-comandos-para-crear-y-ejecutar)
- [🧱 Modelos](#-modelos)
  - [Curso](#curso)
  - [Repositorio](#repositorio)
  - [Datos estáticos](#datos-estáticos)
- [🧠 Servicios](#-servicios)
  - [Estado compartido](#estado-compartido)
  - [Mensajes](#mensajes)
- [🧩 Componentes](#-componentes)
  - [App raíz](#app-raíz)
  - [Tabla](#tabla)
  - [Formulario](#formulario)
  - [Mensajes UI](#mensajes-ui)
- [🧷 Directivas](#-directivas)
  - [Seleccionar fila](#seleccionar-fila)
- [✨ Componentes extra](#-componentes-extra)
  - [Buscador](#buscador)
  - [Fila seleccionada](#fila-seleccionada)
- [🧪 Pipes](#-pipes)
  - [Capacidad disponible](#capacidad-disponible)

---

## 🚀 Comandos para crear y ejecutar

> Estos son los pasos típicos para crear una app como esta desde cero y levantarla en local.

1) Instalar Node.js (LTS) y npm.
2) Instalar Angular CLI:

```bash
npm install -g @angular/cli
```

3) Crear el proyecto (standalone por defecto en Angular 21):

```bash
ng new practicaAppII --style=css
```

4) Entrar a la carpeta del proyecto:

```bash
cd practicaAppII
```

5) Instalar dependencias (si ya existe el proyecto):

```bash
npm install
```

6) Instalar Bootstrap (la app lo usa en estilos):

```bash
npm install bootstrap
```

7) Ejecutar en local:

```bash
npm start
```

---

## 🧱 Modelos

### Curso
**Archivo:** [src/app/model/course.model.ts](src/app/model/course.model.ts)

**¿Qué hace?**
Define la forma (estructura) de un curso: id, título, capacidad, instructor, ocupación y descripción.

**Código completo**
```ts
//Modelo de curso, donde he añadido dos atributos o propiedades mas para almacenar el tanto por ciento
//de ocupacion y una descripcion del curso que se puede crear a la hora de crear un nuevo curso.
export class Course{
    constructor(
        public id?:number,
        public title?:string,
        public seatCapacity?:number,
        public instructorName?:string,
        public percentageOccupancy?:number,
        public description?: string
    ){}
}
```

**Explicación por bloques**

**1) Clase y constructor**
```ts
export class Course{
    constructor(
        public id?:number,
        public title?:string,
        public seatCapacity?:number,
        public instructorName?:string,
        public percentageOccupancy?:number,
        public description?: string
    ){}
}
```
- Se usa un constructor con parámetros públicos para crear propiedades automáticamente.
- Todas las propiedades son opcionales (con `?`) para facilitar la creación gradual en el formulario.

---

### Repositorio
**Archivo:** [src/app/model/repository.model.ts](src/app/model/repository.model.ts)

**¿Qué hace?**
Gestiona la lista de cursos: obtener, buscar, guardar, borrar y generar IDs nuevos.

**Código completo**
```ts
import { Injectable } from "@angular/core";
import { StaticDataSource } from "./static.datasource";
import { Course } from "./course.model";

//Modelo de repositorio, donde se han añadido los metodos para guardar un nuevo curso,
//  eliminar un curso y generar un nuevo id para el curso a crear. Este se puede inyectar en toda la app.
@Injectable({
  providedIn: 'root'
})
export class Model {
  //Variable para almacenar los cursos, y un localizador para encontrar un curso por su id.
  private courses: Course[];
  private locator = (p: Course, id: number) => p.id == id;
 
  //En el constructor se inyecta el datasource, y se cargan los cursos en la variable courses.
  constructor(private dataSource: StaticDataSource) {
    this.courses = new Array<Course>();
    this.dataSource.getData().forEach(p => this.courses.push(p));
  }
 
  //Metodos para obtener los cursos, obtener un curso por su id, guardar un curso, eliminar un curso y generar un nuevo id.
  getCourses(): Course[] {
    return this.courses;
  }
 
  getCourse(id: number): Course | undefined {
    return this.courses.find(p => this.locator(p, id));
  }
  saveCourse(course: any) {
    if (course.id == 0 || course.id == null) {
      course.id = this.generateID();
      this.courses.push(course);
    } else {
      let index = this.courses
        .findIndex(p => this.locator(p, course.id));
      this.courses.splice(index, 1, course);
    }
  }
 
  deleteCourse(id: number) {
    let index = this.courses.findIndex(p => this.locator(p, id));
    if (index > -1) {
      this.courses.splice(index, 1);
    }
  }
 
  //Metodo para generar un nuevo id, buscando el primer numero a partir de 100 que no este asignado a ningun curso.
  private generateID(): number {
    let candidate = 100;
    while (this.getCourse(candidate) != null) {
      candidate++;
    }
    return candidate;
  }
}
```

**Explicación por bloques**

**1) Dependencias e inyección**
```ts
import { StaticDataSource } from "./static.datasource";
import { Course } from "./course.model";
@Injectable({ providedIn: 'root' })
export class Model {
```
- Se inyecta `StaticDataSource` para cargar cursos iniciales.
- El servicio es singleton (una sola instancia en toda la app).

**2) Datos internos**
```ts
private courses: Course[];
private locator = (p: Course, id: number) => p.id == id;
```
- `courses` guarda todos los cursos en memoria.
- `locator` es una función rápida para encontrar un curso por id.

**3) Carga inicial**
```ts
constructor(private dataSource: StaticDataSource) {
  this.courses = new Array<Course>();
  this.dataSource.getData().forEach(p => this.courses.push(p));
}
```
- Al crear el servicio, se copian los cursos iniciales del datasource.

**4) Lecturas**
```ts
getCourses(): Course[] {
  return this.courses;
}
getCourse(id: number): Course | undefined {
  return this.courses.find(p => this.locator(p, id));
}
```
- Devuelve todos los cursos o uno específico.

**5) Guardar (crear o editar)**
```ts
saveCourse(course: any) {
  if (course.id == 0 || course.id == null) {
    course.id = this.generateID();
    this.courses.push(course);
  } else {
    let index = this.courses.findIndex(p => this.locator(p, course.id));
    this.courses.splice(index, 1, course);
  }
}
```
- Si no tiene id, se crea uno nuevo.
- Si ya tiene id, se reemplaza el curso existente.

**6) Borrado**
```ts
deleteCourse(id: number) {
  let index = this.courses.findIndex(p => this.locator(p, id));
  if (index > -1) {
    this.courses.splice(index, 1);
  }
}
```
- Elimina el curso cuando encuentra su posición.

**7) Generador de ID**
```ts
private generateID(): number {
  let candidate = 100;
  while (this.getCourse(candidate) != null) {
    candidate++;
  }
  return candidate;
}
```
- Empieza en 100 y busca el primer número libre.

---

### Datos estáticos
**Archivo:** [src/app/model/static.datasource.ts](src/app/model/static.datasource.ts)

**¿Qué hace?**
Provee una lista inicial de cursos (datos de prueba).

**Código completo**
```ts
import { Injectable } from "@angular/core";
import { Course } from "./course.model";

//Fichero inyectable en cualquier parte de la app que contiene datos de inicio de cursos ya creados, y que los devuelve para que 
//puedan ser usados y mostrados
@Injectable({
  providedIn:'root'
})
export class StaticDataSource {
private data: Course[];
 
constructor() {
        this.data = new Array<Course>(
            new Course(1, "Angular", 50, "Pedro Ramirez",100,"Curso para dar Angular"),
            new Course(2, "JavaScript", 48, "Maria Lopez",50, "Curso de JavaScript"),
            new Course(3, "React", 19, "John Doe",25, "Curso de React"),
            new Course(4, "MVC", 34, "Alice Smith",25, "Curso de MVC"),
            new Course(5, "Csharp", 16, "Antonio Lopez",75, "Curso de Csharp"),);
}
 
getData(): Course[] {
return this.data;
}
}
```

**Explicación por bloques**

**1) Arreglo de cursos**
```ts
private data: Course[];
```
- Contiene la lista inicial de cursos.

**2) Carga en el constructor**
```ts
constructor() {
  this.data = new Array<Course>(
    new Course(1, "Angular", 50, "Pedro Ramirez",100,"Curso para dar Angular"),
    ...
  );
}
```
- Se crean objetos `Course` con datos simulados.

**3) Método de acceso**
```ts
getData(): Course[] {
  return this.data;
}
```
- Devuelve la lista para que el repositorio la use.

---

## 🧠 Servicios

### Estado compartido
**Archivo:** [src/app/core/shared.state.service.ts](src/app/core/shared.state.service.ts)

**¿Qué hace?**
Centraliza el estado común: modo (crear/editar), curso seleccionado y filtros de búsqueda.

**Código completo**
```ts
import { Injectable } from "@angular/core";
import { Observable, Subject } from "rxjs";
import { Course } from "../model/course.model";

//El servicio, la parte mas importante de esta aplicacion:
//  - Gestiona el estado compartido entre los componentes
//  - Gestiona tambien los eventos de búsqueda y filtrado de capacidad, usando subjects para que 
//    los componentes puedan suscribirse a estos cambios y actualizarse en tiempo real.
//  - Tambien gestiona el cusro seleccionado para mostrarlos cuando se selecciona una fila en la tabla.


// Enumeración para definir los modos de operación del formulario (creación y edición)
export enum MODES{
    CREATE,EDIT
}

// Interfaz para definir la estructura de los objetos de actualización de estado, que incluyen el modo actual, el ID del curso seleccionado y el curso seleccionado.
export interface StateUpdate{
    id?: number;
    mode: MODES;
    selectedCourse?: Course;
}

// Servicio inyectable que se proporciona en la raíz de la aplicación, lo que significa que 
// puede ser utilizado por cualquier componente en la aplicación.
@Injectable({
    providedIn: 'root'
})

export class SharedStateService {
    //Variables para almacenar el modo actual, el ID del curso seleccionado y el curso seleccionado.
    private modeValue: MODES = MODES.EDIT;
    private idValue?: number = 0;
    private selectedCourse?: Course;

    // Subjects para gestionar los eventos de búsqueda y filtrado de capacidad. Estos subjects van a permitir que
    // los componentes se suscriban a estos eventos y se actualicen en tiempo real cuando el usuario realice una búsqueda o cambie el filtro de capacidad.
    //El termino asObservable lo he utilizado para poner estos subjects como observables, lo que permite a los componentes suscribirse a ellos sin que puedan emitir
    // valores ellos. Asi se mantiene el control sobre ellos y evita futuros problemas
    private searchSubject = new Subject<string>();
    searchChanges = this.searchSubject.asObservable();

    //Aqui he hecho lo mismo, pero sin usar asObservable, haciendo que el subject sea public y solo de lectura para que los componentes puedan suscribirse a él
    //  pero no emitir valores directamente.
    private capacitySubject = new Subject<number>();
    public readonly capacityChanges: Observable<number> = this.capacitySubject;

    // Constructor del servicio, donde se inicializan los subjects y se configuran las observables para los cambios de estado.
    constructor(){
        this.changes = new Subject<StateUpdate>();
    }

    // Getters para obtener el ID del curso seleccionado y el modo actual, que pueden ser utilizados por los componentes.
    get id(): number | undefined {return this.idValue}
    get mode():MODES {return this.modeValue}

    // Observable para los cambios de estado, que los componentes pueden suscribirse para recibir actualizaciones cuando el estado cambie.
    changes: Observable <StateUpdate>;

    // Método para actualizar el estado compartido, que recibe el nuevo modo, el ID del curso seleccionado y el curso seleccionado,
    //  y emite un nuevo objeto de actualización de estado a través del subject de cambios.
    update(mode:MODES, id?: number, course?: Course){
        this.modeValue = mode;
        this.idValue = id;
        (this.changes as Subject<StateUpdate>).next
            ({mode: this.modeValue, id: this.idValue, selectedCourse: course});

    }

    // Métodos para emitir eventos de búsqueda y filtrado de capacidad, que reciben el nuevo valor de búsqueda o capacidad
    //  y emiten ese valor a través de los subjects correspondientes.
    searchTerm(filter: string) {
    this.searchSubject.next(filter);
    }

    filterCapacity(capacity: number) {
    this.capacitySubject.next(capacity);
    }

}
```

**Explicación por bloques**

**1) Modos y estructura del estado**
```ts
export enum MODES{ CREATE,EDIT }
export interface StateUpdate{
  id?: number;
  mode: MODES;
  selectedCourse?: Course;
}
```
- `MODES` define si el formulario está creando o editando.
- `StateUpdate` es el “paquete” que se envía a los componentes.

**2) Estado interno**
```ts
private modeValue: MODES = MODES.EDIT;
private idValue?: number = 0;
private selectedCourse?: Course;
```
- Guarda el modo y el curso seleccionado.

**3) Eventos para filtros**
```ts
private searchSubject = new Subject<string>();
searchChanges = this.searchSubject.asObservable();
private capacitySubject = new Subject<number>();
public readonly capacityChanges: Observable<number> = this.capacitySubject;
```
- Permite que otros componentes “escuchen” cambios de búsqueda y capacidad.

**4) Cambios de estado**
```ts
changes: Observable <StateUpdate>;
constructor(){ this.changes = new Subject<StateUpdate>(); }
```
- `changes` emite cuando se selecciona o edita un curso.

**5) Actualización global**
```ts
update(mode:MODES, id?: number, course?: Course){
  this.modeValue = mode;
  this.idValue = id;
  (this.changes as Subject<StateUpdate>).next({mode: this.modeValue, id: this.idValue, selectedCourse: course});
}
```
- Notifica a todos los componentes el nuevo estado.

**6) Filtros**
```ts
searchTerm(filter: string) { this.searchSubject.next(filter); }
filterCapacity(capacity: number) { this.capacitySubject.next(capacity); }
```
- Publica el texto de búsqueda y la capacidad mínima.

---

### Mensajes
**Archivo:** [src/app/messages/messages.ts](src/app/messages/messages.ts)

**¿Qué hace?**
Servicio para emitir mensajes al usuario (éxito o error).

**Código completo**
```ts
import { Injectable } from "@angular/core";
import { Observable, ReplaySubject, Subject } from "rxjs";
import { Message } from "./message.model";

//Servicio para gestionar los mensajes de estado del formulario.
@Injectable({
  providedIn: 'root',
})
export class MessageService {
  //Variable para almacenar los mensajes, se utiliza un ReplaySubject para que los nuevos
  //  suscriptores reciban el último mensaje emitido.
  messages: Observable<Message> = new ReplaySubject<Message>(1);

  //Función para emitir un nuevo mensaje a través del servicio. Lo usa el componente formulario sobre todo
  //para informar de errores en la validación del formulario.
  reportMessage(msg:Message){
    (this.messages as Subject<Message>).next(msg);
  }
}
```

**Explicación por bloques**

**1) Canal de mensajes**
```ts
messages: Observable<Message> = new ReplaySubject<Message>(1);
```
- Guarda el último mensaje y lo reenvía a nuevos suscriptores.

**2) Publicar mensajes**
```ts
reportMessage(msg:Message){
  (this.messages as Subject<Message>).next(msg);
}
```
- Envia el mensaje para que lo vea el componente visual.

---

## 🧩 Componentes

### App raíz
**Archivos:**
- [src/main.ts](src/main.ts)
- [src/app/app.config.ts](src/app/app.config.ts)
- [src/app/app.ts](src/app/app.ts)
- [src/app/app.html](src/app/app.html)

**¿Qué hace?**
Arranca la app y define el layout principal con el resto de componentes.

**Código completo**

**main.ts**
```ts
import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { App } from './app/app';

bootstrapApplication(App, appConfig)
  .catch((err) => console.error(err));
```

**app.config.ts**
```ts
import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter } from '@angular/router';

import { routes } from './app.routes';
import { StaticDataSource } from './model/static.datasource';
import { Model } from './model/repository.model';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes), Model,StaticDataSource
  ]
};
```

**app.ts**
```ts
import { CommonModule } from '@angular/common';
import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { FormComponent } from './core/form/form';
import { TableComponent } from './core/table/table';
import { MessageComponent } from './messages/message.component/message.component';
import { SelectedRowComponent } from './core/selected-row/selected-row';
import { SelectTableRowDirective } from './directives/selected-row';
import { Course } from './model/course.model';
import { SharedStateService } from './core/shared.state.service';
import { SearchComponent } from './core/search-component/search-component';

//Componente app que simplemente necesita recoger el curso seleccionado en una variable para poder mostraarlo en la fila seleccionada
//y definir el contenedor principal de la aplicación, donde se implementan los componentes creados.
@Component({
  selector: 'app-root',
  imports: [RouterOutlet, MessageComponent, TableComponent, FormComponent,
     CommonModule, SelectedRowComponent, SelectTableRowDirective, SearchComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('practicaAppII');

  //Variable para el curso seleccioando
  selectedCourse: Course | null = null;

  //Necesitamos inyectar el servicio de estado compartido para poder actualizar la variable selectedCourse
  //  cada vez que se seleccione un curso en la tabla, y asi mostrar su informacion en la fila seleccionada.
  constructor(private state: SharedStateService){
    this.state.changes.subscribe(update => {
      this.selectedCourse = update.selectedCourse || null;
    })
  }

}
```

**app.html**
```html

<!-- Aqui se define el contenedor principal de la aplicación donde se implementan los componentes creados.
 Cabe destacar que el componente de la Fila Seleccionada necesita recibir el curso seleccionado para mostrar su informacion.
 Este curso se almacena en la variable selectedCourse, que se actualiza cada vez que se selecciona un curso en la tabla, y se
  pasa como input al componente de la fila seleccionada. 
  Tambien se define un evento para cerrar la informacion del curso seleccionado, 
  que simplemente pone a null la variable selectedCourse. 
 
-->
<div class="container-fluid px-5">
  <div>
    <h1 class="mb-5 text-center fw-bold">Course Management</h1>
  </div>

  <div class="row g-5">
    <div class="col-8 ps-5">
      <app-search-component></app-search-component>
      
      <app-table></app-table>

      <div *ngIf="selectedCourse" class="mt-3">
        <app-selected-row 
          [course]="selectedCourse" 
          (close)="selectedCourse = null">
        </app-selected-row>
      </div>
    </div>

    <div class="col-4 pe-4">
      <app-message></app-message>
      <app-form></app-form>
    </div>
  </div>
</div>
```

**Explicación por bloques**

**1) Arranque de la app**
```ts
bootstrapApplication(App, appConfig)
  .catch((err) => console.error(err));
```
- Inicia la aplicación con el componente raíz y la configuración.

**2) Proveedores globales**
```ts
provideRouter(routes), Model, StaticDataSource
```
- Registra el enrutado (vacío) y los servicios globales.

**3) Componente App**
```ts
selectedCourse: Course | null = null;
constructor(private state: SharedStateService){
  this.state.changes.subscribe(update => {
    this.selectedCourse = update.selectedCourse || null;
  })
}
```
- Guarda el curso seleccionado.
- Se actualiza cuando el servicio emite un cambio.

**4) Layout principal**
```html
<app-search-component></app-search-component>
<app-table></app-table>
<app-selected-row [course]="selectedCourse" (close)="selectedCourse = null"></app-selected-row>
<app-message></app-message>
<app-form></app-form>
```
- Reúne todos los componentes en la pantalla.

---

### Tabla
**Archivos:**
- [src/app/core/table/table.ts](src/app/core/table/table.ts)
- [src/app/core/table/table.html](src/app/core/table/table.html)

**¿Qué hace?**
Muestra la lista de cursos, aplica filtros, y permite seleccionar/editar/borrar.

**Código completo**

**table.ts**
```ts
import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { Model } from '../../model/repository.model';
import { MODES, SharedStateService } from '../shared.state.service';
import { Course } from '../../model/course.model';
import { SelectedRowComponent } from '../selected-row/selected-row';
import { SelectTableRowDirective } from '../../directives/selected-row';
import { PercentCapacityPipe } from '../percent-capacity-pipe';


//Componente de la tabla, el cual implementa la Pipe de porcentaje de capacidad y el filtro de búsqueda y capacidad (directiva).
//  Además, se encarga de manejar los eventos de selección, edición y eliminación de cursos, actualizando el estado
//  compartido para reflejar los cambios en la interfaz de usuario.
@Component({
  selector: 'app-table',
  imports: [CommonModule, SelectTableRowDirective, PercentCapacityPipe],
  templateUrl: './table.html',
  styleUrl: './table.css',
})
export class TableComponent {
  //Variables para guardar el texto del campo de busqueda y la capacidad mínima para filtrar los cursos.
  filter: string = "";
  minCapacity:number = 0;
  //El constructor se suscribe a los cambios en el estado compartido para actualizar los filtros de búsqueda y capacidad,
  // lo que permite que la tabla se actualice dinámicamente en función de las entradas del usuario.
  constructor(private model : Model, private state: SharedStateService) {

    // Suscripción a los cambios en el filtro de búsqueda para actualizar la variable 'filter' cada vez que el
    //  usuario ingresa un nuevo término de búsqueda.
  this.state.searchChanges.subscribe(filter => {
    this.filter = filter;
  })

  // Suscripción a los cambios en la capacidad mínima para actualizar la variable 'minCapacity'
  //  cada vez que el usuario ajusta el filtro de capacidad, lo que permite
  this.state.capacityChanges.subscribe(capacity => {
    this.minCapacity = capacity;
  })
}

// Método para obtener un curso específico por su ID, utilizando el modelo de datos.
  getCourse(id: number) : Course | undefined{
    return this.model.getCourse(id);
  }

  // Método para obtener la lista de cursos, aplicando los filtros de búsqueda y capacidad según las entradas del usuario.
  getCourses(): Course[] {
    //Primero obtenemos todos los cursos del modelo de datos y los guardamos en la variable
    let filteredCourses = this.model.getCourses();

  // Luego, Aplicamos el filtro de texto si existe
  if (this.filter) {
    const term = this.filter.toLowerCase();
    filteredCourses = filteredCourses.filter(c => 
      c.title?.toLowerCase().includes(term) || c.instructorName?.toLowerCase().includes(term)
    );
  }
  // Despues, le sumamos el filtro de capacidad
  if (this.minCapacity > 0) {
    filteredCourses = filteredCourses.filter(c => (c.seatCapacity || 0) > this.minCapacity);
  }

  // Retornamos el resultado total de cursos filtrados, que se mostrará en la tabla.
  return filteredCourses;
  }

  // Método para eliminar un curso por su ID, utilizando el modelo de datos y actualizando
  //  el estado compartido para reflejar los cambios en la interfaz de usuario (el formulario se pone en creación).
  deleteCourse(id: number){
    this.model.deleteCourse(id);
    this.state.update(MODES.CREATE);
  }

  // Método para iniciar la creación de un nuevo curso, actualizando el estado compartido para reflejar
  //  el modo de creación en la interfaz de usuario.
  createCourse(){
    this.state.update(MODES.CREATE);
  }

  // Método para iniciar la edición de un curso existente, actualizando el estado compartido con el modo de edición
  //  y el ID del curso a editar, lo que permite que el formulario se actualice con los datos del curso seleccionado.
  editCourse(id?: number){
    this.state.update(MODES.EDIT, id);
  }

  //Variable para almacenar el curso seleccionado actualmente, que se actualiza cuando el usuario selecciona una fila en la tabla.
  selectedCourse : Course | null = null;

  // Método para manejar la selección de una fila en la tabla, actualizando el estado compartido con el modo de edición
  //  y el ID del curso seleccionado, lo que permite que el formulario se actualice con los datos del curso seleccionado.
  onRowSelected(course:Course){
    this.state.update(this.state.mode, course.id, course);
  }

}
```

**table.html**
```html
<!--Plantilla para el grupo de la tabla y el boton de crear Curso:
  Es una de las mas extensas e interesantes, ya que refleja el resultado del componente de filtrado, y posee botones 
  para eliminar, editar y crear cursos, los cuales llaman a los metodos definidos en el componente (table.component.ts)-->

<!--La tabla-->
<div class="table-responsive shadow-sm rounded-3">
  <table class="align-middle mb-0">
    <thead class="table-dark">
      <tr style="font-size: 0.85rem;">
        <th class="border-0 px-3 py-3 text-uppercase fw-bold">ID</th>
        <th class="border-0 px-3 py-3 text-uppercase fw-bold">Title</th>
        <th class="border-0 px-3 py-3 text-uppercase fw-bold text-center">Seat Capacity</th>
        <th class="border-0 px-3 py-3 text-uppercase fw-bold">Instructor</th>
        <th class="border-0 px-3 py-3 text-center">Actions</th>
      </tr>
    </thead>
    <tbody>
      <!--Si el metodo de obtencion de cursos devuelve un array con elementos, se muestra la tabla, de lo contrario se muestra el mensaje de no resultados -->
      <ng-container *ngIf="getCourses().length > 0; else noResults">
        <!-- Comenzamos a recibir los cursos y pintarlos en cada fila:
          * Contiene la llamada a la directiva personalizada (appSelectTableRow) para seleccionar la fila, y el evento (selected) para manejar la seleccion.
          * Cada columna muestra un dato del curso, y la ultima columna contiene los botones de eliminar y editar, los cuales llaman a los metodos
           deleteCourse y editCourse, pasando el id del curso como parametro. 
        -->
        <tr *ngFor="let item of getCourses()" 
        
            [appSelectTableRow]="item" 
            (selected)="onRowSelected($event)">
          <td class="px-3 fw-bold">{{item.id}}</td>
          <td class="px-3 fw-semibold">{{item.title}}</td>
          <td class="px-3 text-center">
            <!-- Para mostrar la capacidad he utilizado la pipe personalizada "percentCapacityPipe", la cual muestra los asientos disponibles haciendo
             un calculo sobre el porcentaje de ocupacion seleccionado en el curso-->
            <span class="badge rounded-pill px-3 py-2"
                  [ngClass]="(item.percentageOccupancy ?? 0) < 100 ? 'bg-success bg-opacity-25 text-success' : 'bg-danger bg-opacity-25 text-danger'">
              {{ item.seatCapacity | percentCapacityPipe: (item.percentageOccupancy ?? 0) }} / {{ item.seatCapacity }} seats
            </span>
          </td>
          <td class="px-3">{{item.instructorName}}</td>
          <td class="px-3 text-center">
            <button class="btn btn-outline-danger btn-sm border-0" (click)="deleteCourse(item.id!)">
              <i class="bi bi-trash"></i> Delete
            </button>
            <button class="btn btn-outline-warning btn-sm border-0" (click)="editCourse(item.id!)">
              <i class="bi bi-pencil"></i> Edit
            </button>
          </td>
        </tr>
      </ng-container>

      <!--Seccion que se muestra si no hay cursos que coincidan con la búsqueda o filtro aplicado -->
      <ng-template #noResults>
        <tr>
          <td colspan="5" class="text-center py-5 bg-transparent">
            <p class="mb-0 fw-light fs-5">No courses found with these parameters.</p>
          </td>
        </tr>
      </ng-template>
    </tbody>
  </table>
</div>

<!--Boton para crear curso, el cual llama al metodo createCourse a traves del evento click -->
<div class="table-action-area">
    <button class="btn btn-primary btn-lg px-5 py-3 fw-bold shadow rounded-3" (click)="createCourse()">
      Create Course
    </button>
  
</div>
```

**Explicación por bloques**

**1) Suscripciones a filtros**
```ts
this.state.searchChanges.subscribe(filter => { this.filter = filter; })
this.state.capacityChanges.subscribe(capacity => { this.minCapacity = capacity; })
```
- Cada cambio en el buscador se refleja en la tabla.

**2) Filtrado en memoria**
```ts
if (this.filter) {
  const term = this.filter.toLowerCase();
  filteredCourses = filteredCourses.filter(c => 
    c.title?.toLowerCase().includes(term) || c.instructorName?.toLowerCase().includes(term)
  );
}
if (this.minCapacity > 0) {
  filteredCourses = filteredCourses.filter(c => (c.seatCapacity || 0) > this.minCapacity);
}
```
- Primero filtra por texto, luego por capacidad.

**3) Acciones**
```ts
deleteCourse(id: number){ this.model.deleteCourse(id); this.state.update(MODES.CREATE); }
editCourse(id?: number){ this.state.update(MODES.EDIT, id); }
createCourse(){ this.state.update(MODES.CREATE); }
```
- Borrar: elimina y pone el formulario en modo creación.
- Editar: cambia el modo a edición.
- Crear: fuerza el modo creación.

**4) Selección de fila**
```ts
onRowSelected(course:Course){
  this.state.update(this.state.mode, course.id, course);
}
```
- Notifica el curso seleccionado.

---

### Formulario
**Archivos:**
- [src/app/core/form/form.ts](src/app/core/form/form.ts)
- [src/app/core/form/form.html](src/app/core/form/form.html)

**¿Qué hace?**
Crea o edita cursos y valida los campos.

**Código completo**

**form.ts**
```ts
import { Component } from '@angular/core';
import { Message } from '../../messages/message.model';
import { Model } from '../../model/repository.model';
import { MODES, SharedStateService, StateUpdate } from '../shared.state.service';
import { Course } from '../../model/course.model';
import { FormsModule, NgForm } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { MessageService } from '../../messages/messages';

//Componente del formulario para crear o editar cursos. 
// Se suscribe a los cambios de estado para determinar si se está editando un curso o creando uno nuevo,
//  y maneja la lógica de envío del formulario para guardar los datos del curso en el modelo. 
// También utiliza el servicio de mensajes para informar al usuario sobre las acciones realizadas.
@Component({
  selector: 'app-form',
  imports: [FormsModule,CommonModule],
  templateUrl: './form.html',
  styleUrl: './form.css',
})
export class FormComponent {
  //Bandera para indicar si se está editando un curso o creando uno nuevo.
  editing:boolean = false;
  //Inicializacion del objeto "Curso" para editar o crear.
  newCourse: Course = new Course();

  //Inyección de dependencias del modelo, el servicio de estado compartido y el servicio de mensajes.
  constructor(private model: Model, private state: SharedStateService, private messageService : MessageService){
    //Suscripción a los cambios de estado para actualizar el formulario según el modo (editar o crear).
    this.state.changes.subscribe((upd)=> this.handleStateChange(upd));
    //Inicialización del formulario para crear un nuevo curso.
    this.messageService.reportMessage(new Message('Creating new course'));
    //Inicialización del objeto "Curso" para crear un nuevo curso, en donde ponemos que el nivel de ocupacion sea 0 (None)
    // para que el selector no aparezca vacio.
    this.newCourse.percentageOccupancy = 0;
  }

  //Funcion que maneja los cambios de estado para determinar si se está editando un curso o creando uno nuevo,
  //  y actualiza el formulario segun corresponda.
  handleStateChange(newState: StateUpdate) {
    //Si el modo es "EDIT", se busca el curso correspondiente al ID proporcionado en el estado y
    //  se asigna al objeto "newCourse" para editarlo. Tambien se muestra el mensaje correspondiente al usuario en el 
    // componente "Message".
    this.editing = newState.mode === MODES.EDIT;
    if (this.editing && newState.id) {
      const found = this.model.getCourse(newState.id);
      if (found) {
        Object.assign(this.newCourse, found);
        this.messageService.reportMessage(
          new Message(`Editing course with Title: ${this.newCourse.title}`),
        );
        // Si el curso no se encuentra, se crea un nuevo curso y se muestra un mensaje informando al usuario.
      } else {
        this.newCourse = new Course();
        this.newCourse.percentageOccupancy = 0;
        this.editing = false;
        this.messageService.reportMessage(
          new Message(`Course with Title ${newState.id} not found. Creating new course.`),
        );
      }
      // De igual manera, si se quiere mantener el modo de edición incluso si el curso no se encuentra, se puede asignar un nuevo curso al objeto "newCourse"
      //  y mostrar un mensaje informando al usuario.
      Object.assign(this.newCourse, this.model.getCourse(newState.id) ?? new Course());
      this.messageService.reportMessage(
        new Message(`Editing course with Title: ${this.newCourse.title}`),
      );
      // Si el modo no es "EDIT", se crea un nuevo curso y se muestra un mensaje informando al usuario.
    } else {
      this.newCourse = new Course();
      this.newCourse.percentageOccupancy = 0;
      this.messageService.reportMessage(new Message('Creating new course'));
    }
  }

  //Funcion que maneja el envío del formulario para guardar los datos del curso en el modelo.
  // Si el formulario es válido, se guarda el curso en el modelo, se actualiza el estado para reflejar los cambios,
  // se reinicia el formulario y se muestra un mensaje de éxito al usuario.
  //  Si el formulario no es válido, se muestra un mensaje de error.
  submitForm(form:NgForm){
    if(form.valid){
      this.model.saveCourse(this.newCourse);

      this.state.update(MODES.EDIT, this.newCourse.id, { ...this.newCourse });
      this.newCourse = new Course();
      this.newCourse.percentageOccupancy = 0;
      form.resetForm();
      this.messageService.reportMessage(new Message('Course saved successfully'));
    } else {
      console.log('Form is invalid. Please correct the errors.');
      this.messageService.reportMessage(new Message('Form is invalid. Please correct the errors.', true));
    }
  }

}
```

**form.html**
```html
<!-- 
 Formulario de creacion / edicion de cursos:
    - El formulario se muestra en el componente "FormComponent" y se utiliza para crear un nuevo curso o editar uno existente.
    -En el he añadido dos nuevas propiedades a añadir a los cursos:
        * percentageOccupancy: un número que representa el porcentaje de ocupación del curso (0-100).
        * description: un texto que describe el curso.
    -Tambien he añadido un sistema de validaciones sencillo para cada campo del formulario,
     con mensajes de error específicos para cada tipo de validación.
 
 -->
<form #form="ngForm" (ngSubmit)="submitForm(form)" (reset)="form.resetForm()">
    
    <div class="form-group mb-3">
        <label class="form-label">Title</label>
        <input type="text" name="title" class="form-control" [(ngModel)]="newCourse.title" 
               required #title="ngModel" [class.is-invalid]="title.invalid && title.touched" />
        <div *ngIf="title.invalid && title.touched" class="text-danger small">
            Title is required.
        </div>
    </div>

    <div class="form-group mb-3">
        <label class="form-label">Seat Capacity</label>
        <input type="number" name="seatCapacity" class="form-control" [(ngModel)]="newCourse.seatCapacity" 
               required min="10" #capacity="ngModel" [class.is-invalid]="capacity.invalid && capacity.touched" />
        <div *ngIf="capacity.invalid && capacity.touched" class="text-danger small">
            <span *ngIf="capacity.errors?.['required']">Seat capacity is required.</span>
            <span *ngIf="capacity.errors?.['min']">There must be at least 10 seats.</span>
        </div>
    </div>

    <!--Uso la Pipe "percent" para sacar un porcentaje numérico de los valores directamente en la interfaz del selector-->
    <div class="mb-3">
        <label class="form-label fw-bold text-secondary small text-uppercase">Occupancy</label>
        <select class="form-select" [(ngModel)]="newCourse.percentageOccupancy" name="percentageOccupancy" 
                required #occupancy="ngModel" [class.is-invalid]="occupancy.invalid && occupancy.touched">
            <option [ngValue]="0">None</option>
            <option [ngValue]="25">{{0.25 | percent}}</option>
            <option [ngValue]="50">{{0.50 | percent}}</option>
            <option [ngValue]="75">{{0.75 | percent}}</option>
            <option [ngValue]="100">{{1.00 | percent}}</option>
        </select>
        <div *ngIf="occupancy.invalid && occupancy.touched" class="text-danger small">
            Select an occupancy level.
        </div>
    </div>

    <div class="form-group mb-3">
        <label class="form-label">Instructor</label>
        <input type="text" name="instructorName" class="form-control" [(ngModel)]="newCourse.instructorName" 
               required pattern="^[a-zA-Z ]+$" #instructor="ngModel" [class.is-invalid]="instructor.invalid && instructor.touched" />
        <div *ngIf="instructor.invalid && instructor.touched" class="text-danger small">
            <span *ngIf="instructor.errors?.['required']">Instructor name is required.</span>
            <span *ngIf="instructor.errors?.['pattern']">Only letters and spaces are allowed.</span>
        </div>
    </div>

    <div class="mb-3">
        <label class="form-label fw-bold text-secondary small text-uppercase">Description</label>
        <textarea class="form-control shadow-sm" name="description" rows="3" 
                  [(ngModel)]="newCourse.description" #description="ngModel" 
                  required minlength="10" maxlength="100" 
                  [class.is-invalid]="description.invalid && description.touched">
        </textarea>
        <div *ngIf="description.invalid && description.touched" class="text-danger small">
            <span *ngIf="description.errors?.['required']">Description is required.</span>
            <span *ngIf="description.errors?.['minlength']">At least 10 characters.</span>
        </div>
    </div>

    <!--Boton que según si el formulario está en modo edición o creación, muestra un botón de "Save" o "Create" respectivamente.
    En el css se han aplicado diferentes estilos para segun si es edicion o creacion y que el boton cambie de apariencia, para que
    el usuario vea mejor el modo en el que se encuentra-->
    <div class="mt-2">
        <button type="submit" class="btn" [ngClass]="editing ? 'btn-warning' : 'btn-primary'" [disabled]="form.invalid">
            {{editing ? "Save" : "Create"}}
        </button>
        <button type="reset" class="btn btn-secondary m-1">Cancel</button>
    </div>
</form>
```

**Explicación por bloques**

**1) Modo y curso actual**
```ts
editing:boolean = false;
newCourse: Course = new Course();
```
- `editing` cambia el botón y el comportamiento.
- `newCourse` guarda los datos del formulario.

**2) Suscripción a cambios**
```ts
this.state.changes.subscribe((upd)=> this.handleStateChange(upd));
```
- Cuando se selecciona una fila en la tabla, el formulario se actualiza.

**3) Guardado**
```ts
if(form.valid){
  this.model.saveCourse(this.newCourse);
  this.state.update(MODES.EDIT, this.newCourse.id, { ...this.newCourse });
  ...
}
```
- Si el formulario es válido, guarda y muestra mensaje.

---

### Mensajes UI
**Archivos:**
- [src/app/messages/message.component/message.component.ts](src/app/messages/message.component/message.component.ts)
- [src/app/messages/message.component/message.component.html](src/app/messages/message.component/message.component.html)
- [src/app/messages/message.model.ts](src/app/messages/message.model.ts)

**¿Qué hace?**
Muestra mensajes informativos o de error en pantalla.

**Código completo**

**message.model.ts**
```ts
//Modelo de mensaje para representar los mensajes de estado del formulario.

export class Message {
  constructor(public text: string, public error: boolean = false) { }
    lastMessage?: Message;
}
```

**message.component.ts**
```ts
import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { Message } from '../message.model';
import { MessageService } from '../messages';

//Componente que muestra los mensajes de error del formulario.
//Se subscribe al servicio de mensajes para mostrar el último mensaje recibido.
@Component({
  selector: 'app-message',
  imports: [CommonModule],
  templateUrl: './message.component.html',
  styleUrl: './message.component.css',
})
export class MessageComponent {

  //Variable para guardar el ultimo mensaje recibido del servicio de mensajes.
lastMessage?: Message;

//Inyectamos el servicio de mensajes para subscribirnos a los mensajes y actualizar la variable lastMessage 
// cada vez que se reciba un nuevo mensaje.
constructor(private messageService: MessageService){
        messageService.messages.subscribe((msg: Message | undefined) => this.lastMessage = msg)
    }
}
```

**message.component.html**
```html
<!-- Platnilla sencilla para mostrar los mensajes de estado del formulario-->

<div *ngIf="lastMessage" class="bg-info text-white p-2 text-center"
     [ngClass]="{'bg-danger': lastMessage.error}">
    <h4>{{lastMessage.text}}</h4>
</div>
```

**Explicación por bloques**

**1) Modelo de mensaje**
```ts
constructor(public text: string, public error: boolean = false) { }
```
- `text` es el contenido.
- `error` indica si se pinta en rojo.

**2) Escuchar mensajes**
```ts
messageService.messages.subscribe((msg: Message | undefined) => this.lastMessage = msg)
```
- Actualiza la vista cuando llega un mensaje nuevo.

**3) Mostrar en pantalla**
```html
<div *ngIf="lastMessage" [ngClass]="{'bg-danger': lastMessage.error}">
  <h4>{{lastMessage.text}}</h4>
</div>
```
- Si es error, el fondo cambia a rojo.

---

## 🧷 Directivas

### Seleccionar fila
**Archivo:** [src/app/directives/selected-row.ts](src/app/directives/selected-row.ts)

**¿Qué hace?**
Permite seleccionar una fila de la tabla y emitir el curso elegido.

**Código completo**
```ts
import { Directive, EventEmitter, HostBinding, HostListener, Input, Output } from '@angular/core';

//Directiva para seleccionar una fila de la tabla de cursos.
@Directive({
  selector: '[appSelectTableRow]',
})
export class SelectTableRowDirective {
  
  //Input para recibir los datos del curso de la fila.
  @Input('appSelectTableRow') courseData: any;

  //Output para emitir el evento con los datos del curso seleccionado.
  @Output() selected = new EventEmitter<any>();

  //HostBinding para cambiar el cursor a pointer y agregar la clase table-info al pasar el ratón sobre la fila.
  @HostBinding('style.cursor') cursor = 'pointer';

  //HostBinding para agregar la clase table-info al pasar el ratón sobre la fila.
  @HostBinding('class.table-info') isHovered = false;

  //HostListener para detectar el evento mouseenter y mouseleave y cambiar el estado de isHovered.
  @HostListener('mouseenter') onMouseEnter() {
    this.isHovered = true;
  }

  //HostListener para detectar el evento mouseleave y cambiar el estado de isHovered.
  @HostListener('mouseleave') onMouseLeave() {
    this.isHovered = false;
  }

  //HostListener para detectar el evento click y emitir el evento con los datos del curso seleccionado.
  @HostListener('click') onClick() {
    console.log('Fila seleccionada a través de la directiva');
    this.selected.emit(this.courseData);
  }
  constructor() { }

}
```

**Explicación por bloques**

**1) Input y Output**
```ts
@Input('appSelectTableRow') courseData: any;
@Output() selected = new EventEmitter<any>();
```
- Recibe el curso y lo emite al hacer click.

**2) Efectos visuales**
```ts
@HostBinding('style.cursor') cursor = 'pointer';
@HostBinding('class.table-info') isHovered = false;
```
- Cambia el cursor y agrega clase al pasar el ratón.

**3) Eventos del ratón**
```ts
@HostListener('mouseenter') onMouseEnter() { this.isHovered = true; }
@HostListener('mouseleave') onMouseLeave() { this.isHovered = false; }
@HostListener('click') onClick() { this.selected.emit(this.courseData); }
```
- Maneja hover y click desde la fila.

**Ejemplo de uso**
```html
<tr *ngFor="let item of getCourses()"
    [appSelectTableRow]="item"
    (selected)="onRowSelected($event)">
  ...
</tr>
```
- Se aplica sobre la fila.
- `selected` entrega el curso al componente de la tabla.

---

## ✨ Componentes extra

### Buscador
**Archivos:**
- [src/app/core/search-component/search-component.ts](src/app/core/search-component/search-component.ts)
- [src/app/core/search-component/search-component.html](src/app/core/search-component/search-component.html)

**¿Qué hace?**
Permite filtrar cursos por texto y por capacidad mínima.

**Código completo**

**search-component.ts**
```ts
import { Component } from '@angular/core';
import { SharedStateService } from '../shared.state.service';

//Componente para el buscador y filtro de capacidad, el cual realiza las busquedas de palabra y selector a traves de los 
//metodos definidos en el servicio (tenemos acceso al servicio gracias a que lo hemos inyectado en el constructor.)
@Component({
  selector: 'app-search-component',
  imports: [],
  templateUrl: './search-component.html',
  styleUrl: './search-component.css',
})
export class SearchComponent {
  //Inyeccion del servicio
  constructor(private state: SharedStateService){}

  //Metodo para realizar la busqueda de palabra, el cual llama al metodo searchTerm del servicio, 
  // pasando el filtro como parametro.
  onSearch(filter:string){
    this.state.searchTerm(filter);
  }

  //Metodo para realizar el filtro de capacidad, el cual llama al metodo filterCapacity del servicio, 
  // pasando la capacidad como parametro.
  onCapacityChange(capacity: number) {
    this.state.filterCapacity(Number(capacity));
  }
}
```

**search-component.html**
```html
<!-- Plantilla para el campo de búsqueda por titulo y el selector de ocupacion-->

<!--A traves del metodo del componente (onSearch) se busca la palabra escrita en tiempo real -->
<div class="row g-2 bg-light p-3 border rounded mb-5">
  <div class="col-md-8">
    <label class="form-label">Search by Title</label>
    <input type="text" 
           class="form-control" 
           placeholder="Ej Angular..." 
           (input)="onSearch($event.target.value)">
  </div>

  <!-- De igual manera que el anterior, este filstra la busqueda mostrando los cursos con ocupacion superior a la de sus options-->
  <div class="col-md-4">
    <label class="form-label">Min. Capacity</label>
    <select class="form-select" (change)="onCapacityChange($any($event.target).value)">
      <option value="0">all</option>
      <option value="10">+10</option>
      <option value="20">+30</option>
      <option value="50">+50</option>
    </select>
  </div>
</div>
```

**Explicación por bloques**

**1) Envío de filtros**
```ts
onSearch(filter:string){ this.state.searchTerm(filter); }
onCapacityChange(capacity: number) { this.state.filterCapacity(Number(capacity)); }
```
- Cada cambio emite un evento al servicio.

**2) Inputs en la vista**
```html
<input (input)="onSearch($event.target.value)">
<select (change)="onCapacityChange($any($event.target).value)">
```
- En tiempo real se actualiza la tabla.

---

### Fila seleccionada
**Archivos:**
- [src/app/core/selected-row/selected-row.ts](src/app/core/selected-row/selected-row.ts)
- [src/app/core/selected-row/selected-row.html](src/app/core/selected-row/selected-row.html)

**¿Qué hace?**
Muestra los detalles del curso seleccionado y permite cerrarlos.

**Código completo**

**selected-row.ts**
```ts
import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Course } from '../../model/course.model';
import { PercentCapacityPipe } from '../percent-capacity-pipe';

@Component({
  selector: 'app-selected-row',
  imports: [CommonModule, PercentCapacityPipe],
  templateUrl: './selected-row.html',
  styleUrl: './selected-row.css',
})
export class SelectedRowComponent {

    // Recibe el curso seleccionado como input
  @Input() course: Course | null = null;
  // Emite un evento para cerrar la vista de detalles
  @Output() close = new EventEmitter<void>();

  // Método para emitir el evento de cierre
  onClose() {
    this.close.emit();
  }

}
```

**selected-row.html**
```html
<!-- Componente para mostrar los detalles del curso seleccionado -->

<!--Esa "Carpeta" solo se mostrará si hay un curso en el input del componente-->
<div *ngIf="course" class="folder-container mb-5">
    <div class="folder-tab"></div>

    <div class="folder-body">
        <div class="d-flex justify-content-between align-items-center mb-2">
            <h4 class="folder-title mb-0">
                <i class="bi bi-folder2-open"></i> Course ID: {{ course.id }}
            </h4>
            <!-- Botón para cerrar la vista de detalles -->
            <button class="btn-close" (click)="onClose()"></button>
        </div>
        
        <hr>
        <!-- Detalles del curso -->
        <div class="row g-3">
            <div class="col-md-6">
                <p class="mb-1 text-muted small text-uppercase">Title</p>
                <h5 class="fw-bold">{{ course.title }}</h5>
            </div>
            <div class="col-md-6">
                <p class="mb-1 text-muted small text-uppercase">Seat Capacity</p>
                <h5 class="fw-bold">{{ course.seatCapacity }}</h5>
            </div>
            <!--Aqui he vuelto a usar la pipe para sacar la cantidad de asientos libres del curso seleccionado-->
            <div class="col-12 mt-3">
                <div class="p-3 bg-white border rounded shadow-sm">
                    <p class="mb-0"
                    [ngClass]="(course.percentageOccupancy ?? 0) < 100 ? 'text-success text-success' : 'text-danger text-danger'"><strong>Instructor:</strong>
                    {{ course.seatCapacity | percentCapacityPipe: (course.percentageOccupancy ?? 0) }} seats</p>
                </div>
            </div>
            <div class="col-12 mt-3">
                <div class="p-3 bg-white border rounded shadow-sm">
                    <p class="mb-0"><strong>Instructor:</strong> {{ course.instructorName }}</p>
                </div>
            </div>

            <div class="col-12 mt-3">
                <div class="p-3 bg-white border rounded shadow-sm">
                    <p class="mb-0"><strong>Description:</strong> {{ course.description }}</p>
                </div>
            </div>
        </div>
    </div>
</div>
```

**Explicación por bloques**

**1) Entrada y salida**
```ts
@Input() course: Course | null = null;
@Output() close = new EventEmitter<void>();
```
- Recibe un curso y avisa cuando el usuario cierra.

**2) Botón cerrar**
```ts
onClose() { this.close.emit(); }
```
- Emite el evento para que App oculte el detalle.

---

## 🧪 Pipes

### Capacidad disponible
**Archivo:** [src/app/core/percent-capacity-pipe.ts](src/app/core/percent-capacity-pipe.ts)

**¿Qué hace?**
Calcula cuántos asientos quedan libres a partir del porcentaje de ocupación.

**Código completo**
```ts
import { Pipe, PipeTransform } from '@angular/core';

//Pipe personalizada para calcular el numero de asientos disponibles segun el porcentaje de 
//ocupacion que tenga el curso. Recibe el numero total de asientos y el porcentaje de ocupacion,
//  y devuelve el numero de asientos disponibles redondeado.
@Pipe({
  name: 'percentCapacityPipe',
})
export class PercentCapacityPipe implements PipeTransform {
  defaultRate : number =10;

  transform(value: any, rate?: any): number {
    let valueNumber =Number.parseFloat(value)
    let rateNumber = rate === undefined?
    this.defaultRate : Number.parseInt(rate);
    let returnValue =Math.round(valueNumber - (valueNumber *(rateNumber/100)));
    return returnValue;
  }

}
```

**Explicación por bloques**

**1) Valor por defecto**
```ts
defaultRate : number =10;
```
- Si no se pasa porcentaje, usa 10% por defecto.

**2) Cálculo**
```ts
let valueNumber = Number.parseFloat(value)
let rateNumber = rate === undefined ? this.defaultRate : Number.parseInt(rate);
let returnValue = Math.round(valueNumber - (valueNumber *(rateNumber/100)));
return returnValue;
```
- Convierte a número.
- Resta el porcentaje ocupado.
- Redondea el resultado.

**Ejemplo de uso**
```html
{{ item.seatCapacity | percentCapacityPipe: (item.percentageOccupancy ?? 0) }} / {{ item.seatCapacity }} seats
```
- Muestra asientos libres de cada curso.

---

## ✅ Resumen rápido del flujo
1) El usuario escribe en el buscador o filtra capacidad.
2) El servicio de estado emite esos cambios.
3) La tabla filtra y muestra resultados.
4) Al seleccionar una fila, se actualiza el curso seleccionado.
5) El formulario entra en modo edición para ese curso.
6) Los mensajes informan si todo fue bien o si hay errores.

---

Si quieres, puedo añadir un diagrama de flujo o un mapa visual de componentes para estudiar más rápido.