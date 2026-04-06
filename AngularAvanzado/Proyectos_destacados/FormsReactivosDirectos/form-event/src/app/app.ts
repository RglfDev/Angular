import { CommonModule } from '@angular/common';
import { Component, signal } from '@angular/core';
import { AbstractControl, FormArray, FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-root',
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  formEvento: FormGroup;

  constructor(private fb: FormBuilder) {

    this.formEvento = this.fb.group({
    nombreEvento: ['',[Validators.required, Validators.minLength(5)]],
    fechaEvento: ['', [Validators.required, this.fechaFuturaValidador]],
    ubicacion: ['',Validators.required],
    invitados: this.fb.array([], Validators.required)
    });

  }


  get invitados(): FormArray{
    return this.formEvento.get('invitados') as FormArray;
  }

  //Fecha Futura
  fechaFuturaValidador(control: AbstractControl){
    if(!control.value) return null;

    const fechaEvento = new Date(control.value);
    const hoy = new Date();
    if(fechaEvento <= hoy){
      return { fechaInvalida: true };
    }else{
      return null;
    }
  }

  //Invitado
  crearInvitado(): FormGroup{
    return this.fb.group({
      nombre: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      edad: ['', [Validators.min(0)]]
    });
  }

  //Invitados
  agregarInvitado(){
      this.invitados.push(this.crearInvitado());
    
  }

  eliminarInvitado(index: number){
    this.invitados.removeAt(index);
  }

  enviar(){
    if(this.formEvento.valid){
      this.formEvento.markAllAsTouched();
      return;
    }

    alert('Evento Guardado con éxito!');
  }


  get ultimoInvitadoInvalido(): boolean {
  if (this.invitados.length === 0) return false;
  return this.invitados.at(this.invitados.length - 1)?.invalid ?? true;
}
  

}
