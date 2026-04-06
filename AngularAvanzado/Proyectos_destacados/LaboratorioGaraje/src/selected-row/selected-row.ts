import { Component, EventEmitter, Input, Output } from '@angular/core';
import { RepairOrder } from '../models/repair-order.model';
import { CommonModule } from '@angular/common';

// Componente para mostrar la fila seleccionada con los detalles del cliente
@Component({
  selector: 'app-selected-row',
  imports: [CommonModule],
  templateUrl: './selected-row.html',
  styleUrl: './selected-row.css',
})
export class SelectedRowComponent {

  // Recibe el cliente seleccionado como input
  @Input() client: RepairOrder | null = null;
  // Emite un evento para cerrar la vista de detalles
  @Output() close = new EventEmitter<void>();

  // Método para emitir el evento de cierre
  onClose() {
    this.close.emit();
  }

}
