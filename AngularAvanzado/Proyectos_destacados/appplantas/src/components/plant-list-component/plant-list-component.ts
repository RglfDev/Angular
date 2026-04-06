import { Component } from '@angular/core';
import { Plant } from '../../model/plant.model';
import { PlantRepository } from '../../model/plant-repository';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { FilterPipe } from '../../pipe/filter-pipe';


// Componente para mostrar la lista de plantas, con opciones para editar, eliminar, regar y filtrar las plantas.
@Component({
  selector: 'app-plant-list-component',
  imports: [CommonModule, FormsModule, FilterPipe],
  templateUrl: './plant-list-component.html',
  styleUrl: './plant-list-component.css',
})
export class PlantListComponent {
  filterName: string = '';
  filterWatered: string = '';

  constructor(
    public repo: PlantRepository,
    private router: Router,
  ) {}

  //Metodo que recupera la lista de plantas del repositorio para mostrarla en la vista.
  getPlants(): Plant[] {
    return this.repo.getPlants();
  }

  //Metodo para navegar a la vista de edición de una planta específica con su id.
  editPlant(id: number): void {
    this.router.navigate(['/plants/edit', id]);
  }


  //Metodo para eliminar una planta específica, con una confirmación antes de eliminarla del repositorio.
  deletePlant(id: number): void {
    if(confirm('¿Estás seguro de que quieres eliminar esta planta?')) {
    this.repo.deletePlant(id);
    };
  }

  //Metodo para navegar a la vista de creación de una nueva planta.
  goToCreate(): void {
    this.router.navigate(['/plants/new']);
  }

  //Metodo para marcar una planta como regada, actualizando su estado en el repositorio.
  wateredPlant(plant: Plant): void {
    this.repo.wateredPlant(plant);
  }

  //Metodo para marcar todas las plantas como regadas, actualizando su estado en el repositorio.
  waterAllPlants(): void {
    this.repo.waterAllPlants();
  }
}
