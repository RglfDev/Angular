import { Movie } from "../model/movie.model";
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})

export class Service {

  movies: Movie[] = [
  { id: 1, title: 'Interstellar', year: 2014, genre: 'Sci-Fi' },
  { id: 2, title: 'El Padrino', year: 1972, genre: 'Drama' },
  { id: 3, title: 'Inception', year: 2010, genre: 'Thriller' },
];

getMovies():Movie[] {
  return this.movies;
}

}
