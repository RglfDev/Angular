# Guía de Implementación de Routing en Angular

**Índice:**

- [1. Creación de un Modelo](#1-creación-de-un-modelo)
- [2. Creación de un Servicio](#2-creación-de-un-servicio)
- [3. Configuración de Rutas en app.routes.ts](#3-configuración-de-rutas-en-approutests)
- [4. Registro de Rutas en app.config.ts](#4-registro-de-rutas-en-appconfigts)
- [5. Código Completo de app.ts](#5-código-completo-de-appts)
- [6. Código Completo de app.html](#6-código-completo-de-apphtml)
- [7. Componente de Lista de Películas](#7-componente-de-lista-de-películas)
- [8. Componente de Detalles de Películas](#8-componente-de-detalles-de-películas)

## 1. Creación de un Modelo

Para implementar el routing en Angular, primero necesitamos definir un modelo que represente los datos que vamos a manejar. En este caso, crearemos un modelo para las películas.



### Código del Modelo: `movie.model.ts`
```typescript
export class Movie {
  id?: number;
  title?: string;
  year?: number;
  genre?: string;
}
```

### Explicación del Modelo:
- **Clase Movie**: Esta clase define la estructura de un objeto película, con propiedades opcionales para `id`, `title`, `year`, y `genre`.

## 2. Creación de un Servicio

A continuación, crearemos un servicio que proporcionará los datos de las películas a nuestra aplicación.

### Código del Servicio: `service.ts`
```typescript
import { Movie } from "../model/movie.model";
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class Service {
  movies: Movie[] = [
    { id: 1, title: 'Interstellar', year: 2014, genre: 'Sci-Fi' },
    { id: 2, title: 'El Padrino', year: 1972, genre: 'Drama' },
    { id: 3, title: 'Inception', year: 2010, genre: 'Thriller' },
  ];

  getMovies(): Movie[] {
    return this.movies;
  }
}
```

### Explicación del Servicio:
- **Decorador Injectable**: Permite que el servicio sea inyectado en otros componentes o servicios.
- **Propiedad movies**: Un array que contiene instancias de `Movie`.
- **Método getMovies**: Devuelve la lista de películas.

## 3. Configuración de Rutas en `app.routes.ts`

El archivo `app.routes.ts` es donde definimos las rutas de nuestra aplicación.

### Código Completo de `app.routes.ts`
```typescript
import { RouterModule, Routes } from '@angular/router';
import { MovieList } from '../components/movie-list/movie-list';
import { MovieDetails } from '../components/movie-details/movie-details';

export const routes: Routes = [
    { path: '', component: MovieList },
    { path: 'movies/:id', component: MovieDetails },
];

// export const routing = RouterModule.forRoot(routes);
```

### Explicación de las Rutas:
- **Importaciones**: Importamos `RouterModule`, `Routes`, y las componentes necesarias.
- **Constante routes**: Define las rutas de la aplicación.
  - **Ruta vacía**: Redirige a `MovieList`.
  - **Ruta de detalles**: Redirige a `MovieDetails` con un parámetro `id`.

## 4. Registro de Rutas en `app.config.ts`

Ahora, registraremos las rutas en el archivo `app.config.ts`.

### Código Completo de `app.config.ts`
```typescript
import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter } from '@angular/router';
import { routes } from './app.routes';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes)
  ]
};
```

### Explicación del `app.config.ts`:
- **ApplicationConfig**: Es una interfaz que configura la aplicación standalone de Angular (sin necesidad de NgModule).
- **providers**: Es un array que contiene los proveedores de servicios e inyecciones de dependencia de la aplicación.
- **provideBrowserGlobalErrorListeners()**: Proporciona manejadores de errores globales del navegador.
- **provideRouter(routes)**: Este es el proveedor clave para el enrutamiento:
  - Registra las rutas definidas en `app.routes.ts` en la aplicación
  - Apunta directamente al array `routes` que importamos desde `./app.routes`
  - Inicializa el sistema de routing de Angular para que reconozca las rutas y navegue entre componentes
  - Sin este proveedor, los `[routerLink]` y la navegación no funcionarían
  
**En resumen**: `provideRouter(routes)` le dice a Angular: "Aquí están las rutas definidas en `app.routes.ts`, úsalas para navegar entre componentes cuando el usuario haga clic en los enlaces o cambie la URL".

## 5. Código Completo de `app.ts`

El archivo `app.ts` es el punto de entrada de la aplicación.

### Código Completo de `app.ts`
```typescript
import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class App {
  protected readonly title = signal('basicorouting');
}
```

### Explicación de `AppComponent`:
- **selector**: Define el nombre del componente que se usará en el HTML.
- **templateUrl**: Indica la ubicación del archivo HTML asociado.
- **styleUrls**: Indica la ubicación de los estilos CSS.

## 6. Código Completo de `app.html`

El archivo `app.html` es donde se define la estructura HTML de la aplicación.

### Código Completo de `app.html`
```html
<router-outlet></router-outlet>
```

### Explicación de `app.html`:
- **<router-outlet>**: Es un marcador de posición donde se cargarán los componentes según la ruta activa.

## 7. Componente de Lista de Películas

### Código Completo de `movie-list.ts`
```typescript
import { Component } from '@angular/core';
import { Movie } from '../../model/movie.model';
import { RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { Service } from '../../services/service';

@Component({
  selector: 'app-movie-list',
  imports: [RouterModule, CommonModule],
  templateUrl: './movie-list.html',
  styleUrls: ['./movie-list.css'],
})
export class MovieList {
  allMovies: Movie[] = [];

  constructor(service: Service) {
    this.allMovies = service.getMovies();
  }
}
```

### Explicación del Componente de Lista:
- **Imports**: Importa `RouterModule` para habilitar el enrutamiento en este componente.
- **Propiedad allMovies**: Almacena la lista de películas.
- **Constructor**: Inyecta el servicio y obtiene la lista de películas.

### Código Completo de `movie-list.html`
```html
<div class="container mt-4">
  <div class="d-flex justify-content-between align-items-center mb-4">
    <h2 class="text-primary"><i class="bi bi-film"></i> Catálogo de Películas</h2>
    <span class="badge bg-secondary">{{ allMovies?.length }} películas encontradas</span>
  </div>

  <div class="table-responsive shadow-sm rounded">
    <table class="table table-hover table-striped align-middle mb-0">
      <thead class="table-dark">
        <tr>
          <th scope="col" class="ps-4">ID</th>
          <th scope="col">Título</th>
          <th scope="col">Año</th>
          <th scope="col">Género</th>
          <th scope="col" class="text-center">Acciones</th>
        </tr>
      </thead>
      <tbody>
        <tr *ngFor="let movie of allMovies">
          <td class="ps-4 fw-bold text-muted">#{{ movie.id }}</td>
          <td>{{ movie.title }}</td>
          <td>{{ movie.year }}</td>
          <td>{{ movie.genre }}</td>
          <td class="text-center">
            <a [routerLink]="['/movies', movie.id]" class="btn btn-info">Detalles</a>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</div>
```

### Explicación del HTML de Lista:
- **ngFor**: Itera sobre `allMovies` para mostrar cada película.
- **routerLink**: Crea un enlace que redirige a la ruta de detalles de la película. En este caso:
  - `[routerLink]="['/movies', movie.id]"` crea una ruta dinámica que contiene:
    - `/movies` - La ruta base definida en `app.routes.ts`
    - `movie.id` - El parámetro dinámico que reemplaza `:id` en la ruta `movies/:id`
  - Por ejemplo, si `movie.id` es `1`, la ruta generada será `/movies/1`
  - Si `movie.id` es `2`, la ruta generada será `/movies/2`
  - Esta ruta es capturada por el componente `MovieDetails` que recibe el parámetro `id` a través de `ActivatedRoute`

## 8. Componente de Detalles de Películas

### Código Completo de `movie-details.ts`
```typescript
import { Component } from '@angular/core';
import { Movie } from '../../model/movie.model';
import { MovieList } from '../movie-list/movie-list';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { Service } from '../../services/service';

@Component({
  selector: 'app-movie-details',
  imports: [RouterModule],
  templateUrl: './movie-details.html',
  styleUrl: './movie-details.css',
})
export class MovieDetails {

  movieDetailed: Movie | undefined
  movieId: number=0

  constructor(private activeRoute: ActivatedRoute, private router: Router, private service: Service) {

  this.activeRoute.params.subscribe(params => {
    this.movieId = Number(params['id']);
     this.movieDetailed = this.service.getMovies().find(movie => movie.id === this.movieId);
     if (!this.movieDetailed) {
      this.router.navigate(['/movies']);
    }
  });

   

}
}
```

### Explicación Bloque por Bloque del Componente de Detalles:

#### **Bloque 1: Decorador @Component**
```typescript
@Component({
  selector: 'app-movie-details',
  imports: [RouterModule],
  templateUrl: './movie-details.html',
  styleUrl: './movie-details.css',
})
```
- **selector**: Define el nombre del componente como `<app-movie-details>`, así se puede usar en HTML.
- **imports**: Importa `RouterModule` para habilitar funcionalidades de routing en este componente (necesario para usar `routerLink` en el HTML si lo necesitáramos).
- **templateUrl**: Apunta al archivo HTML (`movie-details.html`) que define la interfaz visual del componente.
- **styleUrl**: Apunta al archivo CSS (`movie-details.css`) con los estilos específicos del componente.

#### **Bloque 2: Declaración de la Clase**
```typescript
export class MovieDetails {
```
- Crea una clase exportable llamada `MovieDetails`.
- Esta clase es el componente en sí mismo, contiene toda la lógica.

#### **Bloque 3: Propiedades (Variables)**
```typescript
  movieDetailed: Movie | undefined
  movieId: number=0
```
- **`movieDetailed: Movie | undefined`**: Variable que almacena la película seleccionada.
  - Tipo `Movie | undefined` significa que puede ser un objeto `Movie` o `undefined` (vacío).
  - Se usa para mostrar los detalles de la película en el HTML.
  - Ejemplo: Si el usuario hace clic en "Detalles" de la película con ID 2, aquí se guardará `{ id: 2, title: 'El Padrino', year: 1972, genre: 'Drama' }`.

- **`movieId: number=0`**: Variable que almacena el ID de la película.
  - Se inicializa en `0` por defecto.
  - Se actualiza con el valor del parámetro `:id` de la URL.
  - Ejemplo: Si la URL es `/movies/2`, aquí se guardará `2`.

#### **Bloque 4: Constructor e Inyección de Dependencias**
```typescript
  constructor(private activeRoute: ActivatedRoute, private router: Router, private service: Service) {
```
- **constructor**: Método especial que se ejecuta cuando se crea una instancia del componente.
- **`private activeRoute: ActivatedRoute`**: Inyecta el servicio `ActivatedRoute` de Angular.
  - Sirve para acceder a los parámetros de la ruta actual.
  - Ejemplo: Obtiene el `:id` de `/movies/2`.

- **`private router: Router`**: Inyecta el servicio `Router` de Angular.
  - Sirve para navegar programáticamente entre rutas.
  - Ejemplo: Si no existe la película, redirige a `/movies`.

- **`private service: Service`**: Inyecta nuestro servicio personalizado `Service`.
  - Sirve para acceder al array de películas.
  - Ejemplo: Obtiene todas las películas para buscar la que coincide con el ID.

#### **Bloque 5: Suscripción a los Parámetros de la Ruta**
```typescript
    this.activeRoute.params.subscribe(params => {
```
- **`params`**: Es un Observable (flujo de datos reactivo) que emite nuevos valores cada vez que cambian los parámetros de la ruta.
- **`.subscribe()`**: Se "suscribe" a esos cambios. Cuando la URL cambia, se ejecuta el código dentro.
- **Ejemplo**: Cuando el usuario hace clic en "Detalles" de una película, la URL cambia de `/movies` a `/movies/1`, `/movies/2`, etc., y `subscribe()` se dispara.

#### **Bloque 6: Obtención del ID del Parámetro**
```typescript
      this.movieId = Number(params['id']);
```
- **`params['id']`**: Accede al parámetro dinámico `:id` definido en `app.routes.ts` como `path: 'movies/:id'`.
- **`Number()`**: Convierte el valor de texto a número, porque en las URLs los parámetros siempre son texto.
- **`this.movieId =`**: Guarda el número en la propiedad `movieId`.
- **Ejemplo**: 
  - URL: `/movies/2`
  - `params['id']` es `'2'` (texto)
  - `Number('2')` devuelve `2` (número)
  - `this.movieId` ahora es `2`

#### **Bloque 7: Búsqueda de la Película Correspondiente**
```typescript
      this.movieDetailed = this.service.getMovies().find(movie => movie.id === this.movieId);
```
- **`this.service.getMovies()`**: Obtiene el array completo de películas del servicio.
  - Array: `[{ id: 1, title: 'Interstellar', ... }, { id: 2, title: 'El Padrino', ... }, { id: 3, title: 'Inception', ... }]`

- **`.find(movie => movie.id === this.movieId)`**: Busca la primera película cuyo `id` sea igual a `this.movieId`.
  - Si `this.movieId` es `2`, busca una película con `id: 2`.
  - Cuando la encuentra, devuelve esa película completa.

- **`this.movieDetailed =`**: Guarda la película encontrada en la propiedad `movieDetailed`.
- **Ejemplo**:
  - `this.movieId` es `2`
  - `.find()` busca en el array
  - Encuentra `{ id: 2, title: 'El Padrino', year: 1972, genre: 'Drama' }`
  - `this.movieDetailed` ahora contiene ese objeto completo

#### **Bloque 8: Validación y Redirección**
```typescript
      if (!this.movieDetailed) {
        this.router.navigate(['/movies']);
      }
```
- **`if (!this.movieDetailed)`**: Verifica si NO se encontró la película.
  - Si `movieDetailed` es `undefined`, significa que no existe una película con ese ID.

- **`this.router.navigate(['/movies'])`**: Redirige al usuario a la ruta `/movies` (la lista de películas).
- **Ejemplo**: 
  - El usuario intenta acceder a `/movies/999` (un ID que no existe).
  - `.find()` no encuentra ninguna película con `id: 999`.
  - `movieDetailed` sigue siendo `undefined`.
  - Se ejecuta `navigate(['/movies'])`.
  - El usuario es redirigido automáticamente a `/movies`.

### Código Completo de `movie-details.html`
```html
<div class="container mt-5">
  <div class="row justify-content-center">
    <div class="col-md-6">
      <div class="card shadow-sm">
        <div class="card-header bg-primary text-white">
          <h2 class="h5 mb-0">Detalles de la Película</h2>
        </div>
        
        <div class="card-body">
          <h3 class="card-title text-primary mb-3">
            {{ movieDetailed?.title }}
          </h3>
          
          <ul class="list-group list-group-flush">
            <li class="list-group-item d-flex justify-content-between align-items-center">
              <strong>Año:</strong>
              <span class="badge bg-secondary rounded-pill">{{ movieDetailed?.year }}</span>
            </li>
            <li class="list-group-item d-flex justify-content-between align-items-center">
              <strong>Género:</strong>
              <span class="text-muted">{{ movieDetailed?.genre }}</span>
            </li>
          </ul>
        </div>

        <div class="card-footer bg-transparent border-top-0">
          <a routerLink="/" class="btn btn-outline-secondary btn-sm">
            <i class="bi bi-arrow-left"></i> Volver al listado
          </a>
        </div>
      </div>
    </div>
  </div>
</div>
```

### Explicación del HTML de Detalles:

#### **Atributos de la Película - Explicación Breve:**

- **{{ movieDetailed?.title }}**: Muestra el título de la película.
  - Ejemplo: Si `movieDetailed` es `{ id: 2, title: 'El Padrino', year: 1972, genre: 'Drama' }`, aquí aparece "El Padrino".

- **{{ movieDetailed?.year }}**: Muestra el año de lanzamiento.
  - Ejemplo: Muestra `1972`.

- **{{ movieDetailed?.genre }}**: Muestra el género de la película.
  - Ejemplo: Muestra `Drama`.

- **`?.` (Optional Chaining)**: El operador `?` evita errores si `movieDetailed` es `undefined`. Si es `null` o `undefined`, simplemente no muestra nada.

#### **Botón de Volver - Explicación Detallada:**

```html
<a routerLink="/" class="btn btn-outline-secondary btn-sm">
  <i class="bi bi-arrow-left"></i> Volver al listado
</a>
```

Este es el botón más importante para entender la navegación:

- **`<a>`**: Es un enlace HTML que permite navegar.
- **`routerLink="/"`**: Directiva de Angular que crea una ruta clickeable.
  - `"/"` apunta a la ruta raíz definida en `app.routes.ts` como `{ path: '', component: MovieList }`.
  - La ruta raíz (`/`) muestra el componente `MovieList` (la lista de películas).
  - **Ejemplo**: 
    - El usuario está viendo `/movies/2` (detalles de "El Padrino").
    - Hace clic en "Volver al listado".
    - `routerLink="/"` lo redirige a `/`.
    - Se muestra el componente `MovieList` de nuevo.

- **`class="btn btn-outline-secondary btn-sm"`**: Estilos Bootstrap para que el botón se vea bien.
- **`<i class="bi bi-arrow-left"></i>`**: Icono de una flecha hacia la izquierda (de Bootstrap Icons).
- **`Volver al listado`**: Texto del botón.

**Flujo Completo de Navegación:**
1. Usuario ve `/` (lista de películas con `MovieList`)
2. Usuario hace clic en "Detalles" de una película (por ejemplo, ID 2)
3. URL cambia a `/movies/2` (muestra `MovieDetails` con la película)
4. Usuario hace clic en "Volver al listado"
5. `routerLink="/"` redirige a `/`
6. URL cambia a `/` (vuelve a mostrar `MovieList`)

---

## Resumen: Archivos Tocados y Orden de Implementación

### Orden de Implementación del Routing

Para implementar el routing en tu aplicación Angular, debes seguir este orden:

```
1. Crear el Modelo (movie.model.ts)
   ↓
2. Crear el Servicio (service.ts)
   ↓
3. Definir las Rutas (app.routes.ts)
   ↓
4. Registrar las Rutas en Config (app.config.ts)
   ↓
5. Configurar el Componente Principal (app.ts)
   ↓
6. Template Principal (app.html)
   ↓
7. Componente de Lista (movie-list.ts)
   ↓
8. Template de Lista (movie-list.html)
   ↓
9. Componente de Detalles (movie-details.ts)
   ↓
10. Template de Detalles (movie-details.html)
```



### Esquema Visual de Flujo de Datos y Navegación

```
┌─────────────────────────────────────────────────────────────────┐
│                        app.ts (Principal)                        │
│                    [imports: RouterOutlet]                       │
└────────────────────────┬────────────────────────────────────────┘
                         │
                         ↓
              ┌──────────────────────┐
              │   app.html           │
              │ <router-outlet></>   │
              └──────────────────────┘
                         │
                         ↓
         ┌───────────────┴───────────────┐
         │                               │
         ↓                               ↓
   ┌──────────────┐            ┌──────────────────┐
   │  MovieList   │            │  MovieDetails    │
   │  (Ruta: /)   │            │ (Ruta: /movies/:id)
   └──────────────┘            └──────────────────┘
         │                               │
         ↓                               ↓
  ┌────────────────┐          ┌──────────────────────┐
  │movie-list.html │          │movie-details.html    │
  │[routerLink]    │          │[routerLink="/"]      │
  │ → /movies/:id  │          │ → /                  │
  └────────────────┘          └──────────────────────┘
         │                               │
         └───────────────┬───────────────┘
                         ↓
            ┌────────────────────────┐
            │   app.routes.ts        │
            │  Define todas las      │
            │  rutas disponibles     │
            └────────────────────────┘
                         │
                         ↓
            ┌────────────────────────┐
            │   app.config.ts        │
            │ provideRouter(routes)  │
            │ Registra las rutas     │
            └────────────────────────┘
                         │
                         ↓
            ┌────────────────────────┐
            │    service.ts          │
            │  Proporciona datos     │
            │  (getMovies())         │
            └────────────────────────┘
                         │
                         ↓
            ┌────────────────────────┐
            │  movie.model.ts        │
            │  Define la estructura  │
            │  de una película       │
            └────────────────────────┘
```

### Resumen de Archivos Modificados/Creados

| # | Archivo | Ubicación | Propósito |
|---|---------|-----------|----------|
| 1 | `movie.model.ts` | `src/model/` | Define la estructura de datos de una película |
| 2 | `service.ts` | `src/services/` | Proporciona el array de películas y el método `getMovies()` |
| 3 | `app.routes.ts` | `src/app/` | Define las rutas: `/` y `/movies/:id` |
| 4 | `app.config.ts` | `src/app/` | Registra las rutas con `provideRouter(routes)` |
| 5 | `app.ts` | `src/app/` | Componente principal que contiene `<router-outlet>` |
| 6 | `app.html` | `src/app/` | Template principal con `<router-outlet>` |
| 7 | `movie-list.ts` | `src/components/movie-list/` | Componente que muestra lista de películas |
| 8 | `movie-list.html` | `src/components/movie-list/` | Template con tabla de películas y `[routerLink]` a detalles |
| 9 | `movie-details.ts` | `src/components/movie-details/` | Componente que muestra detalles de una película |
| 10 | `movie-details.html` | `src/components/movie-details/` | Template con detalles y botón para volver |

### Flujo de Navegación del Usuario

```
INICIO
  ↓
Usuario abre la aplicación
  ↓
URL: http://localhost:4200/
  ↓
app.routes.ts: path '' → carga MovieList
  ↓
movieList.html muestra tabla de películas
  ↓
Usuario hace clic en "Detalles" de una película
  ↓
[routerLink]="['/movies', movie.id]" navega
  ↓
URL: http://localhost:4200/movies/2 (ejemplo)
  ↓
app.routes.ts: path 'movies/:id' → carga MovieDetails
  ↓
movie-details.ts obtiene el parámetro :id y busca la película
  ↓
movieDetails.html muestra los detalles
  ↓
Usuario hace clic en "Volver al listado"
  ↓
routerLink="/" navega
  ↓
URL: http://localhost:4200/
  ↓
Vuelve a movieList.html
  ↓
CICLO COMPLETO
```

---

Esta guía te proporciona una visión general completa del routing en Angular, desde la creación del modelo hasta la navegación completa entre vistas. Cada archivo juega un papel importante en la estructura y funcionalidad de la aplicación.

