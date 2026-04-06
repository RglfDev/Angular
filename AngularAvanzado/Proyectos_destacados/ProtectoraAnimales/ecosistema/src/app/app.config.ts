import { provideHttpClient } from '@angular/common/http';
import { ApplicationConfig, provideBrowserGlobalErrorListeners, provideZoneChangeDetection } from '@angular/core';
import { REST_URL, RestDataSource } from './services/ecosystem.service';
import { Model } from './models/repository.model';

// Este archivo configura los proveedores de servicios para la aplicación, incluyendo el servicio de modelo,
//  el servicio de datos REST y la URL base para las solicitudes HTTP. También se configuran los proveedores
//  para la detección de cambios y el manejo de errores globales.

export const appConfig: ApplicationConfig = {
  providers: [provideZoneChangeDetection({ eventCoalescing: true }),
    provideBrowserGlobalErrorListeners(),
    provideHttpClient(),
    Model, RestDataSource,
  { provide: REST_URL, useValue: "http://localhost:3500/species" }
  ]
};
