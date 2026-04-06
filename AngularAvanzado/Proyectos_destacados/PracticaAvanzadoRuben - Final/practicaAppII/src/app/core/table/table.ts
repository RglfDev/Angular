import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { Model } from '../../model/repository.model';
import { MODES, SharedStateService } from '../shared.state.service';
import { Course } from '../../model/course.model';
import { SelectedRowComponent } from '../selected-row/selected-row';
import { SelectTableRowDirective } from '../../directives/selected-row';
import { PercentCapacityPipe } from '../percent-capacity-pipe';


//Componente de la tabla, el cual implementa la Pipe de porcentaje de capacidad y el filtro de búsqueda y capacidad (directiva).
//  Además, se encarga de manejar los eventos de selección, edición y eliminación de cursos, actualizando el estado
//  compartido para reflejar los cambios en la interfaz de usuario.
@Component({
  selector: 'app-table',
  imports: [CommonModule, SelectTableRowDirective, PercentCapacityPipe],
  templateUrl: './table.html',
  styleUrl: './table.css',
})
export class TableComponent {
  //Variables para guardar el texto del campo de busqueda y la capacidad mínima para filtrar los cursos.
  filter: string = "";
  minCapacity:number = 0;
  //El constructor se suscribe a los cambios en el estado compartido para actualizar los filtros de búsqueda y capacidad,
  // lo que permite que la tabla se actualice dinámicamente en función de las entradas del usuario.
  constructor(private model : Model, private state: SharedStateService) {

    // Suscripción a los cambios en el filtro de búsqueda para actualizar la variable 'filter' cada vez que el
    //  usuario ingresa un nuevo término de búsqueda.
  this.state.searchChanges.subscribe(filter => {
    this.filter = filter;
  })

  // Suscripción a los cambios en la capacidad mínima para actualizar la variable 'minCapacity'
  //  cada vez que el usuario ajusta el filtro de capacidad, lo que permite
  this.state.capacityChanges.subscribe(capacity => {
    this.minCapacity = capacity;
  })
}

// Método para obtener un curso específico por su ID, utilizando el modelo de datos.
  getCourse(id: number) : Course | undefined{
    return this.model.getCourse(id);
  }

  // Método para obtener la lista de cursos, aplicando los filtros de búsqueda y capacidad según las entradas del usuario.
  getCourses(): Course[] {
    //Primero obtenemos todos los cursos del modelo de datos y los guardamos en la variable
    let filteredCourses = this.model.getCourses();

  // Luego, Aplicamos el filtro de texto si existe
  if (this.filter) {
    const term = this.filter.toLowerCase();
    filteredCourses = filteredCourses.filter(c => 
      c.title?.toLowerCase().includes(term) || c.instructorName?.toLowerCase().includes(term)
    );
  }
  // Despues, le sumamos el filtro de capacidad
  if (this.minCapacity > 0) {
    filteredCourses = filteredCourses.filter(c => (c.seatCapacity || 0) > this.minCapacity);
  }

  // Retornamos el resultado total de cursos filtrados, que se mostrará en la tabla.
  return filteredCourses;
  }

  // Método para eliminar un curso por su ID, utilizando el modelo de datos y actualizando
  //  el estado compartido para reflejar los cambios en la interfaz de usuario (el formulario se pone en creación).
  deleteCourse(id: number){
    this.model.deleteCourse(id);
    this.state.update(MODES.CREATE);
  }

  // Método para iniciar la creación de un nuevo curso, actualizando el estado compartido para reflejar
  //  el modo de creación en la interfaz de usuario.
  createCourse(){
    this.state.update(MODES.CREATE);
  }

  // Método para iniciar la edición de un curso existente, actualizando el estado compartido con el modo de edición
  //  y el ID del curso a editar, lo que permite que el formulario se actualice con los datos del curso seleccionado.
  editCourse(id?: number){
    this.state.update(MODES.EDIT, id);
  }

  //Variable para almacenar el curso seleccionado actualmente, que se actualiza cuando el usuario selecciona una fila en la tabla.
  selectedCourse : Course | null = null;

  // Método para manejar la selección de una fila en la tabla, actualizando el estado compartido con el modo de edición
  //  y el ID del curso seleccionado, lo que permite que el formulario se actualice con los datos del curso seleccionado.
  onRowSelected(course:Course){
    this.state.update(this.state.mode, course.id, course);
  }

}


