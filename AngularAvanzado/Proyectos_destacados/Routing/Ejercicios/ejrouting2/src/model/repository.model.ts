import { Injectable } from "@angular/core";
import { Game } from "./game.model";

@Injectable({
  providedIn: 'root'
})

export class Repository {

    constructor() { }

    games: Game[] = getGames();

    getGames(): Game[] {
        return this.games;
    }

    getGame(id: number): Game | undefined {
        const games = this.games;
        return games.find(game => game.id === id);
    }

    saveGame(game: Game): void {
        if(!game.id){
            game.id = this.generateId();
            this.games.push(game);
        }
    }

    editGame(id: number, updatedGame: Game): void {
        const index = this.games.findIndex(game => game.id === id);
        if (index !== -1) {
            this.games[index] = { ...this.games[index], ...updatedGame, id };
        }
    }

    deleteGame(id: number): void {
        this.games = this.games.filter(game => game.id !== id);
    }

    generateId(): number{
    const games = this.games;
    const maxId = games.reduce((max, game) => game.id && game.id > max ? game.id : max, 0);
    return maxId + 1;
    }

}
    

export function getGames(): Game[] {
     return [
        { id: 1, title: 'Super Mario Bros', genre: 'Platformer', year: 1985 },
        { id: 2, title: 'The Legend of Zelda', genre: 'Adventure', year: 1986 },
        { id: 3, title: 'Final Fantasy VII', genre: 'RPG', year: 1997 },
        { id: 4, title: 'Call of Duty', genre: 'FPS', year: 2003 },
        { id: 5, title: 'Civilization VI', genre: 'Strategy', year: 2016 },
      ];
    }