import { Directive, EventEmitter, HostBinding, HostListener, Input, Output } from '@angular/core';

@Directive({
  selector: '[appSelectTableRow]',
  standalone: true
})
export class SelectTableRowDirective {

  @Input('appSelectTableRow') courseData: any;
  @Output() selected = new EventEmitter<any>();

  @HostBinding('style.cursor') cursor = 'pointer';

  @HostBinding('class.table-info') isHovered = false;

  @HostListener('mouseenter') onMouseEnter() {
    this.isHovered = true;
  }

  @HostListener('mouseleave') onMouseLeave() {
    this.isHovered = false;
  }

  @HostListener('click') onClick() {
    console.log('Fila seleccionada a través de la directiva');
    this.selected.emit(this.courseData);
  }
  constructor() { }

}
