import { CommonModule } from '@angular/common';
import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { FormComponent } from './core/form/form';
import { TableComponent } from './core/table/table';
import { MessageComponent } from './messages/message.component/message.component';
import { SelectedRowComponent } from './core/selected-row/selected-row';
import { SelectTableRowDirective } from './directives/selected-row';
import { Course } from './model/course.model';
import { SharedStateService } from './core/shared.state.service';
import { SearchComponent } from './core/search-component/search-component';

//Componente app que simplemente necesita recoger el curso seleccionado en una variable para poder mostraarlo en la fila seleccionada
//y definir el contenedor principal de la aplicación, donde se implementan los componentes creados.
@Component({
  selector: 'app-root',
  imports: [RouterOutlet, MessageComponent, TableComponent, FormComponent,
     CommonModule, SelectedRowComponent, SelectTableRowDirective, SearchComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('practicaAppII');

  //Variable para el curso seleccioando
  selectedCourse: Course | null = null;

  //Necesitamos inyectar el servicio de estado compartido para poder actualizar la variable selectedCourse
  //  cada vez que se seleccione un curso en la tabla, y asi mostrar su informacion en la fila seleccionada.
  constructor(private state: SharedStateService){
    this.state.changes.subscribe(update => {
      this.selectedCourse = update.selectedCourse || null;
    })
  }

}
