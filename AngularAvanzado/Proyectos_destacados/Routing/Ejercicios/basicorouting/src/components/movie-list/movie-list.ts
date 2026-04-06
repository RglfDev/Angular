import { Component } from '@angular/core';
import { Movie } from '../../model/movie.model';
import { RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { Service } from '../../services/service';

@Component({
  selector: 'app-movie-list',
  imports: [RouterModule, CommonModule],
  templateUrl: './movie-list.html',
  styleUrl: './movie-list.css',
})
export class MovieList {

  allMovies : Movie[] = [];
  constructor(service: Service) {
    this.allMovies = service.getMovies();
  }

}
