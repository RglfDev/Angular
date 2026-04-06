import { Directive, EventEmitter, HostBinding, input, Input, Output } from '@angular/core';

@Directive({
  selector: '[appValidacionFormulario]',
  exportAs: 'validacionDir'
})
export class ValidacionFormularioDirective {

  @Input() longitudMinima: number = 5;
  @Input() requerido:boolean= false;

  @Output() valorValido = new EventEmitter<string>();

  @HostBinding('style.border') borderStyle: string = '';
  @HostBinding('style.backgroundColor') backgroundColor: string = '';

 

  validar(text:string):boolean{
    if(!text || text.length < this.longitudMinima){
      this.borderStyle = '2px solid red';
      this.valorValido.emit(text);
      return false;
    }else{
      this.borderStyle = '2px solid green';
      this.valorValido.emit('');
      return true;
    }
  }

  reset(){
    this.borderStyle = '';
    this.backgroundColor = '';
    this.valorValido.emit('');
  }

}
