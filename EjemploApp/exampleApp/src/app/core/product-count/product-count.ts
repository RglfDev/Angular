import { ChangeDetectorRef, Component, KeyValueDiffer, KeyValueDiffers } from '@angular/core';
import { Model } from '../../model/repository.model';
import { Router } from '@angular/router';

@Component({
  selector: 'app-product-count',
  imports: [],
  templateUrl: './product-count.html',
  styleUrl: './product-count.css',
})
export class ProductCount {

  private differ?: KeyValueDiffer<any, any>;
  count: number = 0;
 
  constructor(private model: Model,
    private keyValueDiffers: KeyValueDiffers,
    private changeDetector: ChangeDetectorRef) {
 
  }
 
  ngOnInit() {
    this.differ = this.keyValueDiffers.find(this.model.getProducts()).create();
  }
 
  private updateCount() {
    this.count = this.model.getProducts().length;
  }
 
  ngDoCheck() {
    if (this.differ?.diff(this.model.getProducts()) != null) {
      this.updateCount();
    };
  }
 
}


   


