import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { FormComponent } from '../components/form-component/form-component';
import { AlienTable } from '../components/alien-table/alien-table';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet,FormComponent, AlienTable],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('aliensForm');
}
