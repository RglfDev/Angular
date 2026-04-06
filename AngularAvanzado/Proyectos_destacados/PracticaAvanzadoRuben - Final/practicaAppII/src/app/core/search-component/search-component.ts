import { Component } from '@angular/core';
import { SharedStateService } from '../shared.state.service';

//Componente para el buscador y filtro de capacidad, el cual realiza las busquedas de palabra y selector a traves de los 
//metodos definidos en el servicio (tenemos acceso al servicio gracias a que lo hemos inyectado en el constructor.)
@Component({
  selector: 'app-search-component',
  imports: [],
  templateUrl: './search-component.html',
  styleUrl: './search-component.css',
})
export class SearchComponent {
  //Inyeccion del servicio
  constructor(private state: SharedStateService){}

  //Metodo para realizar la busqueda de palabra, el cual llama al metodo searchTerm del servicio, 
  // pasando el filtro como parametro.
  onSearch(filter:string){
    this.state.searchTerm(filter);
  }

  //Metodo para realizar el filtro de capacidad, el cual llama al metodo filterCapacity del servicio, 
  // pasando la capacidad como parametro.
  onCapacityChange(capacity: number) {
    this.state.filterCapacity(Number(capacity));
  }
  

}
