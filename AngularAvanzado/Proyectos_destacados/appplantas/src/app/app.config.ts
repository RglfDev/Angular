import { ApplicationConfig, provideBrowserGlobalErrorListeners, provideZoneChangeDetection } from '@angular/core';
import { provideRouter } from '@angular/router';

import { routes } from './app.routes';
import { provideHttpClient } from '@angular/common/http';
import { URL_API } from '../service/rest-data-service';

//Este archivo se encarga de configurar la aplicación, en este caso se están proporcionando 
// los servicios necesarios para el funcionamiento de la aplicación, como el routing,
//  el cliente HTTP y la URL de la API.

export const appConfig: ApplicationConfig = {
  providers: [
     provideZoneChangeDetection({ eventCoalescing: true }),
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes),
    provideHttpClient(),
    { provide: URL_API, useValue: 'http://localhost:3500/plants' },
  ]
};
