PIPES:
-----------------------------------------

Las Pipes sirven para transformar los datos que se muestran en la vista, sin modificar el valor original. Se pueden usar para formatear fechas, números, texto, etc.

Se declaran con @Pipe, y hay dos tipos:
Las autoimplementadas y las customizadas.

Como ejemplo, lo vamos a utilizar para añadirle la "moneda" a los precios de los productos.

En el HTML de la tabla, le incluimos una PIPE Autoimplementada con "|" y el nombre de la PIPE, en este caso "currency", y le pasamos el símbolo de la moneda entre comillas simples:

<td>{{ item.price | currency:"USD" : "symbol" }}</td>

Para crear Pipes personalizadas, podemos hacerlo con Ng generate pipe nombre-pipe, y luego implementamos la lógica de transformación en el método transform().

@Pipe({
  name: 'addTax',
})
export class AddTaxPipe implements PipeTransform {

  
  transform(value: unknown, ...args: unknown[]): unknown {
    return null;
  }

}


El metodo transform() recibe el valor original (por ejemplo el precio)y los argumentos necesarios para la transformación, y devuelve el valor transformado.

Para empezar a trabajar vamos a crear una variable que va a manejar el tanto por ciento del precio:

defaultRate : number = 10;

  transform(value: unknown, reate?: any): number {

    
    return null;
  }

  Como vamos a manejar el tanto por ciento, el valor que recibimos va a ser un número, y el resultado también va a ser un número, por lo que vamos a cambiar los tipos de los parámetros y del retorno.

  defaultRate : number = 10;

  transform(value: unknown, reate?: any): number {

    
    return null;
  }


  Ahora creamos dos variables dentro del transform las cuales van a almacenar el precio original y el precio con el impuesto incluido, y hacemos las operaciones necesarias para calcular el precio con el impuesto incluido:

 transform(value: any, rate?: any): number {

    let valueNumber = Number.parseFloat(value);
    let rateNumber = rate === undefined?
      this.defaultRate : Number.parseInt(rate);
    
    let returnValue = valueNumber + (valueNumber * (rateNumber / 100))
    
    
    return parseFloat(returnValue.toFixed(2));
  }

  Por lo que esta PIPE necesita dos valores a recibir :
    -El precio (value)
    -El porcentaje de impuesto (rate) 

  Pasamos a implementarla en el product-table.ts. Necesitamos importarla.

  Tambien necesitamos una variable para almacenar el porcentaje de impuesto, que vamos a pasarle a la PIPE:

  taxRate: number = 0;


  Vamos a hacer que, mediante una select, el usuario pueda elegir el tipo de tanto porciento para la pipe.

<div>
      <label>Tax Rate:</label>
      <select class="form-select" [(ngModel)]="taxRate">
            <option value="0">None</option>
            <option value="10">10%</option>
            <option value="20">20%</option>
            <option value="50">50%</option>
      </select>
</div>


Por ultimo, en la tabla, coloccamos ambas pipes sobre el VALUE(el precio original):
<td>{{ item.price | addTax:(taxRate || 0) | currency:"USD" : "symbol" }}</td>

  - item.price: es el precio original del producto.
  - addTax:(taxRate || 0): es la PIPE personalizada que hemos creado, a la que le pasamos el porcentaje de impuesto seleccionado por el usuario. Si no se ha seleccionado ningún porcentaje, se le pasa 0.
  - currency:"USD" : "symbol": es la PIPE autoimplementada que formatea el precio con el símbolo de la moneda.


Pipes puras e impuras :
Las Pipes pueden ser puras o impuras. Las Pipes puras solo se ejecutan cuando el valor de entrada cambia, mientras que las Pipes impuras se ejecutan cada vez que se detecta un cambio en la vista, incluso si el valor de entrada no ha cambiado.


Vamos a crear una nueva Pipe llamada "categoryFilter" que filtre los productos por categoría. Esta Pipe va a ser pura, ya que queremos que se ejecute cada vez que se detecte un cambio en la vista, incluso si el valor de entrada no ha cambiado.

Va a recibir una lista de productos, junto con una categoria de tipo string y va a devolver una coleccion de products.

  - Si no hay productos, retornamos una lista vacia.
  - Si la categoria es "None" o undefined, retornamos la lista de productos sin filtrar.
  - Si la categoria es diferente de "None" y no es undefined, filtramos la lista de productos por la categoria y retornamos la lista filtrada.

