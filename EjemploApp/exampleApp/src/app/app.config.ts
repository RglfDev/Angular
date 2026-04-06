import { ApplicationConfig, ErrorHandler, provideBrowserGlobalErrorListeners, provideZoneChangeDetection } from '@angular/core';
import { provideRouter } from '@angular/router';
import { routes } from './app.routes';
import { StaticDataSource } from './model/static.datasource';
import { Model } from './model/repository.model';
import { REST_URL, RestDataSource } from './model/rest.datasource';
import { provideClientHydration, withEventReplay } from '@angular/platform-browser';
import { provideHttpClient } from '@angular/common/http';
import { MessageService } from './messages/message';
import { MessageErrorHandler } from './messages/errorHandler';

export const appConfig: ApplicationConfig = {

  providers: [provideZoneChangeDetection({ eventCoalescing: true }),

  provideRouter(routes),
  provideClientHydration(withEventReplay()),

  provideHttpClient(), 
    Model,
    StaticDataSource,
    RestDataSource,
  { provide: REST_URL, useValue: `http://localhost:3500/products` },
    MessageService,
  { provide: ErrorHandler, useClass: MessageErrorHandler }

  ]

};
 
