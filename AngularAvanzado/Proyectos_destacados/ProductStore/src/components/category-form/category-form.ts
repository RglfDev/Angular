import { Component, Input } from '@angular/core';
import { Product } from '../../model/product.model';
import { Model } from '../../model/repository.model';
import { ActivatedRoute, Router } from '@angular/router';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { RepositoryCategory } from '../../model/repository-category';
import { Category } from '../../model/category.model';

@Component({
  selector: 'app-category-form',
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './category-form.html',
  styleUrl: './category-form.css',
})
export class CategoryForm {

  editing: boolean = false;
  currentId: number | null = null;
  categoryForm: FormGroup;

  @Input() set categoryData(value: Category | null) {
    if (value) {
      this.editing = true;
      this.currentId = value.id;
      this.categoryForm.patchValue({ name: value.name });
    } else {
      this.resetForm(); // Si llega null, limpiamos para crear nueva
    }
  }

  constructor(private fb: FormBuilder, private catModel: RepositoryCategory) {
    this.categoryForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(3)]]
    });
  }

  save() {
  if (this.categoryForm.valid) {
    const categoryToSave: Category = { 
      id: this.currentId ?? 0, 
      name: this.categoryForm.value.name 
    };

    this.catModel.saveCategory(categoryToSave);
    this.resetForm();
  }
}

  resetForm() {
    this.editing = false;
    this.currentId = null;
    this.categoryForm.reset();
  }
}


