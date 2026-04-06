import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { MODES, SharedStateService } from '../shared.state.service';
import { Model } from '../../model/repository.model';
import { Product } from '../../model/product.model';
import { ActivatedRoute, RouterModule } from '@angular/router';

@Component({
  selector: 'app-table',
  imports: [CommonModule, RouterModule],
  templateUrl: './table.html',
  styleUrl: './table.css',
})
export class TableComponent {

  category: string | null = null;

  constructor(public model : Model, activeRoute: ActivatedRoute) {
    activeRoute.params.subscribe(params => {
      this.category = params['category'] || null;
    });
  }

  getProduct(id: number) : Product | undefined{
    return this.model.getProduct(id);
  }

  getProducts(): Product[] {
    return this.model.getProducts().filter(p => this.category == null || p.category == this.category);
  }

  get Categorias(): string[] {
    return (this.model.getProducts().map(p => p.category)
    .filter((c, index, array) => c != null && array.indexOf(c) == index)) as string[];
  }

  deleteProduct(id: number){
    this.model.deleteProduct(id);
    // this.state.update(MODES.CREATE);

  }
  createProduct(){
    // this.state.update(MODES.CREATE);
  }

  editProduct(id?: number){
    // this.state.update(MODES.EDIT, id);
  }

}
