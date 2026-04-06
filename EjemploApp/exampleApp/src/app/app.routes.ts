import { RouterModule, Routes } from '@angular/router';
import { FormComponent } from './core/form/form';
import { TableComponent } from './core/table/table';
import { NotFound } from './core/not-found/not-found';
import { ProductCount } from './core/product-count/product-count';
import { CategoryCount } from './core/category-count/category-count';

export const routes: Routes = [
    //http://localhost:4200/form/edit/1
    {path: 'form/:mode/:id', component:FormComponent},
    //http://localhost:4200/form/create/
    {path: 'form/:mode', component:FormComponent},
    //http://localhost:4200/
    {path: '',component: TableComponent},
    {path: 'does', redirectTo: "/form/create", pathMatch:"prefix"},
    {path: 'table', component: TableComponent,
        children:[
            {path: 'products' ,component:ProductCount},
            {path: 'categories' ,component:CategoryCount},
        ]
    },


    {path: 'table', component: TableComponent},
    {path: 'table/:category', component: TableComponent},
    {path:"", redirectTo:"/table", pathMatch:"full"},
    { path: '**', component: NotFound },
    
];


export const routing = RouterModule.forRoot(routes);
//preguntar esto mañana, no se necesita en ningun lado mas, no se importa en ningun modulo, 
// no se inyecta en ningun componente, no se exporta, no se declara, entonces para que sirve?
