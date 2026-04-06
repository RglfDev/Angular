import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-generador-contrasenas',
  imports: [CommonModule,FormsModule],
  templateUrl: './generador-contrasenas.html',
  styleUrl: './generador-contrasenas.css',
})
export class GeneradorContrasenas {

  private caracteres: string = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
  longitud : number = 8
  nuevaContrasena: string = ''

  generarContrasena(){
    let resultado = ''
    for(let i = 0; i<this.longitud; i++){
      const randomIndex = Math.floor(Math.random() * this.caracteres.length);
      resultado += this.caracteres.charAt(randomIndex);
    }
    this.nuevaContrasena = resultado
  }

  submitForm(){
    this.nuevaContrasena = ''
    this.generarContrasena()
  }

  copy(){
    
  if (!this.nuevaContrasena) return;

       navigator.clipboard.writeText(this.nuevaContrasena);
  }

}
