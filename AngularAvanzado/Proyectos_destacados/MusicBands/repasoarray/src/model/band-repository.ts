import { Injectable } from '@angular/core';
import { DataSourceService } from '../service/data-source';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})

export class BandModel {
  
  bands: Band[] = [];

  constructor(private dataSourceService: DataSourceService) {
    this.bands = new Array<Band>();
    this.dataSourceService.getData().subscribe((data) => {
      this.bands = data;
  });
  }
  getBands(): Band[] {
    return this.bands;
  }

  getBand(id: number): Band | undefined {
    return this.bands.find((p) => p.id === id);
  }

saveBand(band: Band): Observable<Band> {
  if (band.id === 0 || band.id === undefined) {
    return this.dataSourceService.savePBand(band);
  } else {
    return this.dataSourceService.updateBand(band);
  }
}

  deleteBand(id: number) {
   return this.dataSourceService.deleteBand(id);
  }

}

