import { Course } from "../data/course.model";
import { SimpleDataSource } from "../data/datasource.model";

export class Model {
    private dataSource: SimpleDataSource;
    private courses: Course[];
    private locator = (c: Course, id: number) => c.id == id;


    constructor() {
        this.dataSource = new SimpleDataSource;
        this.courses = new Array<Course>();
        this.dataSource.getData().forEach(p=>this.courses.push(p))
    }

    getCourses(): Course[]{
        return this.courses;
    }

    getCourse(id: number): any {
        return this.courses.find(p => this.locator(p,id))!
        
    }

    saveCourse(course: any) {
        if (course.id === 0 || course.id == null) {
            course.id = this.generateId()
            this.courses.push(course)
        } else {
            let index = this.courses.findIndex(p => this.locator(p, course.id!))
            if (index > -1) {
                this.courses.splice(index, 1, course);
            }
        }
        this.courses = [...this.courses];
    }

    private generateId(): number{
        let candidate = 100;
        while (this.getCourse(candidate) != null) {
            candidate++;
        }
        return candidate
    }

    deleteCourse(id: number) {
        let index = this.courses.findIndex(p => this.locator(p, id));
        if (index > -1) {
            this.courses.splice(index, 1);
            this.courses = [...this.courses];
        }
    }

    



}