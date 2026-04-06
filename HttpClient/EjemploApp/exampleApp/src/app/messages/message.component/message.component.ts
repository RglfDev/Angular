import { Component } from '@angular/core';
import { MessageService } from '../message';
import { Message } from '../message.model';
import { CommonModule } from '@angular/common';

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
