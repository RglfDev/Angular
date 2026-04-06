import { Component } from '@angular/core';
import { Species } from '../../models/animal.model';
import { Model } from '../../models/repository.model';
import { MODES, SharedStateService, StateUpdate } from '../../services/state.service';
import { FormBuilder, FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-species-form',
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './species-form.component.html',
  styleUrl: './species-form.component.css',
})

export class SpeciesFormComponent {

  // Variables para controlar el estado del formulario y la especie actual
  editing:boolean = false;
  //mediante el metodo de crear especie vacia, inicializamos la variable specie,
  //  la cual se usara para almacenar los datos de la especie que se esta editando o creando
  specie: Species = this.createEmptySpecies();

  // FormGroup para manejar el formulario reactivo
  specieForm: FormGroup;
  
// Inyección de dependencias para el modelo, el servicio de estado y el form builder
  constructor(private model: Model, private state: SharedStateService, private fb: FormBuilder,){
    this.state.changes.subscribe((upd)=> this.handleStateChange(upd));

// Inicialización del FormGroup con las validaciones peedidas para cada campo
  this.specieForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(3)]],
      type: ['Planta', Validators.required],
      population: [0, [Validators.required, Validators.min(0)]],
      reproductionRate: [0, [Validators.required, Validators.min(0), Validators.max(100)]],
    });

    this.state.changes.subscribe((upd) => this.handleStateChange(upd));
  }

  // Método para manejar los cambios de estado, actualizando el formulario según el modo (crear o editar)
  //  y la especie seleccionada
  handleStateChange(newState: StateUpdate) {
  this.editing = newState.mode === MODES.EDIT;
    // Si estamos en modo edición y hay un ID válido, buscamos la especie y actualizamos el formulario
  if (this.editing && newState.id) {
    const found = this.model.getAnimal(newState.id);
    if (found) {
  Object.assign(this.specie, found);

    // Actualizamos el formulario con los datos de la especie encontrada
  this.specieForm.patchValue({
    name: found.name,
    type: found.type,
    population: found.population,
    reproductionRate: found.reproductionRate
  });
  // Si no se encuentra la especie, reseteamos el formulario y salimos del modo edición
    } else {
      this.editing = false;
      Object.assign(this.specie, this.createEmptySpecies());
      this.createEmptySpecies();
      this.resetForm();
    }
    // Si no estamos en modo edición, reseteamos el formulario para crear una nueva especie
  } else {
    this.createEmptySpecies();
    this.resetForm();
  }
}
 
// Método privado para calcular el estado de conservación basado en la población
  private calculateStatus(population: number): 'Saludable' | 'Media' | 'Crítico' {
    if (population > 50) {
      return 'Saludable';
    } else if (population >= 10) {
      return 'Media';
    } else {
      return 'Crítico';
    }
  }

  // Método para manejar el envío del formulario, validando los datos y guardando la especie en el modelo
  submit() {
    if (this.specieForm.valid) {
      const formData = this.specieForm.value as Species;
      // Calculamos el estado de conservación basado en la población ingresada
      const status = this.calculateStatus(formData.population || 0);
      // Si estamos editando, actualizamos la especie existente, si no, creamos una nueva
      if (this.editing) {
        const dataToSend: Species = {
          ...this.specie,
          ...formData,
          conservationStatus: status
        };

        this.model.saveAnimal(dataToSend);
      } else {
        // Para crear una nueva especie, eliminamos el ID del formData (si existiera) y lo enviamos al modelo
        //  (esto ha sido un verdadero dolor de cabeza, sinceramente)
        const { id, ...dataWithoutId } = formData;
        this.model.saveAnimal({
          ...dataWithoutId,
          conservationStatus: status
        } as Species);
      }
      this.resetForm();
    }
  }

  // Método para resetear el formulario a su estado inicial, ya sea después de crear o editar una especie
  resetForm(){
    this.editing = false;
    this.specie = this.createEmptySpecies();
    this.specieForm.reset({
    name: '',
    type: 'Herbívoro', // <-- Esto hará que el select no se quede en blanco
    population: 0,
    reproductionRate: 0
  });
  }

  // Método para crear una especie vacía, utilizado para inicializar el formulario y resetearlo
  createEmptySpecies(): Species {
    return {
    id: 0,
    name: '',
    type: 'Herbívoro',
    population: 0,
    reproductionRate: 0
  };
}

}
