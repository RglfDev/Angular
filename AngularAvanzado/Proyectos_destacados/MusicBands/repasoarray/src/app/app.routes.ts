import { Routes } from '@angular/router';
import { BandTable } from '../components/band-table/band-table';
import { BandForm } from '../components/band-form/band-form';
import { Home } from '../components/home/home';

export const routes: Routes = [
    { path: '', component: Home, pathMatch: 'full' },
  {
    path: 'bands',
    children: [
      { path: '', component: BandTable },
      { path: 'new', component: BandForm },
      { path: 'edit/:id', component: BandForm },
    ],
  },
  { path: '**', redirectTo: '/' },
];
