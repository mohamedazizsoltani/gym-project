import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class UserService {

  private apiURL = "http://localhost:9000/api/users";

  constructor(private http: HttpClient) {}

  login(user: any): Observable<any> {
    return this.http.post(`${this.apiURL}/login`, user);
  }

  getAllUsers(): Observable<any> {
    return this.http.get(this.apiURL);
  }

  getUserById(id: number): Observable<any> {
    return this.http.get(`${this.apiURL}/${id}`);
  }

  addUser(user: any): Observable<any> {
    return this.http.post(this.apiURL, user);
  }

  updateUser(user: any): Observable<any> {
    return this.http.put(this.apiURL, user);
  }

  deleteUser(id: number): Observable<any> {
    return this.http.delete(`${this.apiURL}/${id}`);
  }
}