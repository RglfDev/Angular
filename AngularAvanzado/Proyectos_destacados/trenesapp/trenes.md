# 🚆 TrenesApp — Guía sencilla del proyecto

> Fecha: 17 de febrero de 2026

## 🧭 Índice general
1. [📁 Estructura del proyecto](#-estructura-del-proyecto)
2. [🎯 ¿Para qué sirve este proyecto?](#-para-que-sirve-este-proyecto)
3. [🧰 Tecnologías y aspectos que se tocan](#-tecnologias-y-aspectos-que-se-tocan)
4. [⚙️ Paso 1: Crear el proyecto + instalar dependencias](#️-paso-1-crear-el-proyecto--instalar-dependencias)
5. [🧩 Paso 2: Configurar angular.json (Bootstrap)](#-paso-2-configurar-angularjson-bootstrap)
6. [🧪 Paso 3: Configurar tsconfig.json (ESNext + Bundler)](#-paso-3-configurar-tsconfigjson-esnext--bundler)
7. [🧠 Paso 4: Configurar main.ts (Zone + Bootstrap)](#-paso-4-configurar-maints-zone--bootstrap)
8. [🗂️ Paso 5: Crear restData.json (API falsa con json-server)](#-paso-5-crear-restdatjson-api-falsa-con-json-server)
9. [⚡ app.config.ts (proveedores y configuración global)](#-appconfigts-proveedores-y-configuracion-global)
10. [🧩 Modelo de datos: train.model.ts](#-modelo-de-datos-trainmodelts)
11. [📦 Repositorio: repository.model.ts](#-repositorio-repositorymodelts)
12. [📌 Importaciones en app.config.ts (resumen final)](#-importaciones-en-appconfigts-resumen-final)
13. [🧭 Estado compartido: shared-state.service.ts](#-estado-compartido-shared-stateservicets)
14. [📝 Componente Formulario: train-form](#-componente-formulario-train-form)
15. [🧾 Template del Formulario: train-form.html](#-template-del-formulario-train-formhtml)
16. [📊 Componente Tabla: train-list](#-componente-tabla-train-list)
17. [📋 Template de la Tabla: train-list.html](#-template-de-la-tabla-train-listhtml)
18. [🏠 App raíz: app.ts y app.html](#-app-raiz-appts-y-apphtml)
19. [✨ Directivas: highlight y show-on-hover](#-directivas-highlight-y-show-on-hover)
20. [🧪 Pipes: train-name y train-status](#-pipes-train-name-y-train-status)

---

## 📁 Estructura del proyecto

```
trenesapp/
├─ angular.json
├─ package.json
├─ README.md
├─ restData.json
├─ tsconfig.app.json
├─ tsconfig.json
├─ tsconfig.spec.json
├─ public/
└─ src/
   ├─ index.html
   ├─ main.ts
   ├─ pasos.md
   ├─ rest.datasource.ts
   ├─ styles.css
   └─ app/
      ├─ app.config.ts
      ├─ app.css
      ├─ app.html
      ├─ app.ts
      ├─ shared.state.service.ts
      ├─ components/
      │  ├─ header.component/
      │  ├─ train-form.component/
      │  └─ train-list.component/
      ├─ directives/
      │  ├─ highlight.directive.ts
      │  └─ show-on-hover.directive.ts
      └─ pipes/
         ├─ train-name.pipe.ts
         └─ train-status.pipe.ts
   └─ model/
      ├─ repository.model.ts
      └─ train.model.ts
```

---

## 🎯 ¿Para qué sirve este proyecto?

Este proyecto es una **mini aplicación CRUD** para **gestionar trenes**:

- **Listar trenes** desde una API REST.
- **Crear** nuevos trenes.
- **Editar** trenes existentes.
- **Eliminar** trenes.

Es ideal para aprender **Angular moderno** con un ejemplo real, sencillo y ordenado.

---

## 🧰 Tecnologías y aspectos que se tocan

✅ **HttpClient** para consumo de API REST.  
✅ **JSON Server** para simular el backend.  
✅ **Directivas personalizadas** para mejorar la UI.  
✅ **Pipes personalizados** para formatear datos.  
✅ **Reactive Forms** con validaciones.  
✅ **Bootstrap** para estilos rápidos y limpios.  

---

## ⚙️ Paso 1: Crear el proyecto + instalar dependencias

Comando para crear el proyecto:

```
ng new trenesapp --routing false --style css --skip-git --skip-tests
```

Instalación de dependencias:

```
npm i json-server@latest
npm i bootstrap
```

---

## 🧩 Paso 2: Configurar angular.json (Bootstrap)

Aquí se agrega el CSS de Bootstrap en el array de `styles`.

✅ **Archivo completo:**

```json
{
  "$schema": "./node_modules/@angular/cli/lib/config/schema.json",
  "version": 1,
  "cli": {
    "packageManager": "npm"
  },
  "newProjectRoot": "projects",
  "projects": {
    "trenesapp": {
      "projectType": "application",
      "schematics": {
        "@schematics/angular:class": {
          "skipTests": true
        },
        "@schematics/angular:component": {
          "skipTests": true
        },
        "@schematics/angular:directive": {
          "skipTests": true
        },
        "@schematics/angular:guard": {
          "skipTests": true
        },
        "@schematics/angular:interceptor": {
          "skipTests": true
        },
        "@schematics/angular:pipe": {
          "skipTests": true
        },
        "@schematics/angular:resolver": {
          "skipTests": true
        },
        "@schematics/angular:service": {
          "skipTests": true
        }
      },
      "root": "",
      "sourceRoot": "src",
      "prefix": "app",
      "architect": {
        "build": {
          "builder": "@angular/build:application",
          "options": {
            "browser": "src/main.ts",
            "tsConfig": "tsconfig.app.json",
            "assets": [
              {
                "glob": "**/*",
                "input": "public"
              }
            ],
            "styles": [
              "src/styles.css",
              "node_modules/bootstrap/dist/css/bootstrap.min.css"
            ]
          },
          "configurations": {
            "production": {
              "budgets": [
                {
                  "type": "initial",
                  "maximumWarning": "500kB",
                  "maximumError": "1MB"
                },
                {
                  "type": "anyComponentStyle",
                  "maximumWarning": "4kB",
                  "maximumError": "8kB"
                }
              ],
              "outputHashing": "all"
            },
            "development": {
              "optimization": false,
              "extractLicenses": false,
              "sourceMap": true
            }
          },
          "defaultConfiguration": "production"
        },
        "serve": {
          "builder": "@angular/build:dev-server",
          "configurations": {
            "production": {
              "buildTarget": "trenesapp:build:production"
            },
            "development": {
              "buildTarget": "trenesapp:build:development"
            }
          },
          "defaultConfiguration": "development"
        }
      }
    }
  }
}
```

---

## 🧪 Paso 3: Configurar tsconfig.json (ESNext + Bundler)

Aquí activamos **ESNext** y el **moduleResolution bundler**.

✅ **Archivo completo:**

```jsonc
/* To learn more about Typescript configuration file: https://www.typescriptlang.org/docs/handbook/tsconfig-json.html. */
/* To learn more about Angular compiler options: https://angular.dev/reference/configs/angular-compiler-options. */
{
  "compileOnSave": false,
  "compilerOptions": {
    "strict": true,
    "noImplicitOverride": true,
    "noPropertyAccessFromIndexSignature": true,
    "noImplicitReturns": true,
    "noFallthroughCasesInSwitch": true,
    "skipLibCheck": true,
    "isolatedModules": true,
    "experimentalDecorators": true,
    "importHelpers": true,
    "target": "ES2022",
    "module": "esnext",
    "moduleResolution": "bundler",
  },
  "angularCompilerOptions": {
    "enableI18nLegacyMessageIdFormat": false,
    "strictInjectionParameters": true,
    "strictInputAccessModifiers": true,
    "strictTemplates": true
  },
  "files": [],
  "references": [
    {
      "path": "./tsconfig.app.json"
    }
  ]
}
```

---

## 🧠 Paso 4: Configurar main.ts (Zone + Bootstrap)

Aquí importamos **zone.js** y el CSS de **Bootstrap** desde el punto de arranque.

✅ **Archivo completo:**

```ts
import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { App } from './app/app';
import 'zone.js';
import 'bootstrap/dist/css/bootstrap.min.css';

bootstrapApplication(App, appConfig)
  .catch((err) => console.error(err));
```

---

## 🗂️ Paso 5: Crear restData.json (API falsa con json-server)

Este archivo vive en la **raíz** y es la base de datos que leerá JSON Server.

✅ **Archivo completo:**

```json
{
  "trains": [
    {
      "id": "1",
      "name": "intercity express",
      "departure": "2025-01-15T08:30:00",
      "destination": "Madrid"
    },
    {
      "id": "2",
      "name": "regional commuter",
      "departure": "2025-01-15T10:45:00",
      "destination": "Barcelona"
    },
    {
      "id": "3",
      "name": "high speed train",
      "departure": "2025-01-14T18:15:00",
      "destination": "Sevilla"
    },
    {
      "id": "4",
      "name": "night sleeper",
      "departure": "2025-01-25T22:30",
      "destination": "Cartago"
    },
    {
      "id": "5",
      "name": "freight carrier",
      "departure": "2025-01-15T04:00:00",
      "destination": "Bilbao"
    },
    {
      "id": "9e8d",
      "name": "Ave",
      "departure": "2026-02-18T23:02",
      "destination": "Benalmadena"
    },
    {
      "id": "896e",
      "name": "Prueba",
      "departure": "2026-02-16T23:08",
      "destination": "Bilbaos"
    },
    {
      "id": "4cb1",
      "name": null,
      "departure": null,
      "destination": null
    }
  ]
}
```

---

## ⚡ app.config.ts (proveedores y configuración global)

Aquí declaramos los **providers globales** de la app, como el HttpClient y el acceso al REST.

✅ **Archivo completo:**

```ts
import { ApplicationConfig, provideBrowserGlobalErrorListeners, provideZoneChangeDetection } from '@angular/core';
import { REST_URL, RestDataSource } from '../rest.datasource';
import { Model } from '../model/repository.model';
import { provideHttpClient } from '@angular/common/http';

export const appConfig: ApplicationConfig = {
  providers: [provideZoneChangeDetection({ eventCoalescing: true }),
    provideBrowserGlobalErrorListeners(),
    provideHttpClient(),
    Model, RestDataSource,
    {provide: REST_URL, useValue: "http://localhost:3500/trains"}
  ]
};
```

### Explicación línea por línea (sencilla)

- ✅ `provideZoneChangeDetection({ eventCoalescing: true })`  
  Agrupa eventos para que Angular haga menos renderizados. **Esto se apoya en zone.js**.

- ✅ `provideBrowserGlobalErrorListeners()`  
  Captura errores globales del navegador.

- ✅ `provideHttpClient()`  
  Habilita `HttpClient` en toda la app.

- ✅ `Model, RestDataSource`  
  Registra el **repositorio** y el **servicio REST**.

- ✅ `{ provide: REST_URL, useValue: "http://localhost:3500/trains" }`  
  Guarda la URL base del backend para usarla en `RestDataSource`.

---

## 🧩 Modelo de datos: train.model.ts

Este archivo define la **estructura de un tren**.

✅ **Archivo completo:**

```ts
export class Train {
    constructor(
        public id?: number,
        public name?: string,
        public departure?: Date,
        public destination?:string
    ){}
}
```

### Explicación sencilla
- `id` → identificador único.
- `name` → nombre del tren.
- `departure` → fecha y hora de salida.
- `destination` → destino final.

---

## 📦 Repositorio: repository.model.ts

Este archivo **centraliza la lógica de datos**. Es el puente entre la UI y el REST.

✅ **Archivo completo:**

```ts
import { Injectable } from "@angular/core";
import { RestDataSource } from "../rest.datasource";
import { Train } from "./train.model";

@Injectable({
  providedIn: 'root'
})
export class Model {
  private trains: Train[] = new Array<Train>();
  private locator = (p: Train, id: number) => p.id == id;
 
  constructor(private dataSource: RestDataSource) {
    this.trains = new Array<Train>();
    this.dataSource.getData().subscribe(data => this.trains = data);
  }
 
  getTrains(): Train[] {
    return this.trains;
  }
 
  getTrain(id: number): Train | undefined {
    return this.trains.find(p => this.locator(p, id));
  }
  saveTrain(train: any) {
    if (train.id == 0 || train.id == null) {
      this.dataSource.saveTrain(train).subscribe(p => this.trains.push(p));
    } else {
      this.dataSource.updateTrain(train).subscribe(p => {
        let index = this.trains.findIndex(item => this.locator(item, p.id ?? 0));
        this.trains.splice(index, 1, p);
      });
    }
  }
 
  deleteTrain(id: number) {
    this.dataSource.deleteTrain(id).subscribe(() => {
      
    let index = this.trains.findIndex(p => this.locator(p, id));
    if (index > -1) {
      this.trains.splice(index, 1);
    }
  })
}
 
}
```

### Bloque por bloque (con ejemplos)

- **`trains`**: almacena la lista local.  
  Ejemplo: `[{ id: 1, name: 'AVE', ... }]`

- **`locator`**: función para encontrar por id.  
  Ejemplo: `locator(train, 3)` devuelve `true` si el id es 3.

- **Constructor**: carga los datos desde la API.  
  Ejemplo: al iniciar la app, se ejecuta `getData()`.

- **`getTrains()`**: devuelve toda la lista.  
  Ejemplo: el componente tabla la usa para pintar filas.

- **`getTrain(id)`**: devuelve un tren específico.  
  Ejemplo: `getTrain(2)` obtiene el tren con id 2.

- **`saveTrain(train)`**:  
  - Si no hay `id`, crea nuevo (POST).
  - Si hay `id`, actualiza (PUT).
  
  Ejemplo creación:
  ```ts
  model.saveTrain({ name: 'AVE', destination: 'Madrid' })
  ```

  Ejemplo actualización:
  ```ts
  model.saveTrain({ id: 2, name: 'Regional', destination: 'Sevilla' })
  ```

- **`deleteTrain(id)`**: elimina un tren y lo borra localmente.  
  Ejemplo: `deleteTrain(3)`.

---

## 📌 Importaciones en app.config.ts (resumen final)

Aquí **importamos todo lo necesario** (HTTP, modelo, data source, URL base, zone).  
✅ **Código completo otra vez:**

```ts
import { ApplicationConfig, provideBrowserGlobalErrorListeners, provideZoneChangeDetection } from '@angular/core';
import { REST_URL, RestDataSource } from '../rest.datasource';
import { Model } from '../model/repository.model';
import { provideHttpClient } from '@angular/common/http';

export const appConfig: ApplicationConfig = {
  providers: [provideZoneChangeDetection({ eventCoalescing: true }),
    provideBrowserGlobalErrorListeners(),
    provideHttpClient(),
    Model, RestDataSource,
    {provide: REST_URL, useValue: "http://localhost:3500/trains"}
  ]
};
```

---

## 🧭 Estado compartido: shared-state.service.ts

Este servicio **conecta la tabla y el formulario**. Sirve para decirle al formulario si está en modo **crear** o **editar** y, cuando se edita, **qué id de tren** debe cargar.

✅ **Código completo:**

```ts
import { Injectable } from "@angular/core";
import { Observable, Subject } from "rxjs";

export enum MODES{
    CREATE,EDIT
}

export interface StateUpdate{
    id?: number;
    mode: MODES;
}

@Injectable({
    providedIn: 'root'
})


export class SharedStateService {
    private modeValue: MODES = MODES.EDIT;
    private idValue?: number = 0;

    constructor(){
        this.changes = new Subject<StateUpdate>();
    }

    get id(): number | undefined {return this.idValue}
    get mode():MODES {return this.modeValue}

    changes: Observable <StateUpdate>;

    update(mode:MODES, id?: number){
        this.modeValue = mode;
        this.idValue = id;
        (this.changes as Subject<StateUpdate>).next({mode: this.modeValue, id: this.idValue});
    }


}
```

### Bloque por bloque (con ejemplos sencillos)

- **`MODES`**: enum con dos estados.  
  - `MODES.CREATE` → crear nuevo tren.  
  - `MODES.EDIT` → editar uno existente.

  Ejemplo:
  ```ts
  this.state.update(MODES.CREATE);
  ```

- **`StateUpdate`**: define la “forma” del mensaje que se envía.  
  Tiene `mode` y opcionalmente `id`.

  Ejemplo:
  ```ts
  const update: StateUpdate = { mode: MODES.EDIT, id: 3 };
  ```

- **`@Injectable({ providedIn: 'root' })`**: lo hace global y único en toda la app.

- **`modeValue` y `idValue`**: guardan el estado actual.  
  Por defecto: `EDIT` con `id` 0.

- **`changes`**: es un `Observable` que emite los cambios de estado.  
  El formulario se suscribe a esto.

  Ejemplo de suscripción:
  ```ts
  this.state.changes.subscribe(upd => this.handleStateChange(upd));
  ```

- **`update(mode, id?)`**: cambia el estado y lo **emite**.  
  Es la pieza clave.

  Ejemplo para editar:
  ```ts
  this.state.update(MODES.EDIT, 5);
  ```

  Ejemplo para crear:
  ```ts
  this.state.update(MODES.CREATE);
  ```

**En resumen:** la tabla llama a `update()` y el formulario reacciona a los cambios.

---

## 📝 Componente Formulario: train-form

Comando de creación:

```
ng generate component app/components/train-form.component --skip-tests
```

### ✅ Código completo (train-form.component.ts)

```ts
import { Component } from "@angular/core";
import { AbstractControl, FormControl, FormGroup, ReactiveFormsModule, ValidationErrors, Validators } from "@angular/forms";
import { MODES, SharedStateService, StateUpdate } from "../../shared.state.service";
import { Model } from "../../../model/repository.model";
import { Train } from "../../../model/train.model";
import { CommonModule } from "@angular/common";
 
 
@Component({
  selector: 'app-train-form',
  standalone: true,
  templateUrl: './train-form.component.html',
  styleUrls: ['./train-form.component.css'],
  imports: [ReactiveFormsModule, CommonModule],
})
 
export class TrainFormComponent {

  editing:boolean = false;
  train: Train = new Train();

  constructor(private model: Model, private state: SharedStateService){
    this.state.changes.subscribe((upd)=> this.handleStateChange(upd));
  }

  trainForm = new FormGroup({
    name: new FormControl('', [Validators.required, Validators.minLength(3)]),
    departure: new FormControl('',this.futureDateValidator),
    destination: new FormControl('',[Validators.required, Validators.minLength(3)]),
  });


  handleStateChange(newState: StateUpdate) {
  this.editing = newState.mode === MODES.EDIT;

  if (this.editing && newState.id) {
    const found = this.model.getTrain(newState.id);
    if (found) {
  Object.assign(this.train, found);

  this.trainForm.patchValue({
    name: found.name,
    destination: found.destination,
    // Convertimos a Date, pasamos a ISO y cortamos, todo en una línea:
    departure: found.departure ? new Date(found.departure).toISOString().slice(0, 16) : ''
  });

    } else {
      // Si por alguna razón no se encuentra, volvemos a modo creación
      this.editing = false;
      Object.assign(this.train, new Train());
      this.trainForm.reset();
    }
  } else {
    // Si no es modo EDIT, reseteamos el objeto tren
    this.train = new Train();
    this.trainForm.reset();
  }
}
 
  submit() {
    if (this.trainForm.valid) {
      Object.assign(this.train, this.trainForm.value);
      this.model.saveTrain(this.train);
      this.train = new Train();
      this.trainForm.reset();
  }
}

resetForm(){
    this.editing = false;
    this.train = new Train();
    this.trainForm.reset();
  }

futureDateValidator(control: AbstractControl): ValidationErrors | null {
  if (!control.value) return null; // si está vacío, no validamos aquí

  const inputDate = new Date(control.value);
  const now = new Date();

  return inputDate >= now ? null : { pastDate: true };
}

}
```

### Explicación sencilla
- **`editing`**: indica si estamos editando o creando.
- **`train`**: objeto que representa el tren actual.
- **`trainForm`**: formulario reactivo con validaciones.
- **`handleStateChange()`**: escucha cambios del estado compartido.  
  Si el usuario presiona “Editar”, se cargan los datos en el formulario.
- **`submit()`**: guarda o actualiza el tren vía `Model`.
- **`resetForm()`**: limpia el formulario.
- **`futureDateValidator()`**: impide fechas del pasado.

---

## 🧾 Template del Formulario: train-form.html

✅ **Código completo:**

```html
<div class="card shadow-sm mt-5 ">
  <div class="card-header bg-dark text-white">
    <h5 class="mb-0">Gestión de Datos</h5>
  </div>
  
  <div class="card-body">
    <form [formGroup]="trainForm" (ngSubmit)="submit()" class="row g-3">
      
      <!-- Nombre del Tren -->
      <div class="col-12">
        <label class="form-label fw-bold">Nombre del Tren</label>
  
        <input type="text" 
         class="form-control" 
         formControlName="name" 
         placeholder="Ej: Ave"
         [class.is-invalid]="trainForm.get('name')?.invalid && trainForm.get('name')?.touched">

        <div class="invalid-feedback">
          <span *ngIf="trainForm.get('name')?.hasError('required')">El nombre es obligatorio.</span>
          <span *ngIf="trainForm.get('name')?.hasError('minlength')">Mínimo 3 caracteres.</span>
        </div>
      </div>

      <!-- Destino -->
      <div class="col-12">
        <label class="form-label fw-bold">Destino</label>
        <input type="text" 
         class="form-control" 
         formControlName="destination" 
         placeholder="Ej: Madrid"
         [class.is-invalid]="trainForm.get('destination')?.invalid && trainForm.get('destination')?.touched">
  
        <div class="invalid-feedback">
          <span *ngIf="trainForm.get('destination')?.hasError('required')">
            El destino es obligatorio.
          </span>
          <span *ngIf="trainForm.get('destination')?.hasError('minlength')">
            El destino debe tener al menos 3 caracteres.
          </span>
        </div>
      </div>

      <!-- Horario de Salida -->
      <div class="col-12">
        <label class="form-label fw-bold">Horario de Salida</label>
        <input type="datetime-local" 
         class="form-control" 
         formControlName="departure"
         [class.is-invalid]="trainForm.get('departure')?.invalid && trainForm.get('departure')?.touched">
  
        <div class="invalid-feedback">
          <span *ngIf="trainForm.get('departure')?.hasError('required')">
            Debes seleccionar una fecha y hora de salida.
          </span>
          <span *ngIf="trainForm.get('departure')?.hasError('pastDate')">
            El horario de salida debe ser en el futuro.
          </span>
        </div>
      </div>

      <!-- Botones -->
      <div class="col-12 d-flex justify-content-end gap-2 mt-3">
        <button type="button" class="btn btn-outline-secondary" (click)="resetForm()">
          Cancelar / Limpiar
        </button>
        <button type="submit" class="btn btn-success px-4" [disabled]="trainForm.invalid">
          <i class="bi bi-save me-1"></i> 
          {{ editing ? 'Actualizar Tren' : 'Guardar Nuevo Tren' }}
        </button>
      </div>
    </form>
  </div>
</div>
```

### Explicación por bloques
- **`form [formGroup]`**: conecta el HTML con el formulario reactivo.
- **Inputs**: cada input usa `formControlName`.
- **Validaciones**:  
  - `*ngIf` muestra mensajes cuando hay errores.  
  - `[class.is-invalid]` pinta el borde rojo.
- **Botón Guardar**: se desactiva si el formulario es inválido.

---

## 📊 Componente Tabla: train-list

Comando de creación:

```
ng generate component app/components/train-list.component --skip-tests
```

### ✅ Código completo (train-list.component.ts)

```ts
import { Component } from '@angular/core';
import { HighlightDirective } from '../../directives/highlight.directive';
import { ShowOnHoverDirective } from '../../directives/show-on-hover.directive';
import { TrainNamePipe } from '../../pipes/train-name.pipe';
import { TrainStatusPipe } from '../../pipes/train-status.pipe';
import { CommonModule, DatePipe } from '@angular/common';
import { Model } from '../../../model/repository.model';
import { Train } from '../../../model/train.model';
import { MODES, SharedStateService } from '../../shared.state.service';

@Component({
  selector: 'app-train-list',
  standalone: true,
  templateUrl: './train-list.component.html',
  styleUrls: ['./train-list.component.css'],
  imports: [HighlightDirective, ShowOnHoverDirective, TrainNamePipe, TrainStatusPipe, DatePipe, CommonModule, TrainStatusPipe],
})
 
export class TrainListComponent {
  
constructor(private model : Model, private state: SharedStateService) {}

  getTrain(id: number) : Train | undefined{
    return this.model.getTrain(id);
  }

  getTrains(): Train[] {
    return this.model.getTrains();
  }

  deleteTrain(id: number){
    this.model.deleteTrain(id);
    this.state.update(MODES.CREATE);

  }
  createTrain(){
    this.state.update(MODES.CREATE);
  }

  editTrain(id?: number){
    this.state.update(MODES.EDIT, id);
    console.log('Editando tren con ID:', id);
  }

}
```

### Explicación bloque a bloque
- **Imports**: directivas, pipes, `DatePipe`, `CommonModule`.
- **Constructor**: recibe `Model` y `SharedStateService`.
- **`getTrains()`**: devuelve la lista de trenes para pintar la tabla.
- **`deleteTrain(id)`**: elimina y vuelve a modo crear.
- **`editTrain(id)`**: cambia a modo edición y avisa al formulario.

---

## 📋 Template de la Tabla: train-list.html

✅ **Código completo:**

```html
<div class="container mt-5 mb-5">

  

  <div class="table-responsive shadow rounded">
    <table class="w-100 align-middle border">

      <thead class="bg-light">
        <tr>
          <th class="p-3">ID</th>
          <th class="p-3">Nombre</th>
          <th class="p-3">Salida</th>
          <th class="p-3">Destino</th>
          <th class="p-3">Estado</th>
          <th class="p-3 text-center">Acciones</th>
        </tr>
      </thead>

      <tbody>
        <tr *ngFor="let train of getTrains()" highlight="lightblue">

          <td class="p-3 fw-bold">
            {{ train.id }}
          </td>

          <td class="p-3">
            <span class="text-uppercase">
              {{ train.name ?? 'Sin nombre' | trainName }}
            </span>
          </td>

          <td class="p-3">
            <p class="mb-0">
              Horario completo: {{ train.departure | date: 'shortTime' }}
            </p>
          </td>

          <td class="p-3">
            {{ train.destination }}
          </td>

          <td class="p-3">
            <span
              class="badge"
              [ngClass]="{
                'bg-success': (train.departure | trainStatus) === 'On Time',
                'bg-secondary': (train.departure | trainStatus) === 'Departed'
              }">
              {{ train.departure | trainStatus }}
            </span>
          </td>

          <td class="p-3 text-center">
            <div class="d-flex justify-content-center gap-2">
              <button class="btn btn-sm btn-outline-warning"
                      (click)="editTrain(train.id ?? 0)">
                Editar
              </button>

              <button class="btn btn-sm btn-outline-danger"
                      (click)="deleteTrain(train.id ?? 0)">
                Borrar
              </button>
            </div>
          </td>

        </tr>
      </tbody>

    </table>
  </div>

  <div *ngIf="getTrains().length === 0"
       class="alert alert-info mt-4">
    No hay trenes disponibles en el servidor actualmente.
  </div>

  <div class="mt-4">
    <button class="btn btn-primary"
            (click)="createTrain()">
      Agregar Nuevo Tren
    </button>
  </div>

</div>
```

### Explicación por bloques
- **`*ngFor`**: recorre la lista de trenes.
- **`highlight="lightblue"`**: aplica la directiva personalizada.
- **`trainName`**: formatea el nombre.
- **`trainStatus`**: devuelve “On Time” o “Departed”.
- **`[ngClass]`**: cambia el color del badge según el estado.
- **Botones**: llaman a `editTrain()` o `deleteTrain()`.
- **`*ngIf` final**: mensaje cuando no hay datos.

---

## 🏠 App raíz: app.ts y app.html

### ✅ app.ts completo

```ts
import { Component, signal } from '@angular/core';
import { HeaderComponent } from './components/header.component/header.component';
import { TrainListComponent } from './components/train-list.component/train-list.component';
import { TrainFormComponent } from './components/train-form.component/train-form.component';

@Component({
  selector: 'app-root',
  imports: [HeaderComponent, TrainListComponent, TrainFormComponent ],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('trenesapp');
}
```

**Explicación sencilla**:
- Se importan los componentes.
- Se usa `signal()` para el título (estado simple).

### ✅ app.html completo

```html
<app-header></app-header>

<div class="container mt-4">
<div class="d-flex justify-content-between align-items-center mb-4">
    <h2 class="text-primary fw-bold">Lista de Trenes</h2>
  </div>
  <div class="row">

    <!-- Tabla izquierda -->
    <div class="col-md-8">
      <app-train-list></app-train-list>
    </div>

    <!-- Formulario derecha -->
    <div class="col-md-4">
      <app-train-form></app-train-form>
    </div>

  </div>

</div>
```

**Explicación sencilla**:
- Encabezado arriba.
- Tabla a la izquierda y formulario a la derecha.

---

## ✨ Directivas: highlight y show-on-hover

### ✅ highlight.directive.ts

```ts
import { Directive, ElementRef, HostListener, Input } from '@angular/core';
 
@Directive({
  selector: '[highlight]',
  standalone: true,
})
export class HighlightDirective {
  @Input('highlight') color: string = 'lightblue';
 
  constructor(private el: ElementRef) { }
 
  @HostListener('mouseenter') onMouseEnter() {
    this.el.nativeElement.style.backgroundColor = this.color;
  }
 
  @HostListener('mouseleave') onMouseLeave() {
    this.el.nativeElement.style.backgroundColor = '';
  }
}
```

**Cómo se usa en HTML:**

```html
<tr *ngFor="let train of getTrains()" highlight="lightblue"> ... </tr>
```

### ✅ show-on-hover.directive.ts

```ts
import { Directive, TemplateRef, ViewContainerRef, HostListener, ElementRef } from '@angular/core';
 
@Directive({
  selector: '[showOnHover]',
  standalone: true,
})
export class ShowOnHoverDirective {
  constructor(private el: ElementRef) {
    // Ocultamos el elemento al inicio
    this.el.nativeElement.style.display = 'none';
  }

  @HostListener('mouseenter')
  onMouseEnter() {
    this.el.nativeElement.style.display = 'block';
  }

  @HostListener('mouseleave')
  onMouseLeave() {
    this.el.nativeElement.style.display = 'none';
  }
}
```

**Cómo se usaría en HTML (ejemplo):**

```html
<div showOnHover>Texto que aparece al pasar el mouse</div>
```

---

## 🧪 Pipes: train-name y train-status

### ✅ train-name.pipe.ts

```ts
import { Pipe, PipeTransform } from '@angular/core';
 
@Pipe({
  name: 'trainName',
  standalone: true,
})
export class TrainNamePipe implements PipeTransform {
  transform(value: string): string {
    return value.charAt(0).toUpperCase() + value.slice(1).toLowerCase();
  }
}
```

**Uso en HTML:**

```html
{{ train.name ?? 'Sin nombre' | trainName }}
```

---

### ✅ train-status.pipe.ts

```ts
import { Pipe, PipeTransform } from '@angular/core';
 
@Pipe({
  name: 'trainStatus',
  standalone: true,
})
export class TrainStatusPipe implements PipeTransform {
  transform(departure: any): string {
    const currentTime = new Date().getTime();
    const departureTime = new Date(departure).getTime();
 
    return departureTime > currentTime ? 'On Time' : 'Departed';
  }
}
```

**Uso en HTML:**

```html
{{ train.departure | trainStatus }}
```

---

✅ ¡Listo! Esta guía está pensada para aprender paso a paso, sin complicaciones. Si quieres que agregue más detalles o una sección de pruebas, dímelo y lo preparo.
