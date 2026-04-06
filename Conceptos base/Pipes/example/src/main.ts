//importa la funcion que arranca la aplicacion angular en el navegador
import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './data/app.config';
import { ProductComponent } from './components/product/product';
// //importa el componente raiz de la app
// import { App } from './app/app';

//arranca la aplicacion angular en el navegador.
//1. Usamos app como componente raiz de la aplicacion(<app-root></app-root> en el index.html).
//2. Usamos appConfig como configuracion de la aplicacion global.
bootstrapApplication(ProductComponent, appConfig)
  .catch((err) => console.error(err));
