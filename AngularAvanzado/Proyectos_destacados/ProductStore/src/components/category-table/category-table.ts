import { Component, EventEmitter, Output } from '@angular/core';
import { Model } from '../../model/repository.model';
import { RepositoryCategory } from '../../model/repository-category';
import { Category } from '../../model/category.model';
import { Router, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { CategoryForm } from '../category-form/category-form';

@Component({
  selector: 'app-category-table',
  imports: [CommonModule, RouterModule, CategoryForm],
  templateUrl: './category-table.html',
  styleUrl: './category-table.css',
})
export class CategoryTable {
  categoryToEdit: Category | null = null;

  constructor(
    public catModel: RepositoryCategory,
    public router: Router,
  ) {}

  getCategory(id: number): Category | undefined {
    return this.catModel.getCategoryById(id);
  }

  getCategories(): Category[] {
    return this.catModel.getCategories();
  }

  editCategory(id: number) {
    this.categoryToEdit = this.catModel.getCategoryById(id) || null;
  }

  createCategory() {
    this.categoryToEdit = null;
  }

  deleteCategory(id: number) {
    this.catModel.deleteCategory(id);
  }

  getCategoryName(categoryId: number): string {
    return this.catModel.getCategoryName(categoryId);
  }

  getPProductsByCategory(categoryId: number) {
    return this.catModel.getProductsByCategory(categoryId);
  }
}
