Definimos el html del ejercicio 3, los cuales van a ser una caja de texto para buscar y una lista.

1. Definimos los atributos del input (type, placeHolder y un bananaInTheBox con un ngModel).
2. En la lista, creamos un <li> con un *ngFor, recorriendo la coleccion de datos que tenemos ya filtrada.

3. En el .ts tenemos que tener la coleccion de productos, pero antes, como estamos trabajando con formularios, tenemos que implementar la importacion FormsModule. Tambien hay que poner la propiedad standalone en true.

4. Creamos una variable filtro de tipo string y vacio,
5. Creamos ahora el listado de elementos.
6.  Creamos una variable para realizar la busqueda, el cual retorna la busqueda que incluya lo que le llega en el filtro en minuscula.

get elementosFiltrados(): string[] {
    return this.elementos.filter((elemento) =>
      elemento.toLowerCase().includes(this.filtro.toLowerCase())
    );
  }

Ya por ultimo, en el for del listado de elementos del html recorremos co un for el metodo elementosfiltrados, y colocamos un parrafo debajo en el que si lo que retorna el metodo tiene algo, no se muestre, si no retorna nada se muestra un mensaje. 