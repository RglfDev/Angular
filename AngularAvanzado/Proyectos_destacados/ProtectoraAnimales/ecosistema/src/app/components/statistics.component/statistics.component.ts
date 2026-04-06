import { Component } from '@angular/core';
import { Model } from '../../models/repository.model';
import { Species } from '../../models/animal.model';
import { RestDataSource } from '../../services/ecosystem.service';
import { ConservationStatusPipe } from '../../pipes/conservation-status-pipe';
import { CommonModule } from '@angular/common';
import { PopulationFormatPipe } from '../../pipes/population-format-pipe';


// Este componente muestra estadísticas sobre las especies, como el total de especies, la población total
//  y el número de especies en estado crítico.
@Component({
  selector: 'app-statistics',
  imports: [ConservationStatusPipe, CommonModule, PopulationFormatPipe],
  templateUrl: './statistics.component.html',
  styleUrl: './statistics.component.css',
})

// Inyectamos el servicio de modelo para acceder a los datos de las especies.
export class StatisticsComponent {

  constructor(private model: Model) {}

  // Obtenemos la lista de especies a través del modelo, lo que nos permite calcular las estadísticas necesarias.
  get speciesList(): Species[] {
    return this.model.getAnimals();
  }

  // Calculamos el total de especies simplemente obteniendo la longitud de la lista de especies.
  get totalSpecies(): number {
    return this.speciesList.length;
  }
  // Calculamos la población total sumando la población de todas las especies,
  //  manejando el caso donde la población puede ser undefined.
  get totalPopulation(): number {
    return this.speciesList.reduce((item, s) => item + (s.population || 0), 0);
  }

  get criticalSpecies(): number {
    // Filtramos sobre la lista que nos da el modelo
    return this.speciesList.filter(
      s => s.conservationStatus === 'Crítico'
    ).length;
  }


}
