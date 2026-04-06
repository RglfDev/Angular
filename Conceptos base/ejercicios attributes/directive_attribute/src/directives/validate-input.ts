import { Directive, EventEmitter, HostBinding, HostListener, Input, OnInit, Output } from '@angular/core';

@Directive({
  selector: '[appValidateInput]',
})
export class ValidateInputDirective implements OnInit {

  @Input() colorInicial: string = "green"; 
  

  @Output() valido = new EventEmitter<boolean>();
  @Output() messaje = new EventEmitter<string>();

  // Esto es interno, solo para pintar el color en el elemento
  @HostBinding('style.borderColor') colorActual!: string;
  @HostBinding('style.borderStyle') estilo: string = 'solid';
  @HostBinding('style.borderWidth') grosor: string = '2px';

  ngOnInit(): void {
    this.colorActual = this.colorInicial;
  }

  @HostListener('input', ['$event.target'])
  onInput(target: any){
    const valor = target.value;
    if(valor.length >= 5){
      // Usamos el valor que vino por el Input
      this.colorActual = 'green'; 
      this.valido.emit(true);
      this.messaje.emit("Input válido");
    } else {
      this.colorActual = 'red';
      this.valido.emit(false);
      this.messaje.emit("Input inválido: mínimo 5 caracteres");
    }
  }
}
