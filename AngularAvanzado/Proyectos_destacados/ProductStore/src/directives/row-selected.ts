import { Directive, EventEmitter, HostBinding, HostListener, Input, Output } from '@angular/core';
import { Product } from '../model/product.model';

@Directive({
  selector: '[appRowSelected]',
})
export class RowSelected {
  @Input('appRowSelected') productData: any;
  @Output() selected = new EventEmitter<Product>();

  @HostBinding('style.cursor') cursor = 'pointer';
  @HostBinding('class.table-warning') isHovered = false;

  @HostListener('mouseenter') onMouseEnter() {
    this.isHovered = true;
  }

  @HostListener('mouseleave') onMouseLeave() {
    this.isHovered = false;
  }
  @HostListener('click') onClick() {
    console.log('Fila seleccionada a través de la directiva');
    this.selected.emit(this.productData);
  }

  constructor() {}
}
