import { Component } from '@angular/core';
import { Model } from '../../model/repository.model';
import { MODES, SharedStateService } from '../../services';
import { Alien } from '../../model/alien.model';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-alien-table',
  imports: [CommonModule],
  templateUrl: './alien-table.html',
  styleUrl: './alien-table.css',
})
export class AlienTable {

  filter: string = "";
  planet:string = "";
  
  constructor(private model : Model, private state: SharedStateService) {

  this.state.searchChanges.subscribe(filter => {
    this.filter = filter;
  })
  
}

  getAlien(id: number) : Alien | undefined{
    return this.model.getAlien(id);
  }

  getAliens(): Alien[] {
    let filteredaliens = this.model.getAliens();

  if (this.filter) {
    const term = this.filter.toLowerCase();
    filteredaliens = filteredaliens.filter(c => 
      c.generales?.nombre?.toLowerCase().includes(term)
    );
  }
  
  if (this.planet) {
    filteredaliens = filteredaliens.filter(c => c.generales?.planeta === this.planet);
  }

  return filteredaliens;
  }

  deleteAlien(id: number){
    this.model.deleteAlien(id);
    this.state.update(MODES.CREATE);
  }

  createAlien(){
    this.state.update(MODES.CREATE);
  }

  editAlien(id?: number){
    this.state.update(MODES.EDIT, id);
  }

  selectedAlien : Alien | null = null;

  onRowSelected(alien:Alien){
    this.selectedAlien = alien;
    this.state.update(this.state.mode, alien.id, alien);
  }

}
