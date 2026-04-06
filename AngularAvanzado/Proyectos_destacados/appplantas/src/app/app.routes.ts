import { Routes } from '@angular/router';
import { FormPlantComponent } from '../components/form-plant-component/form-plant-component';
import { PlantListComponent } from '../components/plant-list-component/plant-list-component';
import { HomeComponent } from '../components/home-component/home-component';

//Aqui he definido las rutas de la aplicación, cada ruta tiene un path y un componente asociado.
//  La ruta raíz ('') redirige a '/plants' que muestra la lista de plantas.
//  También hay rutas para crear una nueva planta ('/plants/new') y para editar
//  una planta existente ('/plants/edit/:id'). 
export const routes: Routes = [
  { path: '', component: HomeComponent, pathMatch: 'full' },
  {
    path: 'plants',
    children: [
      { path: '', component: PlantListComponent },
      { path: 'new', component: FormPlantComponent },
      { path: 'edit/:id', component: FormPlantComponent },
    ],
  },
];
