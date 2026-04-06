import { CommonModule } from '@angular/common';
import { Component, DoCheck, Input, IterableDiffers } from '@angular/core';

@Component({
  selector: 'app-carrito',
  imports: [CommonModule],
  templateUrl: './carrito.component.html',
  styleUrl: './carrito.component.css',
})
export class CarritoComponent implements DoCheck {

  @Input()
  productos!:any[];

  total : number = 0;

  private differ : any;

  constructor ( private differs : IterableDiffers){
    this.differ = this.differs.find([]).create();
  }

  ngDoCheck(){
    if(!this.productos){
      return;
    }
    const cambios = this.differ.diff(this.productos);
    if(cambios){
      console.log("cambios en el carrito");
      this.calcularTotal();
    }
  }

  private calcularTotal(){
    this.total = this.productos.reduce((sum,p) => sum + p.precio,0);
  }

}
