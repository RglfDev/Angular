# Guía para Montar el Proyecto de Bandas

Este proyecto se centra en la creación de una aplicación Angular que gestiona bandas musicales. A lo largo de este proyecto, se abordan varios aspectos importantes de Angular, incluyendo:

- **Routing**: Manejo de la navegación entre diferentes componentes de la aplicación.
- **Reactive Forms**: Implementación de formularios reactivos para la entrada de datos.
- **Servicios**: Uso de servicios para manejar la lógica de negocio y la comunicación con APIs.
- **Modelado de Datos**: Definición de modelos para estructurar los datos de la aplicación.

## Índice

1. [Instalación del Proyecto](#instalacion-del-proyecto)
2. [Configurar angular.json](#configurar-angularjson)
3. [Configurar tsconfig.json](#configurar-tsconfigjson)
4. [package.json](#packagejson)
5. [Importaciones en main.ts](#importaciones-en-maints)
6. [Datos en resData.json](#datos-en-resdatajson)
7. [Configurar app.config.ts](#configurar-appconfigts)
8. [Explicación de band.model.ts](#explicacion-de-bandmodelts)
9. [Explicación de dataSourceService](#explicacion-de-datasourceservice)
10. [Explicación de band-repository.ts](#explicacion-de-band-repositoryts)
11. [Explicación del Componente del Formulario](#explicacion-del-componente-del-formulario)
12. [Explicación del Componente de la Tabla](#explicacion-del-componente-de-la-tabla)
13. [Explicación del Componente del Home](#explicacion-del-componente-del-home)
14. [Explicación del Componente del NavBar](#explicacion-del-componente-del-navbar)
15. [Explicación del Archivo de Rutas](#explicacion-del-archivo-de-rutas)

---

## Instalación del Proyecto

Para comenzar, necesitamos tener instalado **Node.js**. Luego, ejecuta los siguientes comandos:

```bash
ng new repasouno --routing true --style css --skip-git --skip-tests
npm i json
npm i bootstrap@latest
npm install json-server@0.17.4
npm i zone.js
```

## Configurar angular.json

En el archivo `angular.json`, hemos añadido la siguiente línea:

```json
"styles": ["src/styles.css", "node_modules/bootstrap/dist/css/bootstrap.min.css"]
```

Esto permite que Bootstrap se utilice en nuestra aplicación, mejorando el estilo visual.

## Configurar tsconfig.json

En el archivo `tsconfig.json`, se ha introducido la siguiente sección:

```json
"module": "esnext",
"moduleResolution": "bundler",
```

Esto asegura que el proyecto utilice las últimas características de ES y que la resolución de módulos sea adecuada para el bundler.

## package.json

En el archivo `package.json`, hemos añadido la siguiente línea:

```json
"test": "ng test",
"json": "json-server -p 3500 restData.json"
```

Esto permite ejecutar pruebas y configurar un servidor JSON para simular una API.

## Importaciones en main.ts

En el archivo `main.ts`, se importan Bootstrap y Zone.js:

```typescript
import 'bootstrap';
import 'zone.js';
```

Esto asegura que las funcionalidades de Bootstrap y la detección de cambios de Angular estén disponibles en la aplicación.

## Datos en resData.json

El archivo `resData.json` es utilizado para almacenar datos de inicio que simulan una API. Esto permite que la aplicación funcione sin necesidad de un backend real durante el desarrollo.

## Configurar app.config.ts

En el archivo `app.config.ts`, se configura el proveedor de datos:

```typescript
@Injectable({ providedIn: 'root' })
export class AppConfig {
  // Configuración de la aplicación
}
```

Esto permite que la configuración de la aplicación esté disponible en toda la aplicación.

## Explicación de band.model.ts

El archivo `band.model.ts` define el modelo de datos para las bandas:

```typescript
interface Band {
  id?: number;
  name?: string;
  originCountry?: string;
  yearFormed?: Date;
  genres?: string[];
}
```

Esto establece la estructura de los datos que se manejarán en la aplicación.

## Explicación de band-repository.ts

El archivo `band-repository.ts` contiene la clase `BandModel` que gestiona toda la lógica de interacción con los datos de bandas. Esta clase actúa como un gestor central que coordina la comunicación entre el servicio de datos y los componentes de la aplicación.

### 📋 Código Completo

```typescript
import { Injectable } from '@angular/core';
import { DataSourceService } from '../service/data-source';

@Injectable({
  providedIn: 'root',
})
export class BandModel {
  bands: Band[] = [];

  constructor(private dataSourceService: DataSourceService) {
    this.bands = new Array<Band>();
    this.dataSourceService.getData().subscribe((data) => {
      this.bands = data;
    });
  }
  getBands(): Band[] {
    return this.bands;
  }

  getBand(id: number): Band | undefined {
    return this.bands.find((p) => p.id === id);
  }

  saveBand(band: Band) {
    if (band.id === 0 || band.id === undefined) {
      this.dataSourceService.savePBand(band).subscribe((savedBand) => {
        this.bands.push(savedBand);
      });
    } else {
      this.dataSourceService.updateBand(band).subscribe((updatedBand) => {
        const index = this.bands.findIndex((item) => item.id === updatedBand.id);
        if (index >= 0) {
          this.bands.splice(index, 1, updatedBand);
        }
      });
    }
  }

  deleteBand(id: number) {
    this.dataSourceService.deleteBand(id).subscribe(() => {
      const index = this.bands.findIndex((p) => p.id === id);
      if (index >= 0) {
        this.bands.splice(index, 1);
      }
    });
  }
}
```

### 🔍 Explicación Bloque a Bloque

#### **1️⃣ Decorador @Injectable**

```typescript
@Injectable({
  providedIn: 'root',
})
```

Este decorador hace que la clase sea inyectable en toda la aplicación. El parámetro `providedIn: 'root'` significa que esta clase está disponible globalmente, sin necesidad de declararla en ningún módulo. Cualquier componente o servicio puede acceder a ella.

---

#### **2️⃣ Variable privada `bands`**

```typescript
bands: Band[] = [];
```

Esta es una variable privada que almacena el array de bandas. Se inicializa como un array vacío. Esta variable mantiene en memoria todas las bandas que se cargan desde el servicio, permitiendo que los componentes accedan a ellas sin necesidad de hacer nuevas peticiones al servidor cada vez.

---

#### **3️⃣ Constructor**

```typescript
constructor(private dataSourceService: DataSourceService) {
  this.bands = new Array<Band>();
  this.dataSourceService.getData().subscribe((data) => {
    this.bands = data;
  });
}
```

El constructor hace tres cosas importantes:

- **Inyecta el servicio `DataSourceService`**: Esto permite que la clase tenga acceso a los métodos HTTP del servicio.
- **Inicializa el array `bands`**: Crea un nuevo array vacío de tipo `Band[]`.
- **Carga los datos al iniciar**: Llama al método `getData()` del servicio y se suscribe a los datos que devuelve. Cuando llegan los datos, los asigna a la variable `bands`.

---

#### **4️⃣ Método `getBands()`**

```typescript
getBands(): Band[] {
  return this.bands;
}
```

Este método es muy simple: devuelve el array `bands` completo. Los componentes lo usan para obtener la lista de todas las bandas disponibles en la aplicación. Es útil porque centraliza el acceso a los datos.

---

#### **5️⃣ Método `getBand(id)`**

```typescript
getBand(id: number): Band | undefined {
  return this.bands.find((p) => p.id === id);
}
```

Este método busca una banda específica por su ID. Utiliza el método `find()` para recorrer el array y devuelve la primera banda cuyo `id` coincida con el parámetro. Si no encuentra ninguna, devuelve `undefined`. Es útil para obtener los detalles de una banda específica.

---

#### **6️⃣ Método `saveBand(band)` - Guardar o Actualizar**

```typescript
saveBand(band: Band) {
  if (band.id === 0 || band.id === undefined) {
    this.dataSourceService.savePBand(band).subscribe((savedBand) => {
      this.bands.push(savedBand);
    });
  } else {
    this.dataSourceService.updateBand(band).subscribe((updatedBand) => {
      const index = this.bands.findIndex((item) => item.id === updatedBand.id);
      if (index >= 0) {
        this.bands.splice(index, 1, updatedBand);
      }
    });
  }
}
```

Este método maneja tanto la creación de nuevas bandas como la actualización de existentes:

- **Si es nueva** (`id === 0` o `undefined`):
  - Llama a `savePBand()` del servicio para guardarla en el servidor.
  - Cuando llega la respuesta con el ID generado, añade la banda al array local con `push()`.

- **Si es existente** (tiene un `id`):
  - Llama a `updateBand()` del servicio para actualizarla en el servidor.
  - Encuentra la posición de la banda en el array con `findIndex()`.
  - Usa `splice()` para reemplazar la banda antigua con la actualizada.

---

#### **7️⃣ Método `deleteBand(id)`**

```typescript
deleteBand(id: number) {
  this.dataSourceService.deleteBand(id).subscribe(() => {
    const index = this.bands.findIndex((p) => p.id === id);
    if (index >= 0) {
      this.bands.splice(index, 1);
    }
  });
}
```

Este método elimina una banda:

- Llama a `deleteBand()` del servicio para eliminarla del servidor.
- Una vez que se confirma la eliminación, encuentra el índice de la banda en el array.
- Usa `splice()` para remover la banda del array local.
- La condición `if (index >= 0)` asegura que la banda existe antes de intentar eliminarla.

## Explicación de dataSourceService

El servicio `dataSourceService` maneja la lógica de negocio:

```typescript
@Injectable({ providedIn: 'root' })
export class DataSourceService {
  constructor(
    private http: HttpClient,
    @Inject(URL_API) private apiUrl: string,
  ) {}

  getData(): Observable<Band[]> {
    return this.sendRequest<Band[]>('GET', this.apiUrl);
  }

  savePBand(band: Band): Observable<Band> {
    return this.sendRequest<Band>('POST', this.apiUrl, band);
  }

  updateBand(band: Band): Observable<Band> {
    return this.sendRequest<Band>('PUT', `${this.apiUrl}/${band.id}`, band);
  }

  deleteBand(id: number): Observable<any> {
    return this.sendRequest('DELETE', `${this.apiUrl}/${id}`);
  }

  private sendRequest<T>(verb: string, url: string, body?: Band): Observable<T> {
    let myHHeaders = new HttpHeaders();
    myHHeaders = myHHeaders.set('Access-key', '<secrets>');
    myHHeaders = myHHeaders.set('Application-Name', ['RepasoArray']);

    return this.http.request<T>(verb, url, {
      body: body,
      headers: myHHeaders,
    });
  }
}
```

- **private sendRequest<T>(verb: string, url: string, body?: Band)**: Método privado que envía solicitudes HTTP.
- **getData()**: Método que obtiene los datos de las bandas.
- **savePBand(band: Band)**: Método que guarda una nueva banda.
- **updateBand(band: Band)**: Método que actualiza una banda existente.
- **deleteBand(id: number)**: Método que elimina una banda por su ID.

- **constructor(private dataSource: DataSourceService)**: Inyecta el servicio de datos.
- **fetchBands()**: Método que obtiene las bandas del servicio.

## Explicación del Componente del Formulario

### 📄 band-form.ts

El componente del formulario maneja la entrada y edición de datos de bandas. Permite crear nuevas bandas o editar las existentes con validaciones y un FormArray para manejar múltiples géneros musicales.

#### 🔧 Código Completo

```typescript
import { Component } from '@angular/core';
import {
  AbstractControl,
  FormArray,
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  ValidationErrors,
  Validators,
} from '@angular/forms';
import { BandModel } from '../../model/band-repository';
import { ActivatedRoute, Router } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-band-form',
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './band-form.html',
  styleUrl: './band-form.css',
})
export class BandForm {
  editing: boolean = false;
  bandForm: FormGroup;
  productId?: number;
  band?: Band;

  constructor(
    public model: BandModel,
    private router: Router,
    private activeRouter: ActivatedRoute,
    private fb: FormBuilder,
  ) {
    this.bandForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(3)]],
      originCountry: ['', Validators.required],
      yearFormed: ['', [Validators.required, this.yearNotFutureValidator]],
      genres: this.fb.array([this.createGenre()]),
    });

    this.activeRouter.params.subscribe((params) => {
      const idParam = Number(params['id']);
      if (idParam) {
        this.productId = idParam;
        this.editing = true;
        this.band = this.model.getBand(idParam);
        if (!this.band) {
          this.router.navigate(['/bands']);
        } else {
          this.rellenarFormulario(this.band);
        }
      }
    });
  }

  get genres(): FormArray {
    return this.bandForm.get('genres') as FormArray;
  }

  get canAddGenre(): boolean {
    const ultimo = this.genres.controls[this.genres.length - 1];
    return ultimo.valid;
  }

  private createGenre(valor: string = ''): AbstractControl {
    return this.fb.control(valor, [Validators.required, Validators.minLength(2)]);
  }

  private rellenarFormulario(band: Band): void {
    this.genres.clear();
    if (band.genres && band.genres?.length > 0) {
      band.genres?.forEach((s: string) => {
        this.genres.push(this.createGenre(s));
      });
    } else {
      this.genres.push(this.createGenre());
    }

    this.bandForm.patchValue({
      name: band.name,
      originCountry: band.originCountry,
      yearFormed: band.yearFormed ? new Date(band.yearFormed).toISOString().substring(0, 7) : '',
    });
  }

  addGenre(): void {
    if (!this.canAddGenre) return;
    this.genres.push(this.createGenre());
  }

  deleteGenre(index: number): void {
    if (this.genres.length > 1) {
      this.genres.removeAt(index);
    }
  }

  backToBands() {
    this.router.navigate(['/bands']);
  }

  submitForm(): void {
    if (this.bandForm.valid) {
      if (this.band?.id) {
        const updatedBand = { ...this.band, ...this.bandForm.value };
        this.model.saveBand(updatedBand);
      } else {
        this.model.saveBand(this.bandForm.value);
      }
      this.router.navigate(['/bands']);
      this.bandForm.reset();
    } else {
      this.bandForm.markAllAsTouched();
    }
  }

  yearNotFutureValidator(control: AbstractControl): ValidationErrors | null {
    if (!control.value) return null;
    const yearEntered = new Date(control.value).getFullYear();
    const currentYear = new Date().getFullYear();
    return yearEntered > currentYear ? { futureYear: true } : null;
  }
}
```

#### 📍 Explicación Bloque a Bloque

##### **1️⃣ Variables y Decorador del Componente**

```typescript
@Component({
  selector: 'app-band-form',
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './band-form.html',
  styleUrl: './band-form.css',
})
export class BandForm {
  editing: boolean = false;
  bandForm: FormGroup;
  productId?: number;
  band?: Band;
```

- **@Component**: Decorador que define este como un componente Angular.
- **selector**: Nombre que se usa para insertar el componente en HTML (`<app-band-form></app-band-form>`).
- **imports**: Importa los módulos necesarios como `ReactiveFormsModule` para formularios reactivos.
- **editing**: Bandera que indica si estamos editando una banda existente o creando una nueva.
- **bandForm**: El grupo de formularios que contiene todos los campos del formulario.
- **productId** y **band**: Almacenan el ID y la información de la banda si estamos en modo edición.

---

##### **2️⃣ Constructor y Configuración del Formulario**

```typescript
constructor(
  public model: BandModel,
  private router: Router,
  private activeRouter: ActivatedRoute,
  private fb: FormBuilder,
) {
  this.bandForm = this.fb.group({
    name: ['', [Validators.required, Validators.minLength(3)]],
    originCountry: ['', Validators.required],
    yearFormed: ['', [Validators.required, this.yearNotFutureValidator]],
    genres: this.fb.array([this.createGenre()]),
  });
```

El constructor hace lo siguiente:

- **Inyecta servicios y dependencias**: `BandModel` (para acceder a datos), `Router` (para navegar), `ActivatedRoute` (para leer parámetros), y `FormBuilder` (para crear formularios).
- **Crea el FormGroup**: Define la estructura del formulario con:
  - **name**: Requerido y mínimo 3 caracteres.
  - **originCountry**: Requerido.
  - **yearFormed**: Requerido y usa un validador personalizado.
  - **genres**: Un `FormArray` (array dinámico) de géneros, comienza con uno vacío.

---

##### **3️⃣ Suscripción a Parámetros de Ruta (Modo Edición)**

```typescript
this.activeRouter.params.subscribe((params) => {
  const idParam = Number(params['id']);
  if (idParam) {
    this.productId = idParam;
    this.editing = true;
    this.band = this.model.getBand(idParam);
    if (!this.band) {
      this.router.navigate(['/bands']);
    } else {
      this.rellenarFormulario(this.band);
    }
  }
});
```

- **params.subscribe()**: Se suscribe a los parámetros de la ruta (ej: `/bands/edit/5`).
- Si hay un `id`, estamos en modo edición:
  - Obtiene la banda del modelo.
  - Si no existe, redirige a la tabla.
  - Si existe, llena el formulario con los datos de la banda.

---

##### **4️⃣ Getter para acceder al FormArray de Géneros**

```typescript
get genres(): FormArray {
  return this.bandForm.get('genres') as FormArray;
}
```

Este getter facilita el acceso al array de géneros desde el HTML. Es más fácil escribir `genres.controls` que `bandForm.get('genres').controls`.

---

##### **5️⃣ Validación para Añadir Géneros**

```typescript
get canAddGenre(): boolean {
  const ultimo = this.genres.controls[this.genres.length - 1];
  return ultimo.valid;
}
```

Este getter devuelve `true` solo si el último género ingresado es válido. Esto impide que el usuario añada un nuevo género si el anterior está vacío o inválido.

---

##### **6️⃣ Crear un Género Individual**

```typescript
private createGenre(valor: string = ''): AbstractControl {
  return this.fb.control(valor, [Validators.required, Validators.minLength(2)]);
}
```

Este método privado crea un control de formulario para un género individual con:

- Valor inicial (vacío por defecto).
- Validadores: Requerido y mínimo 2 caracteres.

---

##### **7️⃣ Rellenar Formulario en Modo Edición**

```typescript
private rellenarFormulario(band: Band): void {
  this.genres.clear();
  if (band.genres && band.genres?.length > 0) {
    band.genres?.forEach((s: string) => {
      this.genres.push(this.createGenre(s));
    });
  } else {
    this.genres.push(this.createGenre());
  }

  this.bandForm.patchValue({
    name: band.name,
    originCountry: band.originCountry,
    yearFormed: band.yearFormed ? new Date(band.yearFormed).toISOString().substring(0, 7) : ''
  });
}
```

- **Limpia los géneros actuales**: Elimina todos los controles del FormArray.
- **Añade los géneros de la banda**: Si la banda tiene géneros, los añade uno por uno.
- **Rellena los otros campos**: Usa `patchValue()` para llenar nombre, país y año sin validar (es más permisivo que `setValue()`).

---

##### **8️⃣ Métodos para Gestionar Géneros**

```typescript
addGenre(): void {
  if (!this.canAddGenre) return;
  this.genres.push(this.createGenre());
}

deleteGenre(index: number): void {
  if (this.genres.length > 1) {
    this.genres.removeAt(index);
  }
}
```

- **addGenre()**: Añade un nuevo género al array si el anterior es válido.
- **deleteGenre()**: Elimina un género pero siempre mantiene al menos uno.

---

##### **9️⃣ Métodos de Navegación**

```typescript
backToBands() {
  this.router.navigate(['/bands']);
}
```

Naveга al usuario de vuelta a la tabla de bandas.

---

##### **🔟 Envío del Formulario**

```typescript
submitForm(): void {
  if (this.bandForm.valid) {
    if (this.band?.id) {
      const updatedBand = { ...this.band, ...this.bandForm.value };
      this.model.saveBand(updatedBand);
    } else {
      this.model.saveBand(this.bandForm.value);
    }
    this.router.navigate(['/bands']);
    this.bandForm.reset();
  } else {
    this.bandForm.markAllAsTouched();
  }
}
```

- Si el formulario es válido:
  - **Modo edición**: Mezcla los datos antiguos con los nuevos usando el operador spread (`...`).
  - **Modo creación**: Guarda solo los valores del formulario.
- Navega a la tabla y reinicia el formulario.
- Si no es válido, marca todos los campos como "tocados" para mostrar los errores.

---

##### **1️⃣1️⃣ Validador Personalizado**

```typescript
yearNotFutureValidator(control: AbstractControl): ValidationErrors | null {
  if (!control.value) return null;
  const yearEntered = new Date(control.value).getFullYear();
  const currentYear = new Date().getFullYear();
  return yearEntered > currentYear ? { futureYear: true } : null;
}
```

Validador personalizado que:

- Devuelve `null` si es válido (no hay error).
- Devuelve `{ futureYear: true }` si el año ingresado es posterior al actual.

### 📝 band-form.html

Template HTML del formulario con Bootstrap para estilo y estructura reactiva.

#### 🔧 Código Completo

```html
<div class="container mt-4">
  <h2 class="mb-4">{{ editing ? 'Editar Banda' : 'Nueva Banda' }}</h2>

  <form [formGroup]="bandForm" (ngSubmit)="submitForm()">
    <div class="mb-3">
      <label class="form-label">Nombre de la Banda</label>
      <input
        type="text"
        class="form-control"
        formControlName="name"
        [class.is-invalid]="bandForm.get('name')?.invalid && bandForm.get('name')?.touched"
      />
      <div class="invalid-feedback">El nombre es obligatorio (mín. 3 caracteres).</div>
    </div>

    <div class="mb-3">
      <label class="form-label">País de Origen</label>
      <input
        type="text"
        class="form-control"
        formControlName="originCountry"
        [class.is-invalid]="
          bandForm.get('originCountry')?.invalid && bandForm.get('originCountry')?.touched
        "
      />
      <div class="invalid-feedback">El país es obligatorio.</div>
    </div>

    <div class="mb-3">
      <label class="form-label">Año de Formación</label>
      <input
        type="month"
        class="form-control"
        formControlName="yearFormed"
        [class.is-invalid]="
          bandForm.get('yearFormed')?.invalid && bandForm.get('yearFormed')?.touched
        "
      />
      <div class="invalid-feedback">
        <ng-container *ngIf="bandForm.get('yearFormed')?.errors?.['required']">
          La fecha es obligatoria.
        </ng-container>
        <ng-container *ngIf="bandForm.get('yearFormed')?.errors?.['futureYear']">
          La fecha no puede ser posterior al actual.
        </ng-container>
      </div>
    </div>

    <div class="card mb-4">
      <div class="card-header d-flex justify-content-between align-items-center">
        <h5 class="mb-0">Géneros Musicales</h5>
        <button
          type="button"
          class="btn btn-sm btn-primary"
          (click)="addGenre()"
          [disabled]="!canAddGenre"
        >
          + Añadir Género
        </button>
      </div>
      <div class="card-body" formArrayName="genres">
        <div *ngFor="let control of genres.controls; let i = index" class="mb-2">
          <div class="input-group">
            <input
              type="text"
              [formControlName]="i"
              class="form-control"
              placeholder="Ej: Rock, Jazz..."
            />

            <button
              *ngIf="genres.length > 1"
              type="button"
              class="btn btn-danger"
              (click)="deleteGenre(i)"
            >
              Borrar
            </button>
          </div>
          <div *ngIf="control.invalid && control.touched" class="text-danger small">
            Mínimo 2 caracteres.
          </div>
        </div>
      </div>
    </div>

    <div class="d-flex gap-2">
      <button type="submit" class="btn btn-success" [disabled]="bandForm.invalid">
        {{ editing ? 'Actualizar Banda' : 'Guardar Banda' }}
      </button>
      <button type="button" class="btn btn-secondary" (click)="backToBands()">Cancelar</button>
    </div>
  </form>
</div>
```

#### 📍 Explicación Bloque a Bloque

##### **1️⃣ Encabezado Dinámico**

```html
<h2 class="mb-4">{{ editing ? 'Editar Banda' : 'Nueva Banda' }}</h2>
```

- **{{ editing ? ... : ... }}**: Interpolación condicional. Muestra "Editar Banda" si estamos editando, o "Nueva Banda" si creamos una nueva.

---

##### **2️⃣ Formulario Reactivo**

```html
<form [formGroup]="bandForm" (ngSubmit)="submitForm()"></form>
```

- **[formGroup]="bandForm"**: Vincula el formulario HTML al `FormGroup` del componente.
- **(ngSubmit)="submitForm()"**: Cuando el usuario envía el formulario, ejecuta el método `submitForm()`.

---

##### **3️⃣ Campo de Nombre**

```html
<div class="mb-3">
  <label class="form-label">Nombre de la Banda</label>
  <input
    type="text"
    class="form-control"
    formControlName="name"
    [class.is-invalid]="bandForm.get('name')?.invalid && bandForm.get('name')?.touched"
  />
  <div class="invalid-feedback">El nombre es obligatorio (mín. 3 caracteres).</div>
</div>
```

- **formControlName="name"**: Vincula este input al control `name` del formulario.
- **[class.is-invalid]**: Añade la clase `is-invalid` (Bootstrap) si el campo es inválido Y el usuario lo ha tocado (intentado escribir).
- **invalid-feedback**: Mensaje de error que aparece cuando el campo es inválido.

---

##### **4️⃣ Campo de País**

```html
<input
  type="text"
  class="form-control"
  formControlName="originCountry"
  [class.is-invalid]="
    bandForm.get('originCountry')?.invalid && bandForm.get('originCountry')?.touched
  "
/>
```

Similar al campo anterior. Se valida dinámicamente y muestra errores cuando es apropiado.

---

##### **5️⃣ Campo de Fecha (Año de Formación)**

```html
<input
  type="month"
  class="form-control"
  formControlName="yearFormed"
  [class.is-invalid]="
    bandForm.get('yearFormed')?.invalid && bandForm.get('yearFormed')?.touched
  "
/>
<div class="invalid-feedback">
  <ng-container *ngIf="bandForm.get('yearFormed')?.errors?.['required']">
    La fecha es obligatoria.
  </ng-container>
  <ng-container *ngIf="bandForm.get('yearFormed')?.errors?.['futureYear']">
    La fecha no puede ser posterior al actual.
  </ng-container>
</div>
```

- **type="month"**: Input especial para seleccionar mes y año.
- **errors?.['required']** y **errors?.['futureYear']**: Muestra diferentes mensajes de error según el tipo de error.
- **<ng-container>**: Contenedor sin renderizar HTML extra (solo agrupa).

---

##### **6️⃣ Sección de Géneros con FormArray**

```html
<div class="card mb-4">
  <div class="card-header d-flex justify-content-between align-items-center">
    <h5 class="mb-0">Géneros Musicales</h5>
    <button
      type="button"
      class="btn btn-sm btn-primary"
      (click)="addGenre()"
      [disabled]="!canAddGenre"
    >
      + Añadir Género
    </button>
  </div>
</div>
```

- **Encabezado**: Título de la sección.
- **Botón "+Añadir Género"**: Llama a `addGenre()` del componente. Está deshabilitado si el último género no es válido (`[disabled]="!canAddGenre"`).

---

##### **7️⃣ Iteración sobre Géneros (ngFor)**

```html
<div class="card-body" formArrayName="genres">
  <div *ngFor="let control of genres.controls; let i = index" class="mb-2">
    <div class="input-group">
      <input
        type="text"
        [formControlName]="i"
        class="form-control"
        placeholder="Ej: Rock, Jazz..."
      />

      <button
        *ngIf="genres.length > 1"
        type="button"
        class="btn btn-danger"
        (click)="deleteGenre(i)"
      >
        Borrar
      </button>
    </div>
    <div *ngIf="control.invalid && control.touched" class="text-danger small">
      Mínimo 2 caracteres.
    </div>
  </div>
</div>
```

- **formArrayName="genres"**: Contenedor que asocia este bloque con el FormArray `genres`.
- **\*ngFor="let control of genres.controls; let i = index"**: Itera sobre cada género.
  - `control`: El control del formulario para ese género.
  - `i`: Índice de la iteración (0, 1, 2...).
- **[formControlName]="i"**: Vincula el input al control en posición `i` del array.
- **Botón "Borrar"**: Aparece solo si hay más de un género (`*ngIf="genres.length > 1"`).
- **Mensaje de error**: Muestra "Mínimo 2 caracteres" si el género es inválido y ha sido tocado.

---

##### **8️⃣ Botones de Acción**

```html
<div class="d-flex gap-2">
  <button type="submit" class="btn btn-success" [disabled]="bandForm.invalid">
    {{ editing ? 'Actualizar Banda' : 'Guardar Banda' }}
  </button>
  <button type="button" class="btn btn-secondary" (click)="backToBands()">Cancelar</button>
</div>
```

- **Botón Enviar**: Deshabilitado si el formulario es inválido. Muestra "Actualizar Banda" o "Guardar Banda" según el modo.
- **Botón Cancelar**: Navega de vuelta a la tabla sin guardar.

## Explicación del Componente de la Tabla

### 📊 band-table.ts

El componente de la tabla muestra todas las bandas en un formato tabular con opciones para editar y eliminar. También permite crear nuevas bandas.

#### 🔧 Código Completo

```typescript
import { Component } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { BandModel } from '../../model/band-repository';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-band-table',
  imports: [CommonModule, RouterModule],
  templateUrl: './band-table.html',
  styleUrl: './band-table.css',
})
export class BandTable {
  constructor(
    public model: BandModel,
    private router: Router,
  ) {}

  getBands(): Band[] {
    return this.model.getBands();
  }

  getGenresString(genres: string[]): string {
    return genres && genres.length > 0 ? genres.join(', ') : '—';
  }

  editBand(id: number): void {
    this.router.navigate(['/bands/edit', id]);
  }

  deleteBand(id: number): void {
    this.model.deleteBand(id);
  }

  goToCreate(): void {
    this.router.navigate(['/bands/new']);
  }
}
```

#### 📍 Explicación Bloque a Bloque

##### **1️⃣ Definición del Componente**

```typescript
@Component({
  selector: 'app-band-table',
  imports: [CommonModule, RouterModule],
  templateUrl: './band-table.html',
  styleUrl: './band-table.css',
})
export class BandTable {
```

- **selector**: Define el nombre del componente (`<app-band-table></app-band-table>`).
- **imports**: Importa `CommonModule` (para directivas como `*ngFor`) y `RouterModule` (para `routerLink`).
- **templateUrl** y **styleUrl**: Rutas a los archivos HTML y CSS del componente.

---

##### **2️⃣ Constructor e Inyección de Dependencias**

```typescript
constructor(
  public model: BandModel,
  private router: Router,
) {}
```

- **public model: BandModel**: Se inyecta el modelo de bandas. Al ser `public`, el template HTML puede acceder directamente a él.
- **private router: Router**: Se inyecta el router para navegar entre rutas.

---

##### **3️⃣ Obtener Lista de Bandas**

```typescript
getBands(): Band[] {
  return this.model.getBands();
}
```

Método que devuelve todas las bandas del modelo. Se llama desde el template cada vez que se renderiza la tabla.

---

##### **4️⃣ Convertir Array de Géneros a String**

```typescript
getGenresString(genres: string[]): string {
  return genres && genres.length > 0 ? genres.join(', ') : '—';
}
```

- Toma un array de géneros y los une en una cadena separada por comas.
- Si no hay géneros, devuelve "—" (guión).
- Ejemplo: `['Rock', 'Metal']` → `"Rock, Metal"`

---

##### **5️⃣ Navegar a Editar una Banda**

```typescript
editBand(id: number): void {
  this.router.navigate(['/bands/edit', id]);
}
```

- Navega a la ruta de edición pasando el ID de la banda.
- Ejemplo: Si clicas editar en la banda con ID 5, navega a `/bands/edit/5`.

---

##### **6️⃣ Eliminar una Banda**

```typescript
deleteBand(id: number): void {
  this.model.deleteBand(id);
}
```

- Llama al método `deleteBand()` del modelo para eliminar la banda de la base de datos.

---

##### **7️⃣ Navegar a Crear Nueva Banda**

```typescript
goToCreate(): void {
  this.router.navigate(['/bands/new']);
}
```

- Navega a la ruta `/bands/new` para mostrar el formulario de creación de bandas.

### 📋 band-table.html

Template HTML de la tabla con Bootstrap para mostrar todas las bandas con opciones de edición y eliminación.

#### 🔧 Código Completo

```html
<div class="container mt-4">
  <div class="d-flex justify-content-between align-items-center mb-3">
    <h2>Listado de Bandas</h2>
    <button class="btn btn-primary" (click)="goToCreate()">+ Nueva Banda</button>
  </div>

  <div class="table-responsive">
    <table class="table table-striped table-hover">
      <thead class="table-dark">
        <tr>
          <th>ID</th>
          <th>Nombre</th>
          <th>País</th>
          <th>Año de Formación</th>
          <th>Géneros</th>
          <th class="text-center">Acciones</th>
        </tr>
      </thead>
      <tbody>
        <tr *ngFor="let band of getBands()">
          <td>{{ band.id }}</td>
          <td><strong>{{ band.name }}</strong></td>
          <td>{{ band.originCountry }}</td>
          <td>{{ band.yearFormed }}</td>
          <td>
            <span class="badge bg-info text-dark me-1">
              {{ getGenresString(band.genres ?? []) }}
            </span>
          </td>
          <td class="text-center">
            <div class="btn-group" role="group">
              <button class="btn btn-sm btn-warning" (click)="editBand(band.id!)">Editar</button>
              <button class="btn btn-sm btn-danger" (click)="deleteBand(band.id!)">Eliminar</button>
            </div>
          </td>
        </tr>

        <tr *ngIf="getBands().length === 0">
          <td colspan="6" class="text-center text-muted py-4">
            No hay bandas registradas en el repositorio.
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</div>
```

#### 📍 Explicación Bloque a Bloque

##### **1️⃣ Encabezado y Botón de Nueva Banda**

```html
<div class="d-flex justify-content-between align-items-center mb-3">
  <h2>Listado de Bandas</h2>
  <button class="btn btn-primary" (click)="goToCreate()">+ Nueva Banda</button>
</div>
```

- **Encabezado**: Muestra el título "Listado de Bandas".
- **d-flex justify-content-between**: Clases Bootstrap que distribuyen el contenido (título a la izquierda, botón a la derecha).
- **Botón "+Nueva Banda"**: Llama a `goToCreate()` para navegar al formulario de creación.

---

##### **2️⃣ Tabla Responsive**

```html
<div class="table-responsive">
  <table class="table table-striped table-hover"></table>
</div>
```

- **table-responsive**: Hace la tabla adaptable a dispositivos móviles.
- **table-striped**: Alterna colores en las filas para mejor legibilidad.
- **table-hover**: Resalta las filas al pasar el ratón.

---

##### **3️⃣ Encabezado de la Tabla**

```html
<thead class="table-dark">
  <tr>
    <th>ID</th>
    <th>Nombre</th>
    <th>País</th>
    <th>Año de Formación</th>
    <th>Géneros</th>
    <th class="text-center">Acciones</th>
  </tr>
</thead>
```

- **thead**: Define la sección de encabezado de la tabla.
- **table-dark**: Aplica un fondo oscuro al encabezado.
- **Columnas**: Define todas las columnas que mostraremos.

---

##### **4️⃣ Iteración sobre Bandas (ngFor)**

```html
<tbody>
  <tr *ngFor="let band of getBands()">
    <td>{{ band.id }}</td>
    <td><strong>{{ band.name }}</strong></td>
    <td>{{ band.originCountry }}</td>
    <td>{{ band.yearFormed }}</td>
    <td>
      <span class="badge bg-info text-dark me-1"> {{ getGenresString(band.genres ?? []) }} </span>
    </td>
  </tr>
</tbody>
```

- **\*ngFor="let band of getBands()"**: Itera sobre cada banda.
  - `band`: Objeto banda en la iteración actual.
- **{{ band.id }}, {{ band.name }}, etc.**: Interpolación de datos. Muestra el valor de cada propiedad.
- **{{ getGenresString(band.genres ?? []) }}**: Llama al método para convertir géneros a string. El `?? []` es el operador nullish coalescing (usa `[]` si `genres` es nulo o undefined).
- **badge bg-info**: Muestra los géneros en un elemento "badge" (etiqueta) con fondo azul claro.

---

##### **5️⃣ Botones de Acciones (Editar y Eliminar)**

```html
<td class="text-center">
  <div class="btn-group" role="group">
    <button class="btn btn-sm btn-warning" (click)="editBand(band.id!)">Editar</button>
    <button class="btn btn-sm btn-danger" (click)="deleteBand(band.id!)">Eliminar</button>
  </div>
</td>
```

- **btn-group**: Agrupa los botones como un conjunto unificado.
- **Botón Editar**: Llama a `editBand()` con el ID de la banda. El `!` es el operador non-null assertion (le dice a TypeScript que confíe en que `band.id` no es nulo).
- **btn-warning** (naranja): Indica que es una acción de edición.
- **btn-danger** (rojo): Indica que es una acción de eliminación.

---

##### **6️⃣ Fila de Mensaje Vacío**

```html
<tr *ngIf="getBands().length === 0">
  <td colspan="6" class="text-center text-muted py-4">
    No hay bandas registradas en el repositorio.
  </td>
</tr>
```

- **\*ngIf="getBands().length === 0"**: Muestra esta fila solo si no hay bandas.
- **colspan="6"**: La celda ocupa 6 columnas (el ancho de la tabla).
- **Mensaje**: Indica al usuario que no hay datos para mostrar.

## Explicación del Componente del Home

### 🏠 home.ts

El componente Home es la página de inicio de la aplicación. Muestra información general y permite navegar a la tabla de bandas.

#### 🔧 Código Completo

```typescript
import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { BandModel } from '../../model/band-repository';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-home',
  imports: [CommonModule],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  constructor(
    public model: BandModel,
    private router: Router,
  ) {}

  goToBands(): void {
    this.router.navigate(['/bands']);
  }
}
```

#### 📍 Explicación Bloque a Bloque

##### **1️⃣ Definición del Componente**

```typescript
@Component({
  selector: 'app-home',
  imports: [CommonModule],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
```

- **selector**: Define el nombre del componente (`<app-home></app-home>`).
- **imports**: Importa `CommonModule` para directivas básicas.
- **templateUrl** y **styleUrl**: Rutas a los archivos HTML y CSS.

---

##### **2️⃣ Constructor**

```typescript
constructor(
  public model: BandModel,
  private router: Router
) {}
```

- **public model: BandModel**: Se inyecta el modelo público para que el template pueda acceder a los datos de bandas (por ejemplo, para contar cuántas bandas hay).
- **private router: Router**: Se inyecta el router para la navegación.

---

##### **3️⃣ Método de Navegación**

```typescript
goToBands(): void {
  this.router.navigate(['/bands']);
}
```

- Navega a la ruta `/bands` donde se muestra la tabla de bandas.

### 📝 home.html

Template HTML de la página de inicio con información de bienvenida, estadísticas y botón de acceso a la tabla.

#### 🔧 Código Completo

```html
<div
  class="bg-dark text-secondary px-4 py-5 text-center d-flex align-items-center"
  style="min-height: 80vh"
>
  <div class="py-5 w-100">
    <div class="mb-4">
      <h1 class="display-1 text-white fw-bold">🎸</h1>
    </div>

    <h1 class="display-5 fw-bold text-white mb-3">BAND MANAGER PRO</h1>

    <div class="col-lg-6 mx-auto">
      <p class="fs-5 mb-4 text-light opacity-75">
        La plataforma definitiva para la gestión de bandas musicales. Organiza tus géneros, registra
        nuevos talentos y mantén tu base de datos al día.
      </p>

      <div class="d-grid gap-2 d-sm-flex justify-content-sm-center">
        <button
          type="button"
          (click)="goToBands()"
          class="btn btn-primary btn-lg px-5 py-3 fw-bold shadow-lg"
        >
          VER TABLA DE BANDAS
        </button>
      </div>

      <div class="mt-5 pt-4 border-top border-secondary">
        <div class="row">
          <div class="col">
            <h3 class="text-white mb-0">{{ model.getBands().length }}</h3>
            <small class="text-uppercase tracking-wider">Bandas Activas</small>
          </div>
          <div class="col border-start border-secondary">
            <h3 class="text-white mb-0">v1.0</h3>
            <small class="text-uppercase">Versión App</small>
          </div>
        </div>
      </div>
    </div>
  </div>
</div>
```

#### 📍 Explicación Bloque a Bloque

##### **1️⃣ Contenedor Principal con Fondo Oscuro**

```html
<div
  class="bg-dark text-secondary px-4 py-5 text-center d-flex align-items-center"
  style="min-height: 80vh"
></div>
```

- **bg-dark**: Fondo oscuro.
- **text-secondary**: Texto de color gris.
- **px-4 py-5**: Padding horizontal y vertical.
- **text-center**: Centra el texto.
- **d-flex align-items-center**: Flexbox que centra verticalmente el contenido.
- **min-height: 80vh**: Altura mínima del 80% de la ventana (80 viewport heights).

---

##### **2️⃣ Emoji de Guitarra**

```html
<div class="mb-4">
  <h1 class="display-1 text-white fw-bold">🎸</h1>
</div>
```

- **display-1**: Clase Bootstrap para tamaño de texto muy grande.
- **text-white**: Texto en blanco.
- **fw-bold**: Texto en negrita.

---

##### **3️⃣ Título Principales**

```html
<h1 class="display-5 fw-bold text-white mb-3">BAND MANAGER PRO</h1>
```

- **display-5**: Tamaño de encabezado grande.
- **mb-3**: Margen inferior para separación.

---

##### **4️⃣ Descripción**

```html
<div class="col-lg-6 mx-auto">
  <p class="fs-5 mb-4 text-light opacity-75">
    La plataforma definitiva para la gestión de bandas musicales. Organiza tus géneros, registra
    nuevos talentos y mantén tu base de datos al día.
  </p>
</div>
```

- **col-lg-6**: Ancho máximo (6 de 12 columnas en pantallas grandes).
- **mx-auto**: Centra el contenedor horizontalmente.
- **fs-5**: Tamaño de fuente mediano.
- **opacity-75**: Texto semi-transparente (75% de opacidad).

---

##### **5️⃣ Botón de Acceso a Tabla**

```html
<div class="d-grid gap-2 d-sm-flex justify-content-sm-center">
  <button
    type="button"
    (click)="goToBands()"
    class="btn btn-primary btn-lg px-5 py-3 fw-bold shadow-lg"
  >
    VER TABLA DE BANDAS
  </button>
</div>
```

- **d-grid gap-2**: Grid responsive (una columna en móvil, flexbox en escritorio).
- **btn btn-primary**: Botón Bootstrap en color azul.
- **btn-lg**: Botón grande.
- **px-5 py-3**: Padding grande.
- **fw-bold**: Texto en negrita.
- **shadow-lg**: Sombra grande (efecto 3D).
- **(click)="goToBands()"**: Llama al método para navegar a la tabla.

---

##### **6️⃣ Estadísticas**

```html
<div class="mt-5 pt-4 border-top border-secondary">
  <div class="row">
    <div class="col">
      <h3 class="text-white mb-0">{{ model.getBands().length }}</h3>
      <small class="text-uppercase tracking-wider">Bandas Activas</small>
    </div>
    <div class="col border-start border-secondary">
      <h3 class="text-white mb-0">v1.0</h3>
      <small class="text-uppercase">Versión App</small>
    </div>
  </div>
</div>
```

- **mt-5 pt-4**: Margen y padding superiores.
- **border-top border-secondary**: Línea divisora gris superior.
- **row**: Fila Bootstrap con dos columnas.
- **{{ model.getBands().length }}**: Muestra dinámicamente el número de bandas registradas.
- **border-start border-secondary**: Línea divisora vertical entre columnas.

## Explicación del Componente del NavBar

### 🧭 navbar-component.ts

El componente NavBar proporciona la barra de navegación en la parte superior de la aplicación. Permite al usuario navegar entre las diferentes secciones: inicio, tabla de bandas y crear banda.

#### 🔧 Código Completo

```typescript
import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-navbar-component',
  imports: [CommonModule],
  templateUrl: './navbar-component.html',
  styleUrl: './navbar-component.css',
})
export class NavbarComponent {
  constructor(private router: Router) {}

  navegarHome(): void {
    this.router.navigate(['/']);
  }

  navegarTabla(): void {
    this.router.navigate(['/bands']);
  }

  navegarCrear(): void {
    this.router.navigate(['/bands/new']);
  }
}
```

#### 📍 Explicación Bloque a Bloque

##### **1️⃣ Definición del Componente**

```typescript
@Component({
  selector: 'app-navbar-component',
  imports: [CommonModule],
  templateUrl: './navbar-component.html',
  styleUrl: './navbar-component.css',
})
export class NavbarComponent {
```

- **selector**: Define el nombre del componente (`<app-navbar-component></app-navbar-component>`).
- **imports**: Importa `CommonModule` para directivas básicas.
- **templateUrl** y **styleUrl**: Rutas a los archivos HTML y CSS.

---

##### **2️⃣ Constructor e Inyección del Router**

```typescript
constructor(private router: Router) {}
```

- Se inyecta el servicio `Router` para poder navegar entre rutas.

---

##### **3️⃣ Método para Navegar al Home**

```typescript
navegar Home(): void {
  this.router.navigate(['/']);
}
```

- Navega a la ruta raíz (`/`) donde está el componente Home.

---

##### **4️⃣ Método para Navegar a la Tabla**

```typescript
navegar Tabla(): void {
  this.router.navigate(['/bands']);
}
```

- Navega a la ruta `/bands` donde se muestra la tabla de bandas.

---

##### **5️⃣ Método para Navegar a Crear Banda**

```typescript
navegar Crear(): void {
  this.router.navigate(['/bands/new']);
}
```

- Navega a la ruta `/bands/new` para mostrar el formulario de creación de bandas.

### 📝 navbar-component.html

Template HTML de la barra de navegación Bootstrap con enlaces a las diferentes secciones de la aplicación.

#### 🔧 Código Completo

```html
<header>
  <nav class="navbar navbar-expand-lg navbar-dark bg-dark shadow-sm">
    <div class="container">
      <a class="navbar-brand fw-bold" (click)="navegarHome()" style="cursor: pointer;">
        🎸 BAND MANAGER
      </a>

      <div class="collapse navbar-collapse" id="navbarNav">
        <ul class="navbar-nav ms-auto">
          <li class="nav-item">
            <a class="nav-link" (click)="navegarHome()" style="cursor: pointer;">Inicio</a>
          </li>
          <li class="nav-item">
            <a class="nav-link" (click)="navegarTabla()" style="cursor: pointer;"
              >Lista de Bandas</a
            >
          </li>
          <li class="nav-item">
            <a class="nav-link" (click)="navegarCrear()" style="cursor: pointer;">Añadir Banda</a>
          </li>
        </ul>
      </div>
    </div>
  </nav>
</header>
```

#### 📍 Explicación Bloque a Bloque

##### **1️⃣ Contenedor Header y Navbar**

```html
<header>
  <nav class="navbar navbar-expand-lg navbar-dark bg-dark shadow-sm">
    <div class="container"></div>
  </nav>
</header>
```

- **<header>**: Elemento semántico que agrupa el contenido de encabezado.
- **navbar**: Clase Bootstrap para crear una barra de navegación.
- **navbar-expand-lg**: La navbar se expande en pantallas grandes. En móviles, muestra un menú hamburguesa.
- **navbar-dark**: Tema oscuro.
- **bg-dark**: Fondo oscuro.
- **shadow-sm**: Sombra pequeña para separarla del contenido.
- **container**: Ancho máximo y centrado.

---

##### **2️⃣ Logo/Marca**

```html
<a class="navbar-brand fw-bold" (click)="navegarHome()" style="cursor: pointer;">
  🎸 BAND MANAGER
</a>
```

- **navbar-brand**: Clase Bootstrap para el logo/nombre de la aplicación.
- **fw-bold**: Texto en negrita.
- **(click)="navegarHome()"**: Al hacer clic, navega al home.
- **style="cursor: pointer;"**: Cambia el cursor a mano para indicar que es clickeable.

---

##### **3️⃣ Menú Colapsable**

```html
<div class="collapse navbar-collapse" id="navbarNav">
  <ul class="navbar-nav ms-auto"></ul>
</div>
```

- **collapse navbar-collapse**: Contenedor que se colapsa en móviles (se convierte en menú hamburguesa).
- **id="navbarNav"**: Identificador vinculado al botón hamburguesa.
- **navbar-nav**: Lista de navegación Bootstrap.
- **ms-auto**: Margen izquierdo automático (alinea los elementos a la derecha).

---

##### **4️⃣ Elementos de Navegación**

```html
<li class="nav-item">
  <a class="nav-link" (click)="navegarHome()" style="cursor: pointer;">Inicio</a>
</li>
<li class="nav-item">
  <a class="nav-link" (click)="navegarTabla()" style="cursor: pointer;">Lista de Bandas</a>
</li>
<li class="nav-item">
  <a class="nav-link" (click)="navegarCrear()" style="cursor: pointer;">Añadir Banda</a>
</li>
```

- **nav-item**: Elemento de lista de navegación.
- **nav-link**: Clase Bootstrap para enlace de navegación.
- Cada enlace tiene un `(click)` que llama a un método de navegación diferente.
- **cursor: pointer**: Indica que el elemento es clickeable.

## Explicación del Archivo de Rutas

### 🛣️ app.routes.ts

El archivo de rutas define todas las rutas de la aplicación y especifica qué componente mostrar para cada una. Es crucial para la navegación y organización de la aplicación.

#### 🔧 Código Completo

```typescript
import { Routes } from '@angular/router';
import { BandTable } from '../components/band-table/band-table';
import { BandForm } from '../components/band-form/band-form';
import { Home } from '../components/home/home';

export const routes: Routes = [
  { path: '', component: Home, pathMatch: 'full' },
  {
    path: 'bands',
    children: [
      { path: '', component: BandTable },
      { path: 'new', component: BandForm },
      { path: 'edit/:id', component: BandForm },
    ],
  },
  { path: '**', redirectTo: '/' },
];
```

#### 📍 Explicación Bloque a Bloque

##### **1️⃣ Importaciones**

```typescript
import { Routes } from '@angular/router';
import { BandTable } from '../components/band-table/band-table';
import { BandForm } from '../components/band-form/band-form';
import { Home } from '../components/home/home';
```

- **Routes**: Tipo de dato que define la estructura de rutas.
- Se importan los componentes que se usarán en las rutas.

---

##### **2️⃣ Ruta Raíz (Home)**

```typescript
{ path: '', component: Home, pathMatch: 'full' },
```

- **path: ''**: Ruta raíz (`/`). Es la primera página que ve el usuario.
- **component: Home**: Muestra el componente Home.
- **pathMatch: 'full'**: Solo redirige si la URL coincide exactamente (importante para evitar conflictos).

---

##### **3️⃣ Rutas Anidadas para Bandas**

```typescript
{
  path: 'bands',
  children: [
    { path: '', component: BandTable },
    { path: 'new', component: BandForm },
    { path: 'edit/:id', component: BandForm },
  ],
},
```

- **path: 'bands'**: Ruta padre `/bands`.
- **children**: Array de rutas hijas (subrutas de `/bands`).

**Rutas Hijas:**

- **{ path: '', component: BandTable }**:
  - Ruta: `/bands`
  - Muestra la tabla de bandas.

- **{ path: 'new', component: BandForm }**:
  - Ruta: `/bands/new`
  - Muestra el formulario para crear una nueva banda.

- **{ path: 'edit/:id', component: BandForm }**:
  - Ruta: `/bands/edit/5` (ejemplo con ID 5).
  - El `:id` es un parámetro dinámico que captura el ID de la banda a editar.
  - Muestra el formulario pero en modo edición (el componente detecta el parámetro).

---

##### **4️⃣ Ruta Comodín (Página no encontrada)**

```typescript
{ path: '**', redirectTo: '/' },
```

- **path: '**'\*\*: Ruta comodín que coincide con cualquier URL no definida.
- **redirectTo: '/'**: Si el usuario intenta acceder a una URL que no existe, lo redirige a la raíz.
- Debe estar al final del array (Angular procesa las rutas en orden).

---

##### **📊 Diagrama de Rutas**

```
/                   → Home (página de inicio)
/bands              → BandTable (tabla de bandas)
/bands/new          → BandForm (crear nueva banda)
/bands/edit/5       → BandForm (editar banda con ID 5)
/cualquier-otra-url → Redirige a /
```

---

Esta guía proporciona una visión general completa de cómo montar y entender el proyecto de bandas. Cada sección está diseñada para ser clara y accesible, incluso para aquellos que son nuevos en Angular.
