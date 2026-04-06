import { Injectable } from "@angular/core";
import { Course } from "./course.model";

@Injectable({
  providedIn:'root'
})
export class StaticDataSource {
private data: Course[];
 
constructor() {
        this.data = new Array<Course>(
            new Course(1, "Angular", 50, "Pedro Ramirez"),
            new Course(2, "JavaScript", 48, "Maria Lopez"),
            new Course(3, "React", 19, "John Doe"),
            new Course(4, "MVC", 34, "Alice Smith"),
            new Course(5, "Csharp", 16, "Antonio Lopez"));
}
 
getData(): Course[] {
return this.data;
}
}