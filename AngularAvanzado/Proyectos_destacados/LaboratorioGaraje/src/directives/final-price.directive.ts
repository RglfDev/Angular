import { Directive, Input, KeyValueDiffer, KeyValueDiffers } from '@angular/core';
import { PricingPoliceService } from '../core/services/pricing-police-service';

//Directiva para calcular el precio final de un producto, teniendo en cuenta
//  el precio base y la prioridad del cliente. La directiva utiliza el servicio
//  PricingPoliceService para realizar el cálculo y se actualiza automáticamente
//  cuando cambian los valores de entrada (Inputs).
@Directive({
  selector: '[appFinalPriceDirective]',
  exportAs: 'finalPrice'
})
export class FinalPriceDirective {

// El KeyValueDiffer se utiliza para detectar cambios en el servicio PricingPoliceService,
//  lo que permite actualizar el precio final automáticamente cuando cambian las políticas de precios.
private differ?: KeyValueDiffer<any,any>;

////En el constructor, utilizamos el servicio para acceder a las políticas de precios
//  y el KeyValueDiffers para crear un differ que nos detecte cambios en el servicio.
constructor(public policy: PricingPoliceService, public keyValueDiffers: KeyValueDiffers) { }

// Inputs para recibir el precio base y la prioridad del cliente
  @Input('basePrice')
   basePrice?: number;

  @Input('priority')
   priority?: string;

   // Variable para el precio final calculado
   totalAmount?:number;

   // En el ngOnInit, creamos el differ para detectar cambios en el servicio.
  ngOnInit() {
    this.differ = this.keyValueDiffers.find(this.policy).create();
  }

    // El ngDoCheck se ejecuta en cada vez que hay cambios en el servicio y verifica si ha habido cambios.
    // Si se detectan cambios, se llama al método updateValue para recalcular el precio final.
  ngDoCheck() {
    if (this.differ?.diff(this.policy) != null) {
      this.updateValue();
    }
  }
  
  // El método updateValue utiliza el servicio PricingPoliceService para calcular el precio final  basado
  //  en el precio base y la prioridad del cliente, y actualiza la variable totalAmount con el resultado.
  updateValue(){
    this.totalAmount = this.policy.calculateFinalPrice(this.basePrice || 0, this.priority!);
  }
}
