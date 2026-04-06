import { Component } from '@angular/core';
import {
  AbstractControl,
  FormArray,
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  ValidationErrors,
  Validators,
} from '@angular/forms';
import { BandModel } from '../../model/band-repository';
import { ActivatedRoute, Router } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-band-form',
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './band-form.html',
  styleUrl: './band-form.css',
})
export class BandForm {
  editing: boolean = false;
  bandForm: FormGroup;
  productId?: number;
  band?: Band;

  constructor(
    public model: BandModel,
    private router: Router,
    private activeRouter: ActivatedRoute,
    private fb: FormBuilder,
  ) {
    this.bandForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(3)]],
      originCountry: ['', Validators.required],
      yearFormed: ['', [Validators.required, this.yearNotFutureValidator]],
      genres: this.fb.array([this.createGenre()]),
    });

    this.activeRouter.params.subscribe((params) => {
      const idParam = Number(params['id']);
      if (idParam) {
        this.productId = idParam;
        this.editing = true;
        this.band = this.model.getBand(idParam);
        if (!this.band) {
          this.router.navigate(['/bands']);
        } else {
          this.rellenarFormulario(this.band);
        }
      }
    });
  }

  get genres(): FormArray {
    return this.bandForm.get('genres') as FormArray;
  }

  get canAddGenre(): boolean {
    const ultimo = this.genres.controls[this.genres.length - 1];
    return ultimo.valid;
  }

  private createGenre(valor: string = ''): AbstractControl {
    return this.fb.control(valor, [Validators.required, Validators.minLength(2)]);
  }

  private rellenarFormulario(band: Band): void {
    this.genres.clear();
    if (band.genres && band.genres?.length > 0) {
      band.genres?.forEach((s: string) => {
        this.genres.push(this.createGenre(s));
      });
    } else {
      this.genres.push(this.createGenre());
    }

    this.bandForm.patchValue({
      name: band.name,
      originCountry: band.originCountry,
      yearFormed: band.yearFormed ? new Date(band.yearFormed).toISOString().substring(0, 7) : ''
    });
  }

  addGenre(): void {
    if (!this.canAddGenre) return;
    this.genres.push(this.createGenre());
  }

  deleteGenre(index: number): void {
    if (this.genres.length > 1) {
      this.genres.removeAt(index);
    }
  }

  backToBands() {
    this.router.navigate(['/bands']);
  }

  submitForm(): void {
    if (this.bandForm.valid) {
      if (this.band?.id) {
        const updatedBand = { ...this.band, ...this.bandForm.value };
        this.model.saveBand(updatedBand);
      } else {
        this.model.saveBand(this.bandForm.value);
      }
      this.router.navigate(['/bands']);
      this.bandForm.reset();
    } else {
      this.bandForm.markAllAsTouched();
    }
  }

   yearNotFutureValidator(control: AbstractControl): ValidationErrors | null {
  if (!control.value) return null;
  const yearEntered = new Date(control.value).getFullYear();
  const currentYear = new Date().getFullYear();
  return yearEntered > currentYear ? { futureYear: true } : null;
}
}
