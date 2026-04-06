import { Component, EventEmitter, Output } from '@angular/core';
import { Course } from '../../data/course.model';
import { Model } from '../../repositories/repository.model';
import { FormsModule, NgForm, NgModel, ValidationErrors } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-course-form',
  imports: [CommonModule, FormsModule],
  templateUrl: './course-form.html',
  styleUrl: './course-form.css',
})
export class CourseForm {

  newCourse: Course = new Course();
  taxRate:number = 0;

@Output("paNewCourse")
  newCourseEvent = new EventEmitter<Course>();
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
          case "min":
          messages.push(`The ${name} must be greater than ${errs['min'].min}`);
          break;
        case "maxlength":
          messages.push(`A ${name} must be at most ${errs['maxlength'].requiredLength} characters`);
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
      this.newCourseEvent.emit({...this.newCourse});
      this.newCourse = new Course();
      form.resetForm();
      this.formSubmitted = false
    }
  }

  resetForm(){
    this.newCourse = new Course();
    this.formSubmitted = false;
  }

}
