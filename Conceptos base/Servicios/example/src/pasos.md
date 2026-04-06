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

  

----------------------------------------
Services:

Creamos una carpeta services y generamos el servicio con ng generate service services/product.

Este servicio va a permitir hacer un descuento en la lista de productos.

Para ello, creamos una variable de tipo number para el descuento, los getter y setter para esa variable, y un método que reciba una lista de productos y devuelva una lista de productos con el descuento aplicado.:

@Injectable({
  providedIn: 'root',
})
export class DiscountService {
  
  private discountValue : number = 10;

  public get discount():number{
    return this.discountValue;
  }

  public set discount(newValue:number){
    this.discountValue = newValue;
  }

  public applyDiscount(price: number): number {
 return Math.max(price - this.discountValue,5);
  }

  constructor(){}

creamos el componente de descuento, el cual se le va a inyectar el servicio de descuento para poder utilizarlo en el HTML y aplicar el descuento a los productos.

En el, creamos un input para recibir el servicio de descuento, y en el HTML, simplemente recibimos el descuento recbido.

Tambien creamos otro componente para editar el descuento, el cual también recibe el servicio de descuento para poder modificar el valor del descuento desde el HTML.

Por ultimo, creamos un input en su html para poder escribir el descuento.

--------------------------------------------------------------------------

Structures Segunda parte:

Vamos a preparar los componentes para que les inyecte el servicio los datos directamente. PAra ello, creamos un constructor en el componente al que le pasamos el atributo a inyectar (DiscountService). El ambito sera público cuando este componente introduzca sus datos en su HTML (casi siempre) y privado cuando se inyecte en el TS. Por ejemplo, en las directivas, que no se suele usar el html, el ambito suele ser privado.



export class DiscountDisplayComponent {

  constructor(public discounter: DiscountService){}

  Aplicamos estos constructores en el displya y en el editor de discount (discount-display.component.ts y discount-editor.component.ts) y eliminamos los @Input, ya que no los necesitamos, porque el servicio se inyecta directamente en el constructor.

  vamos a aplicar una pipe directa para los descuentos, para ello creamos una nueva pipe llamada "discount", la cual va a recibir un precio y va a devolver el precio con el descuento aplicado, para ello, en el transform, llamamos al método applyDiscount del servicio de descuento, pasándole el precio recibido como parámetro.

  @Pipe({
  name: 'discount',
  pure:false
})
export class DiscountPipe implements PipeTransform {


  constructor(private discount:DiscountService){}
  transform(price: number): number | null {
    return this.discount.applyDiscount(price);
  }


Ahora creamos una directiva DiscountAmountDirective,que va a tener un atributo en su constructor privado haciendo referencia al servicio. Tabmien creamos un atributo de tipo KeyValueDiffers, el cual es una clase que Angular utiliza para detectar cambios en objetos y arrays. Lo vamos a utilizar para detectar cambios en el servicio de descuento y actualizar el valor del descuento en la vista cada vez que cambie.
}

export class DiscountAmountDirective {

  private differ?: KeyValueDiffer<any, any>;

   constructor(private discount:DiscountService, private keyValueDiffers: KeyValueDiffers)

   @Input("appDiscountAmount")
  originalPrice?: number;

  Tambien creamos un input que va a recibir el precio original del producto, para poder calcular el precio con el descuento aplicado.

  Y otra llamada discountAmount?: number, que va a almacenar el precio con el descuento aplicado, para poder mostrarlo en la vista.

  Al iniciar la aplicacion, detectamos los cambios en el descuento, para ello, en el ngOnInit, creamos un differ para el servicio de descuento, utilizando el KeyValueDiffers, y lo asignamos a la variable differ.
  ngOnInit(){
    this.differ = this.keyValueDiffers.find(this.discount).create();
  }


Creamos un metodo para actualizar el valor del descuento, el cual va a llamar al método applyDiscount del servicio de descuento, pasándole el precio original como parámetro, y asignando el resultado a la variable discountAmount.

updateValue(){
    this.discountAmount = this.discount.applyDiscount(this.originalPrice ?? 0);
  }

  Por ultimo, detectamos los cambios en el servicio de descuento, para ello, en el ngOnChanges, llamamos al método updateValue cada vez que se detecte un cambio en el servicio de descuento.
