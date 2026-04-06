import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Course } from '../../model/course.model';
import { PercentCapacityPipe } from '../percent-capacity-pipe';

@Component({
  selector: 'app-selected-row',
  imports: [CommonModule, PercentCapacityPipe],
  templateUrl: './selected-row.html',
  styleUrl: './selected-row.css',
})
export class SelectedRowComponent {

    // Recibe el curso seleccionado como input
  @Input() course: Course | null = null;
  // Emite un evento para cerrar la vista de detalles
  @Output() close = new EventEmitter<void>();

  // Método para emitir el evento de cierre
  onClose() {
    this.close.emit();
  }

}
