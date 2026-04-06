import { Injectable } from "@angular/core";
import { Observable, ReplaySubject, Subject } from "rxjs";
import { Message } from "./message.model";

//Servicio para gestionar los mensajes de estado del formulario.
@Injectable({
  providedIn: 'root',
})
export class MessageService {
  //Variable para almacenar los mensajes, se utiliza un ReplaySubject para que los nuevos
  //  suscriptores reciban el último mensaje emitido.
  messages: Observable<Message> = new ReplaySubject<Message>(1);

  //Función para emitir un nuevo mensaje a través del servicio. Lo usa el componente formulario sobre todo
  //para informar de errores en la validación del formulario.
  reportMessage(msg:Message){
    (this.messages as Subject<Message>).next(msg);
  }


}