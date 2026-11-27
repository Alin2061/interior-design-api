import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class WebService {

  private apiUrl = 'http://localhost:5001/api/v1.0';

  constructor(private http: HttpClient) {}

  getStyles() {
    return this.http.get<any[]>(this.apiUrl + '/styles');
  }
}