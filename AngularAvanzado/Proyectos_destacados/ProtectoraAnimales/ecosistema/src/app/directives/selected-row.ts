import { Directive, EventEmitter, HostBinding, HostListener, Input, Output } from '@angular/core';


//Directiva para manejar la selección de filas en la tabla de especies.
//  Permite resaltar la fila seleccionada y emitir un evento con los datos
//  de la especie seleccionada al hacer clic en la fila.
@Directive({
  selector: '[appSelectedRow]',
  standalone: true
})
export class SelectedRow {

  // La propiedad 'specieData' recibe los datos de la especie asociada a la fila, y el evento
  //  'selected' se emite cuando se selecciona la fila.
  @Input('appSelectedRow') specieData: any; 
  @Output() selected = new EventEmitter<any>(); 

  @HostBinding('style.cursor') cursor = 'pointer'; 
  @HostBinding('class.table-info') isHovered = false; 
  @HostListener('mouseenter') onMouseEnter() { 
  this.isHovered = true; 
    } 

    // Este método se llama cuando el mouse sale de la fila, desactivando el resaltado.
  @HostListener('mouseleave') onMouseLeave() { 
  this.isHovered = false; 
    } 

    // Este método se llama cuando se hace clic en la fila, emitiendo el evento con los datos de la especie seleccionada.
  @HostListener('click') onClick() { 
  console.log('Fila seleccionada a través de la directiva'); 
  this.selected.emit(this.specieData); 
    } 

  constructor() { }

}
