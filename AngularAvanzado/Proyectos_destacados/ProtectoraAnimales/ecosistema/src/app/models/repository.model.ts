import { Injectable } from "@angular/core";
import { Species } from "./animal.model";
import { RestDataSource } from "../services/ecosystem.service";

// El modelo de datos para la aplicación, que maneja la lista de especies y proporciona métodos para acceder,
//  crear, editar y eliminar especies.

@Injectable({
  providedIn: 'root'
})
export class Model {
  private animals: Species[] = new Array<Species>();
  private locator = (p: Species, id: number) => p.id == id;
 
  constructor(private dataSource: RestDataSource) {
    this.animals = new Array<Species>();
    this.dataSource.getData().subscribe(data => this.animals = data);
  }
 
  // Método para obtener la lista completa de especies.
  getAnimals(): Species[] {
    return this.animals;
  }
 
  // Método para obtener una especie por su ID, utilizando la función de localización definida en el modelo.
  getAnimal(id: number): Species | undefined {
    return this.animals.find(a => this.locator(a, id));
  }

  // Método para guardar una especie, que asigna un ID si es una nueva especie o actualiza la especie existente en la lista.
  saveAnimal(animal: any) { 
    if (animal.id == 0 || animal.id == null) { 
    animal.id = this.generateID(); 
    this.animals.push(animal); 
    } 
    else { 
    let index = this.animals 
      .findIndex(p => this.locator(p, animal.id)); 
      this.animals.splice(index, 1, animal); 
      } 
  } 
 
  // Método para eliminar una especie por su ID, que elimina la especie de la lista y también realiza la eliminación
  //  en el backend a través del servicio de datos.
  deleteAnimal(id: number) {
    this.dataSource.deleteSpecies(id).subscribe(() => {
      
    let index = this.animals.findIndex(a => this.locator(a, id));
    if (index > -1) {
      this.animals.splice(index, 1);
    }
  })
}

// Método privado para generar un ID único para una nueva especie, incrementando a partir de un valor inicial
  private generateID(): number { 
    let candidate = 100; 
      while (this.getAnimal(candidate) != null) { 
      candidate++; 
      } 
      return candidate; 
  }
}