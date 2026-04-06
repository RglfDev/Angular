import { HttpClient, HttpHeaders } from "@angular/common/http";
import { Inject, Injectable, InjectionToken } from "@angular/core";
import { catchError, Observable } from "rxjs";
import { Product } from "./product.model";

export const REST_URL = new InjectionToken("rest_url");

@Injectable({
    providedIn: "root"
})

export class RestDataSource{
    constructor(private http: HttpClient, @Inject(REST_URL) private url: string){}

    getData(): Observable<Product[]>{
        return this.sendRequest("GET", this.url);
    }

    saveProduct(product: Product): Observable<Product>{
        return this.sendRequest("POST", this.url, product);
    }

    updateProduct(product: Product): Observable<Product>{
        return this.sendRequest("PUT", `${this.url}/${product.id}`, product);
    }

    deleteProduct(id: number): Observable<void>{
        return this.sendRequest("DELETE", `${this.url}/${id}`);
    }

    private sendRequest<T>(verb: string, url:string, body?: Product): Observable<T>{
        let myHeaders = new HttpHeaders();
            myHeaders = myHeaders.set("Acces-Key", "<secret>");
            myHeaders = myHeaders.set("Application-Names", ["example-app","pro-Angular"]);

        return this.http.request<T>(verb, url, {
            headers: myHeaders,
            body: body,
        }).pipe(catchError((error: Response) => {
            throw(`Network error: ${error.statusText} (${error.status})`);
    }));
    }
}