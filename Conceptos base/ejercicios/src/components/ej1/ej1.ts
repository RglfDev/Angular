import { CommonModule } from '@angular/common';
import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-ej1',
  imports: [CommonModule],
  templateUrl: './ej1.html',
  styleUrl: './ej1.css',
})
export class Ej1 {
protected readonly title=signal('Ejercicio 1');

contador: number = 0;

incrementar() {
  this.contador++;
}

decrementar() {
  this.contador--;  
}

resetear() {
  this.contador = 0;  
}
}
