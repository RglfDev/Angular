import { Pipe, PipeTransform } from '@angular/core';
 
@Pipe({
  name: 'trainStatus',
  standalone: true,
})
export class TrainStatusPipe implements PipeTransform {
  transform(departure: any): string {
    const currentTime = new Date().getTime();
    const departureTime = new Date(departure).getTime();
 
    return departureTime > currentTime ? 'On Time' : 'Departed';
  }
}