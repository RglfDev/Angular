import { Directive, EventEmitter, HostBinding, HostListener, Input, OnInit, Output } from '@angular/core';

@Directive({
  selector: '[appBotonesPersonalizados]',
})
export class BotonesPersonalizadosDirective implements OnInit {

  @Input() colorHover:string = 'blue';
  @Input() colorNormal:string = 'lightblue';
  @Input() escala:number = 1.2;

  @Output() botonClickeado = new EventEmitter<string>();

  @HostBinding('style.backgroundColor') backgroundColor: string = this.colorNormal;
  @HostBinding('style.transform') transform: string = 'scale(1)';
  @HostBinding('style.boxShadow') boxShadow: string = 'none';
  @HostBinding('style.cursor') cursor: string = 'pointer';

  ngOnInit(): void {
    this.backgroundColor = this.colorNormal;
  }

  @HostListener('mouseenter') onMouseEnter() {
    this.backgroundColor = this.colorHover;
    this.transform = `scale(${this.escala})`;
    this.boxShadow = '0 4px 8px rgba(0, 0, 0, 0.2)';
  }

  @HostListener('mouseleave') onMouseLeave() {
    this.backgroundColor = this.colorNormal;
    this.transform = 'scale(1)';
    this.boxShadow = 'none';
  }

  @HostListener('click') onClick() {
    this.botonClickeado.emit('Botón personalizado clickeado');
  }

}
