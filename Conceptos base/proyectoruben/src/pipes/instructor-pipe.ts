import { Pipe, PipeTransform } from '@angular/core';
import { Course } from '../data/course.model';

@Pipe({
  name: 'instructorPipe',
})
export class InstructorPipe implements PipeTransform {

  transform(courses: Course[] | undefined, instructorName: string | undefined): Course[] {
    if(!courses) return [];
    if(instructorName === "None" || instructorName === undefined) return courses;

    return courses.filter(p=> p.instructorName === instructorName);
  }

}
