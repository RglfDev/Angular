import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-ej5',
  imports: [CommonModule, FormsModule],
  templateUrl: './ej5.html',
  styleUrl: './ej5.css',
})
export class Ej5 {

usuario = {
    nombre: '',
    email: '',
    edad: 0
  }

  enviado : boolean = false;

  enviarFormulario(){
    this.enviado = true;
  }

  limpiarFormulario(form: any){
    form.resetForm();
    this.enviado = false;
  }
}
