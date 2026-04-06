import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-navbar-component',
  imports: [CommonModule],
  templateUrl: './navbar-component.html',
  styleUrl: './navbar-component.css',
})
export class NavbarComponent {
  constructor(private router: Router) {}

  navegarHome(): void {
    this.router.navigate(['/']);
  }

  navegarTabla(): void {
    this.router.navigate(['/bands']);
  }

  navegarCrear(): void {
    this.router.navigate(['/bands/new']);
  }
}
