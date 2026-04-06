# Pasos Iniciales de Angular

## Archivos Claves del Proyecto

En un proyecto de Angular, hay varios archivos clave que son esenciales para su funcionamiento y renderizado:

1. **angular.json**: Este archivo es la configuración principal del proyecto Angular. Contiene información sobre las aplicaciones, los entornos y las configuraciones de compilación.

2. **package.json**: Aquí se definen las dependencias del proyecto, scripts de ejecución y metadatos del proyecto. Es fundamental para la gestión de paquetes.

3. **tsconfig.json**: Este archivo configura el compilador TypeScript, especificando las opciones de compilación y los archivos que se deben incluir.

4. **src/**: Esta carpeta contiene el código fuente de la aplicación, incluyendo componentes, servicios y otros módulos.

## Carpeta Data y su Contenido

La carpeta **data/** es donde se almacenan los modelos y configuraciones que se utilizan en la aplicación. A continuación, se explican sus archivos:

### app.config.ts
Este archivo contiene la configuración de la aplicación, como las URL de las API y otras configuraciones globales. Es esencial para que la aplicación sepa cómo conectarse a los servicios externos.

### product.model.ts
Este archivo define el modelo de datos para los productos. Es una representación de cómo se estructuran los datos de un producto en la aplicación. Por ejemplo:
```typescript
export interface Product {
    id: number;
    name: string;
    price: number;
    description: string;
}
```

### datasource.model.ts
Este archivo se encarga de gestionar la fuente de datos, como la conexión a una base de datos o una API. Define cómo se obtienen y manipulan los datos en la aplicación.

## Creación del Componente Product

Para crear un nuevo componente llamado **product**, se utiliza el siguiente comando en la terminal:
```bash
ng generate component product
```
Este comando genera los archivos necesarios para el componente, incluyendo su TypeScript, HTML y CSS.

## product.ts
El archivo **product.ts** es el archivo principal del componente product. Su función es definir la lógica y el comportamiento del componente. A continuación, se presenta su composición:

```typescript
import { Component } from '@angular/core';

@Component({
  selector: 'app-product',
  templateUrl: './product.html',
  styleUrls: ['./product.css']
})
export class ProductComponent {
    // Propiedades del componente
    products = [];

    // Método para obtener productos
    getProducts() {
        // Lógica para obtener productos
    }
}
```

### Explicación del Código
- **import { Component }**: Importa el decorador `Component` de Angular, que permite definir un componente.
- **@Component**: Decorador que define el componente, incluyendo su selector, plantilla y estilos.
- **export class ProductComponent**: Define la clase del componente, que contiene la lógica y propiedades.
- **products = []**: Inicializa un array vacío para almacenar los productos.
- **getProducts()**: Método que se encargará de obtener los productos, aunque la lógica no está implementada aquí.

## product.html
El archivo **product.html** es la plantilla del componente product. Su función es definir cómo se verá el componente en la interfaz de usuario. No es necesario entrar en detalles sobre su contenido en este momento.

## Renderizado en el Navegador
El archivo **product.ts** se utiliza en **product.html** para renderizar los productos. Cuando se llama al método `getProducts()`, se llenará el array `products`, y la plantilla mostrará los productos en la interfaz de usuario.

### Directivas en Angular
Las directivas son instrucciones en Angular que permiten manipular el DOM. Algunas de las más importantes son:
- **ngIf**: Permite mostrar u ocultar elementos basados en una condición.
- **ngFor**: Se utiliza para iterar sobre listas y mostrar elementos repetidamente.

### Directivas de Estilos
Las directivas de estilos permiten aplicar estilos condicionalmente. Por ejemplo, se puede usar `ngClass` para aplicar clases CSS basadas en condiciones.

## Conclusión
Este documento proporciona una guía clara sobre los pasos iniciales en un proyecto Angular, explicando los archivos clave, la estructura del componente product y cómo se relacionan entre sí para renderizar contenido en el navegador. Cada sección está diseñada para ser fácil de entender y útil para el aprendizaje.
