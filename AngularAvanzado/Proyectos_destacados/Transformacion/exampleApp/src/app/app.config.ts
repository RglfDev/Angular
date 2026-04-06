import { ApplicationConfig, ErrorHandler, provideBrowserGlobalErrorListeners, provideZoneChangeDetection } from '@angular/core';
import { provideRouter } from '@angular/router';

import { routes } from './app.routes';
import { StaticDataSource } from './model/static.datasource';
import { Model } from './model/repository.model';
import { provideHttpClient } from '@angular/common/http';
import { REST_URL, RestDataSource } from './model/rest.datasource';
import { MessageService } from './messages/message.service';
import { MessageErrorHandler } from './messages/errorHandler';

export const appConfig: ApplicationConfig = {
  providers: [
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes),
    provideHttpClient(),
    Model, StaticDataSource, RestDataSource, MessageService,
    {provide: REST_URL, useValue: "http://localhost:3500/products"},
      {provide: ErrorHandler, useClass: MessageErrorHandler}
  ]
};
