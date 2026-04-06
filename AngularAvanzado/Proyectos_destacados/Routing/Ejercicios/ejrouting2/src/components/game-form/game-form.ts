import { Component } from '@angular/core';
import { GameService } from '../../service/game-service';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { Form, FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Game } from '../../model/game.model';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-game-form',
  imports: [ReactiveFormsModule, CommonModule, RouterModule],
  templateUrl: './game-form.html',
  styleUrl: './game-form.css',
})
export class GameForm {

gameForm: FormGroup;
gameId?: number;
game: Game | undefined;

  constructor(private service: GameService, private router: Router, private activatedRoute: ActivatedRoute, private fb: FormBuilder) {

    this.gameForm = this.fb.group({
      title: ['', [Validators.required, Validators.minLength(3)]],
      genre: ['', Validators.required],
      year: ['', [Validators.required, Validators.min(1950), Validators.max(new Date().getFullYear())]]
    });

    this.activatedRoute.params.subscribe(params => {
      const idParam = Number(params['id']);
      if(idParam){
        this.gameId = idParam;
        this.game = this.service.getGame(this.gameId);
        if(!this.game){
          this.router.navigate(['/']);
        }else{
          this.gameForm.patchValue(this.game);
      }
    }});
  
  }

   submit(){
      if(this.gameForm.valid){
        if(this.gameId){
          const updatedGame: Game = { ...this.gameForm.value, id: this.gameId };
          this.service.saveGame(updatedGame);
          this.router.navigate(['/']);
        }else{
          this.service.saveGame(this.gameForm.value)
          this.router.navigate(['/']);
          this.gameForm.reset();
        }
    } else {
      return;
    }
  }

}
