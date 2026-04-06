import { Pipe, PipeTransform } from '@angular/core';
import { Species } from '../models/animal.model';


// Esta pipe personalizada se utiliza para filtrar la lista de especies según el texto de búsqueda, el tipo y el estado de conservación,
//  permitiendo mostrar solo las especies que coinciden con los criterios ingresados por el usuario.
@Pipe({
  name: 'filterSpecies',
  standalone: true
})
export class FilterSpeciesPipe implements PipeTransform {
  transform(items: Species[], searchText: string, typeFilter: string, statusFilter: string): Species[] {
    if (!items) return [];
    if (!searchText && !typeFilter && !statusFilter) return items;

    return items.filter(item => {
      const matchText = searchText ? item.name?.toLowerCase().includes(searchText.toLowerCase()) : true;
      const matchType = typeFilter ? item.type === typeFilter : true;
      const matchStatus = statusFilter ? item.conservationStatus === statusFilter : true;
      
      return matchText && matchType && matchStatus;
    });
  }
}
