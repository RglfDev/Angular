import { Directive, Input, HostListener, HostBinding } from '@angular/core';

@Directive({
  selector: '[appTooltipAvanzado]'
})
export class TooltipAvanzadoDirective {
  @Input('appTooltipAvanzado') texto: string = ''; 
  @Input() colorFondo: string = 'yellow';
  @Input() colorTexto: string = 'black';
  @Input() tiempoAnimacion: number = 300;

  @HostBinding('style.transition') transition = '';
  @HostBinding('style.backgroundColor') fondo: string | null = null;
  @HostBinding('style.color') color: string | null = null;
  @HostBinding('style.cursor') cursor = 'pointer';
  
  @HostBinding('attr.title') get tooltip() {
    return this.texto;
  }

  @HostListener('mouseenter') onMouseEnter() {
    this.transition = `background-color ${this.tiempoAnimacion}ms`;
    this.fondo = this.colorFondo;
    this.color = this.colorTexto;
  }

  @HostListener('mouseleave') onMouseLeave() {
    this.fondo = null;
    this.color = null;
  }
}