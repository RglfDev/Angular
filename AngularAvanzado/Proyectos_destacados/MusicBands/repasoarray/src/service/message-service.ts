import { Injectable } from '@angular/core';


export interface AppMessage {
  text: string;
  type: 'success' | 'danger' | 'info';
}

@Injectable({
  providedIn: 'root'
})
export class MessageService {

  message: AppMessage = { text: 'Bienvenido', type: 'info' };

  show(text: string, type: 'success' | 'danger' | 'info' = 'info'): void {
    this.message = { text, type };
  }
}
