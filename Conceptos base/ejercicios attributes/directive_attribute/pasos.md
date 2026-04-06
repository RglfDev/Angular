1. Primero configuramos el tsconfig.json para que soporte módulos ESNext y resolución de módulos de Node.js.

2. Este proyecto va a reslatar un elemento de manera muy sencilla con un color determinado. Cuando el usuario pase con el raton el estilo va a cambiar, y va a emitir un evetnto cuando haga click sobre el.

3. Creamos la directiva en la carpeta src/directives con el nombre resaltar-interactivo.ts.

4. Cambiamos el nombre de la directiva con + Directive. Tambien vamos a necesitar el onInit y el On Change

5. para ello le implementamos (implements OnInit, OnChanges) y los importamos desde angular core. Esta directiva va a usar estos dos ciclos de vida.

- ngOnInit(): ejecuta codigo cuando se inicia la directiva
- ngOnChanges(): reacciona cuando hay cambios en los @Input de la directiva

6. Creamos un input llamado color que va a definir el color de resalte. Le damos un valor por defecto de lightyellow.
    @Input() color: string = 'lightyellow';
    Este input suministra el color que se va a usar para resaltar el elemento. Si no se proporciona ningun color, se usara lightyellow por defecto. Esto se hace desde el HTML: Siel html le mete un valor a color, cogera el valor introducido en el html, si no, usara lightyellow.
    Ejemplos:
    <p appResaltarInteractivo color="lightblue">...</p>  // Usara lightblue
    <p appResaltarInteractivo>...</p>  // Usara lightyellow

7. Creamos otro input llamado hoverColor que va a definir el color de resalte cuando el usuario pase el raton por encima. Le damos un valor por defecto de lightgreen.
    @Input() hoverColor: string = 'lightgreen';

8. Ahora vamos a permitir que la directiva se comunique con el HTML con un @Output. A traves de este evento, vamos a mandar un mensaje en string al html.
    @Output() elementoClickeado = new EventEmitter<string>();

    Ejemplo:
    <p appResaltarInteractivo (elementoClickeado)="manejarClick($event)">...</p>
    En este ejemplo, cuando el usuario haga click en el elemento con la directiva appResaltarInteractivo, se llamara al metodo manejarClick en el componente padre, pasando el mensaje emitido por la directiva como argumento.

    Este output emite un evento cuando el usuario hace click en el elemento al que se aplica la directiva. El evento envia un mensaje de tipo string que puede ser manejado por el componente padre.

    Por decirlo de alguna manera, el output define el TIPO de dato que va a devolver el evento, y el componente.ts, definira, mediante el TIPO de dato que le dice el evento que tiene que devolver el output, escribe el mensaje.

        - El Attribute con output define el evento y el tipo de dato
        - El componente.ts define el mensaje que se envia cuando se produce el evento.

9. Creamos un HostBinding para el estilo backgroundColor, que va a usar el color definido en el input color.
    @HostBinding('style.backgroundColor') backgroundColor: string = '';

    Esto vincula la propiedad backgroundColor de la directiva al estilo CSS backgroundColor del elemento host. 
    ¿Que queremos decir con esto?? simplemente vinculamos el estilo 'style.backgroundColor al tag backgroundColor de la directiva. De esta manera, cuando cambiemos el valor de backgroundColor en la directiva, se reflejara automaticamente en el estilo del elemento HTML al que se aplica la directiva.

    @HostBinding('style.backgroundColor') backgroundColor!: string;
    @HostBinding('style.cursor') cursor: string = 'pointer';
    @HostBinding('style.padding') padding: string = '8px';

    Ejemplos:
    this.backgroundColor = this.hoverColor; // Cambia el color de fondo al color de hover cuando el raton esta encima

10. Creamos un @Attribute en el constructor con un mensaje por defecto.
    constructor(@Attribute('mensaje') public mensaje: string = 'Elemento clickeado!') { }

    Esto permite inyectar un atributo HTML llamado mensaje en la directiva. Si no se proporciona ningun valor para este atributo en el HTML, se usara el valor por defecto 'Elemento clickeado!'.

    Ejemplo:
    <p appResaltarInteractivo mensaje="Has hecho click en el parrafo!">...</p>
    En este ejemplo, cuando el usuario haga click en el elemento con la directiva appResaltarInteractivo, se emitira el mensaje "Has hecho click en el parrafo!" en lugar del mensaje por defecto.

    Solo se puede inicializar una vez. Una vez que le agreguemos el atributte con un dato ya no podremos cambiarlo, por lo menos de monmento. Sirve para crear datos constantes que no van a cambiar durante la vida de la directiva, sobre todo al inicio.

