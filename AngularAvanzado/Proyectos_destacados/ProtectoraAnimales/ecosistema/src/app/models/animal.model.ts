export interface Species {
  id?: number;
  name?: string;
  type?: 'Herbívoro' | 'Carnívoro' | 'Planta';
  population?: number;
  reproductionRate?: number; // porcentaje 0-100
  conservationStatus?: 'Saludable' | 'Media' | 'Crítico';
}
