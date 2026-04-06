import { RouterModule, Routes } from '@angular/router';
import { MovieList } from '../components/movie-list/movie-list';
import { MovieDetails } from '../components/movie-details/movie-details';

export const routes: Routes = [
    {path: '', component: MovieList},
    {path: 'movies/:id', component: MovieDetails},
];

// export const routing = RouterModule.forRoot(routes);