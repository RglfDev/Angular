import { Injectable } from '@angular/core';
import { Product } from './product.model';
import { RestDataProduct } from '../service/rest.DataProduct';
import { Observable } from 'rxjs';
import { RestDataCategory } from '../service/rest.DataCategory';
import { Category } from './category.model';

@Injectable({
  providedIn: 'root',
})
export class Model {
  products: Product[] = new Array<Product>();
  categories: Category[] = [];

  constructor(private rest: RestDataProduct, private restCat: RestDataCategory) {
    this.products = new Array<Product>();
    this.rest.getData().subscribe((data) => (this.products = data));
    this.restCat.getData().subscribe(data => this.categories = data);
  }

  getProducts(): Product[] {
    return this.products;
  }

  getProduct(id: number): Product | undefined {
    return this.products.find((p) => p.id === id);
  }

  saveProduct(product: Product) {
    if (product.id === 0 || product.id === undefined) {
      this.rest.saveProduct(product).subscribe((savedProduct) => {
        this.products.push(savedProduct); // usa la respuesta del servidor
      });
    } else {
      this.rest.updateProduct(product).subscribe((updatedProduct) => {
        const index = this.products.findIndex((item) => item.id === updatedProduct.id);
        if (index >= 0) {
          this.products.splice(index, 1, updatedProduct); // usa la respuesta del servidor
        }
      });
    }
  }

  deleteProduct(id: number) {
    this.rest.deleteProduct(id).subscribe(() => {
      const index = this.products.findIndex((p) => p.id === id);
      if (index >= 0) {
        this.products.splice(index, 1);
      }
    });
  }

  getCategoryName(categoryId: number): string {
    return this.categories.find(c => c.id === categoryId)?.name ?? 'Sin categoría';
}
}
