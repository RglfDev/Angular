import { Injectable } from "@angular/core";
import { Course } from "./course.model";

//Fichero inyectable en cualquier parte de la app que contiene datos de inicio de cursos ya creados, y que los devuelve para que 
//puedan ser usados y mostrados
@Injectable({
  providedIn:'root'
})
export class StaticDataSource {
private data: Course[];
 
constructor() {
        this.data = new Array<Course>(
            new Course(1, "Angular", 50, "Pedro Ramirez",100,"Curso para dar Angular"),
            new Course(2, "JavaScript", 48, "Maria Lopez",50, "Curso de JavaScript"),
            new Course(3, "React", 19, "John Doe",25, "Curso de React"),
            new Course(4, "MVC", 34, "Alice Smith",25, "Curso de MVC"),
            new Course(5, "Csharp", 16, "Antonio Lopez",75, "Curso de Csharp"),);
}
 
getData(): Course[] {
return this.data;
}
}