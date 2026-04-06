import { Pipe, PipeTransform } from '@angular/core';

// Esta pipe personalizada se utiliza para calcular el porcentaje de especies en estado crítico en relación al total de especies,
//  permitiendo mostrar esta información de manera clara en la interfaz de usuario.
@Pipe({
  name: 'conservationStatus',
})
export class ConservationStatusPipe implements PipeTransform {

  transform(criticalCount: number, totalSpecies: number): number {
    if (!totalSpecies || totalSpecies === 0) return 0;
    
    return parseFloat(((criticalCount / totalSpecies) * 100).toFixed(1));
  }
}
