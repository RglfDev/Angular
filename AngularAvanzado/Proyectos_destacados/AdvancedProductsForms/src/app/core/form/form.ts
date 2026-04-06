import { Component } from '@angular/core';
import { Message } from '../../messages/message.model';
import { Model } from '../../model/repository.model';
import { MODES, SharedStateService, StateUpdate } from '../shared.state.service';
import { Course } from '../../model/course.model';
import { FormsModule, NgForm } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { MessageService } from '../../messages/messages';

@Component({
  selector: 'app-form',
  imports: [FormsModule,CommonModule],
  templateUrl: './form.html',
  styleUrl: './form.css',
})
export class FormComponent {

  editing:boolean = false;
  product: Course = new Course();

  constructor(private model: Model, private state: SharedStateService, private messageService : MessageService){
    this.state.changes.subscribe((upd)=> this.handleStateChange(upd));
    this.messageService.reportMessage(new Message('Creating new product'));
  }

  handleStateChange(newState: StateUpdate) {
    this.editing = newState.mode === MODES.EDIT;
    if (this.editing && newState.id) {
      const found = this.model.getCourse(newState.id);
      if (found) {
        Object.assign(this.product, found);
        this.messageService.reportMessage(
          new Message(`Editing product with ID: ${this.product.title}`),
        );
      } else {
        this.product = new Course();
        this.editing = false;
        this.messageService.reportMessage(
          new Message(`Product with ID ${newState.id} not found. Creating new product.`),
        );
      }
      Object.assign(this.product, this.model.getCourse(newState.id) ?? new Course());
      this.messageService.reportMessage(
        new Message(`Editing product with ID: ${this.product.title}`),
      );
    } else {
      this.product = new Course();
      this.messageService.reportMessage(new Message('Creating new product'));
    }
  }

  submitForm(form:NgForm){
    if(form.valid){
      this.model.saveCourse(this.product);
      this.product = new Course();
      form.resetForm();
      this.messageService.reportMessage(new Message('Product saved successfully'));
    } else {
      console.log('Form is invalid. Please correct the errors.');
      this.messageService.reportMessage(new Message('Form is invalid. Please correct the errors.', true));
    }
  }

}
