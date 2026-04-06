import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-temperature',
  imports: [CommonModule,FormsModule],
  templateUrl: './temperature.html',
  styleUrl: './temperature.css',
})
export class Temperature {

fahrenheit : number | null = null
celsius: number | null = null

convertToCelsius(){
  if(this.fahrenheit !==null){
    this.celsius = Number(((this.fahrenheit - 32) * 5 / 9).toFixed(2));
  }else{
    this.celsius = 0
  }
}


convertToFahrenheit(){
  if(this.celsius !== null){
    this.fahrenheit = Number(((this.celsius * 9 / 5) + 32).toFixed(2));
    } else {
      this.fahrenheit = null;
    }
  }


  resetForm(){
    this.fahrenheit = 0
    this.celsius = 0
  }
}


