import { Routes } from '@angular/router';
import { GameTable } from '../components/game-table/game-table';
import { GameForm } from '../components/game-form/game-form';

export const routes: Routes = [
    {path:"", component: GameTable},
    {path:"new", component: GameForm},
    {path:"edit/:id", component: GameForm}
];


