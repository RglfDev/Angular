import { Component } from '@angular/core';
import { Model } from '../../models/repository.model';
import { MODES, SharedStateService } from '../../services/state.service';
import { Species } from '../../models/animal.model';
import { CommonModule } from '@angular/common';
import { FilterSpeciesPipe } from '../../pipes/filter-pipe-pipe';
import { FilterComponent } from '../filter.component/filter.component';
import { PopulationFormatPipe } from '../../pipes/population-format-pipe';
import { ColorStatusPipe } from '../../pipes/color-status-pipe-pipe';
import { SelectedRow } from '../../directives/selected-row';

//Este componente muestra la lista de especies en una tabla, con opciones para filtrar, editar y eliminar cada especie.
//  Utiliza varias pipes personalizadas para formatear la información y una directiva para manejar la selección de filas.

@Component({
  selector: 'app-species-list',
  imports: [CommonModule, FilterSpeciesPipe,
     FilterComponent, PopulationFormatPipe,
      ColorStatusPipe, SelectedRow],
  templateUrl: './species-list.html',
  styleUrl: './species-list.css',
})
export class SpeciesListComponent {
  // Inyectamos el servicio de modelo para acceder a los datos de las especies y el
  //  servicio de estado compartido para manejar la navegación entre modos (crear, editar).
  constructor(private model: Model, private state : SharedStateService) {}

  //Variables para almacenar los criterios de filtrado ingresados por el usuario a través del componente de filtro.
  filterText='';
  filterType='';
  filterStatus='';

  // Métodos para obtener la lista de especies, eliminar una especie, crear una nueva especie, 
  // editar una especie y manejar la selección de filas en la tabla.
  getAnimal(id:number) : Species | undefined{
    return this.model.getAnimal(id);
  }

  getAnimals(): Species[] {
    return this.model.getAnimals();
  }

  deleteAnimal(id: number){
    this.model.deleteAnimal(id);
    this.state.update(MODES.CREATE);

  }
  createAnimal(){
    this.state.update(MODES.CREATE);
  }

  editAnimal(id?: number){
    this.state.update(MODES.EDIT, id);
    console.log('estas editando el animal con ID:', id);
  }

  // Este método se llama cuando se selecciona una fila en la tabla, actualizando el estado compartido con la especie seleccionada.
  onRowSelected(specie: Species){
    this.state.update(this.state.mode, specie.id, specie);
  }

  // Método para asignar clases CSS a la población según su valor, utilizando colores para indicar el estado de la población.
  getPopulationClass(population: number): string {
  if (population > 50) {
    return 'text-success fw-bold';
  } else if (population <= 10) {
    return 'text-danger fw-bold';
  }
    return 'text-warning';
  }

  // Método para actualizar los criterios de filtrado cuando el componente de filtro emite un evento con los nuevos valores.
  updateFilters(event: any) {
    this.filterText = event.search;
    this.filterType = event.type;
    this.filterStatus = event.status;
  }
}
