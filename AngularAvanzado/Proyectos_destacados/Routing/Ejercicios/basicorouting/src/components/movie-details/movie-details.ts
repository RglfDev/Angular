import { Component } from '@angular/core';
import { Movie } from '../../model/movie.model';
import { MovieList } from '../movie-list/movie-list';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { Service } from '../../services/service';

@Component({
  selector: 'app-movie-details',
  imports: [RouterModule],
  templateUrl: './movie-details.html',
  styleUrl: './movie-details.css',
})
export class MovieDetails {

  movieDetailed: Movie | undefined
  movieId: number=0

  constructor(private activeRoute: ActivatedRoute, private router: Router, private service: Service) {

  this.activeRoute.params.subscribe(params => {
    this.movieId = Number(params['id']);
     this.movieDetailed = this.service.getMovies().find(movie => movie.id === this.movieId);
     if (!this.movieDetailed) {
      this.router.navigate(['/movies']);
    }
  });

   

}
}
