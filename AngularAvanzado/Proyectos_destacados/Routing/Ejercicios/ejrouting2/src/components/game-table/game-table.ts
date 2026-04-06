import { Component } from '@angular/core';
import { GameService } from '../../service/game-service';
import { Router, RouterModule } from '@angular/router';
import { Game } from '../../model/game.model';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-game-table',
  imports: [CommonModule, RouterModule],
  templateUrl: './game-table.html',
  styleUrl: './game-table.css',
})
export class GameTable {

  games : Game[] = [];

  constructor(private service: GameService, private router: Router) {
    this.games = this.service.getGames();
  }

  deleteGame(id?: number){
    if(id){
      this.service.deleteGame(id);
      this.games = this.service.getGames();
    }

  }

  editGame(id?: number){
    if(id){
      this.router.navigate(['/edit', id]);
    }
  }



}