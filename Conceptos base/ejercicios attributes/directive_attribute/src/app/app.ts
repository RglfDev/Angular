import { Component, signal, ViewChild } from '@angular/core';
import { ResaltarInteractivoDirective } from '../directives/resaltar-interactivo';
import { AumentarFuenteDirective } from '../directives/aumentar-fuente';
import { CommonModule } from '@angular/common';
import { ResaltarListaDirective } from '../directives/resaltar-lista';
import { BordeAnimadoDirective } from '../directives/borde-animado';
import { ValidateInputDirective } from '../directives/validate-input';
import { ValidarInputDirective } from '../directives/validator-profe';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-root',
  imports: [ResaltarInteractivoDirective, AumentarFuenteDirective,
     ResaltarListaDirective, CommonModule, BordeAnimadoDirective, ValidateInputDirective
    ,ValidarInputDirective, FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('directive_attribute');

  //Primera directiva (resaltar-interactivo)
  mostrarMensaje(mensaje:string):void{
    console.log('Mensaje recibido desde la directiva: ',mensaje);
  }

  // Segunda directiva (aumentar-fuente) 
  manejarClick(msg : string ) : void {
    console.log('Click recibido desde la directiva de Cambio de Fuente: ', msg);
  }

  // Tercera directiva (resaltar-lista)

  items = ['Valor 1', 'Valor 2', 'Valor 3', 'Valor 4', 'Valor 5'];
  seleccionados = signal<string[]>([]);

  recibirSeleccion(item:string):void{
    this.seleccionados.update(lista => {
      if(!lista.includes(item)){
        return [...lista,item]
      } return lista;
    })
    
  }


  // Cuarta directiva (borde-animado)

  tarjetas = [
    {texto:"Tarjeta 1", color:"red", hover:"lightcoral"},
    {texto:"Tarjeta 2", color:"green", hover:"lightgreen"},
    {texto:"Tarjeta 3", color:"blue", hover:"lightblue"},
    {texto:"Tarjeta 4", color:"purple", hover:"plum"},
    {texto:"Tarjeta 5", color:"orange", hover:"lightsalmon"},
  ]

  logClick:string = '';

  manejarClickTarjeta(msg:string):void{
    this.logClick = 'Color de tarjeta clickeada: ' + msg;
  }

  // Quinta directiva (validate-input)

  validationMessage:string = '';

  handleValid(isValid:boolean):void{
    this.validationMessage = isValid ? 'El input es válido' : 'El input no es válido';
  }

  handleMessage(msg:string):void{
    this.validationMessage = msg;
    console.log('Mensaje de validación: ', msg);
  }

  //Sexta direciva (validator-profe)


  valorInput: string = '';
  mensaje: string = '';

  @ViewChild('input', {static:true})
  inputDirective!: ValidarInputDirective;

  validarCampo(){
    if(!this.valorInput){
      this.mensaje = 'El campo no puede estar vacío';
      this.inputDirective.validar(this.valorInput);
    }else if(this.valorInput.length <this.inputDirective.longitudMin){
      this.mensaje = `El campo debe tener al menos ${this.inputDirective.longitudMin} caracteres`;
      this.inputDirective.validar(this.valorInput);
    } else {
      this.mensaje = 'El campo es válido';
      this.inputDirective.validar(this.valorInput);
    }
  }

  resetearCampo(){
    this.valorInput = '';
    this.mensaje = '';
    this.inputDirective.reset();
  }




}
