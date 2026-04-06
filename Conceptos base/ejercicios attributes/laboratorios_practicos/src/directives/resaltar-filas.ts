import { Directive, EventEmitter, HostBinding, HostListener, Input, Output } from '@angular/core';

@Directive({
  selector: '[appResaltarFilas]',
})
export class ResaltarFilasDirective {

  @Input() colorHover: string = 'yellow';
  @Input() colorSeleccionado: string = 'orange';
  @Output() filasSeleccionadas = new EventEmitter<string[]>();

  private seleccionado: boolean = false;

  @HostBinding('style.backgroundColor') colorFondo: string = '';
  @HostBinding('style.cursor') cursorStyle: string = 'pointer';

  @HostListener('mouseenter') onMouseEnter() {
    if (!this.seleccionado) {
      this.colorFondo = this.colorHover;
    }
  }

  @HostListener('mouseleave') onMouseLeave() {
    this.colorFondo = this.seleccionado ? this.colorSeleccionado : '';
  }

  @HostListener('click', ['$event.target'])
  onClick(target: any) {
    this.seleccionado = !this.seleccionado;
    
    if (this.seleccionado) {
      this.colorFondo = this.colorSeleccionado;
      this.filasSeleccionadas.emit([target.innerText]);
    } else {
      this.colorFondo = this.colorHover;
    }
  }



}
