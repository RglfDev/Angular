import { Injectable } from '@angular/core';
import { Game } from '../model/game.model';
import { Repository } from '../model/repository.model';

@Injectable({
  providedIn: 'root',
})
export class GameService {

  constructor(private repository: Repository) {

   }

   getGames(): Game[] {
      return this.repository.getGames();
    }

    getGame(id: number): Game | undefined {
      const games = this.getGames();
      return games.find(game => game.id === id);
    }

    saveGame(game: Game): void {
      if(!game.id){
      this.repository.saveGame(game);
      }else{
        this.repository.editGame(game.id, game);
      }
    }

    deleteGame(id: number): void {
      this.repository.deleteGame(id);
    }
  
}
