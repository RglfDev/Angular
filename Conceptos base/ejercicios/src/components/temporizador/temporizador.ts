import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-temporizador',
  imports: [CommonModule],
  templateUrl: './temporizador.html',
  styleUrl: './temporizador.css',
})
export class Temporizador {

  tiempoActual:number = 0
  isCorriendo:boolean = false

  private esperar(ms: number) {
    return new Promise(resolve => setTimeout(resolve, ms));
  }

  async Temporizador() {
    while (this.isCorriendo) {
      await this.esperar(1000); 
      
      if (this.isCorriendo) {
        this.tiempoActual++;
        console.log(this.tiempoActual)
      }
    }
  
}

    Pause() {
  this.isCorriendo = !this.isCorriendo;
  
  if (this.isCorriendo) {
    this.Temporizador();
  }
}

  Reset(){
  console.log("Se ha pulsado el reset.")
      this.tiempoActual = 0
      this.isCorriendo = false
    }
  }



