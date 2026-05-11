import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AdminService {

  private apiURL = "http://localhost:9000/api/admins";

  constructor(private http: HttpClient) {}

  login(admin: any): Observable<any> {
    return this.http.post(`${this.apiURL}/login`, admin);
  }

  signup(admin: any): Observable<any> {
    return this.http.post(`${this.apiURL}/signup`, admin);
  }
}