11. Implementamos el ngOnInit para inicializar el backgroundColor con el valor del input color. Cuando arranque esta directiva, recogera el backgroundColor definido aqui por defecto. Ademas, ponemos una console.log diciendo que el mensaje ha sido leido por el atributo data.message

    ngOnInit(): void {
        this.backgroundColor = this.color;
        console.log(`Mensaje del atributo: ${this.mensaje}`);
    }

    El onInit se ejecuta una vez cuando la directiva se inicializa y cuando los Inputs ya han recibido datos (inicializados)

12. Creamos un onChanges para detectar cambios en los inputs. Cada vez que haya un cambio en los inputs, se ejecutara este metodo.
    Pero hay un matiz, y es que tenemos que controlar para que solo detecte los cambios despues del primero (el inicial del onInit), ya que si no, pisaria la logica del onInit si no controlamos esto.

    ngOnChanges(changes:SimpleChanges):void{
  if(changes['color'] && !changes['color'].isFirstChange()){
    this.backgroundColor = changes['color'].currentValue;
  }

  Cada vez que se cambie la propiedad (hostBinding) color, se actualizara el backgroundColor con el nuevo valor del input color SIEMPRE Y CUANDO NO SEA EL PRIMER CAMBIO (FirstChange)

  13. @HostListener:


   @HostListener('mouseenter')
  onMouseEnter():void{
    this.backgroundColor = this.hoverColor;
  }

  @HostListener('mouseleave')
  onMouseLeave():void{
    this.backgroundColor = this.color;
  }

  @HostListener('click')
  onClick():void{
    this.elementoClickeado.emit(this.mensaje);
  }

    Estos metodos escuchan eventos del host (el elemento HTML al que se aplica la directiva) y ejecutan la logica correspondiente cuando ocurren esos eventos.

    - onMouseEnter(): Cambia el color de fondo al color de hover cuando el raton entra en el elemento.
    - onMouseLeave(): Restaura el color de fondo al color original cuando el raton sale del elemento.
    - onClick(): Emite el evento elementoClickeado con el mensaje definido cuando el usuario hace click en el elemento.


14. Nos vamos al app.ts, e importamos la directiva. La añadimos a las declaraciones del NgModule. Como primera prueba, vamos al HTML, creamos un parrafo y le aplicamos la directiva.

<p
appResaltarInteractivo
[color]="'lightblue'"
>Pasar el mouse y hacer click</p>

Como color le pasamos lightblue. Si no le pasamos nada, usara lightyellow por defecto. color es una variable alojada en la directiva, por lo que podemos acceder a ella y cambiarle el valor si queremos desde el html. Si no, usara lightyellow de esta forma:
<p
appResaltarInteractivo
>Pasar el mouse y hacer click</p>

Definimos mas atributos:

<p
appResaltarInteractivo
[color]="'lightblue'"
[hoverColor]="'orange'"
data-mensaje=""Elemento a resaltar
(elementoClickeado)="onElementoClickeado($event)"
>Pasar el mouse y hacer click</p>

- color: atributo que define el color de resalte (se puede volver a cambiar)
- hoverColor: color cuando el raton esta encima (se puede volver a cambiar)
- data-mensaje: atributo que define el mensaje que se va a enviar cuando se haga click (Una vez definido aqui, ya no se puede cambiar en la directiva)
- (elementoClickeado): evento que se va a ejecutar cuando se haga click en el elemento. Llama al metodo onElementoClickeado del componente padre (.ts), pasando el mensaje emitido por la directiva como argumento.

VAMOS A HACER UNA DIRECTIVA DIFERENTE:

15. Esta directiva implementa tambien onInit y onChanges, y va a tener dos variables de entrada y uno de salida:

    @Input() tamaño:number = 16;
    @Input() incremento:number = 4;
    
    @Output() clickNotificado = new EventEmitter<string>();

    La explicacion de estas variables es la siguiente:
    - tamaño: define el tamaño inicial de la fuente en pixeles. Por defecto es 16px.
    - incremento: define en cuantos pixeles se va a aumentar el tamaño de la fuente cada vez que se haga click. Por defecto es 4px.
    - clickNotificado: es un evento que se emite cada vez que se hace click en el elemento. El evento envia un mensaje de tipo string que puede ser manejado por el componente padre.

16. Tambien va a tener varios HostBindings:

    @HostBinding('style.fontSize.px') fontSize!:number;
    @HostBinding('style.color') color:string = 'black';
    @HostBinding('style.cursor') cursor:string = 'pointer';

    Estos HostBindings vinculan las propiedades de la directiva a los estilos CSS del elemento host. De esta manera, cuando cambiemos el valor de estas propiedades en la directiva, se reflejara automaticamente en los estilos del elemento HTML al que se aplica la directiva.

    Creamos ahora un OnInit() para inicializar el tamaño de la fuente cuando se inicie la directiva:
    ngOnInit(): void {
        this.fontSize = this.tamaño;
    }

    Tambien creamos un ngOnChanges() para detectar cambios en los inputs:

    ngOnChanges(changes:SimpleChanges): void {
    if (changes['tamaño'] && !changes['tamaño'].isFirstChange()) {
      this.fontSize = changes['tamaño'].currentValue;
    }
  }

    Cada vez que se cambie la propiedad (hostBinding) tamaño, se actualizara el fontSize con el nuevo valor del input tamaño SIEMPRE Y CUANDO NO SEA EL PRIMER CAMBIO (FirstChange).

    En este caso no necesitamos ningun constructor, asique lo quitamos

    Ahora definimos los HostListeners:
 
    @HostListener('mouseenter')
  onMouseEnter():void{
    this.fontSize = this.tamaño + this.incremento;
    this.color = 'darkblue';
  }

  @HostListener('mouseleave')
  onMouseLeave():void{
    this.fontSize = this.tamaño;
    this.color= 'black';
  }

  @HostListener('click')
  onClick():void{
    this.clickNotificado.emit(`Fuente aumentada a ${this.fontSize}px`);
  }

    Estos metodos escuchan eventos del host (el elemento HTML al que se aplica la directiva) y ejecutan la logica correspondiente cuando ocurren esos eventos.

    - onMouseEnter(): Aumenta el tamaño de la fuente en el valor del incremento cuando el raton entra en el elemento. Ademas, cambia el color del texto a darkblue.
    - onMouseLeave(): Restaura el tamaño de la fuente al tamaño original cuando el raton sale del elemento. Ademas, cambia el color del texto a black.
    - onClick(): Emite el evento clickNotificado con un mensaje que indica el nuevo tamaño de la fuente cuando el usuario hace click en el elemento.

17. Nos vamos al app.ts, e importamos la directiva. La añadimos a las declaraciones del NgModule y creamos un metodo para enviar el mensaje del evento clickNotificado:

  mostrarMensaje(mensaje:string):void{
    console.log('Mensaje recibido desde la directiva: ',mensaje);
  }

18. Vamos al HTML y creamos un parrafo con la directiva:
<p
appAumentarFuente
[tamaño]="18"
[incremento]="6"
(clickNotificado)="mostrarMensaje($event)"
>Pasar el mouse y hacer click para aumentar la fuente</p>


VAMOS A CREAR OTRA DIRECTIVA MAS: (resaltar-lista.ts). En esta solo necesitamos un OnInit() para inicializar el color de fondo de una lista.

export class ResaltarListaDirective {

  @Input() colorHover: string = 'lightgray';
  @Input() colorSeleccionado: string = 'lightblue';

  Creamos dos inputs, colorHover y colorSeleccionado, que definen los colores de resalte cuando el raton esta encima y cuando un elemento esta seleccionado, respectivamente.

  Tambien creamos un Output para manejar un evento de seleccion:
  @Output() elementoSeleccionado = new EventEmitter<string>();

  Por ultimo, declaramos los HostBindings para bindear el color de fondo, el cursor y el padding:
    @HostBinding('style.backgroundColor') backgroundColor: string = '';
    @HostBinding('style.cursor') cursor: string = 'pointer';
    @HostBinding('style.padding') padding: string = '8px';

Vamos con el OnInit(), que va ainicializar el backgroundColor con un color por defecto (blanco), pero en este caso lo vamos a dejar vacio para que lo inicialice el usuario con un evento:
  ngOnInit(): void {
    this.backgroundColor = '';
  }

  Ahora los @HostListener para la entrada y salida del raton, y para el click: 

  
  @HostListener('mouseenter')
  onMouseEnter(){
    if(!this.seleccionado) this.background = this.colorHover;
  }

  @HostListener('mouseleave')
  onMouseLeave(){
    this.background = this.seleccionado ? this.colorSeleccionado : '';
  }

  @HostListener('click', ['$event.target'])
  onClick(target:any){
    this.seleccionado = true;
    this.background = this.colorSeleccionado;
    this.itemSeleccionado.emit(target.innerText);
  }

    private seleccionado: boolean = false;


    Cada uno de estos hace lo siguiente:
    - onMouseEnter(): Cambia el color de fondo al color de hover cuando el raton entra en el elemento, siempre y cuando el elemento no este seleccionado.
    - onMouseLeave(): Restaura el color de fondo al color original o al color de seleccionado cuando el raton sale del elemento.
    - onClick(): Marca el elemento como seleccionado, cambia el color de fondo al color de seleccionado, y emite el evento elementoSeleccionado con el texto del elemento clickeado.

En el html del app.ts, creamos una lista ul con varios elementos li, y le aplicamos la directiva a cada elemento li:
<h3>Lista con ResaltarListaDirective</h3>
<ul>
  <li *ngFor="let item of items" appResaltarLista [colorHover]="'lightyellow'"
  [colorSeleccionado]="'orange'"
  (itemSeleccionado)="recibirSeleccion($event)">
    {{ item }}
  </li>
</ul>

Vamos al app.ts, y creamos un listado de elementos, junto con un signal para almacenar los elementos seleccionados, y un metodo para recibir el evento itemSeleccionado:

  items = ['Valor 1', 'Valor 2', 'Valor 3', 'Valor 4', 'Valor 5'];
  seleccionados = signal<string[]>([]);

  tambien creamos un metodo para recibir el evento:
    recibirSeleccion(item:string):void{
        const actuales = this.seleccionados();
        this.seleccionados.set([...actuales, item]);
        console.log('Elementos seleccionados: ', this.seleccionados());
    }

Aqui, cada vez que se selecciona un elemento de la lista, se agrega a la señal seleccionados y se imprime en la consola la lista actualizada de elementos seleccionados.

Por ultimo, en el html, creamos la lista con la directiva, y un parrafo que va a recoger los elementos seleccionados:
<h3>Lista con ResaltarListaDirective</h3>
<ul>
  <li *ngFor="let item of items" appResaltarLista
   [colorHover]="'lightyellow'"
  [colorSeleccionado]="'orange'"
  (itemSeleccionado)="recibirSeleccion($event)">
    {{ item }}
  </li>
</ul>

<p *ngIf="seleccionados().length > 0">
Elemento seleccionado: {{ seleccionados().join(', ') }}
</p>



-------------------------------------------

Creamos otra directiva llamada borde-animado.ts que va a permitir animar el borde de un elemento HTML al pasar el raton por encima.

Lo primero de todo implementamos los Inputs necesarios para definir los colores del borde:
  @Input() colorInicial: string = 'blue';
  @Input() hoverColor: string = 'orange';
    @Input() grosor: string = '2px';
    @Input() radio: string = '5px';

    Tambien el output para registrar o crear el nuevo evento:
    @Output() tarjetaClick = new EventEmitter<string>();

    Creamos los bindeos para enlazar los estilos a los inputs:
    @HostBinding('style.border') borde!: string;
    @HostBinding('style.transition') transition: string = 'all 0.3s ease';
    @HostBinding('style.padding') padding: string = '10px';
    @HostBinding('style.borderRadius') borderRadius!: string;
    @HostBinding('style.cursor') cursor: string = 'pointer';


    Ahora necesitamos arrancar con el OnInit() para inicializar el borde con el color inicial, el grosor y el radio:

     ngOnInit(): void {
    this.borde = `${this.grosor} solid ${this.colorInicial}`;
    this.borderRadius = this.radio;
  }

    Ahora los HostListeners para manejar los eventos del raton:

    @HostListener('mouseenter')
    onMouseEnter(): void {
    this.borde = `${this.grosor} solid ${this.hoverColor}`;
    }

     @HostListener('mouseleave')
  onMouseLeave() {
    this.borde = `${this.grosor} solid ${this.colorInicial}`;
  }

  @HostListener('click')
  onClick() {
    const colorActual = this.borde.split(' ')[2];
    this.tarjetaClick.emit(`Tarjeta con borde de color: ${colorActual}`);
  }

    Estos metodos hacen lo siguiente:
    - onMouseEnter(): Cambia el color del borde al color de hover cuando el raton entra en el elemento.
    - onMouseLeave(): Restaura el color del borde al color inicial cuando el raton sale del elemento.
    - onClick(): Emite el evento tarjetaClick con un mensaje que indica el color actual del borde cuando el usuario hace click en el elemento.


    Ahora, en el app.ts, importamos la directiva y la añadimos a las declaraciones del NgModule. Ademas, creamos una coleccion para los valores de cada tarjeta clickeada:

    tarjetas = [
    {texto:"Tarjeta 1", color:"red", hover:"lightcoral"},
    {texto:"Tarjeta 2", color:"green", hover:"lightgreen"},
    {texto:"Tarjeta 3", color:"blue", hover:"lightblue"},
    {texto:"Tarjeta 4", color:"purple", hover:"plum"},
    {texto:"Tarjeta 5", color:"orange", hover:"lightsalmon"},
  ]

