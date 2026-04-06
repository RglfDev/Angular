import { Injectable } from '@angular/core';
import { RestDataService } from '../service/rest-data-service';
import { Plant } from './plant.model';

//Este repositorio se encarga de manejar la lógica de negocio relacionada con las plantas,
// como obtener, guardar, eliminar y actualizar plantas. Utiliza el RestDataService para
// interactuar con el backend y mantener la lista de plantas actualizada en la aplicación.

@Injectable({
  providedIn: 'root',
})

export class PlantRepository {
  plants: Plant[] = [];

  // El constructor inyecta el RestDataService y carga las plantas desde el backend al inicializar el repositorio.
  constructor(private rest: RestDataService) {
    this.plants = new Array<Plant>();
    this.rest.getData().subscribe((data) => {
      this.plants = data;
    });
  }
  // Métodos para obtener, guardar, eliminar y actualizar plantas.
  getPlants(): Plant[] {
    return this.plants;
  }

  // El método getPlant busca una planta por su ID en la lista de plantas y devuelve la planta encontrada
  //  o undefined si no se encuentra.
  getPlant(id: number): Plant | undefined {
    return this.plants.find((p) => p.id === id);
  }

  // El método savePlant se encarga de guardar una planta. Si la planta no tiene un ID (es nueva),
  //  se llama al método savePlant del RestDataService para guardarla en el backend y luego se agrega a
  //  la lista de plantas. Si la planta ya tiene un ID, se llama al método updatePlant del RestDataService
  //  para actualizarla en el backend y luego se actualiza en la lista de plantas.
  savePlant(plant: Plant) {
    if (plant.id === 0 || plant.id === undefined) {
      this.rest.savePlant(plant).subscribe((savedPlant) => {
        this.plants.push(savedPlant);
      });
    } else {
      this.rest.updatePlant(plant).subscribe((updatedPlant) => {
        const index = this.plants.findIndex((item) => item.id === updatedPlant.id);
        if (index >= 0) {
          this.plants.splice(index, 1, updatedPlant);
        }
      });
    }
  }

  // El método deletePlant se encarga de eliminar una planta por su ID. Llama al método deletePlant del RestDataService
  //  para eliminarla en el backend y luego la elimina de la lista de plantas si se encuentra.

  deletePlant(id: number) {
    this.rest.deletePlant(id).subscribe(() => {
      const index = this.plants.findIndex((p) => p.id === id);
      if (index >= 0) {
        this.plants.splice(index, 1);
      }
    });
  }

  // El método wateredPlant se encarga de cambiar el estado de riego de una planta. Crea una copia de la planta con el
  // estado de riego invertido,
  wateredPlant(plant: Plant) {
    const updated = { ...plant, watered: !plant.watered };
    this.rest.updatePlant(updated).subscribe((savedPlant) => {
      const index = this.plants.findIndex((p) => p.id === savedPlant.id);
      if (index >= 0) {
        this.plants.splice(index, 1, savedPlant);
      }
    });
  }

  // El método waterAllPlants se encarga de regar todas las plantas que no han sido regadas. Filtra las plantas que no han
  // sido regadas para regarlas
  waterAllPlants() {
    this.plants
      .filter((p) => !p.watered)
      .forEach((p) => {
        this.rest.updatePlant({ ...p, watered: true }).subscribe((savedPlant) => {
          this.plants = this.plants.map((pl) => (pl.id === savedPlant.id ? savedPlant : pl));
        });
      });
  }
}
