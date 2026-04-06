import { HttpClient, HttpHeaders } from "@angular/common/http";
import { Inject, Injectable, InjectionToken } from "@angular/core";
import { Observable } from "rxjs";
import { Category } from "../model/category.model";

export const URL_API_CATEGORIES = new InjectionToken('categories_url');

@Injectable({ providedIn: 'root' })


export class RestDataCategory {
    constructor(
        private http: HttpClient,
        @Inject(URL_API_CATEGORIES) private apiUrl: string
    ) {}

    getData(): Observable<Category[]> {
        return this.sendRequest<Category[]>('GET', this.apiUrl);
    }

    updateCategory(category: Category): Observable<Category> {
        const url = `${this.apiUrl}/${category.id}`;
        return this.sendRequest<Category>('PUT', url, category);
    }

    deleteCategory(categoryId: number): Observable<void> {
        const url = `${this.apiUrl}/${categoryId}`;
        return this.sendRequest<void>('DELETE', url);
    }

    createCategory(category: Category): Observable<Category> {
        return this.sendRequest<Category>('POST', this.apiUrl, category);
    }

    private sendRequest<T>(verb: string, url: string, body?: Category): Observable<T> {
    let myHHeaders = new HttpHeaders();
    myHHeaders = myHHeaders.set('Access-key', '<secrets>');
    myHHeaders = myHHeaders.set('Application-Name', ['RepasoUno']);

    return this.http.request<T>(verb, url, {
      body: body,
      headers: myHHeaders,
    });
  }
}

