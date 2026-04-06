import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Inject, Injectable, InjectionToken } from '@angular/core';
import { Observable } from 'rxjs';

export const URL_API = new InjectionToken('rest_url');

@Injectable({
  providedIn: 'root',
})
export class DataSourceService {
  
  constructor(
    private http: HttpClient,
    @Inject(URL_API) private apiUrl: string,
  ) {}

  getData(): Observable<Band[]> {
    return this.sendRequest<Band[]>('GET', this.apiUrl);
  }

  savePBand(band: Band): Observable<Band> {
    return this.sendRequest<Band>('POST', this.apiUrl, band);
  }

  updateBand(band: Band): Observable<Band> {
    return this.sendRequest<Band>('PUT', `${this.apiUrl}/${band.id}`, band);
  }

  deleteBand(id: number): Observable<any> {
    return this.sendRequest('DELETE', `${this.apiUrl}/${id}`);
  }

  private sendRequest<T>(verb: string, url: string, body?: Band): Observable<T> {
    let myHHeaders = new HttpHeaders();
    myHHeaders = myHHeaders.set('Access-key', '<secrets>');
    myHHeaders = myHHeaders.set('Application-Name', ['RepasoArray']);

    return this.http.request<T>(verb, url, {
      body: body,
      headers: myHHeaders,
    });
  }
}

