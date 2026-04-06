import { Component } from '@angular/core';
import { Router } from '@angular/router';

//Este ts simplemente contiene la logica de navegacion de los botones asociados al NavBar
@Component({
  selector: 'app-navbar-component',
  imports: [],
  templateUrl: './navbar-component.html',
  styleUrl: './navbar-component.css',
})
export class NavbarComponent {
  constructor(private router: Router) {}

  //Metodos para viajar a la pagina de inicio, plantas y nueva planta respectivamente
  toHome(): void {
    this.router.navigate(['/']);
  }

  toPlants(): void {
    this.router.navigate(['/plants']);
  }

  toNew(): void {
    this.router.navigate(['/plants/new']);
  }
}
