import { Injectable } from "@angular/core";
import { StaticDataSource } from "./static.datasource";
import { Course } from "./course.model";

//Modelo de repositorio, donde se han añadido los metodos para guardar un nuevo curso,
//  eliminar un curso y generar un nuevo id para el curso a crear. Este se puede inyectar en toda la app.
@Injectable({
  providedIn: 'root'
})
export class Model {
  //Variable para almacenar los cursos, y un localizador para encontrar un curso por su id.
  private courses: Course[];
  private locator = (p: Course, id: number) => p.id == id;
 
  //En el constructor se inyecta el datasource, y se cargan los cursos en la variable courses.
  constructor(private dataSource: StaticDataSource) {
    this.courses = new Array<Course>();
    this.dataSource.getData().forEach(p => this.courses.push(p));
  }
 
  //Metodos para obtener los cursos, obtener un curso por su id, guardar un curso, eliminar un curso y generar un nuevo id.
  getCourses(): Course[] {
    return this.courses;
  }
 
  getCourse(id: number): Course | undefined {
    return this.courses.find(p => this.locator(p, id));
  }
  saveCourse(course: any) {
    if (course.id == 0 || course.id == null) {
      course.id = this.generateID();
      this.courses.push(course);
    } else {
      let index = this.courses
        .findIndex(p => this.locator(p, course.id));
      this.courses.splice(index, 1, course);
    }
  }
 
  deleteCourse(id: number) {
    let index = this.courses.findIndex(p => this.locator(p, id));
    if (index > -1) {
      this.courses.splice(index, 1);
    }
  }
 
  //Metodo para generar un nuevo id, buscando el primer numero a partir de 100 que no este asignado a ningun curso.
  private generateID(): number {
    let candidate = 100;
    while (this.getCourse(candidate) != null) {
      candidate++;
    }
    return candidate;
  }
}