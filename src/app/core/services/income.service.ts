import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { environment } from '../../../environments/environment';
import { AuthService } from './auth.service';

@Injectable({
  providedIn: 'root'
})
export class IncomeService {

  api = environment.apiUrl + '/api/incomes';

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

  getIncomes() {
    return this.http.get<any[]>(this.api, this.headers());
  }

  addIncome(data:any) {
    return this.http.post(this.api, data, this.headers());
  }

  updateIncome(id:number,data:any) {
    return this.http.put(
      this.api + '/' + id,
      data,
      this.headers()
    );
  }

  deleteIncome(id:number) {
    return this.http.delete(
      this.api + '/' + id,
      this.headers()
    );
  }
}
