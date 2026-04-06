import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-ej3',
  standalone: true,
  imports: [CommonModule,FormsModule],
  templateUrl: './ej3.html',
  styleUrl: './ej3.css',
})
export class Ej3 {
  filtro: string = '';

  elementos: string[] = [
    'Isi',
    'Pepe',
    'Juan',
    'Ana',
    'Maria',
    'Pablo',
    'Sofia',
    'Luis',
    'Marta',
    'Carlos',
  ];

  get elementosFiltrados(): string[] {
    return this.elementos.filter((elemento) =>
      elemento.toLowerCase().includes(this.filtro.toLowerCase())
    );
  }

}
