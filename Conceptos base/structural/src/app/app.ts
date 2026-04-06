import { Component, signal } from '@angular/core';
import { MostrarPanelDirective } from '../directives/mostrar-panel';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-root',
  imports: [MostrarPanelDirective, CommonModule, FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('structural');

  mostrar: boolean = true;

  modulo:string = "angular";

  cursos = [
    "Angular",
    "React",
    "Vue"
  ]

  toggle() {
    this.mostrar = !this.mostrar;
  }
}
