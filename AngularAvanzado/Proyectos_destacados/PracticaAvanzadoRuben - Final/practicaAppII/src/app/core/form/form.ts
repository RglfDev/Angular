import { Component } from '@angular/core';
import { Message } from '../../messages/message.model';
import { Model } from '../../model/repository.model';
import { MODES, SharedStateService, StateUpdate } from '../shared.state.service';
import { Course } from '../../model/course.model';
import { FormsModule, NgForm } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { MessageService } from '../../messages/messages';

//Componente del formulario para crear o editar cursos. 
// Se suscribe a los cambios de estado para determinar si se está editando un curso o creando uno nuevo,
//  y maneja la lógica de envío del formulario para guardar los datos del curso en el modelo. 
// También utiliza el servicio de mensajes para informar al usuario sobre las acciones realizadas.
@Component({
  selector: 'app-form',
  imports: [FormsModule,CommonModule],
  templateUrl: './form.html',
  styleUrl: './form.css',
})
export class FormComponent {
  //Bandera para indicar si se está editando un curso o creando uno nuevo.
  editing:boolean = false;
  //Inicializacion del objeto "Curso" para editar o crear.
  newCourse: Course = new Course();

  //Inyección de dependencias del modelo, el servicio de estado compartido y el servicio de mensajes.
  constructor(private model: Model, private state: SharedStateService, private messageService : MessageService){
    //Suscripción a los cambios de estado para actualizar el formulario según el modo (editar o crear).
    this.state.changes.subscribe((upd)=> this.handleStateChange(upd));
    //Inicialización del formulario para crear un nuevo curso.
    this.messageService.reportMessage(new Message('Creating new course'));
    //Inicialización del objeto "Curso" para crear un nuevo curso, en donde ponemos que el nivel de ocupacion sea 0 (None)
    // para que el selector no aparezca vacio.
    this.newCourse.percentageOccupancy = 0;
  }

  //Funcion que maneja los cambios de estado para determinar si se está editando un curso o creando uno nuevo,
  //  y actualiza el formulario segun corresponda.
  handleStateChange(newState: StateUpdate) {
    //Si el modo es "EDIT", se busca el curso correspondiente al ID proporcionado en el estado y
    //  se asigna al objeto "newCourse" para editarlo. Tambien se muestra el mensaje correspondiente al usuario en el 
    // componente "Message".
    this.editing = newState.mode === MODES.EDIT;
    if (this.editing && newState.id) {
      const found = this.model.getCourse(newState.id);
      if (found) {
        Object.assign(this.newCourse, found);
        this.messageService.reportMessage(
          new Message(`Editing course with Title: ${this.newCourse.title}`),
        );
        // Si el curso no se encuentra, se crea un nuevo curso y se muestra un mensaje informando al usuario.
      } else {
        this.newCourse = new Course();
        this.newCourse.percentageOccupancy = 0;
        this.editing = false;
        this.messageService.reportMessage(
          new Message(`Course with Title ${newState.id} not found. Creating new course.`),
        );
      }
      // De igual manera, si se quiere mantener el modo de edición incluso si el curso no se encuentra, se puede asignar un nuevo curso al objeto "newCourse"
      //  y mostrar un mensaje informando al usuario.
      Object.assign(this.newCourse, this.model.getCourse(newState.id) ?? new Course());
      this.messageService.reportMessage(
        new Message(`Editing course with Title: ${this.newCourse.title}`),
      );
      // Si el modo no es "EDIT", se crea un nuevo curso y se muestra un mensaje informando al usuario.
    } else {
      this.newCourse = new Course();
      this.newCourse.percentageOccupancy = 0;
      this.messageService.reportMessage(new Message('Creating new course'));
    }
  }

  //Funcion que maneja el envío del formulario para guardar los datos del curso en el modelo.
  // Si el formulario es válido, se guarda el curso en el modelo, se actualiza el estado para reflejar los cambios,
  // se reinicia el formulario y se muestra un mensaje de éxito al usuario.
  //  Si el formulario no es válido, se muestra un mensaje de error.
  submitForm(form:NgForm){
    if(form.valid){
      this.model.saveCourse(this.newCourse);

      this.state.update(MODES.EDIT, this.newCourse.id, { ...this.newCourse });
      this.newCourse = new Course();
      this.newCourse.percentageOccupancy = 0;
      form.resetForm();
      this.messageService.reportMessage(new Message('Course saved successfully'));
    } else {
      console.log('Form is invalid. Please correct the errors.');
      this.messageService.reportMessage(new Message('Form is invalid. Please correct the errors.', true));
    }
  }

}
