import { Component } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { BandModel } from '../../model/band-repository';
import { CommonModule } from '@angular/common';
import { MessageService } from '../../service/message-service';
import { Message } from '../message/message';

@Component({
  selector: 'app-band-table',
  imports: [CommonModule, RouterModule, Message],
  templateUrl: './band-table.html',
  styleUrl: './band-table.css',
})
export class BandTable {
  constructor(
    public model: BandModel,
    private router: Router,
    public messageService: MessageService,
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
  if (window.confirm(`¿Estás seguro de que deseas eliminar la banda con ID ${id}?`)) {
    this.model.deleteBand(id).subscribe({
      next: () => {
        this.messageService.show('Banda eliminada correctamente', 'success');
      },
      error: () => {
        this.messageService.show('Error al eliminar la banda', 'danger');
      }
    });
  }
}
  goToCreate(): void {
    this.router.navigate(['/bands/new']);
  }
}
