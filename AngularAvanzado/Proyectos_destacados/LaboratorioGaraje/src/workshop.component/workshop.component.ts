import { Component } from '@angular/core';
import { RepairOrder } from '../models/repair-order.model';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { PricingPoliceService } from '../core/services/pricing-police-service';
import { FinalPriceDirective } from '../directives/final-price.directive';
import { FilterClientDirective } from '../directives/filter-client';
import { SelectTableRowDirective } from '../directives/selected-row';
import { SelectedRowComponent } from '../selected-row/selected-row';

@Component({
  selector: 'app-workshop',
  imports: [FormsModule, CommonModule,
     FinalPriceDirective, FilterClientDirective,
      SelectTableRowDirective, SelectedRowComponent],
  templateUrl: './workshop.component.html',
  styleUrl: './workshop.component.css',
})
export class WorkshopComponent {

  text: string = '';
  selectedPriority: string = '';
  
  selectedClient: RepairOrder | null = null;

  constructor(public policy:PricingPoliceService ){}

  repairList: RepairOrder[] = [
  {
    id: 1,
    client: 'Rubén Gómez',
    vehicle: 'Opel Corsa 2017',
    type: 'Cambio de Aceite y Filtros',
    basePrice: 90,
    priority: 'medium'
  },
  {
    id: 2,
    client: 'Pedro Sánchez',
    vehicle: 'Limusina Hummer H2',
    type: 'Cambio cristales blindados',
    basePrice: 550,
    priority: 'high'
  },
  {
    id: 3,
    client: 'Laura Castazaro',
    vehicle: 'Ford Fiesta',
    type: 'Pastillas de freno',
    basePrice: 95,
    priority: 'medium' 
  },
  {
    id: 4,
    client: 'Francisco Martínez',
    vehicle: 'Bmw X5',
    type: 'Chapa y pintura',
    basePrice: 280, 
    priority: 'low' 
  },
  {
    id: 5,
    client: 'Julio López',
    vehicle: 'Renault Clio',
    type: 'Cambio de ruedas',
    basePrice: 260,
    priority: 'high' 
  }
];

onRowSelected(client:RepairOrder) {
  this.selectedClient = client;
}

get lockUrgentInput(): boolean {
  const hightPriorityResults = this.repairList.some(item => 
    item.priority === 'high' && 
    item.client.toLowerCase().includes(this.text.toLowerCase())
  );

  if (this.selectedPriority !== '' && this.selectedPriority !== 'high') return true;
  
  return !hightPriorityResults;
}

}
