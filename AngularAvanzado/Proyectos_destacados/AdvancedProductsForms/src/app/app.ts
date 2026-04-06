import { CommonModule } from '@angular/common';
import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { FormComponent } from './core/form/form';
import { TableComponent } from './core/table/table';
import { MessageComponent } from './messages/message.component/message.component';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, MessageComponent, TableComponent, FormComponent, CommonModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('practicaAppII');
}
