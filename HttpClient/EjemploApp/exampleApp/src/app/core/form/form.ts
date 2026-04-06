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

@Component({
  selector: 'app-form',
  imports: [FormsModule, ReactiveFormsModule,
     CommonModule, ValidationHelperPipe,
      ValidationErrorsDirective, HiLowValidatorDirective],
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
})});

  constructor(private model: Model, private state: SharedStateService, private messageService : MessageService){
    this.state.changes.subscribe((upd)=> this.handleStateChange(upd));
    this.messageService.reportMessage(new Message('Creating new product'));
  }

  handleStateChange(newState: StateUpdate) {
  this.editing = newState.mode === MODES.EDIT;
  this.keywordGroup.clear();
 
  if (this.editing && newState.id) {
    const found = this.model.getProduct(newState.id);
    if (found) {
      Object.assign(this.product, found);
      this.messageService.reportMessage(new Message(`Editing ${this.product.name}`));
      this.product.details?.keywords?.forEach(() => {
      this.keywordGroup.push(this.createKeywordFormControl());
      });

      
    } else {
      this.editing = false;
      Object.assign(this.product, new Product());
 
      this.messageService.reportMessage(new Message('Product not found. Creating new one'));
 
    }
 
  }
  else {
    this.product = new Product();
    this.messageService.reportMessage(new Message("Creating a new product"));
    this.productForm.reset();
  }
 
  this.productForm.reset(this.product);
 
}


  submitForm(){
    if (this.productForm.valid) {
      Object.assign(this.product, this.productForm.value);
      this.model.saveProduct(this.product);
      this.product = new Product();
      this.keywordGroup.clear();
      this.keywordGroup.push(this.createKeywordFormControl());
      this.productForm.reset();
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




