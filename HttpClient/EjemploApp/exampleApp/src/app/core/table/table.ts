import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { MODES, SharedStateService } from '../shared.state.service';
import { Model } from '../../model/repository.model';
import { Product } from '../../model/product.model';

@Component({
  selector: 'app-table',
  imports: [CommonModule],
  templateUrl: './table.html',
  styleUrl: './table.css',
})
export class TableComponent {
  constructor(private model : Model, private state: SharedStateService) {}

  getProduct(id: number) : Product | undefined{
    return this.model.getProduct(id);
  }

  getProducts(): Product[] {
    return this.model.getProducts();
  }

  deleteProduct(id: number){
    this.model.deleteProduct(id);
    this.state.update(MODES.CREATE);

  }
  createProduct(){
    this.state.update(MODES.CREATE);
  }

  editProduct(id?: number){
    this.state.update(MODES.EDIT, id);
  }

}
