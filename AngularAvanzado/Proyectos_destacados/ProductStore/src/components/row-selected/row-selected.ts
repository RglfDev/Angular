import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Product } from '../../model/product.model';
import { CommonModule } from '@angular/common';
import { Model } from '../../model/repository.model';

@Component({
  selector: 'app-row-selected',
  imports: [CommonModule],
  templateUrl: './row-selected.html',
  styleUrl: './row-selected.css',
})
export class RowSelectedComponent {
  constructor(public model: Model) {}

  @Input() product: Product | null = null;
  @Output() close = new EventEmitter<void>();

  onClose() {
    this.close.emit();
  }

  getCategoryName(categoryId: number): string {
    return this.model.getCategoryName(categoryId);
  }
}