@Pipe({
  name: 'categoryFilter',
  pure : true
})
export class CategoryFilterPipe implements PipeTransform {

  transform(products: Product[] | undefined, category: string | undefined): Product[] {
    if(!products) return [];
    if(category === 'None' || category === undefined) return products;

    return products.filter(p=> p.category === category);
  }

}

Para implementarla, la importamos en el product - table.ts creando una variable string para recoger la categoria y en el html hacemos lo siguiente:


Creamos un selector enlazandola con ngModel a la variable del ts que recoge la categoria seleccionada:

<div class="my-2">
      <label>Category Filter:</label>
      <select class="form-select" [(ngModel)]="categoryFilter">
            <option value="None">None</option>
            <option value="Watersports">Watersports</option>
            <option value="Clothing">Clothing</option>
            <option value="Food">Food</option>
      </select>
</div>

en el paFor que pinta los elementos de la tabla, añadimos la PIPE de filtrado por categoria:
<tr *paFor="let item of getProducts() | categoryFilter:categoryFilter;
        let i = index;
        let odd = odd;
        let even = even">

En la carga inicial, el paFor va a cargar todos los productos, ya que el valor de categoryFilter es undefined, pero a medida que el usuario vaya seleccionando una categoria, la tabla se irá filtrando por esa categoria, mostrando solo los productos que pertenecen a esa categoria.

Tambien es importante recalcar que, si el usuario selecciona NONE, en la pipe esta contemplada esa casuistica ya que si es None, devuelve una lista vacia.


Pipes de tipo Porcentual:
existe una pipe para porcentuales llamada "percent", que formatea un número como un porcentaje. Por ejemplo, si tenemos un valor de 0.25, la pipe lo formatearía como "25%". Esta pipe también acepta argumentos para especificar el número de decimales y el símbolo de porcentaje a utilizar.

Vamos a sustituir la pipe de antes por esta nueva pipe de porcentaje, para ello, en el HTML, cambiamos la pipe de currency por la pipe de percent, y le pasamos el valor del porcentaje que queremos mostrar:

<div class="my-2">
      <label>Tax Rate:</label>
      <select class="form-select" [(ngModel)]="taxRate">
            <option value="0">None</option>
            <option value="10">{{0.1 | percent}}</option>
            <option value="20">{{0.2 | percent}}</option>
            <option value="50">{{0.5 | percent}}</option>
      </select>
</div>

Por ultimo vamos a hacer que la pipe de porcentaje se actualice cada vez que el usuario seleccione un nuevo porcentaje, para ello, en el ts, cambiamos el operador || por el operador ??, ya que el operador || devuelve el primer valor que no sea falsy, mientras que el operador ?? devuelve el primer valor que no sea null o undefined. De esta manera, si el usuario selecciona un porcentaje, se le pasará ese porcentaje a la pipe de porcentaje, y si no selecciona ningún porcentaje, se le pasará 0.

<td>{{ item.price | addTax:(taxRate ?? 0) | currency:"EUR" : "symbol" : "1.0-2" }}</td>

Vamos ahora con Pipes de Fechas:

Para ello vamos a necesitar 3 variables en el ts, una de tipo Date, otra de tipo string y otra de tipo number, para mostrar las diferentes formas de formatear una fecha con la pipe de fechas:

dateObject: Date = new Date(2020,1,20);
dateString: string = "2020-02-20t00:00:00.000Z";
dateNumber : number = 1582156800000;

En el Html, ponemos primero el valor de la variable que le vamos a pasar a la pipe de fechas.:

<div class="bg-info p-2 text-white">
      <div> Fecha formateada desde object : {{ dateObject | date }}</div>
      <div> Fecha formateada desde string : {{ dateString | date }}</div>
      <div> Fecha formateada desde number : {{ dateNumber | date }}</div>
</div>


Vamos a meterle localizacion a la pipe de fechas, para ello, vamos a meterle providers al componente de product-table:

para ello, en el @Component...:

import localEs from '@angular/common/locales/es';

registerLocaleData(localEs, 'es')

