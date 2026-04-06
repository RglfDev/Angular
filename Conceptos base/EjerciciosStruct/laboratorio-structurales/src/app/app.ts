import { CommonModule } from '@angular/common';
import { Component, signal } from '@angular/core';
import { PanelinfoDirective } from '../directives/panelinfo';
import { FiltrolistaDirective } from '../directives/filtrolista';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-root',
  imports: [PanelinfoDirective, CommonModule, FiltrolistaDirective, FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('laboratorio-structurales');

  mostrar = true;
  mensaje = '';

  toggleMostrar() {
    if(this.mostrar){
      this.mostrar=false;
      this.mensaje='Mensaje Oculto';
    }else{
      this.mensaje='';
      this.mostrar=true;
    }
  }

  buscar='';
  Products = [
    'Manzana',
    'Banana',
    'Naranja',
    'Pera',
    'Uva',
    'Fresa',
    'Melón',
    'Sandía',
    'Piña',
    'Cereza'
  ];

  categorias: string = "Default";
}
