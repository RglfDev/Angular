import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-filtro-categorias',
  imports: [CommonModule,FormsModule],
  templateUrl: './filtro-categorias.html',
  styleUrl: './filtro-categorias.css',
})
export class FiltroCategorias {
    tarjetas = [
    {titulo:'Tortilla', descripcion:'Como hacer una tortilla de patata', categoria:'recetas'},
    {titulo:'Pasta Carbonara', descripcion:'Receta original italiana con huevo y guanciale', categoria:'recetas'},
    {titulo:'Rutina de Abdominales', descripcion:'Ejercicios para fortalecer el core en 15 minutos', categoria:'deporte'},
    {titulo:'Tarta de Queso', descripcion:'Receta de tarta de queso al horno estilo La Viña', categoria:'recetas'},
    {titulo:'Plan de Running', descripcion:'Entrenamiento para correr tus primeros 5km', categoria:'deporte'},
    {titulo:'Gazpacho Andaluz', descripcion:'Sopa fría de tomate, pepino y pimiento', categoria:'recetas'},
    {titulo:'Introducción a Angular', descripcion:'Aprende los conceptos básicos de componentes y rutas', categoria:'tecnología'},
    {titulo:'Configuración de VS Code', descripcion:'Los mejores plugins para programar en TypeScript', categoria:'tecnología'}
  ]

  categoriasUnicas = ['Todas', ...new Set(this.tarjetas.map(t => t.categoria))];
  categoriaSeleccionada: string = 'Todas';

  filtrado(): any[] {
    if (this.categoriaSeleccionada === 'Todas') {
      return this.tarjetas;
    }
    return this.tarjetas.filter(c => c.categoria === this.categoriaSeleccionada);
  }

}
