import { Course } from "./course.model";

export class SimpleDataSource {
    private data: Course[];

    constructor() {
        this.data = new Array<Course>(
            new Course(1, "Angular", 20, "Ruben", "Curso de Angular desde cero", 0),
            new Course(2, "TypeScript", 32, "Ana", "Curso de TypeScript avanzado", 0),
            new Course(3, "C#", 45, "Luis", "Curso de C# para principiantes", 0),
            new Course(4, "JavaScript", 100, "Maria", "Curso de JavaScript intermedio", 0),
        );
    }

    getData(): Course[]{
        return this.data
    }
}