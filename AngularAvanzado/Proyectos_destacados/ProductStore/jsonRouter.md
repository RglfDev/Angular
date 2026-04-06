# 📚 Tutorial Completo: Gestión de Productos y Categorías en Angular

## 🎯 Introducción al Proyecto

Este proyecto es una **aplicación web de gestión de productos y categorías** construida con **Angular 21** y **JSON Server**. Es perfecto para aprender los conceptos fundamentales de Angular como componentes, servicios, enrutamiento, formularios reactivos y comunicación HTTP.

### 📋 ¿Qué es exactamente este proyecto?

Imagina una pequeña **tienda online** donde puedes ver una lista de productos con sus detalles completos incluyendo nombre, precio, stock y categoría. Podrás crear nuevos productos rellenando un formulario sencillo, editar productos existentes para actualizar su información, eliminar productos que ya no necesitas, y gestionar las categorías para clasificar adecuadamente todos tus productos. Es una aplicación práctica que simula un verdadero sistema de gestión de inventario.

### 🔧 Aspectos técnicos que aprenderemos

A lo largo de este tutorial, trabajarás con **Componentes** que son bloques reutilizables de la interfaz, **Servicios** que manejan la lógica para conectar con el servidor, **Enrutamiento** para la navegación entre páginas, **Formularios Reactivos** para validar los datos del usuario, **Inyección de dependencias** que es el sistema de Angular para gestionar las dependencias, **HTTP Client** para comunicarte con el backend, y finalmente **JSON Server** que actúa como un falso servidor para desarrollo local.

---

## 📑 Índice del Tutorial

