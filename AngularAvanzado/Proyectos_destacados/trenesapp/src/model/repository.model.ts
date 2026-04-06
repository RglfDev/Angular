import { Injectable } from "@angular/core";
import { RestDataSource } from "../rest.datasource";
import { Train } from "./train.model";

@Injectable({
  providedIn: 'root'
})
export class Model {
  private trains: Train[] = new Array<Train>();
  private locator = (p: Train, id: number) => p.id == id;
 
  constructor(private dataSource: RestDataSource) {
    this.trains = new Array<Train>();
    this.dataSource.getData().subscribe(data => this.trains = data);
  }
 
  getTrains(): Train[] {
    return this.trains;
  }
 
  getTrain(id: number): Train | undefined {
    return this.trains.find(p => this.locator(p, id));
  }
  
  saveTrain(train: any) {
    if (train.id == 0 || train.id == null) {
      this.dataSource.saveTrain(train).subscribe(p => this.trains.push(p));
    } else {
      this.dataSource.updateTrain(train).subscribe(p => {
        let index = this.trains.findIndex(item => this.locator(item, p.id ?? 0));
        this.trains.splice(index, 1, p);
      });
    }
  }
 
  deleteTrain(id: number) {
    this.dataSource.deleteTrain(id).subscribe(() => {
      
    let index = this.trains.findIndex(p => this.locator(p, id));
    if (index > -1) {
      this.trains.splice(index, 1);
    }
  })
}
 
}