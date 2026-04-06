import { Directive, EventEmitter, HostBinding, HostListener, Input, Output } from '@angular/core';

//Directiva para seleccionar una fila de la tabla de cursos.
@Directive({
  selector: '[appSelectTableRow]',
})
export class SelectTableRowDirective {
  
  //Input para recibir los datos del curso de la fila.
  @Input('appSelectTableRow') courseData: any;

  //Output para emitir el evento con los datos del curso seleccionado.
  @Output() selected = new EventEmitter<any>();

  //HostBinding para cambiar el cursor a pointer y agregar la clase table-info al pasar el ratón sobre la fila.
  @HostBinding('style.cursor') cursor = 'pointer';

  //HostBinding para agregar la clase table-info al pasar el ratón sobre la fila.
  @HostBinding('class.table-info') isHovered = false;

  //HostListener para detectar el evento mouseenter y mouseleave y cambiar el estado de isHovered.
  @HostListener('mouseenter') onMouseEnter() {
    this.isHovered = true;
  }

  //HostListener para detectar el evento mouseleave y cambiar el estado de isHovered.
  @HostListener('mouseleave') onMouseLeave() {
    this.isHovered = false;
  }

  //HostListener para detectar el evento click y emitir el evento con los datos del curso seleccionado.
  @HostListener('click') onClick() {
    console.log('Fila seleccionada a través de la directiva');
    this.selected.emit(this.courseData);
  }
  constructor() { }

}
