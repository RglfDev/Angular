import { Directive, EventEmitter, HostBinding, HostListener, Input, OnChanges, OnInit, Output, SimpleChanges } from '@angular/core';

@Directive({
  selector: '[appAumentarFuente]',
})
export class AumentarFuenteDirective implements OnInit, OnChanges {

  @Input() tamaño:number = 16;
  @Input() incremento:number = 4;

  @Output() clickNotificado = new EventEmitter<string>();

  @HostBinding('style.fontSize.px') fontSize!:number;
  @HostBinding('style.color') color:string = 'black';
  @HostBinding('style.cursor') cursor:string = 'pointer';

  ngOnInit(): void {
    this.fontSize = this.tamaño;
  }

  ngOnChanges(changes:SimpleChanges): void {
    if (changes['tamaño'] && !changes['tamaño'].isFirstChange()) {
      this.fontSize = changes['tamaño'].currentValue;
    }
  }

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


}
