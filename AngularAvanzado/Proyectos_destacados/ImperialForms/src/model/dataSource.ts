import { Injectable } from "@angular/core";
import { Alien } from "./alien.model";

//Fichero inyectable en cualquier parte de la app que contiene datos de inicio de cursos ya creados, y que los devuelve para que 
//puedan ser usados y mostrados
@Injectable({
  providedIn:'root'
})
export class StaticDataSource {
private data: Alien[];


constructor() {
    this.data = [
        {
            id: 1,
            generales: { nombre: "Alien 1", planeta: "Tatooine", edad: 150 },
            tipo: { tipoBiologico: "organico", fuenteEnergia: "", respiratorio: "Oxígeno" },
            habilidades: [
                { nombreHabilidad: "Telepatía", nivel: 8, categoria: "Jedi" }
            ],
            info: { radiacion: 10, temperatura: 25, gravedad: "Normal" }
        },
        {
            id: 2,
            generales: { nombre: "Alien 2", planeta: "Mandalore", edad: 200 },
            tipo: { tipoBiologico: "sintetico", fuenteEnergia: "Energía Solar", respiratorio: "" },
            habilidades: [
                { nombreHabilidad: "Invisibilidad", nivel: 7, categoria: "Espía" }
            ],
            info: { radiacion: 5, temperatura: 30, gravedad: "Baja" }
        },
        {
            id: 3,
            generales: { nombre: "Alien 3", planeta: "Courscant", edad: 180 },
            tipo: { tipoBiologico: "hibrido", fuenteEnergia: "Energía Nuclear", respiratorio: "Oxígeno y Dióxido de Carbono" },
            habilidades: [
                { nombreHabilidad: "Teletransportación", nivel: 9, categoria: "Jedi" }
            ],
            info: { radiacion: 15, temperatura: 40, gravedad: "Alta" }
        }
    ];
}
 
getData(): Alien[] {
return this.data;
}
}