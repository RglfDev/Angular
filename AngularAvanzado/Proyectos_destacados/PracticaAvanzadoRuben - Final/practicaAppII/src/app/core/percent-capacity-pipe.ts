import { Pipe, PipeTransform } from '@angular/core';

//Pipe personalizada para calcular el numero de asientos disponibles segun el porcentaje de 
//ocupacion que tenga el curso. Recibe el numero total de asientos y el porcentaje de ocupacion,
//  y devuelve el numero de asientos disponibles redondeado.
@Pipe({
  name: 'percentCapacityPipe',
})
export class PercentCapacityPipe implements PipeTransform {
  defaultRate : number =10;

  transform(value: any, rate?: any): number {
    let valueNumber =Number.parseFloat(value)
    let rateNumber = rate === undefined?
    this.defaultRate : Number.parseInt(rate);
    let returnValue =Math.round(valueNumber - (valueNumber *(rateNumber/100)));
    return returnValue;
  }

}
