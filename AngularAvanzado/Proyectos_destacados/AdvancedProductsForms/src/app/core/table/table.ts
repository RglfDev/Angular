import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { Model } from '../../model/repository.model';
import { MODES, SharedStateService } from '../shared.state.service';
import { Course } from '../../model/course.model';

@Component({
  selector: 'app-table',
  imports: [CommonModule],
  templateUrl: './table.html',
  styleUrl: './table.css',
})
export class TableComponent {

  constructor(private model : Model, private state: SharedStateService) {}

  getCourse(id: number) : Course | undefined{
    return this.model.getCourse(id);
  }

  getCourses(): Course[] {
    return this.model.getCourses();
  }

  deleteCourse(id: number){
    this.model.deleteCourse(id);
    this.state.update(MODES.CREATE);

  }
  createCourse(){
    this.state.update(MODES.CREATE);
  }

  editCourse(id?: number){
    this.state.update(MODES.EDIT, id);
  }

}


