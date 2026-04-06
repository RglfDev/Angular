export class Course {
    constructor(
        public id: number=0,
        public title: string='',
        public seatCapacity: number=0,
        public instructorName: string='',
        public description: string='',
        public percentageOccupancy: number = 0
    ) { }
    
    
}