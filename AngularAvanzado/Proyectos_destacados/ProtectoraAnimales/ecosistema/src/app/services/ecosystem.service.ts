import { Observable } from "rxjs";
import { Species } from "../models/animal.model";
import { HttpClient, HttpHeaders } from "@angular/common/http";
import { Inject, Injectable, InjectionToken } from "@angular/core";

// Este servicio se encarga de manejar las operaciones de comunicación con el backend REST para obtener,
//  guardar, actualizar y eliminar datos de especies.

export const REST_URL = new InjectionToken("rest_url");


@Injectable({
    providedIn: "root"
})

export class RestDataSource{
    // Inyectamos el HttpClient para realizar las solicitudes HTTP y el REST_URL para obtener la URL base del backend.
    constructor(private http: HttpClient, @Inject(REST_URL) private url: string){}

    // Método para obtener la lista de especies desde el backend, devolviendo un Observable que emite un array de Species.
    getData(): Observable<Species[]>{
        return this.sendRequest("GET", this.url);
    }

    // Método para guardar una nueva especie en el backend, enviando los datos de la especie en el cuerpo de la solicitud POST.
    saveSpecies(species: Species): Observable<Species>{
        return this.sendRequest("POST", this.url, species);
    }

    // Método para actualizar una especie existente en el backend, enviando los datos actualizados de la especie en el cuerpo
    //  de la solicitud PUT.
    updateSpecies(species: Species): Observable<Species> {
    const id = Number(species.id);
        if (isNaN(id)) {
    throw new Error("ID inválido en updateSpecies");
}
  return this.sendRequest<Species>("PUT", `${this.url}/${id}`, species);
}

// Método para eliminar una especie del backend, enviando el ID de la especie en la URL de la solicitud DELETE.
    deleteSpecies(id: number): Observable<void> {
        return this.sendRequest<void>("DELETE", `${this.url}/${id}`);
    }

    // Método privado para enviar una solicitud HTTP al backend, configurando los encabezados necesarios y el
    //  cuerpo de la solicitud según el verbo HTTP.
    private sendRequest<T>(verb: string, url: string, body?: Species): Observable<T> {
    let myHeaders = new HttpHeaders()
        .set("Access-Key", "<secret>") 
        .set("Application-Names", "ecosystem-app"); 

    return this.http.request<T>(verb, url, {
        headers: myHeaders,
        body: body
    }); 
}
}