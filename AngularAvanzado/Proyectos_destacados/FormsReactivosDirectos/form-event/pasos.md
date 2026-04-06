. Instalarle Bootstrap a nuestro proyecto para darle un mejor estilo a nuestra aplicación. Para esto, ejecutamos el siguiente comando en la terminal:

```bash
npm install bootstrap
```
2. Tocar el tsconfig para meterle el módulo ESNext y la resolución de módulos a Node. Esto es necesario para que Angular pueda encontrar los módulos de Bootstrap. Para esto, abrimos el archivo `tsconfig.json` y hacemos los siguientes cambios:

```json
{
  "compilerOptions": {
    "experimentalDecorators": true,
    "importHelpers": true,
    "target": "ES2022",
    "module": "esnext",
    "moduleResolution": "node"
  },
}

3. En el componente app lo haremos todo directamente, por lo que incorporamos los formularios reactivos y el commonModule

4. Empezamos con los formularios, creamos una variable para los formularios:

@Component({
  selector: 'app-root',
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  formEvento: FormGroup;
}

5. Generamos, dentro del constructor, un formBuilder para poder construir directamente los formGroups y demas para no tener que inicializarlos siempre. En el constructor, creamos el grupo de formulario con los campos correspondientes, inicializando cada campo con un valor vacío y aplicando las validaciones necesarias:

constructor(private fb: FormBuilder) {

    this.formEvento = this.fb.group({
    nombreEvento: ['',[Validators.required, Validators.minLength(5)]],
    fechaEvento: ['', [Validators.required, this.fechaFuturaValidador]],
    ubicacion: ['',Validators.required],
    invitados: this.fb.array([], Validators.required)
    });

  }


  Tambien tenemos que crear los metodos necesarios para controlar la fecha futura y para agregar invitados al formulario, pero primero necesitamos un get para recoger los invitados y poder crearlos:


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
      edad: ['']
    });
  }

  //Invitados
  agregarInvitado(invitado: string){
    if(invitado){
      this.invitados.push(this.crearInvitado());
    }
  }


  Ahora pasamos a generar el html, donde crearemos el formulario con los campos correspondientes y los mensajes de error para cada campo. 

  - Lo primero es enlazar el formulario con la variable formEvento que hemos creado en el componente, para esto usamos la directiva [formGroup]

  - Despues, vamos creando los inputs, los cuales vamos enlazando mediante formControlName con los campos que hemos creado en el formGroup del componente.

  -Despues, le metemos, mediante ngIf, los mensajes de error para cada campo, mostrando el mensaje correspondiente dependiendo del error que se haya producido.

    <form [formGroup]="formEvento">
    <!-- Eventos -->
     
    <h4>Informacion del Evento</h4>
    <div>
      <label>Evento:
      <input type="text" formControlName="nombreEvento">
      </label>
      <div class="error" *ngIf="formEvento.get('nombreEvento')?.touched && formEvento.get('nombreEvento')?.invalid">
        <small *ngIf="formEvento.get('nombreEvento')?.errors?.['required']">
          El nombre del evento es requerido.</small>
        <small *ngIf="formEvento.get('nombreEvento')?.errors?.['minlength']">
          El nombre del evento debe tener al menos 5 caracteres.
        </small>
      </div>

      <label>Fecha del Evento:
      <input type="date" formControlName="fechaEvento">
      </label>
      <div class="error" *ngIf="formEvento.get('fechaEvento')?.touched && formEvento.get('fechaEvento')?.invalid">
        <small *ngIf="formEvento.get('fechaEvento')?.errors?.['required']">
          La fecha del evento es obligatoria.</small>
        <small *ngIf="formEvento.get('fechaEvento')?.errors?.['fechaInvalida']">
          La fecha del evento debe ser posterior a la fecha actual.
        </small>
      </div>

      <label>Ubicación del Evento:
      <input type="text" formControlName="ubicacion">
      </label>
      <div class="error" *ngIf="formEvento.get('ubicacion')?.touched && formEvento.get('ubicacion')?.invalid">
        <small *ngIf="formEvento.get('ubicacion')?.errors?.['required']">
          La ubicación del evento es requerida.</small>
      </div>


    </div>

    <!-- Usuarios -->


    <!-- Botonera -->
  </form>
</div>


En la parte de los invitados, necesitamos un formArray alque vamo a igualar a la variable invitados que hemos creado en el componente, para esto usamos formArrayName. Dentro de este formArray, vamos a iterar con ngFor cada uno de los invitados que se vayan agregando al formulario, creando un nuevo formGroup para cada invitado con los campos correspondientes y sus validaciones.

<h4>Invitados</h4>
        <div formArrayName="invitados">
          <div class="invitado"*ngFor="let invitado of formEvento.get('invitados')?.controls; let i = index" [formGroupName]="i">
            <label>Invitado {{ i + 1 }}:
              <input type="text" placeholder="Nombre del Invitado" formControlName="nombre">
            </label>
            <div class="error" *ngIf="invitado.get('nombre')?.touched && invitado.get('nombre')?.invalid">
              <small *ngIf="invitado.get('nombre')?.errors?.['required']">
                El nombre del invitado es requerido.</small>
              <small *ngIf="invitado.get('nombre')?.errors?.['minlength']">
                El nombre del invitado debe tener al menos 3 caracteres.
              </small>
            </div>
            <label>Email del Invitado:
              <input type="email" placeholder="Email del Invitado" formControlName="email">
            </label>
            <div class="error" *ngIf="invitado.get('email')?.touched && invitado.get('email')?.invalid">
              <small *ngIf="invitado.get('email')?.errors?.['required']">
                El email del invitado es requerido.</small>
              <small *ngIf="invitado.get('email')?.errors?.['email']">
                El email del invitado debe ser una dirección de correo electrónico válida.
              </small>
            </div>
            <label>Edad del Invitado:
              <input type="number" placeholder="Edad del Invitado" formControlName="edad">
            </label>
            <div class="error" *ngIf="invitado.get('edad')?.touched && invitado.get('edad')?.invalid">
              <small *ngIf="invitado.get('edad')?.errors?.['required']">
                La edad del invitado es requerida.</small>
          </div>
        </div>


        Necesitamos crear un boton para borrar cada invitado, para esto, dentro del ngFor de los invitados, creamos un boton que llame a un metodo eliminarInvitado, al cual le pasamos el indice del invitado que queremos eliminar:


        <button type="button" class="btn-delete" (click)="eliminarInvitado(i)">Eliminar Invitado</button>


        En el .ts, creamos ese metodo eliminarInvitado, el cual recibe el indice del invitado que queremos eliminar y lo elimina del formArray de invitados:

         eliminarInvitado(index: number){
    this.invitados.removeAt(index);
  }


Por ultimo generamos el resto del html para los invitados, junto con los botones necesarios para añadir un invitado mas, guardar el evento etc... Se pasa entero. Tambien habria que añadirle las validaciones:

<div class="container">
  <h1>Eventos</h1>
  <form [formGroup]="formEvento">
    
    <h4>Informacion del Evento</h4>
    <div class="seccion-info"> <label>Evento:
        <input type="text" formControlName="nombreEvento">
      </label>
      <div class="error" *ngIf="formEvento.get('nombreEvento')?.touched && formEvento.get('nombreEvento')?.invalid">
        <small *ngIf="formEvento.get('nombreEvento')?.errors?.['required']">El nombre es requerido.</small>
        <small *ngIf="formEvento.get('nombreEvento')?.errors?.['minlength']">Mínimo 5 caracteres.</small>
      </div>

      <label>Fecha del Evento:
        <input type="date" formControlName="fechaEvento">
      </label>
      <div class="error" *ngIf="formEvento.get('fechaEvento')?.touched && formEvento.get('fechaEvento')?.invalid">
        <small *ngIf="formEvento.get('fechaEvento')?.errors?.['required']">La fecha es obligatoria.</small>
        <small *ngIf="formEvento.get('fechaEvento')?.errors?.['fechaInvalida']">Debe ser posterior a hoy.</small>
      </div>

      <label>Ubicación del Evento:
        <input type="text" formControlName="ubicacion">
      </label>
      <div class="error" *ngIf="formEvento.get('ubicacion')?.touched && formEvento.get('ubicacion')?.invalid">
        <small *ngIf="formEvento.get('ubicacion')?.errors?.['required']">La ubicación es requerida.</small>
      </div>
    </div> <hr> <div class="header-invitados">
      <h4>Invitados</h4>
      <button class="btn-add" [disabled]="ultimoInvitadoInvalido" type="button" (click)="agregarInvitado()">Añadir Invitado</button>
    </div>

    <div formArrayName="invitados">
      <div class="invitado" *ngFor="let invitado of invitados.controls; let i = index" [formGroupName]="i">
        
        <h5>Invitado {{ i + 1 }}</h5>

        <label>Nombre:
          <input type="text" placeholder="Nombre del Invitado" formControlName="nombre">
        </label>
        <div class="error" *ngIf="invitado.get('nombre')?.touched && invitado.get('nombre')?.invalid">
        <small *ngIf="invitado.get('nombre')?.errors?.['required']">El nombre es requerida.</small>
      </div>
        <label>Email:
          <input type="email" placeholder="Email del Invitado" formControlName="email">
          <div class="error" *ngIf="invitado.get('email')?.touched && invitado.get('email')?.invalid">
        <small *ngIf="invitado.get('email')?.errors?.['required']">El email es requerido.</small>
        <small *ngIf="invitado.get('email')?.errors?.['email']">Email no válido.</small>
      </div>
        </label>
        <label>Edad:
          <input type="number" placeholder="Edad del Invitado" formControlName="edad">
        </label>
        <div class="error" *ngIf="invitado.get('edad')?.touched && invitado.get('edad')?.invalid">
        <small *ngIf="invitado.get('edad')?.errors?.['min']">La edad debe ser mayor que 0.</small>
        </div>
        <button type="button" class="btn-delete" (click)="eliminarInvitado(i)">Eliminar Invitado</button>
      </div>
    </div>

    <div class="actions mt-3">
      <button class="btn-submit" type="submit" [disabled]="formEvento.invalid || invitados.length === 0">Guardar Evento</button>
    </div>
     
  </form>
</div>


Los metodos que faltan en el ts son:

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
