import { Component } from '@angular/core';
import { FormArray, FormControl, FormGroup, FormsModule, NgForm, ReactiveFormsModule, Validators } from '@angular/forms';
import { Product } from '../../model/product.model';
import { Model } from '../../model/repository.model';
import { MODES, SharedStateService, StateUpdate } from '../shared-state.service';
import { MessageService } from '../../messages/message.service';
import { Message } from '../../messages/message.model';
import { ValidationHelperPipe } from '../validation-helper.pipe';
import { CommonModule } from '@angular/common';
import { ValidationErrorsDirective } from '../validation-errors.directive';
import { FilteredFormArray } from '../filteredFromArray';
import { LimitValidator } from '../../validation/limit';
import { HiLowValidatorDirective } from '../../validation/hillow.directive';
import { UniqueValidator } from '../../validation/unique';

@Component({
  selector: 'app-form',
  imports: [FormsModule, ReactiveFormsModule,
    ValidationHelperPipe, CommonModule, ValidationErrorsDirective, HiLowValidatorDirective],
  standalone: true,
  templateUrl: './form.component.html',
  styleUrl: './form.component.css'
})
export class FormComponent {
  product: Product = new Product();
  editing: boolean = false;

  keywordGroup = new FilteredFormArray([
    this.createKeywordFormControl(),
  ], {
    validators: UniqueValidator.unique()
  })


  productForm: FormGroup = new FormGroup({
    name: new FormControl("", {
      validators: [
        Validators.required,
        Validators.minLength(3),
        Validators.pattern("^[A-Za-z ]+$")
      ],
      updateOn: "change"
    }),
    category: new FormControl("", { validators: Validators.required }),
    price: new FormControl("", {
      validators: [Validators.required, Validators.pattern("^[0-9\.]+$"), LimitValidator.Limit(300)]
    }),
    details: new FormGroup({
      supplier: new FormControl("", { validators: Validators.required }),
      keywords: this.keywordGroup
      /*keywords: new FormControl("", { validators: Validators.required })*/
    })    
  });


  constructor(private model: Model, private state: SharedStateService,
    private messageService: MessageService) {
    this.state.changes.subscribe((upd) => this.handleStateChange(upd));
    this.messageService.reportMessage(new Message("Creating new Product"));
  }


  handleStateChange(newState: StateUpdate) {
    this.editing = newState.mode == MODES.EDIT;
    this.keywordGroup.clear();
    if (this.editing && newState.id) {
      Object.assign(this.product, this.model.getProduct(newState.id) ?? new Product());
      this.messageService.reportMessage(new Message(`Editing ${this.product.name}`));
      this.product.details?.keywords?.forEach(() => {
        this.keywordGroup.push(this.createKeywordFormControl());
      })
    }
    else {
      this.product = new Product();
      this.messageService.reportMessage(new Message("Creating new product"));
    }
    if (this.keywordGroup.length == 0) {
      this.keywordGroup.push(this.createKeywordFormControl());
    }
    this.productForm.reset(this.product);
  }

  submitForm() {
    if (this.productForm.valid) {
      Object.assign(this.product, this.productForm.value);
      this.model.saveProduct(this.product);
      this.product = new Product()
      this.keywordGroup.clear();
      this.keywordGroup.push(this.createKeywordFormControl());
      this.productForm.reset();
    }
  }

  resetForm() {
    this.keywordGroup.clear();
    this.keywordGroup.push(this.createKeywordFormControl());
    this.editing = true;
    this.product = new Product();
    this.productForm.reset();
  }

  addKeywordControl() {
    this.keywordGroup.push(this.createKeywordFormControl());
  }

  removeKeywordControl(index: number) {
    this.keywordGroup.removeAt(index);
  }


  createKeywordFormControl(): FormControl {
    return new FormControl("", { validators: Validators.pattern("^[A-Za-z ]+$") });
  }


}
