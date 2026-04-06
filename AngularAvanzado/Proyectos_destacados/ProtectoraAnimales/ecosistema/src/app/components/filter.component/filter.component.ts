import { Component, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-filter',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './filter.component.html',
  styleUrls: ['./filter.component.css']
})
export class FilterComponent {
  // Variables vinculadas para el filtrado (model Binding)
  search: string = '';
  type: string = '';
  status: string = '';

  // Evento que enviará el objeto con los filtros a la tabla
  @Output() onFilter = new EventEmitter<{search: string, type: string, status: string}>();

  // Cuando el input cambia, emitimos el evento con los filtros actuales
  emitFilters(): void {
    this.onFilter.emit({
      search: this.search,
      type: this.type,
      status: this.status
    });
  }

  // Método para limpiar todos los campos de filtro y emitir el evento con filtros vacíos
  clearFilters(): void {
    this.search = '';
    this.type = '';
    this.status = '';
    this.emitFilters();
  }
}