import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-desplegable-opciones',
  imports: [CommonModule, FormsModule],
  templateUrl: './desplegable-opciones.html',
  styleUrl: './desplegable-opciones.css',
})
export class DesplegableOpciones {

 selectorDatos = {
  Default: { 
      value: 0, 
      name: "Default", 
      text: 'Nada seleccionado' 
    },
  Paises:{
    value:1,
    name:"Paises",
    text:"Una seleccion de los mejores paises del mondo"
  },
  Frutas:{
    value:2,
    name:"Frutas",
    text: 'Las mejores frutas del mundo mundial'
  }, 
  Colores:{
    value:3,
    name:"Colores",
    text: 'Los colores mas gustados por el mundo entero'
  },
  Animales:{
    value:4,
    name:"Animales",
    text:'Los animales mas mortiferos de la Sabana Africana'
  }
 }

opcionesLista = Object.values(this.selectorDatos);

 itemSeleccionado : any = this.selectorDatos.Default

 resetSelector(){
  this.itemSeleccionado= this.selectorDatos.Default
 }


}
