import { Component } from "@angular/core";
import { AbstractControl, FormControl, FormGroup, ReactiveFormsModule, ValidationErrors, Validators } from "@angular/forms";
import { MODES, SharedStateService, StateUpdate } from "../../shared.state.service";
import { Model } from "../../../model/repository.model";
import { Train } from "../../../model/train.model";
import { CommonModule } from "@angular/common";
 
 
@Component({
  selector: 'app-train-form',
  standalone: true,
  templateUrl: './train-form.component.html',
  styleUrls: ['./train-form.component.css'],
  imports: [ReactiveFormsModule, CommonModule],
})
 
export class TrainFormComponent {

  editing:boolean = false;
  train: Train = new Train();

  constructor(private model: Model, private state: SharedStateService){
    this.state.changes.subscribe((upd)=> this.handleStateChange(upd));
  }

  trainForm = new FormGroup({
    name: new FormControl('', [Validators.required, Validators.minLength(3)]),
    departure: new FormControl('',this.futureDateValidator),
    destination: new FormControl('',[Validators.required, Validators.minLength(3)]),
  });


  handleStateChange(newState: StateUpdate) {
  this.editing = newState.mode === MODES.EDIT;

  if (this.editing && newState.id) {
    const found = this.model.getTrain(newState.id);
    if (found) {
  Object.assign(this.train, found);

  this.trainForm.patchValue({
    name: found.name,
    destination: found.destination,
    // Convertimos a Date, pasamos a ISO y cortamos, todo en una línea:
    departure: found.departure ? new Date(found.departure).toISOString().slice(0, 16) : ''
  });

    } else {
      // Si por alguna razón no se encuentra, volvemos a modo creación
      this.editing = false;
      Object.assign(this.train, new Train());
      this.trainForm.reset();
    }
  } else {
    // Si no es modo EDIT, reseteamos el objeto tren
    this.train = new Train();
    this.trainForm.reset();
  }
}
 
  submit() {
    if (this.trainForm.valid) {
      Object.assign(this.train, this.trainForm.value);
      this.model.saveTrain(this.train);
      this.train = new Train();
      this.trainForm.reset();
  }
}

resetForm(){
    this.editing = false;
    this.train = new Train();
    this.trainForm.reset();
  }

futureDateValidator(control: AbstractControl): ValidationErrors | null {
  if (!control.value) return null; // si está vacío, no validamos aquí

  const inputDate = new Date(control.value);
  const now = new Date();

  return inputDate >= now ? null : { pastDate: true };
}

}