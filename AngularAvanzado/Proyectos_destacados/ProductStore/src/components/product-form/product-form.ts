import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Product } from '../../model/product.model';
import { Model } from '../../model/repository.model';
import { ActivatedRoute, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-product-form',
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './product-form.html',
  styleUrl: './product-form.css',
})
export class ProductForm {
  editing: boolean = false;
  productForm: FormGroup;
  productId?: number;
  product?: Product;

  constructor(
    public model: Model,
    private router: Router,
    private activeRouter: ActivatedRoute,
    private fb: FormBuilder,
  ) {
    this.productForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(3)]],
      categoryId: ['', Validators.required],
      description: ['', [Validators.required, Validators.minLength(5)]],
      price: [0, [Validators.required, Validators.min(0)]],
      stock: [0, [Validators.required, Validators.min(0)]],
    });
    //
    this.activeRouter.params.subscribe((params) => {
      const idParam = Number(params['id']);
      if (idParam) {
        this.productId = idParam;
        this.editing = true;
        this.product = this.model.getProduct(idParam); // método simple sin Observable
        if (!this.product) {
          this.router.navigate(['/products']);
        } else {
          this.productForm.patchValue(this.product);
        }
      }
    });
  }

  getCategoryName(categoryId: number): string {
    return this.model.getCategoryName(categoryId);
  }
  backToProducts() {
    this.router.navigate(['/products']);
  }

  submitForm() {
    if (this.productForm.valid) {
      if (this.product?.id) {
        const updateProduct = { ...this.product, ...this.productForm.value };
        this.model.saveProduct(updateProduct);
      } else {
        this.model.saveProduct(this.productForm.value);
      }
      this.router.navigate(['/products']);
      this.productForm.reset();
    }
  }
}
