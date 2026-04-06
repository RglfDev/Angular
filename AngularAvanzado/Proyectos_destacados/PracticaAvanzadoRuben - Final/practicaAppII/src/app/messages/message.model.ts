//Modelo de mensaje para representar los mensajes de estado del formulario.

export class Message {
  constructor(public text: string, public error: boolean = false) { }
    lastMessage?: Message;
}