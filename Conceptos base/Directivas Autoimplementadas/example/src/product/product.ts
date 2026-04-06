import { ApplicationRef, Component } from '@angular/core';
import { Model } from '../repository/repositorymodel';
import { CommonModule } from '@angular/common';
import { Product } from '../data/product.model';

@Component({
  selector: 'app-product',
  imports: [CommonModule],
  templateUrl: './product.html',
  styleUrl: './product.css',
})
export class ProductComponent {
  model = new Model();

  constructor(ref:ApplicationRef) {

    if(typeof window !== 'undefined'){
      (<any>window).appRef = ref;
      (<any>window).model = this.model;
    }
  }

  getProductByPosition(position: number):Product{
    return this.model.getProducts()[position];
  }

  getProduct(key: number): Product {
    return this.model.getProduct(key);
  }

  getProducts(): Product[]{
    return this.model.getProducts();
  }

  getProductCount(): number {
    console.log("getProductCount called");
    return this.model.getProducts().length;
}
}









  