1. [Instalación del Proyecto](#instalación)
2. [Configuración de angular.json](#angular-json)
3. [Configuración de tsconfig.json](#tsconfig)
4. [Configuración de package.json](#package-json)
5. [Importaciones en main.ts](#main-ts)
6. [Datos iniciales en restData.json](#rest-data)
7. [Configuración en app.config.ts](#app-config)
8. [Modelos de datos](#modelos)
   - Product.model.ts
   - Category.model.ts
9. [Servicios REST](#servicios)
   - RestDataProduct.ts
   - RestDataCategory.ts
10. [Repositorio de datos](#repositorio)
11. [Sistema de rutas](#rutas)
12. [Componentes](#componentes)
    - ProductForm
    - ProductTable
    - Home
    - NavBar
    - App (raíz)

---

## 🚀 <a id="instalación"></a>1. Instalación del Proyecto

Antes de comenzar, asegúrate de tener **Node.js** instalado. Luego, ejecuta estos comandos en orden:

```bash
ng new repasouno --routing true --style css --skip-git --skip-tests
npm i json
npm i bootstrap@latest
npm install json-server@0.17.4
npm i zone.js
```

El primer comando crea un nuevo proyecto Angular llamado "repasouno" con el sistema de enrutamiento habilitado para navegar entre páginas. La opción `--style css` indica que usarás CSS en lugar de SCSS o LESS. Las opciones `--skip-git` y `--skip-tests` evitan que se cree un repositorio Git y archivos de pruebas respectivamente.

Después instalas la librería JSON con `npm i json`, luego Bootstrap que es un framework CSS para hacer tu aplicación verse moderna y bonita con `npm i bootstrap@latest`. El siguiente comando instala JSON Server específicamente en la versión 0.17.4, que actuará como tu servidor falso durante el desarrollo. Finalmente, instalas Zone.js que es una librería esencial de Angular para detectar cambios en la aplicación.

---

## ⚙️ <a id="angular-json"></a>2. Configuración de angular.json

El archivo `angular.json` es la **configuración maestra de tu proyecto Angular**. Este archivo le dice a Angular cómo construir, servir y compilar toda la aplicación. En este archivo necesitas indicarle dónde están tus archivos, cómo debe procesarlos y qué dependencias externas como Bootstrap debes incluir.

Necesitas agregar Bootstrap a la lista de estilos globales. Abre tu archivo `angular.json` y busca la sección `"build"` → `"options"` → `"styles"`. Esta es la sección donde defines qué archivos CSS se cargarán en tu aplicación. Aquí está el código completo del archivo:

```json
{
  "$schema": "./node_modules/@angular/cli/lib/config/schema.json",
  "version": 1,
  "cli": {
    "packageManager": "npm"
  },
  "newProjectRoot": "projects",
  "projects": {
    "repasouno": {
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
            "styles": ["src/styles.css", "node_modules/bootstrap/dist/css/bootstrap.min.css"]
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
              "buildTarget": "repasouno:build:production"
            },
            "development": {
              "buildTarget": "repasouno:build:development"
            }
          },
          "defaultConfiguration": "development"
        }
      }
    }
  }
}
```

La línea más importante para agregar Bootstrap es la que se encuentra dentro de la sección `"styles"`. Dentro de esa sección encontrarás dos líneas: primero tu archivo CSS personal `"src/styles.css"` donde puedes personalizar los estilos de tu aplicación, y segundo la línea que está agregada `"node_modules/bootstrap/dist/css/bootstrap.min.css"` que es el CSS minimizado de Bootstrap. Al agregar esta línea, Bootstrap estará disponible en toda tu aplicación sin necesidad de importarlo manualmente en cada archivo HTML.

---

## 📋 <a id="tsconfig"></a>3. Configuración de tsconfig.json

El archivo `tsconfig.json` es el archivo de configuración de TypeScript. Este archivo le dice al compilador de TypeScript cómo debe compilar tu código TypeScript a JavaScript. Para este proyecto necesitamos cambiar algunos valores específicos para que use **ESNext** que es la versión más moderna de JavaScript, y **bundler** como modo de resolución de módulos.

Aquí está el código completo del archivo:

```jsonc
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
    "strictTemplates": true,
  },
  "files": [],
  "references": [
    {
      "path": "./tsconfig.app.json",
    },
  ],
}
```

Las tres líneas más importantes en la sección `compilerOptions` son las que definen cómo TypeScript compila tu código. La propiedad `"target": "ES2022"` especifica la versión de JavaScript que se generará, permitiendo usar características modernas de JavaScript. La propiedad `"module": "esnext"` indica que debes usar la versión más nueva de módulos ES6, que es el sistema estándar de importación y exportación de código. La propiedad `"moduleResolution": "bundler"` le dice a TypeScript cómo debe buscar y resolver los módulos que importas, usando el mejor sistema disponible para bundlers modernos como Webpack o ESBuild.

---

## 📦 <a id="package-json"></a>4. Configuración de package.json

El archivo `package.json` es como el **carnet de identidad de tu proyecto**. Define todas las librerías que necesitas, los comandos disponibles para ejecutar tu aplicación, y metadatos importantes del proyecto. Este archivo es fundamental porque sin él Node.js no sabría qué dependencias instalar.

Aquí está el código completo del archivo:

```json
{
  "name": "repasouno",
  "version": "0.0.0",
  "scripts": {
    "ng": "ng",
    "start": "ng serve",
    "build": "ng build",
    "watch": "ng build --watch --configuration development",
    "test": "ng test",
    "json": "json-server -p 3500 restData.json"
  },
  "prettier": {
    "printWidth": 100,
    "singleQuote": true,
    "overrides": [
      {
        "files": "*.html",
        "options": {
          "parser": "angular"
        }
      }
    ]
  },
  "private": true,
  "packageManager": "npm@11.8.0",
  "dependencies": {
    "@angular/common": "^21.1.0",
    "@angular/compiler": "^21.1.0",
    "@angular/core": "^21.1.0",
    "@angular/forms": "^21.1.0",
    "@angular/platform-browser": "^21.1.0",
    "@angular/router": "^21.1.0",
    "bootstrap": "^5.3.8",
    "json": "^11.0.0",
    "json-server": "^0.17.4",
    "rxjs": "~7.8.0",
    "tslib": "^2.3.0",
    "zone.js": "^0.16.1"
  },
  "devDependencies": {
    "@angular/build": "^21.1.2",
    "@angular/cli": "^21.1.2",
    "@angular/compiler-cli": "^21.1.0",
    "typescript": "~5.9.2"
  }
}
```

La sección más importante aquí es la de `"scripts"` donde defines comandos que puedes ejecutar. El script `"start"` ejecuta `ng serve` que inicia el servidor de desarrollo de Angular. El script que especialmente hemos agregado es `"json": "json-server -p 3500 restData.json"`. Este script es crucial porque cuando ejecutes `npm run json`, iniciará un servidor falso en el puerto 3500 que servirá los datos desde el archivo `restData.json`. De esta manera, tu aplicación Angular puede comunicarse con un backend simulado, lo que es perfecto para desarrollo sin necesitar un servidor real.

---

## 🔗 <a id="main-ts"></a>5. Importaciones en main.ts

El archivo `main.ts` es el **punto de entrada** de tu aplicación Angular. Este es el primer archivo que se ejecuta cuando abres tu aplicación en el navegador. Es donde inicializas la aplicación principal y configuras todo lo necesario para que Angular arranque correctamente.

Aquí está el código completo del archivo:

```typescript
import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { App } from './app/app';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'zone.js';

bootstrapApplication(App, appConfig).catch((err) => console.error(err));
```

La primera línea importa `bootstrapApplication` que es una función de Angular encargada de inicializar la aplicación. La segunda línea importa `appConfig` que es el objeto de configuración de toda la aplicación donde definirás los servicios y proveedores. La tercera línea importa `App` que es el componente raíz, el padre de todos los demás componentes en tu aplicación.

Después viene la importación de los estilos de Bootstrap con `'bootstrap/dist/css/bootstrap.min.css'`. Esta línea carga todos los estilos CSS de Bootstrap en tu aplicación, permitiéndote usar todas las clases de Bootstrap en tus componentes. Finalmente, la línea `import 'zone.js'` carga Zone.js, que es una librería esencial para Angular que detecta automáticamente cuando los datos cambian y actualiza la vista en consecuencia.

La última línea `bootstrapApplication(App, appConfig)` es el comando que inicia tu aplicación. Toma el componente raíz `App` y la configuración `appConfig`, y los usa para renderizar la aplicación en el navegador. Si ocurre un error durante este proceso, se captura y se imprime en la consola del navegador.

---

## 💾 <a id="rest-data"></a>6. Datos iniciales en restData.json

El archivo `restData.json` es tu **falsa base de datos**. Cuando ejecutes JSON Server, este archivo será leído y sus datos serán servidos como si fuera una verdadera API REST. Los datos que coloques aquí serán los datos iniciales que tu aplicación cargará cuando inicie.

Aquí está el código completo del archivo:

```json
{
  "categories": [
    {
      "id": "1",
      "name": "Electrónica"
    },
    {
      "id": "2",
      "name": "Hogar"
    },
    {
      "id": "3",
      "name": "Accesorios"
    }
  ],
  "products": [
    {
      "name": "Prueba",
      "categoryId": "1",
      "description": "asdsfsdffsdf",
      "price": 50,
      "stock": 10,
      "id": 1
    }
  ]
}
```

La estructura de este archivo contiene dos arrays principales. El primer array es `"categories"` que contiene las categorías disponibles para clasificar productos. Cada categoría tiene un identificador único en `"id"` y un nombre en `"name"`. Las categorías iniciales son Electrónica, Hogar y Accesorios, pero puedes agregar más según tus necesidades.

El segundo array es `"products"` que contiene los productos disponibles. Cada producto tiene varios atributos: `"name"` es el nombre del producto, `"categoryId"` indica a qué categoría pertenece, `"description"` es una descripción detallada del producto, `"price"` es el precio en euros, `"stock"` es la cantidad de unidades disponibles, e `"id"` es el identificador único del producto. Viene con un producto de prueba para que puedas ver cómo funciona desde el principio sin necesidad de crear uno manualmente.

---

## ⚙️ <a id="app-config"></a>7. Configuración en app.config.ts

El archivo `app.config.ts` es donde **configuras toda la aplicación** de manera centralizada. Aquí defines los proveedores de servicios, el sistema de enrutamiento, el cliente HTTP y cualquier otra configuración global que toda tu aplicación necesite.

Aquí está el código completo del archivo:

```typescript
import {
  ApplicationConfig,
  provideBrowserGlobalErrorListeners,
  provideZoneChangeDetection,
} from '@angular/core';
import { provideRouter } from '@angular/router';

import { routes } from './app.routes';
import { provideHttpClient } from '@angular/common/http';
import { URL_API } from '../service/rest.DataProduct';
import { URL_API_CATEGORIES } from '../service/rest.DataCategory';

export const appConfig: ApplicationConfig = {
  providers: [
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes),
    provideHttpClient(),
    { provide: URL_API, useValue: 'http://localhost:3500/products' },
    { provide: URL_API_CATEGORIES, useValue: 'http://localhost:3500/categories' },
  ],
};
```

Este archivo contiene un objeto exportado llamado `appConfig` que es del tipo `ApplicationConfig`. Dentro de este objeto hay un array de `providers` que son como "recetas" que le dicen a Angular qué servicios debe inyectar y dónde debe inyectarlos.

El primer proveedor es `provideZoneChangeDetection({ eventCoalescing: true })` que configura el sistema de detección de cambios de Angular. Zone.js monitorea todos los eventos asincronos como clics de botones, respuestas HTTP y temporizadores. El `eventCoalescing: true` significa que Angular agrupará múltiples eventos que ocurren en el mismo ciclo de ejecución, mejorando el rendimiento de tu aplicación.

El segundo proveedor es `provideBrowserGlobalErrorListeners()` que configura escuchas para errores globales que puedan ocurrir en tu aplicación. Si algo falla, estos escuchas lo captarán.

El tercer proveedor es `provideRouter(routes)` que proporciona el sistema de enrutamiento. Aquí le pasas el array de rutas que definiste en `app.routes.ts`. Esto habilita toda la navegación entre componentes en tu aplicación.

El cuarto proveedor es `provideHttpClient()` que habilita el cliente HTTP de Angular. Sin esto, tu aplicación no podría hacer peticiones HTTP al servidor.

Los dos últimos son objetos especiales. El primero `{ provide: URL_API, useValue: 'http://localhost:3500/products' }` define una constante llamada `URL_API` con el valor de la URL del servidor para productos. El segundo `{ provide: URL_API_CATEGORIES, useValue: 'http://localhost:3500/categories' }` define la constante `URL_API_CATEGORIES` con la URL para categorías. De esta manera, los servicios pueden inyectar estas constantes en lugar de tener URLs hardcodeadas en el código.

---

## 📊 <a id="modelos"></a>8. Modelos de Datos

Los modelos son **estructuras que definen la forma de nuestros datos**. En TypeScript, usamos interfaces para definir la estructura de objetos. Estos modelos actúan como un contrato que garantiza que ciertos atributos existan en nuestras estructuras de datos.

### 📦 product.model.ts

Aquí está el código completo del archivo:

```typescript
export interface Product {
  id?: number;
  categoryId?: number;
  name?: string;
  description?: string;
  price?: number;
  stock?: number;
}
```

Este archivo define una interfaz llamada `Product` que especifica la estructura de un producto. La palabra reservada `export` indica que esta interfaz puede ser importada en otros archivos. La interfaz contiene seis propiedades: `id` que es el identificador único del producto, `categoryId` que indica a qué categoría pertenece el producto, `name` que es el nombre del producto, `description` que es la descripción detallada, `price` que es el precio en euros, y `stock` que es la cantidad disponible.

El símbolo `?` después de cada propiedad significa que esa propiedad es **opcional**. Esto es importante porque cuando estás creando un producto nuevo, el servidor generará automáticamente el ID, así que no necesitas proporcionar todos los campos desde el principio. Algunos atributos pueden no existir temporalmente hasta que se envíen los datos al servidor.

### 🏷️ category.model.ts

Aquí está el código completo del archivo:

```typescript
export interface Category {
  id: number;
  name: string;
}
```

Este archivo define una interfaz llamada `Category` que es más simple que la de productos. Contiene solo dos propiedades: `id` que es el identificador único de la categoría, y `name` que es el nombre de la categoría. A diferencia del modelo de productos, aquí NO usamos el símbolo `?` porque las categorías siempre deben tener un ID y un nombre. No tiene sentido tener una categoría sin estos datos básicos.

---

## 🔌 <a id="servicios"></a>9. Servicios REST

Los servicios REST son **intermediarios entre tu aplicación y el servidor**. Manejan toda la comunicación HTTP, lo que significa que los componentes no hablan directamente con el servidor, sino que piden a los servicios que lo hagan. Esto mantiene el código más organizado y es más fácil de mantener.

### 🌐 rest.DataProduct.ts

Aquí está el código completo del archivo:

```typescript
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Inject, Injectable, InjectionToken } from '@angular/core';
import { Product } from '../model/product.model';
import { Observable } from 'rxjs';

export const URL_API = new InjectionToken('rest_url');

@Injectable({
  providedIn: 'root',
})
export class RestDataProduct {
  constructor(
    private http: HttpClient,
    @Inject(URL_API) private apiUrl: string,
  ) {}

  getData(): Observable<Product[]> {
    return this.sendRequest<Product[]>('GET', this.apiUrl);
  }

  saveProduct(product: Product): Observable<Product> {
    return this.sendRequest<Product>('POST', this.apiUrl, product);
  }

  updateProduct(product: Product): Observable<Product> {
    return this.sendRequest<Product>('PUT', `${this.apiUrl}/${product.id}`, product);
  }

  deleteProduct(id: number): Observable<any> {
    return this.sendRequest('DELETE', `${this.apiUrl}/${id}`);
  }

  private sendRequest<T>(verb: string, url: string, body?: Product): Observable<T> {
    let myHHeaders = new HttpHeaders();
    myHHeaders = myHHeaders.set('Access-key', '<secrets>');
    myHHeaders = myHHeaders.set('Application-Name', ['RepasoUno']);

    return this.http.request<T>(verb, url, {
      body: body,
      headers: myHHeaders,
    });
  }
}
```

Este archivo comienza definiendo un `InjectionToken` llamado `URL_API`. Un token de inyección es una forma de crear una variable global que Angular puede inyectar en cualquier servicio o componente que la necesite. Esto es mejor que hardcodear la URL en el código porque puedes cambiarla fácilmente desde un solo lugar.

Luego viene la clase `RestDataProduct` decorada con `@Injectable`. El decorador `@Injectable` indica que esta clase es un servicio que puede ser inyectado en otros componentes. La opción `providedIn: 'root'` significa que este servicio estará disponible en toda la aplicación desde la raíz.

En el constructor, se inyectan dos cosas: el `HttpClient` que es el cliente HTTP de Angular para hacer peticiones, y la `apiUrl` que es la URL del servidor que fue definida en `app.config.ts`.

El método `getData()` realiza una petición GET a la URL del servidor para obtener todos los productos. Retorna un Observable que es como una promesa mejorada que puede emitir múltiples valores a lo largo del tiempo. El tipo genérico `<Product[]>` indica que este Observable emitirá un array de Products.

El método `saveProduct()` realiza una petición POST para crear un nuevo producto. Envía el objeto producto al servidor y retorna el producto con el ID generado por el servidor.

El método `updateProduct()` realiza una petición PUT para actualizar un producto existente. Construye la URL agregando el ID del producto a la URL base para indicar qué producto actualizar.

El método `deleteProduct()` realiza una petición DELETE para eliminar un producto. También agrega el ID a la URL para indicar qué producto eliminar.

El método privado `sendRequest()` es el método base que hace todas las peticiones HTTP. Este método recibe el verbo HTTP (GET, POST, PUT, DELETE), la URL, y opcionalmente el cuerpo de la petición. Crea headers HTTP que incluyen una clave de acceso y el nombre de la aplicación para seguridad. Luego usa el cliente HTTP para hacer la petición real con estos headers incluidos.

### 🏷️ rest.DataCategory.ts

Aquí está el código completo del archivo:

```typescript
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Inject, Injectable, InjectionToken } from '@angular/core';
import { Observable } from 'rxjs';
import { Category } from '../model/category.model';

export const URL_API_CATEGORIES = new InjectionToken('categories_url');

@Injectable({ providedIn: 'root' })
export class RestDataCategory {
  constructor(
    private http: HttpClient,
    @Inject(URL_API_CATEGORIES) private apiUrl: string,
  ) {}

  getData(): Observable<Category[]> {
    return this.sendRequest<Category[]>('GET', this.apiUrl);
  }

  private sendRequest<T>(verb: string, url: string, body?: Category): Observable<T> {
    let myHHeaders = new HttpHeaders();
    myHHeaders = myHHeaders.set('Access-key', '<secrets>');
    myHHeaders = myHHeaders.set('Application-Name', ['RepasoUno']);

    return this.http.request<T>(verb, url, {
      body: body,
      headers: myHHeaders,
    });
  }
}
```

Este servicio es muy similar al anterior, pero funciona con categorías. Define su propio token de inyección `URL_API_CATEGORIES` para la URL de categorías. La clase `RestDataCategory` está decorada con `@Injectable` para que pueda ser inyectada donde sea necesaria.

La diferencia principal con el servicio de productos es que aquí solo se implementa el método `getData()`. Esto es porque en esta aplicación solo necesitas obtener las categorías del servidor para mostrarlas. No necesitas crear, editar o eliminar categorías desde la interfaz, solo consultarlas. El método `getData()` hace una petición GET y retorna un Observable que emitirá un array de categorías.

El método `sendRequest()` es idéntico al del servicio de productos, manejando los headers de seguridad y ejecutando la petición HTTP con los parámetros especificados.

---

## 🏢 <a id="repositorio"></a>10. Repositorio de Datos

El repositorio es un **patrón de diseño** que actúa como intermediario entre los componentes y los servicios REST. El repositorio gestiona los datos en memoria (en caché) y se encarga de sincronizar esos datos con el servidor cuando es necesario. Esto permite que los componentes obtengan datos rápidamente sin hacer peticiones al servidor constantemente.

Aquí está el código completo del archivo:

```typescript
import { Injectable } from '@angular/core';
import { Product } from './product.model';
import { RestDataProduct } from '../service/rest.DataProduct';
import { Observable } from 'rxjs';
import { RestDataCategory } from '../service/rest.DataCategory';
import { Category } from './category.model';

@Injectable({
  providedIn: 'root',
})
export class Model {
  products: Product[] = new Array<Product>();
  categories: Category[] = [];

  constructor(
    private rest: RestDataProduct,
    private restCat: RestDataCategory,
  ) {
    this.products = new Array<Product>();
    this.rest.getData().subscribe((data) => (this.products = data));
    this.restCat.getData().subscribe((data) => (this.categories = data));
  }

  getProducts(): Product[] {
    return this.products;
  }

  getProduct(id: number): Product | undefined {
    return this.products.find((p) => p.id === id);
  }

  saveProduct(product: Product) {
    if (product.id === 0 || product.id === undefined) {
      this.rest.saveProduct(product).subscribe((savedProduct) => {
        this.products.push(savedProduct);
      });
    } else {
      this.rest.updateProduct(product).subscribe((updatedProduct) => {
        const index = this.products.findIndex((item) => item.id === updatedProduct.id);
        if (index >= 0) {
          this.products.splice(index, 1, updatedProduct);
        }
      });
    }
  }

  deleteProduct(id: number) {
    this.rest.deleteProduct(id).subscribe(() => {
      const index = this.products.findIndex((p) => p.id === id);
      if (index >= 0) {
        this.products.splice(index, 1);
      }
    });
  }

  getCategoryName(categoryId: number): string {
    return this.categories.find((c) => c.id === categoryId)?.name ?? 'Sin categoría';
  }
}
```

Esta clase llamada `Model` es inyectable y disponible en toda la aplicación. Contiene dos arrays: `products` que almacena todos los productos en memoria, y `categories` que almacena todas las categorías en memoria.

En el constructor se inyectan dos servicios: `RestDataProduct` para comunicarse con la API de productos y `RestDataCategory` para comunicarse con la API de categorías. Al inicializar, el repositorio inmediatamente hace peticiones a ambos servicios para obtener todos los productos y categorías del servidor. Cuando llegan los datos, se guardan en los arrays locales usando `.subscribe()`. Desde ese momento en adelante, los componentes pueden acceder rápidamente a estos datos sin hacer nuevas peticiones al servidor.

El método `getProducts()` retorna el array completo de productos. Es un método simple que devuelve lo que está en caché. El método `getProduct()` busca un producto específico por su ID usando el método find de arrays que busca un producto cuyo ID coincida con el parámetro. Si no lo encuentra, retorna undefined.

El método `saveProduct()` maneja tanto la creación de nuevos productos como la actualización de existentes. Primero comprueba si el producto tiene un ID. Si no tiene ID o el ID es cero, significa que es un nuevo producto, así que llama a `rest.saveProduct()` para crearlo en el servidor. Cuando el servidor responde con el nuevo producto incluyendo su ID generado, lo agrega al array local usando push. Si el producto tiene un ID, significa que ya existe, así que llama a `rest.updateProduct()`. Cuando el servidor responde, busca el índice del producto en el array local y lo reemplaza con la versión actualizada usando splice.

El método `deleteProduct()` primero le dice al servidor que elimine el producto. Una vez que el servidor confirma la eliminación, busca el índice del producto en el array local y lo elimina también usando splice.

El método `getCategoryName()` es un método auxiliar que busca una categoría por su ID y retorna su nombre. Si no encuentra la categoría, retorna el texto 'Sin categoría' como valor por defecto usando el operador null coalescing.

---

## 🛣️ <a id="rutas"></a>11. Sistema de Rutas

El sistema de rutas define **cómo navega el usuario por la aplicación**. Cada ruta es una URL específica que corresponde a un componente específico. Cuando el usuario navega a una URL, Angular renderiza el componente asociado a esa ruta.

Aquí está el código completo del archivo `app.routes.ts`:

```typescript
import { Routes } from '@angular/router';
import { Home } from '../components/home/home';
import { ProductTable } from '../components/product-table/product-table';
import { ProductForm } from '../components/product-form/product-form';
import { CategoryForm } from '../components/category-form/category-form';
import { CategoryTable } from '../components/category-table/category-table';

export const routes: Routes = [
  { path: '', component: Home, pathMatch: 'full' },
  {
    path: 'products',
    children: [
      { path: '', component: ProductTable },
      { path: 'new', component: ProductForm },
      { path: 'edit/:id', component: ProductForm },
    ],
  },
  {
    path: 'categories',
    children: [
      { path: '', component: CategoryTable },
      { path: 'new', component: CategoryForm },
      { path: 'edit/:id', component: CategoryForm },
    ],
  },
  { path: '**', redirectTo: '/' },
];
```

El archivo comienza importando la interfaz `Routes` de Angular y los componentes que corresponden a cada ruta. Luego se exporta un array llamado `routes` que contiene todas las definiciones de rutas.

La primera ruta es la ruta raíz. Cuando el usuario accede a `localhost:4200/`, Angular renderiza el componente `Home`. La propiedad `pathMatch: 'full'` significa que esta ruta solo coincide si la URL es exactamente esta ruta, no si comienza con ella.

Las siguientes rutas definen la rama de "products". La ruta `path: 'products'` actúa como prefijo para todas sus rutas hijo. Cuando accedes a `localhost:4200/products`, se renderiza `ProductTable` que muestra la lista de productos. Cuando accedes a `localhost:4200/products/new`, se renderiza `ProductForm` en modo creación. Cuando accedes a `localhost:4200/products/edit/1`, se renderiza `ProductForm` en modo edición, pasando el ID del producto como parámetro de ruta donde el `:id` es un parámetro dinámico que puede ser cualquier número.

Similarmente, las rutas de "categories" siguen el mismo patrón. `localhost:4200/categories` muestra la lista de categorías, `localhost:4200/categories/new` muestra el formulario para crear una categoría, y `localhost:4200/categories/edit/1` muestra el formulario para editar una categoría específica.

La última ruta es una ruta comodín. El patrón `path: '**'` coincide con CUALQUIER ruta que no haya sido definida en el sistema. Si el usuario intenta acceder a una URL que no existe, Angular lo redirige a la ruta raíz para evitar una página de error blanca.

---

## 🎨 <a id="componentes"></a>12. Componentes

Los componentes son los **bloques de construcción** de Angular. Cada componente es una combinación de un archivo TypeScript que contiene la lógica, un archivo HTML que define la estructura visual, y un archivo CSS que define los estilos. Los componentes son reutilizables y pueden comunicarse entre sí.

---

### 1️⃣ ProductForm (Formulario de Productos)

#### 📱 Archivo TypeScript: product-form.ts

Aquí está el código completo del archivo:

```typescript
import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Product } from '../../model/product.model';
import { Model } from '../../model/repository.model';
import { ActivatedRoute, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-product-form',
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './product-form.html',
  styleUrl: './product-form.css',
})
export class ProductForm {
  editing: boolean = false;
  productForm: FormGroup;
  productId?: number;
  product?: Product;

  constructor(
    public model: Model,
    private router: Router,
    private activeRouter: ActivatedRoute,
    private fb: FormBuilder,
  ) {
    this.productForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(3)]],
      categoryId: ['', Validators.required],
      description: ['', [Validators.required, Validators.minLength(5)]],
      price: [0, [Validators.required, Validators.min(0)]],
      stock: [0, [Validators.required, Validators.min(0)]],
    });

    this.activeRouter.params.subscribe((params) => {
      const idParam = Number(params['id']);
      if (idParam) {
        this.productId = idParam;
        this.editing = true;
        this.product = this.model.getProduct(idParam);
        if (!this.product) {
          this.router.navigate(['/products']);
        } else {
          this.productForm.patchValue(this.product);
        }
      }
    });
  }

  getCategoryName(categoryId: number): string {
    return this.model.getCategoryName(categoryId);
  }

  backToProducts() {
    this.router.navigate(['/products']);
  }

  submitForm() {
    if (this.productForm.valid) {
      if (this.product?.id) {
        const updateProduct = { ...this.product, ...this.productForm.value };
        this.model.saveProduct(updateProduct);
      } else {
        this.model.saveProduct(this.productForm.value);
      }
      this.router.navigate(['/products']);
      this.productForm.reset();
    }
  }
}
```

Este componente es el más complejo porque maneja tanto la creación de nuevos productos como la edición de existentes. La clase contiene varias propiedades. La propiedad `editing` es una bandera booleana que indica si estamos en modo edición o modo creación. La propiedad `productForm` es un objeto FormGroup de Angular que representa el formulario reactivo con todos sus campos y validaciones. La propiedad `productId` almacena el ID del producto si estamos editando. La propiedad `product` almacena el objeto producto actual si estamos editando.

En el constructor, primero se inyectan cuatro cosas. El `Model` es el repositorio de datos que nos permite acceder a los productos. El `Router` nos permite navegar entre rutas. El `ActivatedRoute` nos permite leer los parámetros de la URL actual. El `FormBuilder` es la herramienta para construir formularios reactivos.

Luego se construye el formulario usando `FormBuilder`. Se crean cinco controles de formulario: `name`, `categoryId`, `description`, `price` y `stock`. Cada control tiene un valor inicial y validadores. El campo `name` es requerido y debe tener al menos 3 caracteres. El campo `categoryId` es requerido. El campo `description` es requerido y debe tener al menos 5 caracteres. El campo `price` es requerido y no puede ser menor que cero. El campo `stock` es requerido y no puede ser menor que cero.

Después, el componente se suscribe a los parámetros de la ruta. Cuando Angular cambia la ruta, los parámetros en la URL se emiten. Si hay un parámetro `id`, el componente entra en modo edición. Obtiene el producto del repositorio usando el ID. Si el producto no existe, redirige a la lista de productos. Si existe, rellena el formulario con los datos del producto existente.

El método `getCategoryName()` es un método auxiliar que obtiene el nombre de una categoría por su ID. Lo usa el template para mostrar nombres amigables de categorías. El método `backToProducts()` simplemente navega de vuelta a la lista de productos. El método `submitForm()` maneja el envío del formulario. Primero comprueba si el formulario es válido. Si lo es, verifica si hay un producto existente. Si hay, mezcla los datos viejos con los nuevos valores del formulario. Luego llama al repositorio para guardar el producto. Si no hay producto existente, envía directamente los valores del formulario. Finalmente, navega a la lista de productos y reinicia el formulario.

#### 🎨 Archivo HTML: product-form.html

Aquí está el código completo del archivo:

```html
<div class="container mt-4">
  <div class="card shadow-sm">
    <div class="card-header bg-dark text-white">
      <h3 class="mb-0">{{ editing ? 'Editar Producto' : 'Nuevo Producto' }}</h3>
    </div>
    <div class="card-body">
      <form [formGroup]="productForm" (ngSubmit)="submitForm()">
        <div>
          <select
            class="form-select"
            formControlName="categoryId"
            [class.is-invalid]="
            productForm.get('categoryId')?.invalid && productForm.get('categoryId')?.touched
          "
          >
            <option value="" disabled selected>Selecciona una categoría</option>
            <option *ngFor="let category of model.categories" [ngValue]="category.id">
              {{ getCategoryName(category.id) }}
            </option>
          </select>
          <div class="invalid-feedback">Selecciona una categoría válida.</div>
        </div>
        <div class="mb-3">
          <label class="form-label">Nombre del Producto</label>
          <input
            type="text"
            class="form-control"
            formControlName="name"
            [class.is-invalid]="
              productForm.get('name')?.invalid && productForm.get('name')?.touched
            "
          />
          <div class="invalid-feedback">El nombre es obligatorio (mín. 3 caracteres).</div>
        </div>

        <div class="mb-3">
          <label class="form-label">Descripción</label>
          <textarea
            class="form-control"
            formControlName="description"
            rows="3"
            [class.is-invalid]="
              productForm.get('description')?.invalid && productForm.get('description')?.touched
            "
          ></textarea>
          <div class="invalid-feedback">La descripción es obligatoria (mín. 5 caracteres).</div>
        </div>

        <div class="row">
          <div class="col-md-6 mb-3">
            <label class="form-label">Precio</label>
            <div class="input-group">
              <span class="input-group-text">€</span>
              <input
                type="number"
                class="form-control"
                formControlName="price"
                [class.is-invalid]="
                  productForm.get('price')?.invalid && productForm.get('price')?.touched
                "
              />
            </div>
          </div>

          <div class="col-md-6 mb-3">
            <label class="form-label">Stock</label>
            <input
              type="number"
              class="form-control"
              formControlName="stock"
              [class.is-invalid]="
                productForm.get('stock')?.invalid && productForm.get('stock')?.touched
              "
            />
          </div>
        </div>

        <div class="mt-4 d-flex gap-2">
          <button type="submit" class="btn btn-success" [disabled]="productForm.invalid">
            {{ editing ? 'Guardar Cambios' : 'Crear Producto' }}
          </button>
          <button type="button" class="btn btn-secondary" (click)="backToProducts()">
            Cancelar
          </button>
        </div>
      </form>
    </div>
  </div>
</div>
```

El template del formulario comienza con un contenedor Bootstrap con margen superior. Dentro hay una tarjeta que contiene el encabezado y el cuerpo del formulario.

En el encabezado hay un título dinámico que dice "Editar Producto" si estamos editando, o "Nuevo Producto" si estamos creando. Esto se logra con la interpolación Angular y una expresión ternaria.

El formulario está vinculado al objeto `productForm` del componente usando `[formGroup]="productForm"`. El evento `(ngSubmit)="submitForm()"` ejecuta el método `submitForm()` cuando el usuario presiona Enter o hace clic en el botón submit.

Dentro del formulario hay un selector de categorías. Usa `*ngFor="let category of model.categories"` para iterar sobre todas las categorías disponibles. El `formControlName="categoryId"` vincula este selector al control correspondiente del formulario. La clase CSS se agrega dinámicamente basada en la validación usando `[class.is-invalid]` que agrega la clase `is-invalid` si el campo es inválido y ha sido tocado, esto hace que el campo se vea rojo cuando hay errores.

Después hay un campo de entrada para el nombre del producto. Es un input de texto vinculado al control `name`. Tiene la misma lógica de validación visual.

Luego viene un textarea para la descripción del producto. Usa `rows="3"` para mostrar tres líneas de altura.

Después hay dos campos en una fila: precio y stock. Estos usan la clase de Bootstrap `row` y `col-md-6` para mostrar dos columnas en pantallas medianas o más grandes. El campo de precio tiene un símbolo de euro al lado usando `input-group` de Bootstrap.

Finalmente, hay dos botones. El botón submit está deshabilitado si el formulario es inválido usando `[disabled]="productForm.invalid"`. El texto del botón es dinámico: "Guardar Cambios" si estamos editando, o "Crear Producto" si estamos creando. El botón cancelar navega de vuelta a la lista de productos.

---

### 2️⃣ ProductTable (Tabla de Productos)

#### 📱 Archivo TypeScript: product-table.ts

Aquí está el código completo del archivo:

```typescript
import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { Model } from '../../model/repository.model';
import { Router } from '@angular/router';
import { Product } from '../../model/product.model';

@Component({
  selector: 'app-product-table',
  imports: [CommonModule],
  templateUrl: './product-table.html',
  styleUrl: './product-table.css',
})
export class ProductTable {
  constructor(
    public model: Model,
    public router: Router,
  ) {}

  getPRoduct(id: number): Product | undefined {
    return this.model.getProduct(id);
  }

  getProducts(): Product[] {
    return this.model.getProducts();
  }

  editProduct(id: number) {
    this.router.navigate(['/products/edit', id]);
  }

  createProduct() {
    this.router.navigate(['/products/new']);
  }

  deleteProduct(id: number) {
    this.model.deleteProduct(id);
  }
}
```

Este componente es más simple que el formulario. Su propósito es mostrar una tabla con todos los productos y proporcionar botones para editar y eliminar. El componente inyecta el `Model` que es el repositorio de datos y el `Router` para la navegación.

El método `getPRoduct()` obtiene un producto específico por su ID del repositorio. El método `getProducts()` obtiene todos los productos del repositorio. El método `editProduct()` navega al formulario de edición, pasando el ID del producto como parámetro de ruta. El método `createProduct()` navega al formulario de creación sin parámetros. El método `deleteProduct()` llama al repositorio para eliminar un producto específico.

#### 🎨 Archivo HTML: product-table.html

Aquí está el código completo del archivo:

```html
<div class="container mt-4">
  <h2>Lista de Productos</h2>

  <table class="table table-striped table-bordered">
    <thead class="thead-dark">
      <tr>
        <th>ID</th>
        <th>Nombre</th>
        <th>Precio</th>
        <th>Stock</th>
        <th>Cat. ID</th>
      </tr>
    </thead>
    <tbody>
      <tr *ngFor="let product of getProducts()">
        <td>{{ product.id }}</td>
        <td>{{ product.name }}</td>
        <td>{{ product.price | currency }}</td>
        <td>{{ product.stock }}</td>
        <td>{{ product.categoryId }}</td>
        <button class="btn btn-primary" (click)="editProduct(product.id ?? 0)">Editar</button>
        <td>
          <button class="btn btn-danger" (click)="deleteProduct(product.id ?? 0)">Eliminar</button>
        </td>
      </tr>
    </tbody>
  </table>

  <button class="btn btn-success" (click)="createProduct()">Agregar Producto</button>
</div>
```

El template comienza con un título "Lista de Productos". Luego hay una tabla HTML de Bootstrap con clases de estilo para hacerla verse bien con rayas alternadas y bordes.

En el encabezado de la tabla hay columnas para ID, Nombre, Precio, Stock y Categoría ID. Estos son los atributos principales que quieres mostrar de cada producto.

En el cuerpo de la tabla, usa `*ngFor="let product of getProducts()"` para iterar sobre todos los productos. Cada iteración crea una fila con los datos del producto. El precio usa la tubería `| currency` de Angular que formatea números como dinero.

Después de mostrar los datos, hay dos botones de acción. El botón "Editar" llama a `editProduct()` cuando haces clic. El botón "Eliminar" llama a `deleteProduct()` cuando haces clic. Ambos botones usan `product.id ?? 0` que significa "usa product.id, pero si es undefined o null, usa 0 en su lugar".

Finalmente, hay un botón "Agregar Producto" al final de la tabla que llama a `createProduct()` para navegar al formulario de creación.

---

### 3️⃣ Home (Página de Inicio)

#### 📱 Archivo TypeScript: home.ts

Aquí está el código completo del archivo:

```typescript
import { Component } from '@angular/core';

@Component({
  selector: 'app-home',
  imports: [],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {}
```

El componente Home es el más simple de toda la aplicación. No tiene ninguna lógica especial ni propiedades. Solo es un contenedor para mostrar el template HTML. No necesita importar ningún módulo adicional porque el template no tiene funcionalidades complejas.

#### 🎨 Archivo HTML: home.html

Aquí está el código completo del archivo:

```html
<p>home works!</p>
```

El template es extremadamente simple. Solo muestra un párrafo con el texto "home works!". Este es el punto de partida perfecto para que luego agregues contenido más complejo a la página de inicio, como un bienvenida, estadísticas, o cualquier otra cosa que quieras que vea el usuario al abrir la aplicación.

---

### 4️⃣ NavBar (Barra de Navegación)

#### 📱 Archivo TypeScript: nav-bar.ts

Aquí está el código completo del archivo:

```typescript
import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-nav-bar',
  imports: [RouterModule],
  templateUrl: './nav-bar.html',
  styleUrl: './nav-bar.css',
})
export class NavBar {}
```

El componente NavBar es también muy simple. No tiene lógica especial ni propiedades. Solo importa `RouterModule` para poder usar las directivas de enrutamiento como `[routerLink]` en el template. El `RouterModule` permite crear enlaces que navegan entre rutas sin recargar la página.

#### 🎨 Archivo HTML: nav-bar.html

Aquí está el código completo del archivo:

```html
<header>
  <nav class="navbar navbar-expand-lg navbar-dark bg-primary shadow-sm">
    <div class="container">
      <div class="collapse navbar-collapse" id="navbarNav">
        <ul class="navbar-nav ml-auto">
          <li class="nav-item" [routerLinkActive]="['active']">
            <a class="nav-link" [routerLink]="['/']">Home</a>
          </li>
          <li class="nav-item" [routerLinkActive]="['active']">
            <a class="nav-link" [routerLink]="['/products']">Products</a>
          </li>
          <li class="nav-item" [routerLinkActive]="['active']">
            <a class="nav-link" [routerLink]="['/categories']">Categories</a>
          </li>
        </ul>
      </div>
    </div>
  </nav>
</header>
```

El template de la barra de navegación utiliza componentes de Bootstrap para crear una navegación profesional. La barra utiliza clases de Bootstrap como `navbar`, `navbar-expand-lg`, `navbar-dark`, y `bg-primary` para darle estilo.

Dentro de la barra hay tres enlaces de navegación. Cada uno es un elemento de lista dentro de un elemento `nav`. El atributo `[routerLink]` especifica a dónde navegar cuando haces clic en el enlace. El atributo `[routerLinkActive]="['active']"` agrega automáticamente la clase CSS `active` al enlace cuando estás en esa ruta. Esto permite que el usuario vea visualmente en qué página se encuentra.

El primer enlace es "Home" que navega a la raíz. El segundo es "Products" que navega a `/products`. El tercero es "Categories" que navega a `/categories`.

---

### 5️⃣ App (Componente Raíz)

#### 📱 Archivo TypeScript: app.ts

Aquí está el código completo del archivo:

```typescript
import { Component, signal } from '@angular/core';
import { RouterModule, RouterOutlet } from '@angular/router';
import { NavBar } from '../components/nav-bar/nav-bar';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, NavBar, RouterModule],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly title = signal('repasouno');
}
```

Este es el componente raíz de toda la aplicación. Es el componente padre de todos los demás. Importa `RouterOutlet` que es el lugar donde se renderiza el componente de cada ruta, `NavBar` que es la barra de navegación, y `RouterModule` que proporciona directivas de enrutamiento.

El componente tiene una propiedad llamada `title` que es un `signal`. Un signal es una característica nueva en Angular 21 que representa una variable reactiva. Cuando el valor de un signal cambia, Angular automáticamente actualiza la vista. El signal está inicializado con el valor 'repasouno'. Está marcado como `protected readonly` lo que significa que es de solo lectura desde fuera de la clase.

#### 🎨 Archivo HTML: app.html

Aquí está el código completo del archivo:

```html
<body>
  <app-nav-bar></app-nav-bar>
  <div class="container">
    <router-outlet></router-outlet>
  </div>
</body>
```

El template del componente raíz es muy simple pero crucial. Primero incluye el componente `<app-nav-bar></app-nav-bar>` que muestra la barra de navegación en la parte superior de la página.

Después hay un contenedor con la clase `container` de Bootstrap que proporciona márgenes y ancho máximo. Dentro de este contenedor está `<router-outlet></router-outlet>` que es el punto donde Angular renderiza el componente correspondiente a la ruta actual. Por ejemplo, cuando el usuario está en `/`, aquí aparece el componente Home. Cuando está en `/products`, aquí aparece el componente ProductTable. Esto es lo que hace que la navegación parezca funcionar: Angular reemplaza lo que hay en el `router-outlet` según la ruta actual.

---

## 🎉 ¡Resumen Final!

Has aprendido cómo crear una **aplicación Angular completa** con todas sus partes fundamentales. La aplicación incluye componentes que manejan la lógica de negocio y presentación, servicios que comunican con el servidor, un repositorio que gestiona datos en caché, un sistema de enrutamiento para navegar entre páginas, y formularios reactivos que validan la entrada del usuario. Todo esto junto crea una aplicación moderna, escalable y fácil de mantener.

### 🚀 Próximos pasos:

Para ejecutar la aplicación, abre una terminal en la carpeta del proyecto y ejecuta `npm start`. Esto iniciará el servidor de desarrollo de Angular en `localhost:4200`. En otra terminal, ejecuta `npm run json` para iniciar JSON Server en el puerto 3500. Abre tu navegador web y dirígete a `localhost:4200`. Ahora puedes probar toda la funcionalidad: crear nuevos productos, editar productos existentes, eliminar productos, y navegar entre diferentes secciones de la aplicación.

### 📚 Para seguir aprendiendo:

Puedes consultar la documentación oficial de Angular en [Angular Official Docs](https://angular.dev), la documentación de RxJS en [RxJS Documentation](https://rxjs.dev) para entender mejor cómo funcionan los Observables, y la documentación de Bootstrap en [Bootstrap Documentation](https://getbootstrap.com) para crear interfaces más complejas y atractivas.

---

**¡Felicidades! 🎓 Ahora eres capaz de crear aplicaciones Angular profesionales.**
