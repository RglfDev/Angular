import { Attribute, Directive, ElementRef, EventEmitter, HostBinding, HostListener, Input, Output, SimpleChange } from '@angular/core';
import { Product } from '../data/product.model';

@Directive({
  selector: '[pa-attr]', //Selector que lo maneja
  standalone: true
})
export class PaAttrDirective {


  constructor( private element:ElementRef) {
    this.element.nativeElement.addEventListener("click", () => {
      if (this.product !=null){
        this.click.emit(this.product.category)
      }
    })
  }

   @Input("pa-product")
   product:Product = new Product();

    @Input("pa-attr")
    @HostBinding('class')
    bgClass:string | null = null;

    @Output("pa-category")
    click = new EventEmitter<string>();

    ngOnInit() {
      this.element.nativeElement.classList.add(this.bgClass || 'bg-primary');
    }

    @HostListener('click')
    triggerCustomEvent() {
      if (this.product != null) {
        this.click.emit(this.product.category);
      }
    }

    // ngOnChanges(changes: { [property: string]: SimpleChange }) {
    //   let change = changes['bgClass'];
    //   let classList = this.element.nativeElement.classList;
    //   if (!change.isFirstChange() && change.previousValue) {
    //     classList.remove(change.previousValue);
    //   }
    //   if(change.currentValue){
    //     classList.add(change.currentValue );
    //   }
    // }



    // ngOnChanges(changes: SimpleChange) {
    //   const className = this.bgClass || 'bg-success';

    //   this.element.nativeElement.classList.add(className, "fw-bold");
    // }
  

}
