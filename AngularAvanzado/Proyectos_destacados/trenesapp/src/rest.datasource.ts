import { HttpClient, HttpHeaders } from "@angular/common/http";
import { Inject, Injectable, InjectionToken } from "@angular/core";
import { catchError, Observable } from "rxjs";
import { Train } from "./model/train.model";


export const REST_URL = new InjectionToken("rest_url");

@Injectable({
    providedIn: "root"
})

export class RestDataSource{
    constructor(private http: HttpClient, @Inject(REST_URL) private url: string){}

    getData(): Observable<Train[]>{
        return this.sendRequest("GET", this.url);
    }

    saveTrain(train: Train): Observable<Train>{
        return this.sendRequest("POST", this.url, train);
    }

    updateTrain(train: Train): Observable<Train>{
        return this.sendRequest("PUT", `${this.url}/${train.id}`, train);
    }

    deleteTrain(id: number): Observable<void>{
        return this.sendRequest("DELETE", `${this.url}/${id}`);
    }

    private sendRequest<T>(verb: string, url:string, body?: Train): Observable<T>{
        let myHeaders = new HttpHeaders();
            myHeaders = myHeaders.set("Acces-Key", "<secret>");
            myHeaders = myHeaders.set("Application-Names", ["train-app","pro-Angular"]);

        return this.http.request<T>(verb, url, {
            headers: myHeaders,
            body: body,
        }).pipe(catchError((error: Response) => {
            throw(`Network error: ${error.statusText} (${error.status})`);
    }));
    }
}