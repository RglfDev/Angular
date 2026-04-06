//Modelo de curso, donde he añadido dos atributos o propiedades mas para almacenar el tanto por ciento
//de ocupacion y una descripcion del curso que se puede crear a la hora de crear un nuevo curso.
export class Course{
    constructor(
        public id?:number,
        public title?:string,
        public seatCapacity?:number,
        public instructorName?:string,
        public percentageOccupancy?:number,
        public description?: string
    ){}
}