import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class WebService {

  private apiUrl = 'http://127.0.0.1:5001/api/v1.0';

  constructor(private http: HttpClient) {}

  getStyles() {
    return this.http.get<any[]>(this.apiUrl + '/styles');
  }

  getProducts(filters: any) {
    let params = new HttpParams();

    for (const key of Object.keys(filters)) {
      const value = filters[key];
      if (value !== '' && value !== null && value !== undefined) {
        params = params.set(key, value);
      }
    }

    return this.http.get<any>(this.apiUrl + '/products', { params });
  }

  getProduct(id: string) {
    return this.http.get<any>(this.apiUrl + '/products/' + id);
  }
}