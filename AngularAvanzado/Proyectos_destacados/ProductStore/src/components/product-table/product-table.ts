import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { Model } from '../../model/repository.model';
import { Router, RouterModule } from '@angular/router';
import { Product } from '../../model/product.model';
import { RowSelectedComponent } from '../row-selected/row-selected';
import { RowSelected } from '../../directives/row-selected';
import { FilterComponents } from '../filter-components/filter-components';
import { FilterPipe } from '../../pipes/filter-pipe-pipe';

@Component({
  selector: 'app-product-table',
  imports: [CommonModule, RowSelectedComponent, RouterModule, RowSelected, FilterComponents, FilterPipe],
  templateUrl: './product-table.html',
  styleUrl: './product-table.css',
})
export class ProductTable {
  selectedProduct: Product | null = null;

  filterText = '';
  filterType :number | null = null;

  constructor(
    public model: Model,
    public router: Router,
  ) {}

  getPRoduct(id: number): Product | undefined {
    return this.model.getProduct(id);
  }

  getProducts(): Product[] {
    return this.model.getProducts();
  }

  editProduct(id: number) {
    this.router.navigate(['/products/edit', id]);
  }

  createProduct() {
    this.router.navigate(['/products/new']);
  }

  deleteProduct(id: number) {
    this.model.deleteProduct(id);
  }

  getCategoryName(categoryId: number): string {
    return this.model.getCategoryName(categoryId);
  }

  onRowSelected(product: Product) {
    this.selectedProduct = product;
  }

  updateFilters(event: any) {
    this.filterText = event.search;
    this.filterType = event.type;
  }
}
