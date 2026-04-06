import { Component } from '@angular/core';
import { MODES, SharedStateService, StateUpdate } from '../shared.state.service';
import { Model } from '../../model/repository.model';
import { MessageService } from '../../messages/message';
import { Product } from '../../model/product.model';
import { Message } from '../../messages/message.model';
import { FormArray, FormControl, FormGroup, FormsModule, NgForm, ReactiveFormsModule, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { ValidationHelperPipe } from '../validation-helper-pipe';
import { ValidationErrorsDirective } from '../validation-errors.directive';
import { LimitValidator } from '../../validation/limit';
import { HiLowValidator, HiLowValidatorDirective } from '../../validation/hilow';
import { UniqueValidator } from '../../validation/unique';
import { ProhibitedValidator } from '../../validation/prohibited';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';

@Component({
  selector: 'app-form',
  imports: [FormsModule, ReactiveFormsModule,
     CommonModule, ValidationHelperPipe,
      ValidationErrorsDirective, HiLowValidatorDirective, RouterModule],
  templateUrl: './form.html',
  styleUrl: './form.css',
})
export class FormComponent
 {

  editing:boolean = false;
  product: Product = new Product();

  keywordGroup = new FormArray([
    this.createKeywordFormControl(),
  
  ], {validators : UniqueValidator.unique()});

    productForm: FormGroup = new FormGroup({
      name: new FormControl("", {
      validators: [
        Validators.required,
         Validators.minLength(3),
          Validators.pattern(/^[a-zA-Z0-9 ]+$/)],
           updateOn: 'change'
    }), 
    category: new FormControl("",{
      validators: [
        Validators.required,
          Validators.pattern(/^[a-zA-Z0-9 ]+$/)],
            asyncValidators: ProhibitedValidator.prohibited(),
           updateOn: 'change'
    }), 
    price: new FormControl("",{
      validators: [
        Validators.required,
          Validators.pattern("^[0-9\.]+$"),
            LimitValidator.Limit(300)],
            updateOn: 'change'
    }), 
    details: new FormGroup({
        supplier: new FormControl("",{
          validators: Validators.required,
    }), keywords: this.keywordGroup
  })
});


constructor(public model: Model, activeRoute: ActivatedRoute, public router : Router){

activeRoute.params.subscribe(params => {
  if(params["id"]){
    this.editing = true;
    let id = Number(params["id"]);
    this.model.getProductObservable(id).subscribe(product => {
      Object.assign(this.product, product || new Product());
      this.productForm.patchValue(this.product);
    });
  }else if(params["mode"] === 'create'){
    this.editing = false;
  }
})

}

//   constructor(public model: Model, private activeRoute: ActivatedRoute, private router : Router){
    
//     activeRoute.paramMap.subscribe(params => {
      
//     //Obtengo el id si existe
//     const idParam = params.get('id');
//     if (idParam) {
//       this.editing = true;
//       const id = Number(idParam);
      
//       this.model.getProductObservable(id).subscribe(product => {
//         if (product) {
//           this.product = {...product};
//           this.productForm.patchValue(this.product);
//           this.keywordGroup.clear();
//             if (product.details?.keywords && product.details.keywords.length > 0) {
//               product.details.keywords.forEach(keyword => {
//                 this.keywordGroup.push(new FormControl(keyword, { validators: [Validators.required, Validators.minLength(3), Validators.pattern(/^[a-zA-Z]+$/)], updateOn: 'change' }));
//               });
//             } else {
//               this.keywordGroup.push(this.createKeywordFormControl());
//             }
//         }else{
//           this.product = new Product();
//           this.productForm.reset();
//         }

//         this.activeRoute.queryParamMap.subscribe(queryParams=>{
//           const name = queryParams.get('name');
//           const category = queryParams.get('category');
//           const price = queryParams.get('price');

//           if(name) this.productForm.controls['name'].setValue(name);
//           if(category) this.productForm.controls['category'].setValue(category);
//           if(price) this.productForm.controls['price'].setValue(price);
//         })
//       });
//     }
//   })
// }

  submitForm(){
    if (this.productForm.valid) {
      Object.assign(this.product, this.productForm.value);
      this.model.saveProduct(this.product);
      this.product = new Product();
      this.router.navigateByUrl("/");
    }
  }

  resetForm(){
    this.keywordGroup.clear();
    this.keywordGroup.push(this.createKeywordFormControl());
    this.editing = true;
    this.product = new Product();
    this.productForm.reset();
  }


  createKeywordFormControl (): FormControl {
    return new FormControl("",{
          validators: Validators.required});
  }

  addKeywordControl(){
    this.keywordGroup.push(this.createKeywordFormControl());
  }

  removeKeywordControl(index: number){
    this.keywordGroup.removeAt(index);
  }


}




