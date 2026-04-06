import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './data/app.config';
import { CourseComponent } from './components/course/course';
import './styles.css';

bootstrapApplication(CourseComponent, appConfig)
  .catch((err) => console.error(err));
