import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './components/ej1/app.config';
import { Ej1 } from './components/ej1/ej1';
import { Ej3 } from './components/ej3/ej3';
import { Ej5 } from './components/ej5/ej5';
import { Temperature } from './components/temperature/temperature';
import { Contadorpalabras } from './components/contadorpalabras/contadorpalabras';
import { DesplegableOpciones } from './components/desplegable-opciones/desplegable-opciones';
import { Temporizador } from './components/temporizador/temporizador';
import { ConversorMoneda } from './components/conversor-moneda/conversor-moneda';
import { GeneradorContrasenas } from './components/generador-contrasenas/generador-contrasenas';
import { FiltroCategorias } from './components/filtro-categorias/filtro-categorias';


bootstrapApplication(FiltroCategorias, appConfig)
  .catch((err) => console.error(err));
