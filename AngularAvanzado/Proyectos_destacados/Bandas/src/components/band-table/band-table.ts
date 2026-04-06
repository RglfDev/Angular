import { Component } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { BandModel } from '../../model/band-repository';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-band-table',
  imports: [CommonModule, RouterModule],
  templateUrl: './band-table.html',
  styleUrl: './band-table.css',
})
export class BandTable {
  constructor(
    public model: BandModel,
    private router: Router,
  ) {}

  getBands(): Band[] {
    return this.model.getBands();
  }

  getGenresString(genres: string[]): string {
    return genres && genres.length > 0 ? genres.join(', ') : '—';
  }

  editBand(id: number): void {
    this.router.navigate(['/bands/edit', id]);
  }

  deleteBand(id: number): void {
    this.model.deleteBand(id);
  }

  goToCreate(): void {
    this.router.navigate(['/bands/new']);
  }
}
