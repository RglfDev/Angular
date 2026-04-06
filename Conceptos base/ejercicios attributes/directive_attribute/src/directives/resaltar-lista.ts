import { Directive, EventEmitter, HostBinding, HostListener, Input, Output } from '@angular/core';

@Directive({
  selector: '[appResaltarLista]',
})
export class ResaltarListaDirective {

  @Input() colorHover: string = 'lightgray';
  @Input() colorSeleccionado: string = 'lightblue';

  @Output() itemSeleccionado = new EventEmitter<string>();

  @HostBinding('style.backgroundColor') background!:string;
  @HostBinding('style.cursor') cursor: string = 'pointer';
  @HostBinding('style.padding') padding: string = '5px';

  private seleccionado : boolean = false;

  ngOnInit(): void{
    this.background = '';
  }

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


}
