import { Routes } from '@angular/router';
import { Home } from '../components/home/home';
import { ProductTable } from '../components/product-table/product-table';
import { ProductForm } from '../components/product-form/product-form';
import { CategoryForm } from '../components/category-form/category-form';
import { CategoryTable } from '../components/category-table/category-table';

export const routes: Routes = [
    { path: '', component: Home, pathMatch: 'full' },
    { 
        path: 'products', 
        children: [
            { path: '', component: ProductTable },
            { path: 'new', component: ProductForm },
            { path: 'edit/:id', component: ProductForm },
        ]
    },
    { 
        path: 'categories', 
        children: [
            { path: '', component: CategoryTable },
            { path: 'new', component: CategoryForm },
            { path: 'edit/:id', component: CategoryForm },
        ]
    },
    { path: '**', redirectTo: '/' }
];



