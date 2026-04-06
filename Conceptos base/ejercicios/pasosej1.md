Ejercicio uno (Componente ej1)
- Ponemos estos prarametros en el tsconfig:


    "module": "esnext",
    "moduleResolution": "node",

    - tambien en el angular.json hay que poner el bootstrap:
    "styles": [
              "src/styles.css",
              "node_modules/bootstrap/dist/css/bootstrap.min.css"
            ]

Modificamos tambien el index.html y el main para que todo coincida con nuestro componente.

En cada componente, SIEMPRE habra que traer el CommonModule

1. El ejercicio, primero empezamos con la creacion del html, poniendo un titulo y tres botones (+, - y reset). El parrafo va a mostrar el numero del contador.

2. Nos vamos al ts y creamos los metodos de +, - y reset.

3. Llamamos a los metodos en cada boton con la banana metiendo el evento click:
<button (click)="incrementar()">+</button>

4. Por ultimo, le pasamo el valor de la variable "contador" del ts al span o parrafo. ({{contador}}).

5. Añadimos estilos css con clases. La mas importante es la del color del numero positivo o negativo. Mediante un [ngClass] y un ternario, dependiendo de un ternario sobre el contador pintaremos la clase positivo o negativo.


