import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { environment } from '../../../environments/environment';
import { AuthService } from './auth.service';

@Injectable({
  providedIn: 'root'
})
export class AnalyticsService {

  api = environment.apiUrl + '/api/analytics';

  constructor(
    private http: HttpClient,
    private auth: AuthService
  ) {}

  private headers() {
    const token = localStorage.getItem('token');

    return {
      headers: new HttpHeaders({
        Authorization: 'Bearer ' + token,
        'X-User-Email': this.auth.getEmailFromToken()
      })
    };
  }

  getAnalytics() {
    return this.http.get<any>(this.api, this.headers());
  }
}
