import { Injectable } from "@angular/core";
import { Alien } from "./alien.model";
import { StaticDataSource } from "./dataSource";

//Modelo de repositorio, donde se han añadido los metodos para guardar un nuevo alien,
//  eliminar un alien y generar un nuevo id para el alien a crear. Este se puede inyectar en toda la app.
@Injectable({
  providedIn: 'root'
})
export class Model {
  //Variable para almacenar los aliens, y un localizador para encontrar un alien por su id.
  private aliens: Alien[];
  private locator = (p: Alien, id: number) => p.id == id;
 
  //En el constructor se inyecta el datasource, y se cargan los aliens en la variable aliens.
  constructor(private dataSource: StaticDataSource) {
    this.aliens = new Array<Alien>();
    this.dataSource.getData().forEach(p => this.aliens.push(p));
  }
 
  //Metodos para obtener los aliens, obtener un alien por su id, guardar un alien, eliminar un alien y generar un nuevo id.
  getAliens(): Alien[] {
    return this.aliens;
  }
 
  getAlien(id: number): Alien | undefined {
    return this.aliens.find(p => this.locator(p, id));
  }
  saveAlien(alien: any) {
    if (alien.id == 0 || alien.id == null) {
      alien.id = this.generateID();
      this.aliens.push(alien);
    } else {
      let index = this.aliens
        .findIndex(p => this.locator(p, alien.id));
      this.aliens.splice(index, 1, alien);
    }
  }
 
  deleteAlien(id: number) {
    let index = this.aliens.findIndex(p => this.locator(p, id));
    if (index > -1) {
      this.aliens.splice(index, 1);
    }
  }
 
  //Metodo para generar un nuevo id, buscando el primer numero a partir de 100 que no este asignado a ningun alien.
  private generateID(): number {
    let candidate = 100;
    while (this.getAlien(candidate) != null) {
      candidate++;
    }
    return candidate;
  }
}