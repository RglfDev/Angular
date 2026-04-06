import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Model } from '../../repositories/repository.model';
import { Course } from '../../data/course.model';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { SelectTableRowDirective } from '../../directives/select-table-row';
import { Buscador } from '../../directives/buscador';
import { pipe } from 'rxjs';
import { percentCapacityPipe } from '../../pipes/percent-capacity-pipe';
import { InstructorPipe } from '../../pipes/instructor-pipe';

@Component({
  selector: 'app-course-table',
  imports: [CommonModule, FormsModule, SelectTableRowDirective, Buscador, percentCapacityPipe, InstructorPipe],
  templateUrl: './course-table.html',
  styleUrl: './course-table.css',
})
export class CourseTable {

  @Input("model")
  dataModel: Model | undefined;
  buscar:string = "";

  @Output() courseToEdit = new EventEmitter<Course>();
  @Output() courseToDelete = new EventEmitter<number>();

  getCourse(key: number) : Course[] | undefined {
    return this.dataModel?.getCourses();
}

getCourses(): Course[] | undefined {
    return this.dataModel?.getCourses();
}

deleteCourse(key: number) {
    this.dataModel?.deleteCourse(key);
    if (this.selectedCourse?.id === key) {
    this.selectedCourse = null;
    this.courseToDelete.emit(key);
  }
}

onRowSelected(course:Course) {
  console.log('Curso seleccionado:', course);
  this.selectedCourse = course;
  this.courseToEdit.emit(course);
}

selectedCourse: Course | null = null;

showTable: boolean = true;

taxRate: number = 0;

instructorFilter: string = "None";

}
