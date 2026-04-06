import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Plant } from '../../model/plant.model';
import { PlantRepository } from '../../model/plant-repository';
import { ActivatedRoute, Router } from '@angular/router';
import { CommonModule } from '@angular/common';


//Este componente se encarga de manejar la logica del formulario para crear o editar una planta.
//  Utiliza Reactive Forms para gestionar el estado del formulario y las validaciones. 
//  Dependiendo de si se está editando una planta existente o creando una nueva, el formulario se
//  inicializa con los datos correspondientes. Al enviar el formulario, se guarda la planta en el Json
//  y se navega de vuelta a la lista de plantas.

@Component({
  selector: 'app-form-plant-component',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './form-plant-component.html',
  styleUrl: './form-plant-component.css',
})
export class FormPlantComponent {


    editing: boolean = false;
  plantForm: FormGroup;
  plantId?: number;
  plant?: Plant;

  //constructor que inyecta el repositorio de plantas, el router para la navegación, el activeRouter 
  //para obtener los parámetros de la ruta y el FormBuilder para crear el formulario reactivo.
  constructor(
    public repo: PlantRepository,
    private router: Router,
    private activeRouter: ActivatedRoute,
    private fb: FormBuilder,
  ) {
    //Inicializa el formulario con los campos 'name' y 'watered', aplicando validaciones al campo 'name' y el checkbox en false.
    this.plantForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(3)]],
      watered: [false],
    });

    //Suscribe a los cambios en los parámetros de la ruta para determinar si se está editando una planta existente o creando
    // una nueva. Si se encuentra un ID en los parámetros, se carga la planta correspondiente y se llena el formulario
    // con sus datos.
    this.activeRouter.params.subscribe((params) => {
      const idParam = Number(params['id']);
      if (idParam) {
        this.plantId = idParam;
        this.editing = true;
        this.plant = this.repo.getPlant(idParam);
        if (!this.plant) {
          this.router.navigate(['/plants']);
        } else {
          this.fillForm(this.plant);
        }
      }
    });
  }

  //He creado este método para no tener todo el pegote metido en la suscripcion. Simplemente se encarga de hacer un patchValue 
  //al formulario con los datos de la planta que se esta editando.
  private fillForm(plant: Plant): void {
    this.plantForm.patchValue({
      name: plant.name,
      watered: plant.watered ?? false,
    });
  }

  //Metodo para navegar de vuelta a la lista de plantas. Se llama cuando el usuario hace clic en el botón .
  backToPlants() {
    this.router.navigate(['/plants']);
  }

  //Este método maneja el envío del formulario. Primero verifica si el formulario es válido. Si es así,
  // comprueba si se está editando una planta o creando una nueva. Si se está editando, se actualiza la planta
  // con los nuevos valores del formulario y se guarda en el Json. Si se está creando una nueva planta, simplemente
  // se guarda el nuevo objeto de planta con los valores del formulario. Después de guardar, se redirige de vuelta a la lista
  // de plantas y se resetea el formulario. Si el formulario no es válido, se marcan todos los campos como tocados para mostrar
  //  las validaciones.
  submitForm(): void {
    if (this.plantForm.valid) {
      if (this.plant?.id) {
        const updatedPlant = { ...this.plant, ...this.plantForm.value };
        this.repo.savePlant(updatedPlant);
      } else {
        this.repo.savePlant(this.plantForm.value);
      }
      this.router.navigate(['/plants']);
      this.plantForm.reset();
    } else {
      this.plantForm.markAllAsTouched();
    }
  }

}
