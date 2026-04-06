import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Inject, Injectable, InjectionToken } from '@angular/core';
import { Observable } from 'rxjs';
import { Plant } from '../model/plant.model';

// El RestDataService se encarga de realizar las operaciones CRUD 
//  en el backend para las plantas.
//  Utiliza HttpClient para enviar solicitudes HTTP y manejar las respuestas.

// Token de inyección para la URL del API.
export const URL_API = new InjectionToken('rest_url');

@Injectable({
  providedIn: 'root',
})

export class RestDataService {
  // El constructor inyecta HttpClient para realizar solicitudes HTTP y URL_API para obtener la URL.
  constructor(
    private http: HttpClient,
    @Inject(URL_API) private apiUrl: string,
  ) {}

  //métodos para obtener, guardar, eliminar y actualizar plantas. Cada método llama a sendRequest con el
  //  verbo HTTP correspondiente y la URL adecuada.
  getData(): Observable<Plant[]> {
    return this.sendRequest<Plant[]>('GET', this.apiUrl);
  }

  savePlant(plant: Plant): Observable<Plant> {
    return this.sendRequest<Plant>('POST', this.apiUrl, plant);
  }

  updatePlant(plant: Plant): Observable<Plant> {
    return this.sendRequest<Plant>('PUT', `${this.apiUrl}/${plant.id}`, plant);
  }

  deletePlant(id: number): Observable<any> {
    return this.sendRequest('DELETE', `${this.apiUrl}/${id}`);
  }


  //Metodo privado sendRequest que se encarga de enviar una solicitud HTTP con el verbo, URL y cuerpo especificados.
  private sendRequest<T>(verb: string, url: string, body?: Plant): Observable<T> {
    let myHHeaders = new HttpHeaders();
    myHHeaders = myHHeaders.set('Access-key', '<secrets>');
    myHHeaders = myHHeaders.set('Application-Name', ['AppPlants']);

    return this.http.request<T>(verb, url, {
      body: body,
      headers: myHHeaders,
    });
  }
}
