import { Pipe, PipeTransform } from '@angular/core';
 
@Pipe({
  name: 'trainName',
  standalone: true,
})
export class TrainNamePipe implements PipeTransform {
  transform(value: string): string {
    return value.charAt(0).toUpperCase() + value.slice(1).toLowerCase();
  }
}