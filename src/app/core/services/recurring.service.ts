import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { environment } from '../../../environments/environment';
import { AuthService } from './auth.service';

@Injectable({
  providedIn: 'root'
})
export class RecurringService {

  api = environment.apiUrl + '/api/recurring';

  constructor(
    private http: HttpClient,
    private auth: AuthService
  ) {}

  headers() {

    const token = localStorage.getItem('token');

    return {
      headers: new HttpHeaders({
        Authorization: 'Bearer ' + token,
        'X-User-Email': this.auth.getEmailFromToken(),
        'Content-Type': 'application/json'
      })
    };
  }

  getAll() {
    return this.http.get(this.api, this.headers());
  }

  add(data:any) {
    return this.http.post(this.api, data, this.headers());
  }

  trigger() {
    return this.http.post(this.api + '/trigger', {}, this.headers());
  }
}
