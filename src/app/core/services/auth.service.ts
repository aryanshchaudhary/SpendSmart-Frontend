import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  api = environment.apiUrl;

  constructor(private http: HttpClient) {}

  login(data:any){
    return this.http.post(this.api + '/auth/login', data,{
      responseType:'text'
    });
  }

  register(data:any){
    return this.http.post(this.api + '/auth/register', data);
  }

  getEmailFromToken(): string {
    const token = localStorage.getItem('token');

    if(!token) return '';

    const payload = JSON.parse(atob(token.split('.')[1]));

    return payload.sub;
  }
}
