import { CommonModule } from '@angular/common';
import { Component, ComponentRef, ViewChild } from '@angular/core';
import { Model } from '../../repositories/repository.model';
import { CourseForm } from '../course-form/course-form';
import { CourseTable } from '../course-table/course-table';
import { FormsModule } from '@angular/forms';
import { ToggleView } from '../toggle-view/toggle-view';
import { Course } from '../../data/course.model';

@Component({
  selector: 'app-course',
  imports: [CommonModule,CourseForm, CourseTable, FormsModule, ToggleView],
  templateUrl: './course.html',
  styleUrl: './course.css',
})
export class CourseComponent {

  @ViewChild(CourseTable) tableComponent: CourseTable | undefined;
  model: Model = new Model();
  selectedCourse: Course | null = null;
  newCourse: Course = new Course();
  

@ViewChild(CourseForm) formComponent: CourseForm | undefined;

getCourse(key: number): Course {
    return this.model.getCourse(key)
  }
 
  getCourses(): Course[] {
    return this.model.getCourses();
  }
 
  addCourse(p: Course) {
    this.model.saveCourse(p)
    if (this.tableComponent && this.tableComponent.selectedCourse?.id === p.id) {
    this.tableComponent.selectedCourse = p;
  }
  }
 
  deleteCourse(key: number) {
  this.model.deleteCourse(key);

  if (this.formComponent) {
    if (this.formComponent.newCourse.id === key || !this.formComponent.newCourse.id) {
       this.formComponent.resetForm();
    }
  }

  if (this.tableComponent) {
    if (this.tableComponent.selectedCourse?.id === key) {
      this.tableComponent.selectedCourse = null;
    }
  }
}

  handleTableSelection(course: Course) {
  if (this.formComponent) {
    this.formComponent.newCourse = { ...course };
    
    this.formComponent.formSubmitted = false;
  }
}

  showTable: boolean = false;
}

