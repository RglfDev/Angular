import { Directive, ElementRef, EventEmitter, HostBinding, HostListener, input, Input, Output } from '@angular/core';
import { elementAt } from 'rxjs';
 
@Directive({
  selector: '[appValidarInputDirective]',
  exportAs: 'validacionInput',
  standalone:true
})
export class ValidarInputDirective {
 
  @Input() longitudMin:number = 5;

  @HostBinding('style.border') border:string='';
  @HostBinding('style.padding') padding: string = "5px";
 
  validar(text:string):boolean{
    if(!text || text.length < this.longitudMin){
      this.border ="2px solid red";
      return false;
    }else{
      this.border = "2px solid green";
      return true;
    }
  }
 
 
  reset(){
    this.border = "";
  }
}