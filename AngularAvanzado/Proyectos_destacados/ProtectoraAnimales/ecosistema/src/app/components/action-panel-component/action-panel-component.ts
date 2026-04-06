import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Species } from '../../models/animal.model';
import { Model } from '../../models/repository.model';
import { SharedStateService } from '../../services/state.service';
import { CommonModule } from '@angular/common';

//Componente para el panel de despliegue cuando se selecciona un animal, con acciones para incrementar población o eliminarlo

@Component({
  selector: 'app-action-panel',
  imports: [CommonModule],
  templateUrl: './action-panel-component.html',
  styleUrl: './action-panel-component.css',
})

export class ActionPanelComponent {
  
  // Recibimos la especie seleccionada desde el componente padre y emitimos un evento para cerrar el panel
  @Input() specie: Species | null = null; 
  @Output() close = new EventEmitter<void>(); 

  // Inyectamos el modelo y el servicio de estado para poder modificar la especie seleccionada
  constructor(private model: Model, private state: SharedStateService) {}

  // Método para emitir el evento de cierre del panel
  onClose() { 
    this.close.emit(); 
  }

// Método para incrementar la población de la especie seleccionada mediante un prompt y actualizar el modelo
  increasePopulation() {
    if (this.specie) {
      //Este es el prompt para solicitar al usuario la cantidad a incrementar
      const response = window.prompt(`¿Cuántos ejemplares quieres sumar a ${this.specie.name}?`, "0");
      if (response !== null) {
        // Convertimos la respuesta a un número entero y validamos que sea un número válido antes de actualizar la población.
        const cantidad = parseInt(response, 10);
        if (!isNaN(cantidad) && cantidad > 0) {
          this.specie.population = (this.specie.population || 0) + cantidad;
          this.model.saveAnimal(this.specie);
        } else {
          alert("Por favor, introduce un número válido.");
        }
      }
    }
  }

  // Método para eliminar la especie seleccionada con confirmación y actualizar el modelo
  deleteSelected() {
    if (this.specie?.id && confirm(`¿Seguro que quieres borrar ${this.specie.name}?`)) {
      this.model.deleteAnimal(this.specie.id);
      this.onClose(); 
    }
  }

}
