import { Directive, EventEmitter, HostBinding, HostListener, Input, OnInit, Output } from '@angular/core';

@Directive({
  selector: '[appBordeAnimado]',
})
export class BordeAnimadoDirective implements OnInit {

  @Input() colorInicial: string = 'blue';
  @Input() hoverColor: string = 'orange';
  @Input() grosor: string = '2px';
  @Input() radio: string = '5px';

  @Output() tarjetaClick = new EventEmitter<string>();

  @HostBinding('style.border') borde!: string;
  @HostBinding('style.transition') transition: string = 'all 0.3s ease';
  @HostBinding('style.padding') padding: string = '10px';
  @HostBinding('style.borderRadius') borderRadius!: string;
  @HostBinding('style.cursor') cursor: string = 'pointer';

  ngOnInit(): void {
    this.borde = `${this.grosor} solid ${this.colorInicial}`;
    this.borderRadius = this.radio;
  }

  @HostListener('mouseenter')
  onMouseEnter() {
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

}
