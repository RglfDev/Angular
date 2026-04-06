meter el comando :ng new trenesapp --routing false --style css --skip-git --skip-tests

configurar el tsconfig.json con las siguientes opciones:

{
  "compileOnSave": false,
  "compilerOptions": {
    "baseUrl": "./",
    "outDir": "./dist/out-tsc",
    "sourceMap": true,
    "declaration": false,
    "downlevelIteration": true,
    "experimentalDecorators": true,
    "importHelpers": true,
    "target": "ES2022",
    "module": "esnext",
    "moduleResolution": "node",
    "typeRoots": [
      "node_modules/@types"
    ],
    "lib": [
      "es2020",
      "dom"
    ]
  },
  "angularCompilerOptions": {
    "enableI18nLegacyMessageIdFormat": false
  }
}

Crear las carpetas component, pipes y directives dentro de src/app

Creamos el componente HEader con el siguiente contenido:

@Component({
selector: 'app-header',
standalone: true,
 template: `
   <header>
     <h1>Gestión de Trenes</h1>
   </header>
 `,
styleUrls: ['./header.component.css'],
})
export class HeaderComponent {}

Ahora vamos con una directiva para que el color de la fila cambie cuando el mouse se pose sobre el, para ello necesimatos un imput para el color, y un constructor con un elemento HTML:

 
@Directive({
  selector: '[highlight]',
  standalone: true,
})
export class HighlightDirective {
  @Input('highlight') color: string = 'lightblue';
 
  constructor(private el: ElementRef) { }
 
  @HostListener('mouseenter') onMouseEnter() {
    this.el.nativeElement.style.backgroundColor = this.color;
  }
 
  @HostListener('mouseleave') onMouseLeave() {
    this.el.nativeElement.style.backgroundColor = '';
  }
}


Ahora otra directiva parac crear una vista que se crea cuando el raton pasa por enima, y otra cuando se destruye, para ello necesitamos un input para el mensaje y un constructor con un elemento HTML:

 
@Directive({
  selector: '[showOnHover]',
  standalone: true,
})
export class ShowOnHoverDirective {
  private isVisible = false;
 
  constructor(private templateRef: TemplateRef<any>, private viewContainer: ViewContainerRef) { }
 
  @HostListener('mouseenter') onMouseEnter() {
    this.viewContainer.createEmbeddedView(this.templateRef);
  }
 
  @HostListener('mouseleave') onMouseLeave() {
    this.viewContainer.clear();
  }
}


Ahora creamos la Pipe train-name.pipe.ts, el cual capitaliza el nombre de los trenes con el siguiente contenido:

import { Pipe, PipeTransform } from '@angular/core';
 
@Pipe({
  name: 'trainName',
  standalone: true,
})
export class TrainNamePipe implements PipeTransform {
  transform(value: string): string {
    return value.charAt(0).toUpperCase() + value.slice(1).toLowerCase();
  }
}

Ahora creamos otra pipe para cambiar el status del tren, para ello necesitamos un input para el status, y el siguiente contenido:

import { Pipe, PipeTransform } from '@angular/core';
 
@Pipe({
  name: 'trainStatus',
  standalone: true,
})
export class TrainStatusPipe implements PipeTransform {
  transform(departure: Date): string {
    const currentTime = new Date().getTime();
    const departureTime = new Date(departure).getTime();
 
    return departureTime > currentTime ? 'On Time' : 'Departed';
  }
}

Vamos con el componente de la lista de trenes. Simplemente importamos las pipes y directivas creadas anteriormente, y el siguiente contenido:

import { Component } from "@angular/core";
import { HighlightDirective } from "../directives/highlight.directive";
import { ShowOnHoverDirective } from "../directives/show-on-hover.directive";
import { TrainNamePipe } from "../pipes/train-name.pipe";
 
 
@Component({
  selector: 'app-train-list',
  standalone: true,
  templateUrl: './train-list.component.html',
  styleUrls: ['./train-list.component.css'],
  imports: [HighlightDirective, ShowOnHoverDirective, TrainNamePipe],
})
 
export class TrainListComponent {
  trains = [
    { id: 1, name: 'intercity', departure: new Date('2025-01-15T08:30:00') },
    { id: 2, name: 'express', departure: new Date('2025-01-15T12:45:00') },
  ];
}

Metemos un html para la lista:

<div *ngFor="let train of trains" [highlight]="'lightblue'" class="train">
<p>
<strong>{{ train.name | trainName }}</strong>
    - {{ train.departure | date: 'shortTime' }}
</p>
<p *showOnHover>Horario completo: {{ train.departure | date }}</p>
</div>

Creamos ahora el componente del formulario, el cual importara el FormsModule, y que va a tener el formulario reactivo y un boton de submit y el siguiente contenido:

import { Component } from "@angular/core";
import { FormControl, FormGroup, ReactiveFormsModule } from "@angular/forms";
 
 
@Component({
  selector: 'app-train-form',
  standalone: true,
  templateUrl: './train-form.component.html',
  styleUrls: ['./train-form.component.css'],
  imports: [ReactiveFormsModule],
})
 
export class TrainFormComponent {
  trainForm = new FormGroup({
    name: new FormControl(''),
    departure: new FormControl(''),
  });
 
  submit() {
    console.log(this.trainForm.value);
  }
}

Y le damos la interfaz HTML correspondiente:

<form [formGroup]="trainForm" (ngSubmit)="submit()">
<label>
    Nombre del Tren:
<input formControlName="name">
</label>
<label>
    Horario de Salida:
<input formControlName="departure" type="datetime-local">
</label>
<button type="submit">Guardar</button>
</form>


Ya esta casi listo, simplemente ahora hay que configurar el app, importando lo necesario en su ts y generando los componentes en su html, para ello el ts quedaria asi:

import { Component, signal } from '@angular/core';
import { HeaderComponent } from './components/header.component';
import { TrainFormComponent } from './components/train-form.component';
import { TrainListComponent } from './components/train-list.component';

@Component({
  selector: 'app-root',
  imports: [HeaderComponent, TrainListComponent, TrainFormComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('trenesapp');
}

y el HTML del appasi:
