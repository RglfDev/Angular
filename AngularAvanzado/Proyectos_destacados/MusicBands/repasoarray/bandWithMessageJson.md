# Guía para Montar el Proyecto de Bandas con Sistema de Mensajes

Este proyecto se centra en la creación de una aplicación Angular que gestiona bandas musicales con un sistema integrado de mensajes para mostrar errores y respuestas del servidor. A lo largo de este proyecto, se abordan varios aspectos importantes de Angular, incluyendo:

- **Routing**: Manejo de la navegación entre diferentes componentes de la aplicación.
- **Reactive Forms**: Implementación de formularios reactivos para la entrada de datos.
- **Servicios**: Uso de servicios para manejar la lógica de negocio y la comunicación con APIs.
- **Modelado de Datos**: Definición de modelos para estructurar los datos de la aplicación.
- **Mensajería**: Sistema de notificaciones para feedback del usuario.

## Índice

1. [Instalación del Proyecto](#instalación-del-proyecto)
2. [Configurar angular.json](#configurar-angularjson)
3. [Configurar tsconfig.json](#configurar-tsconfigjson)
4. [package.json](#packagejson)
5. [Importaciones en main.ts](#importaciones-en-maints)
6. [Datos en resData.json](#datos-en-resdatajson)
7. [Configurar app.config.ts](#configurar-appconfigts)
8. [Explicación de band.model.ts](#explicación-de-bandmodelts)
9. [Explicación de dataSourceService](#explicación-de-datasourceservice)
10. [Explicación de messageService](#explicación-de-messageservice)
11. [Explicación de band-repository.ts](#explicación-de-band-repositoryts)
12. [Explicación del Componente Message](#explicación-del-componente-message)
13. [Explicación del Componente del Formulario](#explicación-del-componente-del-formulario)
14. [Explicación del Componente de la Tabla](#explicación-del-componente-de-la-tabla)
15. [Explicación del Componente del Home](#explicación-del-componente-del-home)
16. [Explicación del Componente del NavBar](#explicación-del-componente-del-navbar)
17. [Explicación del Archivo de Rutas](#explicación-del-archivo-de-rutas)
18. [Conclusión](#conclusión)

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

En el archivo `package.json`, hemos añadido las siguientes líneas:

```json
"start": "ng serve",
"test": "ng test",
"json": "json-server -p 3500 resData.json"
```

Esto permite ejecutar la aplicación, pruebas y configurar un servidor JSON para simular una API.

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

En el archivo `app.config.ts`, se configura la aplicación con los proveedores necesarios:

```typescript
import {
  ApplicationConfig,
  provideBrowserGlobalErrorListeners,
  provideZoneChangeDetection,
} from '@angular/core';
import { provideRouter } from '@angular/router';

import { routes } from './app.routes';
import { provideHttpClient } from '@angular/common/http';
import { URL_API } from '../service/data-source';

export const appConfig: ApplicationConfig = {
  providers: [
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes),
    provideHttpClient(),
    { provide: URL_API, useValue: 'http://localhost:3500/bands' },
  ],
};
```

### 🔍 Explicación

- **provideZoneChangeDetection**: Configura la detección de cambios de Angular.
- **provideBrowserGlobalErrorListeners**: Proporciona listeners para errores globales en el navegador.
- **provideRouter**: Proporciona el sistema de routing con las rutas definidas.
- **provideHttpClient**: Proporciona el cliente HTTP para hacer peticiones.
- **URL_API**: Inyecta el token con la URL de la API que será utilizada por el servicio de datos.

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

---

## Explicación de dataSourceService

El archivo `data-source.ts` contiene la clase `DataSourceService` que gestiona toda la comunicación HTTP con el servidor (o en este caso, con json-server).

### 📋 Código Completo

```typescript
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Inject, Injectable, InjectionToken } from '@angular/core';
import { Observable } from 'rxjs';

export const URL_API = new InjectionToken('rest_url');

@Injectable({
  providedIn: 'root',
})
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

### 🔍 Explicación Bloque a Bloque

#### **1️⃣ InjectionToken para la URL de la API**

```typescript
export const URL_API = new InjectionToken('rest_url');
```

Este token de inyección permite inyectar la URL de la API de manera configurable. Esto significa que la URL no está hardcodeada en el servicio, sino que se proporciona desde la configuración de la aplicación, permitiendo tener diferentes URLs para desarrollo y producción.

#### **2️⃣ Decorador @Injectable**

```typescript
@Injectable({
  providedIn: 'root',
})
```

Este decorador hace que el servicio sea inyectable en toda la aplicación. El parámetro `providedIn: 'root'` significa que el servicio está disponible globalmente sin necesidad de declararlo en ningún módulo.

#### **3️⃣ Constructor**

```typescript
constructor(
  private http: HttpClient,
  @Inject(URL_API) private apiUrl: string,
) {}
```

El constructor inyecta dos dependencias:

- **HttpClient**: Proporcionado por Angular para realizar peticiones HTTP.
- **URL_API**: El token de inyección personalizado que contiene la URL de la API.

#### **4️⃣ Métodos de CRUD**

**getData()**: Realiza una petición GET para obtener todas las bandas.

**savePBand()**: Realiza una petición POST para crear una nueva banda.

**updateBand()**: Realiza una petición PUT para actualizar una banda existente.

**deleteBand()**: Realiza una petición DELETE para eliminar una banda.

#### **5️⃣ Método privado sendRequest**

```typescript
private sendRequest<T>(verb: string, url: string, body?: Band): Observable<T> {
  let myHHeaders = new HttpHeaders();
  myHHeaders = myHHeaders.set('Access-key', '<secrets>');
  myHHeaders = myHHeaders.set('Application-Name', ['RepasoArray']);

  return this.http.request<T>(verb, url, {
    body: body,
    headers: myHHeaders,
  });
}
```

Este método es una abstracción central para todas las peticiones HTTP:

- Utiliza genéricos `<T>` para devolver diferentes tipos de datos.
- Configura los headers HTTP con credenciales de seguridad.
- Realiza la petición HTTP con el verbo especificado (GET, POST, PUT, DELETE).

---

## Explicación de messageService

El archivo `message-service.ts` contiene un servicio responsable de gestionar los mensajes que se muestran al usuario como feedback de las operaciones (errores, éxitos, etc.).

### 📋 Código Completo

```typescript
import { Injectable } from '@angular/core';

export interface AppMessage {
  text: string;
  type: 'success' | 'danger' | 'info';
}

@Injectable({
  providedIn: 'root',
})
export class MessageService {
  message: AppMessage = { text: 'Bienvenido', type: 'info' };

  show(text: string, type: 'success' | 'danger' | 'info' = 'info'): void {
    this.message = { text, type };
  }
}
```

### 🔍 Explicación Bloque a Bloque

#### **1️⃣ Interfaz AppMessage**

```typescript
export interface AppMessage {
  text: string;
  type: 'success' | 'danger' | 'info';
}
```

Define la estructura de un mensaje que se mostrará al usuario:

- **text**: El contenido del mensaje.
- **type**: El tipo de mensaje, que puede ser `'success'` (éxito), `'danger'` (error) o `'info'` (información).

#### **2️⃣ Decorador @Injectable**

```typescript
@Injectable({
  providedIn: 'root'
})
```

Hace que el servicio sea inyectable en toda la aplicación de manera global.

#### **3️⃣ Propiedad message**

```typescript
message: AppMessage = { text: 'Bienvenido', type: 'info' };
```

Esta propiedad almacena el mensaje actual que debe ser mostrado en la interfaz. Se inicializa con un mensaje de bienvenida.

#### **4️⃣ Método show()**

```typescript
show(text: string, type: 'success' | 'danger' | 'info' = 'info'): void {
  this.message = { text, type };
}
```

Este método es responsable de actualizar el mensaje actual:

- Recibe el texto del mensaje y el tipo (con `'info'` como valor por defecto).
- Actualiza la propiedad `message` con el nuevo contenido.
- Los componentes vinculados a través de property binding detectarán este cambio y mostrarán el nuevo mensaje.

---

## Explicación de band-repository.ts

El archivo `band-repository.ts` contiene la clase `BandModel` que gestiona toda la lógica de interacción con los datos de bandas. Esta clase actúa como un gestor central que coordina la comunicación entre el servicio de datos y los componentes de la aplicación.

### 📋 Código Completo

```typescript
import { Injectable } from '@angular/core';
import { DataSourceService } from '../service/data-source';
import { Observable } from 'rxjs';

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

  saveBand(band: Band): Observable<Band> {
    if (band.id === 0 || band.id === undefined) {
      return this.dataSourceService.savePBand(band);
    } else {
      return this.dataSourceService.updateBand(band);
    }
  }

  deleteBand(id: number) {
    return this.dataSourceService.deleteBand(id);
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

Este decorador hace que la clase sea inyectable en toda la aplicación. El parámetro `providedIn: 'root'` significa que esta clase está disponible globalmente.

#### **2️⃣ Variable pública `bands`**

```typescript
bands: Band[] = [];
```

Esta variable almacena el array de bandas en memoria. Se inicializa como un array vacío y se actualiza cuando se cargan datos desde el servidor.

#### **3️⃣ Constructor**

```typescript
constructor(private dataSourceService: DataSourceService) {
  this.bands = new Array<Band>();
  this.dataSourceService.getData().subscribe((data) => {
    this.bands = data;
});
}
```

El constructor:

- Inyecta el `DataSourceService` para acceder a los datos.
- Suscribe automáticamente a los datos al inicializar el servicio.
- Almacena los datos recibidos en la propiedad `bands`.

#### **4️⃣ Método getBands()**

```typescript
getBands(): Band[] {
  return this.bands;
}
```

Devuelve el array completo de bandas almacenadas en memoria.

#### **5️⃣ Método getBand()**

```typescript
getBand(id: number): Band | undefined {
  return this.bands.find((p) => p.id === id);
}
```

Busca una banda específica por su ID. Devuelve la banda si la encuentra, o `undefined` si no existe.

#### **6️⃣ Método saveBand()**

```typescript
saveBand(band: Band): Observable<Band> {
  if (band.id === 0 || band.id === undefined) {
    return this.dataSourceService.savePBand(band);
  } else {
    return this.dataSourceService.updateBand(band);
  }
}
```

Este método:

- Si la banda no tiene ID (nueva banda): Retorna el Observable de POST.
- Si la banda ya tiene ID (actualización): Retorna el Observable de PUT.
- Permite que el componente maneje la suscripción y los efectos secundarios.

#### **7️⃣ Método deleteBand()**

```typescript
deleteBand(id: number) {
 return this.dataSourceService.deleteBand(id);
}
```

Este método:

- Retorna el Observable de DELETE para que el componente lo maneje.
- Permite control total sobre la suscripción en el componente.

---

## Explicación del Componente Message

El componente `Message` es responsable de mostrar mensajes de notificación al usuario con diferentes estilos según el tipo de mensaje (éxito, error, información).

### 📋 Código Completo

#### **message.ts**

```typescript
import { Component, Input } from '@angular/core';
import { AppMessage } from '../../service/message-service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-message',
  imports: [CommonModule],
  templateUrl: './message.html',
  styleUrl: './message.css',
})
export class Message {
  @Input() message!: AppMessage;
}
```

#### **message.html**

```html
<div class="alert" [ngClass]="'alert-' + message.type" role="alert">{{ message.text }}</div>
```

#### **message.css**

```css
/* El archivo message.css está vacío. Los estilos se heredan de Bootstrap */
```

### 🔍 Explicación Bloque a Bloque

#### **1️⃣ Decorador @Component**

```typescript
@Component({
  selector: 'app-message',
  imports: [CommonModule],
  templateUrl: './message.html',
  styleUrl: './message.css',
})
```

Define el componente como:

- **selector**: `app-message` - El nombre de la etiqueta HTML para usar el componente.
- **imports**: Importa `CommonModule` para utilizar directivas como `*ngIf`, `*ngFor`, `ngClass`, etc.
- **templateUrl**: Especifica el archivo HTML del componente.
- **styleUrl**: Especifica el archivo CSS para estilos (vacío en este caso).

#### **2️⃣ Decorador @Input**

```typescript
@Input() message!: AppMessage;
```

Esta propiedad recibe un mensaje desde el componente padre:

- Permite que el padre inyecte un objeto `AppMessage` en este componente.
- El `!` indica que la propiedad será inicializada por Angular.

#### **3️⃣ Template HTML**

```html
<div class="alert" [ngClass]="'alert-' + message.type" role="alert">{{ message.text }}</div>
```

- Muestra un div con clase `alert`.
- Utiliza `[ngClass]` para añadir dinámicamente la clase `alert-success`, `alert-danger` o `alert-info` según el tipo.
- Interpola el texto del mensaje con `{{ message.text }}`.
- Las clases de Bootstrap (`alert-success`, `alert-danger`, `alert-info`) proporcionan los estilos automáticamente.

#### **4️⃣ Cómo Usar este Componente**

En un componente padre que inyecte el `MessageService`:

```typescript
// En el componente padre
constructor(private messageService: MessageService) {}

// En el template del padre
<app-message [message]="messageService.message"></app-message>

// Cuando quieras mostrar un mensaje
this.messageService.show('Banda guardada exitosamente', 'success');
this.messageService.show('Error al guardar', 'danger');
this.messageService.show('Operación completada', 'info');
```

---

## Explicación del Componente del Formulario

El componente `BandForm` es responsable de crear y editar bandas. Utiliza formularios reactivos de Angular para la validación y manejo de datos.

### 📋 Código Completo

#### **band-form.ts**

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
import { MessageService } from '../../service/message-service';

function yearNotFutureValidator(control: AbstractControl): ValidationErrors | null {
  if (!control.value) return null;
  const yearEntered = new Date(control.value).getFullYear();
  const currentYear = new Date().getFullYear();
  return yearEntered > currentYear ? { futureYear: true } : null;
}

@Component({
  selector: 'app-band-form',
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './band-form.html',
  styleUrl: './band-form.css',
})
export class BandForm {
  editing: boolean = false;
  bandForm: FormGroup;
  bandId?: number;
  band?: Band;

  constructor(
    public model: BandModel,
    private router: Router,
    private activeRouter: ActivatedRoute,
    private fb: FormBuilder,
    private messageService: MessageService,
  ) {
    this.bandForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(3)]],
      originCountry: ['', Validators.required],
      yearFormed: ['', [Validators.required, yearNotFutureValidator]],
      genres: this.fb.array([this.createGenre()]),
    });

    this.activeRouter.params.subscribe((params) => {
      const idParam = Number(params['id']);
      if (idParam) {
        this.bandId = idParam;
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
    if (band.genres && band.genres.length > 0) {
      band.genres.forEach((s: string) => {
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

  backToBands(): void {
    this.router.navigate(['/bands']);
  }

  submitForm(): void {
    if (this.bandForm.valid) {
      if (this.band?.id) {
        const updatedBand = { ...this.band, ...this.bandForm.value };
        this.model.saveBand(updatedBand).subscribe({
          next: (savedBand) => {
            const index = this.model.bands.findIndex((b) => b.id === savedBand.id);
            if (index >= 0) this.model.bands.splice(index, 1, savedBand);
            this.messageService.show('Banda actualizada correctamente', 'success');
            this.bandForm.reset();
            this.router.navigate(['/bands']);
          },
          error: () => {
            this.messageService.show('Error al actualizar la banda', 'danger');
          },
        });
      } else {
        this.model.saveBand(this.bandForm.value).subscribe({
          next: (savedBand) => {
            this.model.bands.push(savedBand);
            this.messageService.show('Banda creada correctamente', 'success');
            this.bandForm.reset();
            this.router.navigate(['/bands']);
          },
          error: () => {
            this.messageService.show('Error al crear la banda', 'danger');
          },
        });
      }
    } else {
      this.bandForm.markAllAsTouched();
    }
  }
}
```

#### **band-form.html**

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

#### **band-form.css**

```css
/* El archivo band-form.css está vacío. Los estilos se heredan de Bootstrap */
```

### 🔍 Explicación Bloque a Bloque

#### **1️⃣ Validador personalizado yearNotFutureValidator**

```typescript
function yearNotFutureValidator(control: AbstractControl): ValidationErrors | null {
  if (!control.value) return null;
  const yearEntered = new Date(control.value).getFullYear();
  const currentYear = new Date().getFullYear();
  return yearEntered > currentYear ? { futureYear: true } : null;
}
```

Este validador asincrónico verifica que el año introducido no sea posterior al año actual.

#### **2️⃣ Propiedades del componente**

- **editing**: Booleano que indica si se está editando una banda existente.
- **bandForm**: El FormGroup que contiene todos los controles del formulario.
- **bandId**: El ID de la banda siendo editada (si aplica).
- **band**: La banda actual siendo editada.

#### **3️⃣ Getter genres**

```typescript
get genres(): FormArray {
  return this.bandForm.get('genres') as FormArray;
}
```

Acceso simplificado al FormArray de géneros.

#### **4️⃣ Getter canAddGenre**

```typescript
get canAddGenre(): boolean {
  const ultimo = this.genres.controls[this.genres.length - 1];
  return ultimo.valid;
}
```

Verifica si se puede añadir otro género (solo si el anterior es válido).

#### **5️⃣ Método submitForm()**

```typescript
submitForm(): void {
  if (this.bandForm.valid) {
    if (this.band?.id) {
      // Actualizar banda existente
    } else {
      // Crear banda nueva
    }
  }
}
```

Gestiona el envío del formulario, diferenciando entre crear y actualizar. Muestra mensajes de éxito o error según el resultado.

#### **6️⃣ Template HTML - band-form.html**

El template utiliza Reactive Forms con validaciones dinámicas:

1️⃣ **Encabezado dinámico:**

```html
<h2 class="mb-4">{{ editing ? 'Editar Banda' : 'Nueva Banda' }}</h2>
```

Muestra "Editar Banda" si `editing` es true, sino "Nueva Banda".

2️⃣ **Control de nombre:**

```html
<input
  type="text"
  class="form-control"
  formControlName="name"
  [class.is-invalid]="bandForm.get('name')?.invalid && bandForm.get('name')?.touched"
/>
```

Vincula al control "name" del formulario. Añade clase "is-invalid" de Bootstrap si es inválido y fue tocado.

3️⃣ **FormArray de géneros:**

```html
<div *ngFor="let control of genres.controls; let i = index" class="mb-2">
  <input [formControlName]="i" class="form-control" />
</div>
```

Itera sobre cada género. El `[formControlName]="i"` vincula cada input al control en posición i.

4️⃣ **Botones de acción:**

```html
<button type="submit" class="btn btn-success" [disabled]="bandForm.invalid">
  {{ editing ? 'Actualizar Banda' : 'Guardar Banda' }}
</button>
```

Botón deshabilitado si el formulario no es válido. Texto dinámico según modo.

---

## Explicación del Componente de la Tabla

El componente `BandTable` es responsable de mostrar todas las bandas en una tabla y permite eliminar bandas.

### 📋 Código Completo

#### **band-table.ts**

```typescript
import { Component } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { BandModel } from '../../model/band-repository';
import { CommonModule } from '@angular/common';
import { MessageService } from '../../service/message-service';
import { Message } from '../message/message';

@Component({
  selector: 'app-band-table',
  imports: [CommonModule, RouterModule, Message],
  templateUrl: './band-table.html',
  styleUrl: './band-table.css',
})
export class BandTable {
  constructor(
    public model: BandModel,
    private router: Router,
    public messageService: MessageService,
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
    if (window.confirm(`¿Estás seguro de que deseas eliminar la banda con ID ${id}?`)) {
      this.model.deleteBand(id).subscribe({
        next: () => {
          this.messageService.show('Banda eliminada correctamente', 'success');
        },
        error: () => {
          this.messageService.show('Error al eliminar la banda', 'danger');
        },
      });
    }
  }
  goToCreate(): void {
    this.router.navigate(['/bands/new']);
  }
}
```

#### **band-table.html**

```html
<div class="container mt-4">
  <div class="d-flex justify-content-between align-items-center mb-3">
    <app-message [message]="messageService.message"></app-message>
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

#### **band-table.css**

```css
/* El archivo band-table.css está vacío. Los estilos se heredan de Bootstrap */
```

### 🔍 Explicación Bloque a Bloque

#### **1️⃣ Constructor**

```typescript
constructor(
  public model: BandModel,
  private router: Router,
  public messageService: MessageService,
) {}
```

Las propiedades se declaran como `public` para acceder a ellas directamente desde el template.

#### **2️⃣ Método getBands()**

```typescript
getBands(): Band[] {
  return this.model.getBands();
}
```

Retorna el array de bandas desde el modelo para mostrarlo en la tabla.

#### **3️⃣ Método getGenresString()**

```typescript
getGenresString(genres: string[]): string {
  return genres && genres.length > 0 ? genres.join(', ') : '—';
}
```

Convierte el array de géneros a un string legible para mostrar en la tabla.

#### **4️⃣ Método deleteBand()**

```typescript
deleteBand(id: number): void {
  if (window.confirm(`¿Estás seguro de que deseas eliminar la banda con ID ${id}?`)) {
    this.model.deleteBand(id).subscribe({
      next: () => {
        this.messageService.show('Banda eliminada correctamente', 'success');
      },
      error: () => {
        this.messageService.show('Error al eliminar la banda', 'danger');
      }
    });
  }
}
```

Pide confirmación y luego suscribe al Observable de eliminación, mostrando un mensaje de éxito o error.

#### **5️⃣ Template HTML - band-table.html**

El template muestra una tabla Bootstrap con operaciones CRUD:

1️⃣ **Encabezado con controles:**

```html
<div class="d-flex justify-content-between align-items-center mb-3">
  <app-message [message]="messageService.message"></app-message>
  <h2>Listado de Bandas</h2>
  <button class="btn btn-primary" (click)="goToCreate()">+ Nueva Banda</button>
</div>
```

Tres elementos alineados: componente Message para notificaciones, título, botón para crear banda.

2️⃣ **Encabezado de tabla:**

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

Encabezado oscuro con 6 columnas: ID, Nombre, País, Año, Géneros, Acciones.

3️⃣ **Iteración de bandas:**

```html
<tr *ngFor="let band of getBands()">
  <td>{{ band.id }}</td>
  <td><strong>{{ band.name }}</strong></td>
  <td>{{ band.originCountry }}</td>
  <td>{{ band.yearFormed }}</td>
  <td>
    <span class="badge bg-info text-dark">{{ getGenresString(band.genres ?? []) }}</span>
  </td>
</tr>
```

Itera sobre las bandas. Interpola los datos. Los géneros se convierten a string con `getGenresString()`.

4️⃣ **Botones de acción:**

```html
<button class="btn btn-sm btn-warning" (click)="editBand(band.id!)">Editar</button>
<button class="btn btn-sm btn-danger" (click)="deleteBand(band.id!)">Eliminar</button>
```

Botón Editar navega al formulario. Botón Eliminar pide confirmación antes de borrar.

5️⃣ **Estado vacío:**

```html
<tr *ngIf="getBands().length === 0">
  <td colspan="6" class="text-center text-muted py-4">
    No hay bandas registradas en el repositorio.
  </td>
</tr>
```

Muestra este mensaje solo si no hay bandas registradas.

#### **5️⃣ Template - Componente Message**

```html
<app-message [message]="messageService.message"></app-message>
```

Inyecta el componente Message para mostrar los mensajes del servicio.

---

## Explicación del Componente del Home

El componente `Home` es la página principal que se muestra cuando el usuario accede a la aplicación.

### 📋 Código Completo

#### **home.ts**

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

#### **home.html**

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

#### **home.css**

```css
/* El archivo home.css está vacío. Los estilos se heredan de Bootstrap */
```

### 🔍 Explicación Bloque a Bloque

#### **1️⃣ Inyecciones en el constructor**

```typescript
constructor(
  public model: BandModel,
  private router: Router
) {}
```

- **model**: Se declara como `public` para acceder desde el template y mostrar el contador de bandas.
- **router**: Se inyecta para la navegación hacia la tabla de bandas.

#### **2️⃣ Template principal**

El template es una landing page atractiva que:

- Muestra un emoji de guitarra como icono.
- Presenta el nombre de la aplicación.
- Describe la funcionalidad.
- Tiene un botón para navegar a la tabla.
- Muestra estadísticas (número de bandas activas y versión).

---

## Explicación del Componente del NavBar

El componente `NavBar` proporciona la barra de navegación de la aplicación.

### 📋 Código Completo

#### **navbar-component.ts**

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

#### **navbar-component.html**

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

#### **navbar-component.css**

```css
/* El archivo navbar-component.css está vacío. Los estilos se heredan de Bootstrap */
```

### 🔍 Explicación Bloque a Bloque

#### **1️⃣ Métodos de navegación**

```typescript
navegarHome(): void {
  this.router.navigate(['/']);
}

navegarTabla(): void {
  this.router.navigate(['/bands']);
}

navegarCrear(): void {
  this.router.navigate(['/bands/new']);
}
```

Cada método navega a una ruta específica de la aplicación.

#### **2️⃣ Template - Estructura Bootstrap**

El navbar utiliza las clases de Bootstrap:

- `navbar navbar-expand-lg`: Barra de navegación responsive.
- `navbar-dark bg-dark`: Tema oscuro.
- Menú desplegable con tres opciones de navegación.

---

## Explicación del Archivo de Rutas

El archivo `app.routes.ts` define todas las rutas de la aplicación usando el nuevo sistema de routing standalone.

### 📋 Código Completo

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

### 🔍 Explicación Bloque a Bloque

#### **1️⃣ Ruta raíz**

```typescript
{ path: '', component: Home, pathMatch: 'full' }
```

Cuando el usuario accede a `/`, se carga el componente `Home`. El `pathMatch: 'full'` asegura que esta ruta solo se ejecute con una ruta exacta vacía.

#### **2️⃣ Rutas anidadas bajo `/bands`**

```typescript
{
  path: 'bands',
  children: [
    { path: '', component: BandTable },
    { path: 'new', component: BandForm },
    { path: 'edit/:id', component: BandForm },
  ],
}
```

- `/bands`: Muestra la tabla de bandas.
- `/bands/new`: Abre el formulario para crear una banda nueva.
- `/bands/edit/:id`: Abre el formulario para editar una banda existente, donde `:id` es el ID de la banda.

#### **3️⃣ Ruta wildcard**

```typescript
{ path: '**', redirectTo: '/' }
```

Cualquier ruta no definida redirige al inicio de la aplicación.

---

## Conclusión

Esta guía proporciona una base sólida para entender cómo funcionan los diferentes componentes, servicios y configuraciones en una aplicación Angular moderna. El sistema de mensajes se integra perfectamente con los CRUD operations para proporcionar feedback inmediato al usuario sobre sus acciones. La arquitectura de la aplicación está bien estructurada con:

- Separación de responsabilidades entre componentes y servicios.
- Uso de formularios reactivos para validación robusta.
- Gestión centralizada de mensajes.
- Enrutamiento modular con rutas anidadas.
- Bootstrap para estilos consistentes.

Esta estructura permite mantenibilidad, escalabilidad y facilita futuras expansiones del proyecto.
