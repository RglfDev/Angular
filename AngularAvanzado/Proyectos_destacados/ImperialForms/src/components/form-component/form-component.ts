import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormArray, FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Alien } from '../../model/alien.model';
import { MODES, SharedStateService, StateUpdate } from '../../services';
import { Model } from '../../model/repository.model';

@Component({
  selector: 'app-form-component',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './form-component.html',
  styleUrl: './form-component.css',
})
export class FormComponent {

  editing:boolean = false;
  formAlien:FormGroup;
  newAlien: Alien = new Alien()

  constructor(private fb:FormBuilder, private state: SharedStateService, private model:Model ){
    this.state.changes.subscribe((upd)=> this.handleStateChange(upd));
    this.formAlien = this.fb.group({
      generales: this.fb.group({
        nombre: ['', [Validators.required, Validators.minLength(3)]],
        planeta: ['', [Validators.required]],
        edad: ['', [Validators.required, Validators.min(1)]],
  }),
  tipo:this.fb.group({
    tipoBiologico: ['', [Validators.required]],
    fuenteEnergia: [''],
    respiratorio: [''],
  }),
  habilidades:this.fb.array([
    this.fb.group({
      nombreHabilidad: ['', [Validators.required]],
      nivel: ['', [Validators.min(1), Validators.max(10)]],
      categoria: ['', [Validators.required]],
    })
  ],Validators.required),
  info: this.fb.group({
    radiacion: ['',[Validators.required, Validators.min(1), Validators.max(100)]],
    temperatura:['', [Validators.required, Validators.min(-273), Validators.max(1000)]],
    gravedad: ['', [Validators.required]],
  })
})

  }


get habilidades(): FormArray{
  return this.formAlien.get('habilidades') as FormArray;
}

crearHabilidad(): FormGroup{
  return this.fb.group({
    nombreHabilidad: ['', [Validators.required]],
    nivel: ['', [Validators.min(1), Validators.max(10)]],
    categoria: ['', [Validators.required]],
  });
}

  eliminarHabilidad(index: number) {
    this.habilidades.removeAt(index);
  }

  agregarHabilidad() {
    this.habilidades.push(this.crearHabilidad());
  }

 submitForm() {
  if (this.formAlien.valid) {
    const datosFormulario = this.formAlien.value as Alien;
    
    const alienGuardar = { ...datosFormulario, id: this.newAlien.id };

    this.model.saveAlien(alienGuardar);

    this.state.update(MODES.EDIT, alienGuardar.id, alienGuardar);

    this.formAlien.reset();
    this.habilidades.clear();
    this.habilidades.push(this.crearHabilidad());
    
    console.log('Registro Imperial guardado con éxito');
  } else {
    this.formAlien.markAllAsTouched();
  }
}

get ultimaHabilidadInvalida(): boolean {
  if (this.habilidades.length === 0) return false;
  return this.habilidades.at(this.habilidades.length - 1)?.invalid ?? true;
}

ngOnInit() {
  this.escucharCambiosTipo();
}

 handleStateChange(newState: StateUpdate) {
  this.editing = newState.mode === MODES.EDIT;
  
  if (this.editing && newState.id) {
    const found = this.model.getAlien(newState.id);
    
    if (found) {
      // 1. Sincronizamos el objeto interno
      this.newAlien = { ...found };

      // 2. Limpiamos las habilidades actuales del formulario
      this.habilidades.clear();

      // 3. Creamos tantos grupos de habilidades como tenga el alien encontrado
      if (found.habilidades) {
        found.habilidades.forEach(() => {
          this.habilidades.push(this.crearHabilidad());
        });
      }

      // 4. ¡MAGIA! Rellenamos todos los campos del formulario con los datos encontrados
      this.formAlien.patchValue(found);
      
    } else {
      this.resetFormToCreate();
    }
  } else {
    this.resetFormToCreate();
  }
}



escucharCambiosTipo() {
  this.formAlien.get('tipo.tipoBiologico')?.valueChanges.subscribe(valor => {
    const fuenteEnergia = this.formAlien.get('tipo.fuenteEnergia');
    const sistemaRespiratorio = this.formAlien.get('tipo.respiratorio');

    if (valor === 'sintetico') {
      sistemaRespiratorio?.disable(); 
      fuenteEnergia?.enable();
      sistemaRespiratorio?.setValue(null); 
    } else if (valor === 'organico' || valor === 'hibrido') {
      fuenteEnergia?.disable();
      sistemaRespiratorio?.enable();
      fuenteEnergia?.setValue(null);
    } else {
      fuenteEnergia?.disable();
      sistemaRespiratorio?.disable();
    }
  });
}

private resetFormToCreate() {
  this.newAlien = new Alien();
  this.editing = false;
  this.formAlien.reset();
  this.habilidades.clear();
  this.habilidades.push(this.crearHabilidad());
}
}


