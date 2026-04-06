import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-conversor-moneda',
  imports: [CommonModule,FormsModule],
  templateUrl: './conversor-moneda.html',
  styleUrl: './conversor-moneda.css',
})
export class ConversorMoneda {

  cifraInput:number = 0

  esNaN(valor: any): boolean {
    return isNaN(valor);
  }
  
  Monedas = [{
      value:0,
      text:"Selecciona una moneda",
      price:0
    },{
      value:1,
      text:"Dolar Americano",
      price:1.08
    },{
      value:2,
      text:"Rublo Ruso",
      price:1.09
    },{
      value:3,
      text:"Yen Japones",
      price:0.5
    }
  ]


  monedaSeleccionada:any=this.Monedas[0]

  calcularTotal() : any{
    if(this.esNaN(this.cifraInput)){
        return "Error de cifras"
    } else{
        return this.cifraInput * this.monedaSeleccionada.price
    }
    
  }


  reset(){
    this.monedaSeleccionada = this.Monedas[0]
    this.cifraInput=0
  }
}