@Component({
  selector: 'app-product-table',
  imports: [PaIteratorDirective, CommonModule, AddTaxPipe,FormsModule, CategoryFilterPipe],
  providers: [{provide: LOCALE_ID, useValue: 'es'}],
  templateUrl: './product-table.html',
  styleUrl: './product-table.css',
})
export class ProductTableComponent {

  creamos la variable registerLocaleData, que es una función que recibe el locale y el nombre del locale, y la ejecutamos con el locale de español.
  Tambien añadimos el provider de LOCALE_ID, que es un token que Angular utiliza para determinar la configuración regional a utilizar en las pipes de fechas y números. En este caso, le estamos diciendo que utilice la configuración regional de español.


Por ultimo vamos a formatear las fechas con diferentes formatos, para ello, en el HTML, le pasamos el formato que queremos mostrar a la pipe de fechas:

<div class="bg-info p-2 text-white">
      <div> Fecha formateada desde object : {{ dateObject | date : 'fullDate'}}</div>
      <div> Fecha formateada desde string : {{ dateString | date : 'longDate'}}</div>
      <div> Fecha formateada desde number : {{ dateNumber | date : 'shortDate'}}</div>
</div>

Vamos ahora con las Pipes para convertir a mayusculas o minusculas:

{{ item.name | uppercase }}

{{ item.category | lowercase }}

Asi de facil...

Pipe para JSON:

{{ getProducts() | json }}

esto devolvera un string con el formato JSON de la lista de productos, lo cual es muy util para depurar y ver el contenido de la lista de productos en la vista.


Pipe para hacer un subjcounto o substring

{{ item.name | slice:0:5 }}

Parra esta pipe hemos creado un selector que va a recoger numeros para mostrar un numero determinado de productos dependiendo del numero seleccionado. Para ello hemos creado una variable itemCount de tipo number en el ts, y en el HTML hemos creado un selector que se enlaza con ngModel a esa variable, y le pasamos el valor del numero de productos que queremos mostrar a la pipe de slice:

  <div>
      <label> Number of items:</label>
      <select class="form-select" [(ngModel)]="itemCount" (change)="itemCount = $any($event.target).value">
            <option *ngFor="let item of getProducts();
            let i = index" [value]="i">{{i + 1}}</option>
      </select>
</div>


La variable necesaria en el ts:
itemCount: number = 3;

Luego, en la tabla, le pasamos el valor de itemCount a la pipe de slice, para mostrar solo el numero de productos seleccionado por el usuario:
<tr *paFor="let item of (getProducts() ?? []) | slice:0:(itemCount || 1)  | categoryFilter:categoryFilter;


Apunte: la libreria rxjs es una libreria de programación reactiva que nos permite trabajar con flujos de datos asíncronos, como eventos, peticiones HTTP, etc. La clase Subject es una clase que nos permite crear un flujo de datos que puede ser emitido por cualquier parte de la aplicación, y suscrito por cualquier parte de la aplicación. Es una especie de puente entre el emisor y el receptor de datos. Permite trabajar con peticiones asincronas y eventos de una manera más sencilla y eficiente.

El objeto Subject viene de la libreria rxjs, y se utiliza para crear un flujo de datos que puede ser emitido por cualquier parte de la aplicación, y suscrito por cualquier parte de la aplicación. Es una especie de puente entre el emisor y el receptor de datos. Permite trabajar con peticiones asincronas y eventos de una manera más sencilla y eficiente.

numbers : Subject<number> = new Subject<number>();

Para trabajar con asincronia tambien hay Pipes. Hemos definido en el product-table.ts una funcion ngOnInit() que emite un numero cada 2 segundos, y en el HTML hemos creado una nueva sección donde mostramos el numero emitido por la función ngOnInit() utilizando la pipe async:

<div class="bg-info text-white p-2">
      <div>Counter: {{ numbers | async | currency: "USD":"symbol": "1.0-2" }}</div>
</div>

mediante la variable counter, que es asincrona, cada 2 segundos se va a emitir un nuevo numero, y la pipe async se va a encargar de suscribirse a ese flujo de datos y mostrar el numero emitido en la vista. La pipe async también se encarga de cancelar la suscripción cuando el componente se destruye, lo cual es muy útil para evitar fugas de memoria.