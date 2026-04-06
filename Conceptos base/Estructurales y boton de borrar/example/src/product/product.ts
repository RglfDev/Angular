import { ApplicationRef, Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Product } from '../data/product.model';
import { FormsModule, NgForm, NgModel, ValidationErrors } from '@angular/forms';
import { Model } from '../repository/repositorymodel';
import { PaAttrDirective } from '../directives/attr.directive';
import { PaModel } from '../directives/twoway.directive';
import { PaStructureDirective } from '../directives/structure.directive';
import { PaIteratorDirective } from '../directives/iterator-directive';
 
@Component({
  selector: 'app-product',
  imports: [CommonModule, FormsModule, PaAttrDirective,PaModel, PaStructureDirective, PaIteratorDirective],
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
 
  getMessages(errs: ValidationErrors | null, name: string): string[] {
    let messages: string[] = [];
    for (let errorName in errs) {
      switch (errorName) {
        case "required":
          messages.push(`You must enter a ${name}`);
          break;
        case "minlength":
          messages.push(`A ${name} must be at least ${errs['minlength'].requiredLength} characters`);
          break;
        case "pattern":
          messages.push(`The ${name} contains ilegal characters`);
          break;
      }
    }
 
    return messages;
  }

  getFormValidationMessages(form: NgForm,): string[] {
    let messages: string[] = [];
    Object.keys(form.controls).forEach(key => {
      this.getMessages(form.controls[key].errors, key).forEach(m => messages.push(m));
    })
      return messages;
  }
 
  getValidationMessages(state: NgModel, thingName?: string) {
    let thing: string = state.path?.[0] ?? thingName;
    return this.getMessages(state.errors, thing);
  }
 
  formSubmitted: boolean = false;
 
  submitForm(form: NgForm) {
    this.formSubmitted = true;
    if (form.valid) {
      this.addProduct(this.newProduct);
      this.newProduct = new Product();
      form.resetForm();
      this.formSubmitted = false
    }
  }


  deleteProduct(key: number){
    this.model.deleteProduct(key);
  }


  //Para los templates y Directivas estructurales:
  showTable: boolean = false;
  
}
 
