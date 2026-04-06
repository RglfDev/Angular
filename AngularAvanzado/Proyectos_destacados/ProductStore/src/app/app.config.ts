import {
  ApplicationConfig,
  provideBrowserGlobalErrorListeners,
  provideZoneChangeDetection,
} from '@angular/core';
import { provideRouter } from '@angular/router';

import { routes } from './app.routes';
import { provideHttpClient } from '@angular/common/http';
import { URL_API } from '../service/rest.DataProduct';
import { URL_API_CATEGORIES } from '../service/rest.DataCategory';

export const appConfig: ApplicationConfig = {
  providers: [
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes),
    provideHttpClient(),
    { provide: URL_API, useValue: 'http://localhost:3500/products' },
    { provide: URL_API_CATEGORIES, useValue: 'http://localhost:3500/categories' }
  ],
};
