import { Attribute, Directive, EventEmitter, HostBinding, HostListener, Input, OnChanges, OnInit, Output, SimpleChange, SimpleChanges } from '@angular/core';

@Directive({
  selector: '[appResaltarInteractivo]',
})
export class ResaltarInteractivoDirective implements OnInit, OnChanges {
  //Indica que esta directiva va a usar estos dos ciclos de vida

    @Input() color: string = 'lightyellow';
    @Input() hoverColor: string = 'lightgreen';

    @Output() elementoClickeado = new EventEmitter<string>();

    @HostBinding('style.backgroundColor') backgroundColor!: string;
    @HostBinding('style.cursor') cursor: string = 'pointer';
    @HostBinding('style.padding') padding: string = '8px';


  constructor(
    @Attribute('data-mensaje') private mensaje:string
  ) {}

  ngOnInit():void{
    this.backgroundColor = this.color;

    console.log('Mensaje leido desde el atributo data-mensaje: ',this.mensaje);
  }

  ngOnChanges(changes:SimpleChanges):void{
    if(changes['color'] && !changes['color'].isFirstChange()){
      this.backgroundColor = changes['color'].currentValue;
    }
  }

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
}