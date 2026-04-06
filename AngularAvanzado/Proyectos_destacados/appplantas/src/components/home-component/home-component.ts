import { Component } from '@angular/core';
import { Router } from '@angular/router';

//Este ts simplemente guarda la logica para las navegaciones de los botones de lal home.
@Component({
  selector: 'app-home-component',
  imports: [],
  templateUrl: './home-component.html',
  styleUrl: './home-component.css',
})
export class HomeComponent {
  constructor(private router: Router) {}

  //Metodo para navegar a la lista de plantas.
  goToPlants(): void {
    this.router.navigate(['/plants']);
  }
  //Metodo para navegar al formulario de creación de plantas para crear una nueva.
  goToNew(): void {
    this.router.navigate(['/plants/new']);
  }


}
