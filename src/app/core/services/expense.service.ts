import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { environment } from '../../../environments/environment';
import { AuthService } from './auth.service';

@Injectable({
  providedIn: 'root'
})
export class ExpenseService {

  api = environment.apiUrl + '/api/expenses';

  constructor(
    private http: HttpClient,
    private auth: AuthService
  ) {}

  private getHeaders() {

    const token = localStorage.getItem('token');

    return {
      headers: new HttpHeaders({
        Authorization: 'Bearer ' + token,
        'X-User-Email': this.auth.getEmailFromToken(),
        'Content-Type': 'application/json'
      })
    };
  }

  getExpenses() {
    return this.http.get<any[]>(this.api, this.getHeaders());
  }

  addExpense(data: any) {
    return this.http.post(this.api, data, this.getHeaders());
  }

  updateExpense(id:number,data:any) {
    return this.http.put(
      this.api + '/' + id,
      data,
      this.getHeaders()
    );
  }

  deleteExpense(id:number) {
    return this.http.delete(
      this.api + '/' + id,
      this.getHeaders()
    );
  }

  getSummary() {
    return this.http.get<any>(
      this.api + '/summary',
      this.getHeaders()
    );
  }
}
