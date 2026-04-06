import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule, NgModel, ValidationErrors } from '@angular/forms';

@Component({
  selector: 'app-contadorpalabras',
  imports: [CommonModule,FormsModule],
  templateUrl: './contadorpalabras.html',
  styleUrl: './contadorpalabras.css',
})
export class Contadorpalabras {

frase : string = '';
letras:number =0;
palabras:number=0
arrayPalabras:string[] =  []


descifrar() {

this.letras = this.frase.replace(/\s/g, '').length;

  const textoLimpio = this.frase.trim();

  if (textoLimpio === '') {
    this.palabras = 0;
    this.arrayPalabras = [];
  } else {
    this.arrayPalabras = textoLimpio.split(/\s+/);
    this.palabras = this.arrayPalabras.length;
  }
}

resetInput(){
  this.frase=''
  this.letras = 0;
  this.palabras = 0;
  this.arrayPalabras = []
}


}
