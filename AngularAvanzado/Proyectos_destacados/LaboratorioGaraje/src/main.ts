import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { WorkshopComponent } from './workshop.component/workshop.component';
import 'bootstrap/dist/css/bootstrap.min.css';

bootstrapApplication(WorkshopComponent, appConfig)
  .catch((err) => console.error(err));
