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
import { DiscountService } from '../../services/discount.service';
import { DiscountPipe } from '../../Pipes/discount-pipe';
import { DiscountEditorComponent } from '../discount-editor.component/discount-editor.component';
import { DiscountDisplayComponent } from '../discount-display.component/discount-display.component';

registerLocaleData(localEs, 'es')

@Component({
  selector: 'app-product-table',
  imports: [PaIteratorDirective, CommonModule, AddTaxPipe,FormsModule, CategoryFilterPipe,
     DiscountDisplayComponent, DiscountEditorComponent, DiscountService, DiscountPipe],
  providers: [{provide: LOCALE_ID, useValue: 'es'}],
  templateUrl: './product-table.html',
  styleUrl: './product-table.css',
})
export class ProductTableComponent {
  

    // discounter:DiscountService=new DiscountService();
  @Input("model")
  dataModel: Model|undefined;
  getProduct(key:number):Product|undefined{
    return this.dataModel?.getProduct(key);
  }
 
  getProducts():Product[]|undefined{
    return this.dataModel?.getProducts();
  }
 
  deleteProduct(key:number){
    this.dataModel?.deleteProduct(key);
  }
//showTable:boolean=true;
  taxRate:number=0;
  categoryFilter:string|undefined;
  itemCount:number=3
 
  dateObject:Date=new Date(2020,1,20);
  dateString:string="2020-02-20T00:00:00.000Z";
  dateNumber:number=1582156800000;
  //libreria rxjs para trabajar con peticiones asincronas, como por ejemplo para obtener
  // los productos de una API, en este caso no se utiliza pero se deja como ejemplo de uso
  //voy a emitir numeros mediante next y los voy a suscribir para mostrar el valor en consola
  //me voy a suscribir a este subject
  numbers: Subject<number> = new Subject<number>();
  ngOnInit(){
    let counter=10;
    setInterval(()=>{
      this.numbers.next(counter+=10);
    },4000)
  }
}
