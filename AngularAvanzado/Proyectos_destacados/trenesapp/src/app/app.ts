import { Component, signal } from '@angular/core';
import { HeaderComponent } from './components/header.component/header.component';
import { TrainListComponent } from './components/train-list.component/train-list.component';
import { TrainFormComponent } from './components/train-form.component/train-form.component';

@Component({
  selector: 'app-root',
  imports: [HeaderComponent, TrainListComponent, TrainFormComponent ],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('trenesapp');
}
