import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { environment } from '../../../environments/environment';
import { AuthService } from './auth.service';

@Injectable({
  providedIn: 'root'
})
export class NotificationService {

  api = environment.apiUrl + '/api/notifications';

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

  send(message:string) {
    return this.http.post(
      this.api,
      { message: message },
      this.headers()
    );
  }
}
