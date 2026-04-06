import { CommonModule, registerLocaleData } from '@angular/common';
import { Component, Input, LOCALE_ID } from '@angular/core';
import { Model } from '../../repository/repositorymodel';
import { Product } from '../../data/product.model';
import { PaIteratorDirective } from '../../directives/iterator-directive';
import { AddTaxPipe } from '../../Pipes/add-tax-pipe';
import { FormsModule } from '@angular/forms';
import { CategoryFilterPipe } from '../../Pipes/category-filter-pipe';
import localEs from '@angular/common/locales/es';
import { Subject } from 'rxjs';

registerLocaleData(localEs, 'es')

@Component({
  selector: 'app-product-table',
  imports: [PaIteratorDirective, CommonModule, AddTaxPipe,FormsModule, CategoryFilterPipe],
  providers: [{provide: LOCALE_ID, useValue: 'es'}],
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

taxRate: number = 0;
categoryFilter : string | undefined;

dateObject: Date = new Date(2020,1,20);
dateString: string = "2020-02-20t00:00:00.000Z";
dateNumber : number = 1582156800000;

itemCount: number = 3;
numbers : Subject<number> = new Subject<number>();

ngOnInit(){
  let counter = 10;
  setInterval(() => {
    this.numbers.next(counter + 10);
    counter += 10;
  }, 2000);

  
}

}

