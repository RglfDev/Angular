import { Directive, Input, KeyValueDiffer, KeyValueDiffers, SimpleChange } from '@angular/core';
import { DiscountService } from '../services/discount.service';
import { KeyValue } from '@angular/common';

@Directive({
  selector: '[appDiscountAmountDirective]',
})
export class DiscountAmountDirective {
  private differ?: KeyValueDiffer<any, any>;

  constructor(private discount:DiscountService, private keyValueDiffers: KeyValueDiffers) { }

  @Input("appDiscountAmount")
  originalPrice?: number;

  discountAmount?:number;

  ngOnInit(){
    this.differ = this.keyValueDiffers.find(this.discount).create();
  }

  ngOnChanges(changes: {[property:string]: SimpleChange}){
    if(this.differ?.diff(this.discount) != null){
      this.updateValue();
    }
  }

  updateValue(){
    this.discountAmount = this.discount.applyDiscount(this.originalPrice ?? 0);
  }
}
