import { Component, Input } from '@angular/core';
import { AppMessage } from '../../service/message-service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-message',
  imports: [CommonModule],
  templateUrl: './message.html',
  styleUrl: './message.css',
})
export class Message {

@Input() message!: AppMessage;

}
