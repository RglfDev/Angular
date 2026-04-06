import { Pipe, PipeTransform } from '@angular/core';

// Esta pipe personalizada se utiliza para asignar un color a la población de una especie según su valor,
//  utilizando verde para poblaciones saludables, amarillo para poblaciones en riesgo y rojo para poblaciones críticas.
@Pipe({
  name: 'colorStatusPipe',
})
export class ColorStatusPipe implements PipeTransform {

  transform(population: number | undefined): string {
    const value = population ?? 0;

    if (value >= 50) return 'green';
    if (value >= 20) return 'yellow';
    return 'red';
  }
  }


