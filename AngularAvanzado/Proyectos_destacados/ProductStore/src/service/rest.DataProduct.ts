import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Inject, Injectable, InjectionToken } from '@angular/core';
import { Product } from '../model/product.model';
import { Observable } from 'rxjs';

export const URL_API = new InjectionToken('rest_url');

@Injectable({
  providedIn: 'root',
})
export class RestDataProduct {
  constructor(
    private http: HttpClient,
    @Inject(URL_API) private apiUrl: string,
  ) {}

  getData(): Observable<Product[]> {
    return this.sendRequest<Product[]>('GET', this.apiUrl);
  }

  saveProduct(product: Product): Observable<Product> {
    return this.sendRequest<Product>('POST', this.apiUrl, product);
  }

  updateProduct(product: Product): Observable<Product> {
    return this.sendRequest<Product>('PUT', `${this.apiUrl}/${product.id}`, product);
  }

  deleteProduct(id: number): Observable<any> {
    return this.sendRequest('DELETE', `${this.apiUrl}/${id}`);
  }


  private sendRequest<T>(verb: string, url: string, body?: Product): Observable<T> {
    let myHHeaders = new HttpHeaders();
    myHHeaders = myHHeaders.set('Access-key', '<secrets>');
    myHHeaders = myHHeaders.set('Application-Name', ['RepasoUno']);

    return this.http.request<T>(verb, url, {
      body: body,
      headers: myHHeaders,
    });
  }
}
