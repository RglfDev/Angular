import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-home',
  imports: [],
  templateUrl: './home.html',
  styleUrl: './home.css',
})

export class Home {

  constructor(private router: Router) {}

  // Navega al path 'products' definido en tus Routes
  goToProducts() {
    this.router.navigate(['/products']);
  }

  // Navega al path 'categories' definido en tus Routes
  goToCategories() {
    this.router.navigate(['/categories']);

}
}
