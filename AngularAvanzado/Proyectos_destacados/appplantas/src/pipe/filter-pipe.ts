import { Pipe, PipeTransform } from '@angular/core';
import { Plant } from '../model/plant.model';

//Pipe para hacer el filtro de busqueda y riego de las plantas, recibe un array de plantas
//  y los criterios de filtro (nombre y estado de riego) y devuelve un nuevo array de plantas que cumplen con esos criterios.
@Pipe({
  name: 'filter',
  pure: false,
})
export class FilterPipe implements PipeTransform {
  transform(plants: Plant[], name: string, watered: string): Plant[] {
    return plants
      .filter((p) => !name || p.name?.toLowerCase().includes(name.toLowerCase()))
      .filter((p) => watered === '' || p.watered === (watered === 'true'));
  }
}
