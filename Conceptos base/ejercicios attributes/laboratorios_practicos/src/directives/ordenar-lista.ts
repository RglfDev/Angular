import { Directive, EventEmitter, HostBinding, HostListener, Input, Output } from '@angular/core';

 
@Directive({
  selector: '[appOrdenarLista]',
})
export class OrdenarListaDirective {
  @Input() colorNormal:string = "white";
  @Input() colorSeleccionado:string = "gray";
  @Input() colorArrastre:string = "ligthyellow";
 
  @Output() elementosSeleccionados = new EventEmitter<string[]>();
 
  @HostBinding('style.backgroundColor') bg!:string;
  @HostBinding('style.cursor') cursor!:string;
  @HostBinding('style.boxShadow') shadow!:string;
  @HostBinding('style.transition') transition = 'all 0.2s ease';
 
  private seleccionado: boolean = false;
 
  constructor() { }
 
  @HostListener("mouseenter")
  onMouseEnter():void{
    this.bg = this.colorSeleccionado;
    this.cursor = "pointer";
  }
 
  @HostListener("mouseleave")
  onMouseLeave():void{
    if(this.seleccionado){
      this.bg = this.colorSeleccionado;
    }else{
      this.bg = this.colorNormal;
    }
  }
 
  @HostListener("mousedown")
  onMouseDown():void{
    this.shadow = '0 8px 16px rgba(0,0,0,0.2)';
    this.bg = this.colorArrastre;
  }
 
  @HostListener("mouseup")
  onMouseUp():void{
    this.shadow = "";
    this.bg = this.seleccionado ? this.colorSeleccionado : this.colorNormal;
  }

  @HostListener("click")
  onClick():void{
    this.seleccionado=!this.seleccionado;
  }
 
 
 
 
 
}
 