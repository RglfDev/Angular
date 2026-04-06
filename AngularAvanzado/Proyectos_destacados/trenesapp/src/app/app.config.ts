import { ApplicationConfig, provideBrowserGlobalErrorListeners, provideZoneChangeDetection } from '@angular/core';
import { REST_URL, RestDataSource } from '../rest.datasource';
import { Model } from '../model/repository.model';
import { provideHttpClient } from '@angular/common/http';

export const appConfig: ApplicationConfig = {
  providers: [provideZoneChangeDetection({ eventCoalescing: true }),
    provideBrowserGlobalErrorListeners(),
    provideHttpClient(),
    Model, RestDataSource,
    {provide: REST_URL, useValue: "http://localhost:3500/trains"}
  ]
};


