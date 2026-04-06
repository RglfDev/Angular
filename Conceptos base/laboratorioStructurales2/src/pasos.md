Primero creamos al directiva (filtrar-lista.directive.ts) y luego la implementamos en el componente (app.component.html). La directiva se encargará de filtrar una lista de elementos según un criterio específico.

Una vez creado, le implementamos el onChanges, creamos en el constructor un template y un container. Fuera de el creamos dos inputs:

    @Input() appFiltrarLista: any[] = []: Va a contener la lista l¡con los elementos filtrados.

    @Input() criterio: string = '': Es el criterio que se utilizará para filtrar la lista (la palabra del input).

Despues, debemos crear un metodo Render que se va a encargar primero de limpiar lo que haya pintado en el container, y despues de filtrar la lista, pintando solo los elementos que cumplan con el criterio. En ese metodo, se recorren los items filtrados, y para cada uno de ellos se le crea una vista en el contenedor, con el template y el objeto referenciado


private render(){
    this.container.clear();
    const itemsFiltrados = this.items.filter(item => item.toString().toLowerCase().includes(this.texto.toLowerCase()));

    itemsFiltrados.forEach(item => {
      this.container.createEmbeddedView(this.template, { $implicit: item });
    }
    )
  }

  Recuerda que $Implicit hace referencia a un objeto generico que se va a pasar al template, y en este caso es el item filtrado. Luego, cada vez que cambie el criterio o la lista de items, se llama al metodo render para actualizar la vista con los elementos filtrados. $implicit pertenece al metodo de createEmbeddedView, y es una forma de pasar datos al template que se va a renderizar. En este caso, se le pasa el item filtrado para que pueda ser utilizado dentro del template.


  En el App.ts, simplemente creamos una coleccion de nombres y una variable para guardar la palabra buscada.

  En el HTMl:

    <h2>Pane de Gestion de Usuarios</h2>

<input type="text"
[(ngModel)]="buscar"
placeholder="Buscar usuario por nombre"
/>

<hr>
<ul>
  <li *appFiltrarLista="let user of usuarios; texto: buscar">{{ user }}</li>
</ul>


<p>Aqui buscamos para el criterio de busqueda "{{buscar}}"</p>

La parte del input simplemente se vincula al valor "Buscar", el cual es una variable string vacia del componente.
Por otra parte en la parte del ul, se utiliza la directiva personalizada *appFiltrarLista para iterar sobre la lista de usuarios y aplicar el filtro según el criterio de búsqueda. La sintaxis "let user of usuarios; texto: buscar" indica que se está iterando sobre la lista de usuarios y se le pasa el valor de "buscar" como criterio de filtrado a la directiva. Luego, dentro del li, se muestra el nombre del usuario que cumple con el criterio de búsqueda.


