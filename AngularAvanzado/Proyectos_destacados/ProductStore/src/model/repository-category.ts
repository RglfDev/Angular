import { Injectable } from '@angular/core';
import { RestDataCategory } from '../service/rest.DataCategory';
import { RestDataProduct } from '../service/rest.DataProduct';
import { Product } from './product.model';
import { Category } from './category.model';

@Injectable({
  providedIn: 'root',
})
export class RepositoryCategory{

products: Product[] = new Array<Product>();
  categories: Category[] = new Array<Category>();

  constructor(private rest: RestDataProduct, private restCat: RestDataCategory) {
    this.categories = new Array<Category>();
    this.rest.getData().subscribe((data) => (this.products = data));
    this.restCat.getData().subscribe(data => this.categories = data);
  }

  getCategories(): Category[] {
    return this.categories;
  }

  getCategoryById(id: number): Category | undefined {
    return this.categories.find((c) => c.id === id);
  }

  saveCategory(category: Category) {
    if (category.id === 0 || category.id === undefined) {
      this.restCat.createCategory(category).subscribe((savedCategory) => {
        this.categories.push(savedCategory);
      });
    } else {
      this.restCat.updateCategory(category).subscribe((updatedCategory) => {
        const index = this.categories.findIndex((item) => item.id === updatedCategory.id);
        if (index >= 0) {
          this.categories.splice(index, 1, updatedCategory); 
        }
      });
    }
  }

  deleteCategory(id: number) {
    this.restCat.deleteCategory(id).subscribe(() => {
      const index = this.categories.findIndex((c) => c.id === id);
      if (index >= 0) {
        this.categories.splice(index, 1);
      }
    });
  }

  getCategoryName(categoryId: number): string {
    return this.categories.find(c => c.id === categoryId)?.name ?? 'Sin categoría';
}

getProductsByCategory(categoryId: number): Product[] | null {
    const categoryList = this.products.filter(p => p.categoryId === categoryId);;
    if (categoryList.length === 0) {
      return null; 
    }else{
      return categoryList;
    }
  }
}
