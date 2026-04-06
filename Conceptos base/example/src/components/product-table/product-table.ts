import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import { Model } from '../../repository/repositorymodel';
import { Product } from '../../data/product.model';
import { PaIteratorDirective } from '../../directives/iterator-directive';

@Component({
  selector: 'app-product-table',
  imports: [PaIteratorDirective],
  templateUrl: './product-table.html',
  styleUrl: './product-table.css',
})
export class ProductTableComponent {
  

  @Input("model")
  dataModel: Model | undefined;

  getProduct(key: number) : Product[] | undefined {
    return this.dataModel?.getProducts();
}

getProducts(): Product[] | undefined {
    return this.dataModel?.getProducts();
}

deleteProduct(key: number) {
    this.dataModel?.deleteProduct(key);
}

showTable: boolean = true;
}

