1. Vamos a trabajar con las directivas ngIf, ngSwitch y ...
2. A partir de ahora vamso ap asar de trabajar con modulos, y vamos a meter importaciones de los modulos en los modulos que les hagan falta.

Esto no lo vamos a usar normalmente, lo que vamos a hacer aqui es un entorno virtual para manejar las etiquetas del Dom

Para ello, vamos a crear en la clase ProductComponent en product.ts un constructor para detectar que la informacion que nos llegue sea siempre desde la parte del cliente (Esta es la parte que no vamos a utilizar normalmente).
constructor(ref:ApplicationRef) {

    if(typeof window !== 'undefined'){
      (<any>window).appRef = ref;
      (<any>window).model = this.model;
    }
  }

  3. Creamos los metodos correspondientes para recuperar los productos, un producto y el total de elementos de productos. Tabmien podremos poner avisos por consola para saber cual se esta usando.

   getProductByPosition(position: number):Product{
    return this.model.getProducts()[position];
  }

  getProduct(key: number): Product {
    return this.model.getProduct(key);
  }

  getProducts(): Product[]{
    return this.model.getProducts();
  }

  getProductCount(): number {
    console.log("getProductCount called");
    return this.model.getProducts().length;
}

4. Vamos al .HTML y vamso a poner lo que queramos que nos pinte:
llamamos al getProductCount para que nos muestre el resultado total de productos que tenemos:
   <div class="text-white m-2">
   <div class="bg-info p-2">
      There are {{getProductCount()}} products available.
   </div>

5. Vamos a trabajar con microplantillas, las cuales son necesarias para el ngIf. Los micortemplates se definen con "*". Un ngIf sirve para que si se cumple la condicion que el especifica en su interior, incluira esa etiqueta div y lo que tenga dentro en el renderizado. Si no nada...

<div *ngIf="getProductCount() > 4" class="bg-info p-2 mt-2">
  Trhere are mor than 4 products in this model
</div>

6. Vamos con el ngSwitch. Este no va a usar microservicios (*), va con directiva ([].) Sin embargo, sus "case" si van a ir con microservicios (*ngSwitchCase): Ej: ->
<div class="bg-info p-2 mt-1" [ngSwitch]="getProductCount()">
  <span *ngSwitchCase="2">There are 2 products</span>
  <span *ngSwitchCase="5">There are 5 products</span>
  <span *ngSwitchDefault>This is the default</span>
</div>
</div>

7. Otras directivas interesantes que podemos tener son el ngFor.
<!-- ------------------------------------- -->
 <!-- *ngFor-->
<div class="text-white m-2">
  <table class="table table-bordered table-striped table-hover">
    <thead>
      <tr>
        <th>Name</th><th>Category</th><th>Price</th>
      </tr>
    </thead>
    <tbody>
      <tr *ngFor="let p of model.getProducts()">
        <td>{{p.name}}</td>
        <td>{{p.category}}</td>
        <td>\${{p.price}}</td>
      </tr>
    </tbody>
  </table>
</div>

Tenemos diferentes variables para el for:
   - index: para los indices
   - odd: para las posiciones pares
   - even: para las impares
   - first: para el primer dato
   - last: para el ultimo dato

Podemos utilizar estas variables para tratar los datos del interior del ngFor. Por ejemplo en el siguiente ejemplo usamos la variable odd para localizar los impares. Mediante una directiva, le vamos a indicar el color de fondo de cada fila si se cumple la variable odd (si es par):

<div class="text-white m-2">
  For with index:
  <table class="table table-bordered table-striped table-hover">
    <thead>
      <tr>
        <th>Id</th><th>Name</th><th>Category</th><th>Price</th>
      </tr>
    </thead>
    <tbody>
      <tr *ngFor="let p of model.getProducts(); let i = index; let odd = odd">
        <td [class.bg-primary]="odd" [class.bg-info]="!odd">{{i + 1}}</td>
        <td [class.bg-primary]="odd" [class.bg-info]="!odd">{{p.name}}</td>
        <td [class.bg-primary]="odd" [class.bg-info]="!odd">{{p.category}}</td>
        <td [class.bg-primary]="odd" [class.bg-info]="!odd">\${{p.price}}</td>
      </tr>
    </tbody>
  </table>
</div>

Tambien podemos crear variables para el primero elemento o el ultimo, con first y last. En el siguiente ejemplo, si la row es la primera o la ultima, se pinta de una forma diferente:

<!-- ------------------------------------- -->
 <!-- *ngFor con first y last-->
<div class="text-white m-2">
  For with index:
  <table class="table table-bordered table-striped table-hover">
    <thead>
      <tr>
        <th>Id</th><th>Name</th><th>Category</th><th>Price</th>
      </tr>
    </thead>
    <tbody>
      <tr *ngFor="let p of model.getProducts(); let i = index; let odd = odd;
       let first = first; let last = last">
        <td [class.bg-warning]="first || last">{{i + 1}}</td>
        <td [class.bg-primary]="odd" [class.bg-info]="!odd">{{p.name}}</td>
        <td [class.bg-primary]="odd" [class.bg-info]="!odd">{{p.category}}</td>
        <td [class.bg-primary]="odd" [class.bg-info]="!odd">\${{p.price}}</td>
      </tr>
    </tbody>
  </table>
</div>

Por ultimo podemos usar la variable 'count' para poder hacer un recuento automatico de la coleccion y plasmarlo mediante esta variable:
<!-- ------------------------------------- -->
 <!-- *ngFor con count -->
<div class="text-white m-2">
  For with index:
  <table class="table table-bordered table-striped table-hover">
    <thead>
      <tr>
        <th>Id</th><th>Name</th><th>Category</th><th>Price</th>
      </tr>
    </thead>
    <tbody>
      <tr *ngFor="let p of model.getProducts(); let i = index; let odd = odd;
       let first = first; let last = last; let count = count">
        <td [class.bg-warning]="first || last">{{i + 1}} of {{count}}</td>
        <td [class.bg-primary]="odd" [class.bg-info]="!odd">{{p.name}}</td>
        <td [class.bg-primary]="odd" [class.bg-info]="!odd">{{p.category}}</td>
        <td [class.bg-primary]="odd" [class.bg-info]="!odd">\${{p.price}}</td>
      </tr>
    </tbody>
  </table>
</div>

8. Vamos a usar 
   - Primero definimos una plantilla o ng-template que vamos a poder repetir las veces que queramos y le damos un nombre con #nombre:
   <ng-template #titleTemplate>
    <h4 class="p2 bg-success text-white">Repeat content</h4>
   </ng-template>

   - Para poder implementar la plantilla donde queramos tenemos que hacerlo de la siguiente forma (con una directiva):
   <ng-template [ngTemplateOutlet]="titleTemplate"></ng-template>
   <div class="bg-info p-2">Titulo cualquiera</div>

   - Como resultado final apareceria el template encima de "Titulo cualquiera". Es importante recalcar que el template definido NO SE VE, es invisible. Solo se ve cuando se le llama con la directiva [ngTemplateOutlet].

      <!-- ------------------------------------- -->
  <!-- ng-template con variable-->
   <ng-template #titleTemplateTwo let-text="title">
    <h4 class="p2 bg-success text-white">{{text}}</h4>
   </ng-template>

   <ng-template [ngTemplateOutlet]="titleTemplateTwo"
   [ngTemplateOutletContext]="{title: 'Header'}" ></ng-template>
   <div class="bg-info p-2">Titulo cualquiera</div>

   

