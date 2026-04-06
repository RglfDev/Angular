import { Component } from '@angular/core';
import { MessageService } from '../message';
import { Message } from '../message.model';
import { CommonModule } from '@angular/common';
import { NavigationCancel, NavigationEnd, Router } from '@angular/router';

@Component({
  selector: 'app-message',
  imports: [CommonModule],
  templateUrl: './message.component.html',
  styleUrl: './message.component.css',
})
export class MessageComponent {

  lastMessage?: Message;

constructor(private messageService: MessageService, router: Router){
        messageService.messages.subscribe((msg: Message | undefined) => this.lastMessage = msg)
        router.events.subscribe(e=> {
          if ( e instanceof NavigationEnd || e instanceof NavigationCancel) {
            this.lastMessage = undefined;
          }
        })
    }

}
