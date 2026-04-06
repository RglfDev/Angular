import { Component, signal } from '@angular/core';
import { ResaltarFilasDirective } from '../directives/resaltar-filas';
import { CommonModule } from '@angular/common';
import { BotonesPersonalizadosDirective } from '../directives/botones-personalizados';
import { Form } from 'react-router-dom';
import { ValidacionFormularioDirective } from '../directives/validacion-formulario';
import { FormsModule } from '@angular/forms';
import { TooltipAvanzadoDirective } from '../directives/tooltip';
import { OrdenarListaDirective } from '../directives/ordenar-lista';

@Component({
  selector: 'app-root',
  imports: [ResaltarFilasDirective,CommonModule,BotonesPersonalizadosDirective,
    ValidacionFormularioDirective, FormsModule, TooltipAvanzadoDirective, OrdenarListaDirective
  ],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('laboratorios_practicos');

//------------------------------------------------------
//1. Resaltar filas
personas = [
    { nombre: 'Juan', apellido: "Ramiro", edad: 25 },
    { nombre: 'María', apellido: "González", edad: 30 },
    { nombre: 'Pedro', apellido: "Martínez", edad: 28 },
    { nombre: 'Ana', apellido: "López", edad: 22 },
  ];

  onFilaSeleccionada(filas: string[]) {
    console.log('Filas seleccionadas:', filas);
  }

  //------------------------------------------------------
  //2. Botones personalizados
  onBotonClickeado(mensaje: string) {
    console.log(mensaje);
  }

  //------------------------------------------------------
  // 3. Validación de formulario
  nombre: string = '';
  errors: string[] = [];

  ejecutarValidacion(valor: string, dir: any) {
    this.errors = [];
    const esValido = dir.validar(valor);

    if (!esValido) {
      if (!valor) this.errors.push("No puede estar vacío");
      else if (valor.length < 5) this.errors.push("Debe tener al menos 5 caracteres");
    }
  }

//------------------------------------------------------
//4. Tooltip avanzado
  mensajeDinamico: string = '';

  

//------------------------------------------------------
//5. Ordenar lista
frutas = ['Manzana', 'Plátano', 'Kiwi', 'Fresa', 'Naranja'];
  
  listaSeleccionados: string[] = [];

  actualizarSeleccion(fruta: string) {
    if (this.listaSeleccionados.includes(fruta)) {
      this.listaSeleccionados = this.listaSeleccionados.filter(f => f !== fruta);
    } else {
      this.listaSeleccionados.push(fruta);
    }
  }
}
