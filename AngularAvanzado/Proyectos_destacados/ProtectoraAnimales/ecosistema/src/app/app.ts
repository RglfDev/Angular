import { Component, signal } from '@angular/core';
import { SpeciesFormComponent } from './components/species-form.component/species-form.component';
import { SpeciesListComponent } from './components/species-list.component/species-list';
import { StatisticsComponent } from './components/statistics.component/statistics.component';
import { Action } from 'rxjs/internal/scheduler/Action';
import { ActionPanelComponent } from './components/action-panel-component/action-panel-component';
import { Species } from './models/animal.model';
import { SharedStateService } from './services/state.service';


//Componente principal de la aplicación Angular, que actúa como el contenedor principal para los demás componentes
//  y maneja la lógica de estado compartido entre ellos.
@Component({
  selector: 'app-root',
  imports: [SpeciesFormComponent, SpeciesListComponent,StatisticsComponent, ActionPanelComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('ecosistema');

  // Variable para almacenar la especie seleccionada, que se actualiza a través del servicio de estado compartido.
  selectedAnimal: Species | null = null;

  // Inyectamos el servicio de estado compartido para suscribirnos a los cambios en el estado de la aplicación 
  // y actualizar la especie seleccionada en consecuencia.
  constructor(private state: SharedStateService){
    this.state.changes.subscribe(update => {
      this.selectedAnimal = update.selectedAnimal || null;
    })
  }
}
