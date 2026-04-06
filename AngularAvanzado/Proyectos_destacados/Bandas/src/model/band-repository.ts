import { Injectable } from '@angular/core';
import { DataSourceService } from '../service/data-source';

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

  saveBand(band: Band) {
    if (band.id === 0 || band.id === undefined) {
      this.dataSourceService.savePBand(band).subscribe((savedBand) => {
        this.bands.push(savedBand);
      });
    } else {
      this.dataSourceService.updateBand(band).subscribe((updatedBand) => {
        const index = this.bands.findIndex((item) => item.id === updatedBand.id);
        if (index >= 0) {
          this.bands.splice(index, 1, updatedBand);
        }
      });
    }
  }

  deleteBand(id: number) {
    this.dataSourceService.deleteBand(id).subscribe(() => {
      const index = this.bands.findIndex((p) => p.id === id);
      if (index >= 0) {
        this.bands.splice(index, 1);
      }
    });
  }

}

