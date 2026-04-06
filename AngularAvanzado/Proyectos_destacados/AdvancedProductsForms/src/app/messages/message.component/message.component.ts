import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { Message } from '../message.model';
import { MessageService } from '../messages';

@Component({
  selector: 'app-message',
  imports: [CommonModule],
  templateUrl: './message.component.html',
  styleUrl: './message.component.css',
})
export class MessageComponent {

lastMessage?: Message;

constructor(private messageService: MessageService){
        messageService.messages.subscribe((msg: Message | undefined) => this.lastMessage = msg)
    }

}
