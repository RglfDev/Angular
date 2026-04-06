import { CommonModule } from '@angular/common';
import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { FiltrarListaDirective } from '../directives/filtrar-lista';

@Component({
  selector: 'app-root',
  imports: [FormsModule, CommonModule, FiltrarListaDirective],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  buscar = '';
  usuarios = [
    'Pedro',
    'María',
    'Juan',
    'Ana',
    'Luis',
    'Sofía',
    'Carlos',
    'Lucía',
    'Miguel',
    'Isabella'
  ]
}
