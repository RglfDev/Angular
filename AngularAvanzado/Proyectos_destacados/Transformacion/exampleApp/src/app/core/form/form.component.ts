import { Component } from "@angular/core";
import { FormArray, FormControl, FormGroup, FormsModule, NgForm, ReactiveFormsModule, Validators } from "@angular/forms";
import { Message } from "../../messages/message.model";
import { MessageService } from "../../messages/message.service";
import { Product } from "../../model/product.model";
import { Model } from "../../model/repository.model";
import { StateUpdate, MODES, SharedState } from "../shared.state.service";
import { ValidationHelperPipe } from "../validation-helper.pipe";
import { CommonModule } from "@angular/common";
import { ValidationErrorsDirective } from "../validation-errors.directive";
import { FilteredFormArray } from "../filteredFormArray";
import { LimitValidator } from "../../validation/limit";
import { HiLowValidatorDirective } from "../../validation/hilow.directive";
import { UniqueValidator } from "../../validation/unique";
import { ProhibitedValidator } from "../../validation/prohibited";


@Component({
  selector: 'app-form',
  imports: [FormsModule, ReactiveFormsModule,
    ValidationHelperPipe, CommonModule, ValidationErrorsDirective, HiLowValidatorDirective],
  standalone: true,
  providers: [],
  templateUrl: './form.component.html',
})
export class FormComponent {
  product: Product = new Product();
  editing: boolean = false;

  keywordGroup = new FilteredFormArray([
    this.createkeywordFormControl(),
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
    category: new FormControl("", {
      validators: Validators.required,
      asyncValidators: ProhibitedValidator.prohibited()
    }),

    price: new FormControl("", {
      validators: [Validators.required, Validators.pattern("^[0-9\.]+$"),LimitValidator.Limit(300)]
    }),
    details: new FormGroup({
      supplier: new FormControl("", { validators: Validators.required }),
      keywords: this.keywordGroup
    })    
  });


  constructor(private model: Model, private state: SharedState,
    private messageService: MessageService) {
    this.editing = false;
    this.state.changes.subscribe((upd) => this.handleStateChange(upd))
    this.messageService.reportMessage(new Message("Creating New Product"));
  }

  handleStateChange(newState: StateUpdate) {
    this.editing = newState.mode == MODES.EDIT;
    this.keywordGroup.clear();
    if (this.editing && newState.id) {
      const found = this.model.getProduct(newState.id);
      if (found) {
        Object.assign(this.product, found);
        this.messageService.reportMessage(
          new Message(`Editing ${this.product.name}`)
        );
        this.product.details?.keywords?.forEach(() => {
          this.keywordGroup.push(this.createkeywordFormControl());
        })
      } else {
        this.product = new Product();
        this.messageService.reportMessage(
          new Message("Product not found. Creating new one.")
        );
        if (this.keywordGroup.length == 0) {
          this.keywordGroup.push(this.createkeywordFormControl());
        }
      }
    } else {
      this.product = new Product();
      this.editing = false;
      this.messageService.reportMessage(
        new Message("Creating New Product")
      );
    }
    this.productForm.reset(this.product);
  }

  submitForm() {
    if (this.productForm.valid) {
      Object.assign(this.product, this.productForm.value);
      this.model.saveProduct(this.product);
      this.product = new Product();
      this.keywordGroup.clear();
      this.keywordGroup.push(this.createkeywordFormControl());
      this.productForm.reset();
    }
  }

  resetForm() {
    this.keywordGroup.clear();
    this.keywordGroup.push(this.createkeywordFormControl());
    
    this.product = new Product();
    this.editing = false;
    this.productForm.reset();
  }

  createkeywordFormControl(): FormControl {
    return new FormControl("", { validators: Validators.pattern("^[A-Za-z ]+$") });
  }

  addKeywordControl() {
    this.keywordGroup.push(this.createkeywordFormControl());
  }

  removeKeywordControl(index: number) {
    this.keywordGroup.removeAt(index);
  }

}
