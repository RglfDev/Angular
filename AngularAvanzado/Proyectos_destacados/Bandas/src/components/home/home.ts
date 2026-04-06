import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { BandModel } from '../../model/band-repository';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-home',
  imports: [CommonModule],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {

constructor(
    public model: BandModel, 
    private router: Router
  ) {}

  goToBands(): void {
    this.router.navigate(['/bands']);
  }

}
