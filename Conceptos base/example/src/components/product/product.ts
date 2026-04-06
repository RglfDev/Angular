import { ApplicationRef, Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, NgForm, NgModel, ValidationErrors } from '@angular/forms';
import { PaAttrDirective } from '../../directives/attr.directive';
import { PaModel } from '../../directives/twoway.directive';
import { PaStructureDirective } from '../../directives/structure.directive';
import { PaIteratorDirective } from '../../directives/iterator-directive';
import { ProductTableComponent } from '../product-table/product-table';
import { ProductFormComponent } from '../product-form/product-form';
import { Model } from '../../repository/repositorymodel';
import { Product } from '../../data/product.model';
import { ToggleViewComponent } from '../toggle-view/toggle-view';
 
@Component({
  selector: 'app-product',
  imports: [CommonModule, FormsModule, PaAttrDirective,PaModel,
     PaStructureDirective, PaIteratorDirective, ProductTableComponent, ProductFormComponent, ToggleViewComponent],
  standalone: true, // Obligatorio cuando usemos FormsModule
  templateUrl: './product.html',
  styleUrl: './product.css',
})
export class ProductComponent {
  model: Model = new Model();
 
  getProduct(key: number): Product {
    return this.model.getProduct(key)
  }
 
  getProducts(): Product[] {
    return this.model.getProducts();
  }
 
  selectedProduct: string | undefined;
 
  newProduct: Product = new Product();
 
 
  addProduct(p: Product) {
    this.model.saveProduct(p)
  }
 
  deleteProduct(key: number){
    this.model.deleteProduct(key);
  }


  showTable: boolean = false;
  
}
 
