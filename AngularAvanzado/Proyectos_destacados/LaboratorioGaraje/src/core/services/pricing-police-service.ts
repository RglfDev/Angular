import { Injectable, KeyValueDiffer } from '@angular/core';
// Servicio para calcular el precio final de un servicio,
//  considerando tarifas de emergencia y descuentos de fidelidad.
@Injectable({
  providedIn: 'root',
})
export class PricingPoliceService {

//Variables para recoger las tarifas de emergencia y descuentos de fidelidad
  public emergencyFee : number = 0;
  public loyaltyDiscount : number = 10;

  // Getters y setters para las tarifas de emergencia y descuentos de fidelidad
  public get emergency(): number {
    return this.emergencyFee;
  }

  public set emergency(value: number) {
    this.emergencyFee = value;
  }

  public get discount(): number {
    return this.loyaltyDiscount;
  }

  public set discount(value: number) {
    this.loyaltyDiscount = value;
  }

  // Método para calcular el precio final de un servicio
  public calculateFinalPrice(base:number, priority: string): number {
    let finalPrice = base;
    if (priority === 'high') {
      finalPrice += this.emergencyFee;
    }

    if (base > 300){
      // Aplicar descuento de fidelidad
      finalPrice = finalPrice * (1 - this.loyaltyDiscount / 100);
    }
      // Asegurar que el precio final no sea inferior a 30 euros
    if(finalPrice < 30){
      finalPrice = 30;
    }
    //Retornamos el precio final calculado
    return finalPrice;
  }
  
}
