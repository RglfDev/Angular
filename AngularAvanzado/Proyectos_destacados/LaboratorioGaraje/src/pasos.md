1. Generamos la estructura de carpetas necesaria para el proyecto:
2. Creamos el componente y la fuente de datos en el .ts:
3. Creamos el template del componente en el .html
4. Creamos el servicio. Para ello, generamos el servicio con el comando `ng generate service services/mi-servicio` y luego implementamos la lógica para obtener los datos necesarios.
    - creamos una variable para contener el valor del aumento de precio directo. ( emergencyFee)
    - Otra variable para el descuento en % ( loyaltyDiscount )
    - Creamos los metodos get y set para cada uno de estos valores.
    - Creamos un metodo para calcular el precio final del producto, el cual va a recibir el precio base y la prioridad desde la directiva que vayamos a definir despues (se va a llamar directamente desde ahi, va a ser la que maneje el cálculo), teniendo en cuenta el precio base, el aumento de precio directo y el descuento en %.
        * Si la prioridad es High entonces el aumento de precio directo se aplica al precio base.
        * Si el precio es superior a 300 entonces se aplica el descuento en % al precio base.
        * Si el precio final da como resultado menos de 30, el valor por defecto sera 30.
        * Retornamos el precio final calculado.
5. Creamos la directiva. Para ello, generamos la directiva con el comando `ng generate directive directives/mi-directiva` y luego implementamos la lógica para aplicar el aumento de precio directo y el descuento en % al precio base del producto.Esta directiva va a recibir el precio base del producto y la prioridad como inputs, y va a llamar al metodo del servicio para calcular el precio final.
    - La directiva necesita una variable differ para detectar cambios en los inputs, por lo que se inyecta el servicio KeyValueDiffers en el constructor y se crea una variable de tipo KeyValueDiffer.
    - En el constructor inyectamos el servicio que creamos anteriormente para poder acceder a sus metodos junto con la variable keyValueDiffers, que es de tipo KeyValueDiffers (la cual se va a usar para detectar cambios en los inputs).
    - Creamos los Inputs para recibir el precio base del producto y la prioridad. Les ponemos un nombre para que puedan ser llamados desde el template del componente.
    - Creamos una variable aparte para recoger el precio final calculado, la cual se va a mostrar en el template del componente.
    - En el ngOnInit inicializamos la variable differ con el servicio KeyValueDiffers, haciendo que busque los cambios sobre el servicio definido e inyectado en el constructor.
    - En el ngDoCheck, que es el ciclo de vida que se ejecuta cada vez que se detecta un cambio en los inputs, llamamos al metodo del servicio para calcular el precio final, pasando como parametros el precio base y la prioridad recibidos como inputs. 
    - Creamos un metodo para asignar el precio final calculado a la variable que hemos creado en esta directiva a traves del metodo del servicio, el cual se va a llamar desde el ngDoCheck cada vez que se detecte un cambio en los inputs.
    - Por ultimo, exportamos esta directiva con un nombre especifico para poder utilizarla asi directamente.
6. Finalmente, en el template del componente, aplicamos la directiva al elemento que muestra el precio del producto, pasando como parametros el precio base y la prioridad. De esta manera, cada vez que se detecte un cambio en el precio base o en la prioridad, se recalculara el precio final y se mostrara actualizado en el template del componente.

7. Explicacion del HTML:
    - La tabla: 
        <div class="table-responsive">
        <table class="table table-striped table-bordered table-hover">
            <thead class="table-dark">
                <tr>
                    <th>Cliente</th>
                    <th>Vehículo</th>
                    <th>Reparación</th>
                    <th>Prioridad</th>
                    <th>Precio Base</th>
                    <th>Precio Final</th>
                </tr>
            </thead>
            <tbody>
                <tr *ngFor="let item of repairList">
                    <td>{{ item.client }}</td>
                    <td>{{ item.vehicle }}</td>
                    <td>{{ item.type }}</td>
                    <td [ngClass]="{'text-danger': item.priority === 'high' }">{{ item.priority }}</td>
                    <td>{{ item.basePrice | currency : 'EUR' }}</td>
                    <td appFinalPriceDirective
                        [basePrice]="item.basePrice"
                        [priority]="item.priority"
                        #finalPrice="finalPrice">
                        {{ finalPrice.totalAmount | currency : 'EUR' : 'symbol' : '1.2-2' }}
                    </td>
                </tr>
            </tbody>
        </table>
    </div>

        * NgFor : Se utiliza para iterar sobre la lista de reparaciones (repairList) y generar una fila en la tabla por cada elemento de la lista. Cada fila muestra los detalles de una reparación, como el cliente, el vehículo, el tipo de reparación, la prioridad, el precio base y el precio final.
        * NgClass : Se utiliza para aplicar la clase CSS 'text-danger' al elemento que muestra la prioridad si el valor de la prioridad es 'high'. Esto hace que el texto de la prioridad se muestre en rojo para resaltar las reparaciones de alta prioridad.
        * Currency Pipe : Se utiliza para formatear los valores de precio base y precio final como moneda en euros. El pipe 'currency' toma el valor numérico y lo formatea como una cadena de texto con el símbolo de euro y dos decimales.
        * Directiva personalizada (appFinalPriceDirective) : Se aplica a la celda que muestra el precio final. Esta directiva recibe como inputs el precio base y la prioridad (los definidos en sus inputs), y utiliza el servicio para calcular el precio final.
        * Creamos una variable local dentro de este bucle (#finalPrice) para almacenar el resultado del cálculo del precio final que se realiza en la directiva. Esta variable se utiliza para mostrar el precio final formateado como moneda en la celda correspondiente de la tabla.
        * Imprimimos el precio final utilizando la variable local #finalPrice.totalAmount (a traves de esta variabla accedemos al metodo que calcula el precio a traves del servicio), que contiene el resultado del cálculo realizado en la directiva. El pipe 'currency' se utiliza nuevamente para formatear el precio final como moneda en euros.

    - Los Inputs:

    <div class="row g-3 mt-3">
        <div class="col-md-6">
            <label class="form-label">Recargo de urgencia (%)</label>
            <input 
                type="number" 
                class="form-control" 
                placeholder="100€" 
                [(ngModel)]="policy.emergency">
        </div>
        <div class="col-md-6">
            <label class="form-label">Descuento fidelidad (%)</label>
            <input 
                type="number" 
                class="form-control" 
                placeholder="100€" 
                [(ngModel)]="policy.discount">
        </div>
    </div>

        * Estos input se vinculan con ngModel a los Input de la directiva, dandoles el valor directamente paraque puedan ser utilizados en el calculo del precio final. De esta manera, cada vez que se modifique el valor en estos input, se actualizara el precio final en la tabla de reparaciones.
