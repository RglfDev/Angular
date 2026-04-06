import { Component } from '@angular/core';
import { HighlightDirective } from '../../directives/highlight.directive';
import { ShowOnHoverDirective } from '../../directives/show-on-hover.directive';
import { TrainNamePipe } from '../../pipes/train-name.pipe';
import { TrainStatusPipe } from '../../pipes/train-status.pipe';
import { CommonModule, DatePipe } from '@angular/common';
import { Model } from '../../../model/repository.model';
import { Train } from '../../../model/train.model';
import { MODES, SharedStateService } from '../../shared.state.service';

@Component({
  selector: 'app-train-list',
  standalone: true,
  templateUrl: './train-list.component.html',
  styleUrls: ['./train-list.component.css'],
  imports: [HighlightDirective, ShowOnHoverDirective, TrainNamePipe, TrainStatusPipe, DatePipe, CommonModule, TrainStatusPipe],
})
 
export class TrainListComponent {
  
constructor(private model : Model, private state: SharedStateService) {}

  getTrain(id: number) : Train | undefined{
    return this.model.getTrain(id);
  }

  getTrains(): Train[] {
    return this.model.getTrains();
  }

  deleteTrain(id: number){
    this.model.deleteTrain(id);
    this.state.update(MODES.CREATE);

  }
  createTrain(){
    this.state.update(MODES.CREATE);
  }

  editTrain(id?: number){
    this.state.update(MODES.EDIT, id);
    console.log('Editando tren con ID:', id);
  }

}
