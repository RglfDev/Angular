import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { Message } from '../message.model';
import { MessageService } from '../messages';

//Componente que muestra los mensajes de error del formulario.
//Se subscribe al servicio de mensajes para mostrar el último mensaje recibido.
@Component({
  selector: 'app-message',
  imports: [CommonModule],
  templateUrl: './message.component.html',
  styleUrl: './message.component.css',
})
export class MessageComponent {

  //Variable para guardar el ultimo mensaje recibido del servicio de mensajes.
lastMessage?: Message;

//Inyectamos el servicio de mensajes para subscribirnos a los mensajes y actualizar la variable lastMessage 
// cada vez que se reciba un nuevo mensaje.
constructor(private messageService: MessageService){
        messageService.messages.subscribe((msg: Message | undefined) => this.lastMessage = msg)
    }
}
