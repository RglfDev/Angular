import { Pipe, PipeTransform } from '@angular/core';


// Esta pipe personalizada se utiliza para formatear la población de una especie, mostrando valores
//  grandes en formato abreviado (k para miles, M para millones),
@Pipe({
  name: 'populationFormat',
})
export class PopulationFormatPipe implements PipeTransform {

  transform(value: number | undefined): string {
    if (value === undefined || value === null) return '0';
    
    if (value >= 1000000) {
      return (value / 1000000).toFixed(1) + 'M';
    }
    if (value >= 1000) {
      return (value / 1000).toFixed(1) + 'k';
    }
    return value.toString();
  }
}
