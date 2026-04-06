import { Component } from '@angular/core';
import { Product } from '../../model/product.model';
import { Model } from '../../model/repository.model';
import { CommonModule } from '@angular/common';
import { MODES, SharedState } from '../shared.state.service';

@Component({
  selector: 'app-table',
  imports: [CommonModule],
  standalone: true,
  templateUrl: './table.component.html',
  providers: []
})
export class TableComponent {

  constructor(private model: Model, private state: SharedState) { }
  
  getProduct(key: number): Product | undefined {
    return this.model.getProduct(key);
  }
  getProducts(): Product[] {
    return this.model.getProducts();
  }

  deleteProduct(key?: number) {
    if (key != undefined) {

      this.model.deleteProduct(key);

      // Resetear formulario
      this.state.update(MODES.CREATE);

    }
  }
  editProduct(key?: number) {
    this.state.update(MODES.EDIT, key)
  }
  createProduct() {
    this.state.update(MODES.CREATE);
  }

}
