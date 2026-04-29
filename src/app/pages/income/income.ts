// // income.ts

// import { Component } from '@angular/core';
// import { CommonModule } from '@angular/common';
// import { FormsModule } from '@angular/forms';
// import { Router, RouterLink } from '@angular/router';
// import { HttpClient, HttpClientModule } from '@angular/common/http';

// @Component({
//   selector: 'app-income',
//   standalone: true,
//   imports: [CommonModule, FormsModule, RouterLink, HttpClientModule],
//   templateUrl: './income.html',
//   styleUrl: './income.css'
// })
// export class IncomeComponent {

//   apiUrl = 'http://localhost:8083/api/incomes';

//   incomes: any[] = [];
//   filteredIncomes: any[] = [];

//   income = {
//     description: '',
//     amount: 0,
//     source: 'Salary'
//   };

//   searchText = '';

//   editMode = false;
//   editId = 0;

//   constructor(
//     private http: HttpClient,
//     private router: Router
//   ) {}

//   ngOnInit(): void {
//     this.loadIncome();
//   }

//   getHeaders() {

//     const token = localStorage.getItem('token') || '';
//     const payload = JSON.parse(atob(token.split('.')[1]));

//     return {
//       headers: {
//         'X-User-Email': payload.sub
//       }
//     };
//   }

//   loadIncome() {

//     this.http.get<any[]>(
//       this.apiUrl,
//       this.getHeaders()
//     ).subscribe(data => {

//       this.incomes = data;
//       this.filteredIncomes = data;

//     });
//   }

//   addIncome() {

//     if (this.editMode) {

//       this.http.put(
//         `${this.apiUrl}/${this.editId}`,
//         this.income,
//         this.getHeaders()
//       ).subscribe(() => {

//         this.resetForm();
//         this.loadIncome();

//       });

//     } else {

//       this.http.post(
//         this.apiUrl,
//         this.income,
//         this.getHeaders()
//       ).subscribe(() => {

//         this.resetForm();
//         this.loadIncome();

//       });
//     }
//   }

//   editIncome(i: any) {

//     this.editMode = true;
//     this.editId = i.id;

//     this.income = {
//       description: i.description,
//       amount: i.amount,
//       source: i.source
//     };
//   }

//   deleteIncome(id: number) {

//     if (!confirm('Delete this income?')) return;

//     this.http.delete(
//       `${this.apiUrl}/${id}`,
//       {
//         ...this.getHeaders(),
//         responseType: 'text'
//       }
//     ).subscribe(() => {

//       this.loadIncome();

//     });
//   }

//   resetForm() {

//     this.editMode = false;
//     this.editId = 0;

//     this.income = {
//       description: '',
//       amount: 0,
//       source: 'Salary'
//     };
//   }

//   searchIncome() {

//     const text = this.searchText.toLowerCase();

//     this.filteredIncomes = this.incomes.filter(i =>
//       i.description.toLowerCase().includes(text) ||
//       i.source.toLowerCase().includes(text)
//     );
//   }

//   logout() {

//     localStorage.removeItem('token');
//     this.router.navigate(['/login']);
//   }

// }


// income.ts

import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-income',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    RouterLink,
    HttpClientModule
  ],
  templateUrl: './income.html',
  styleUrl: './income.css'
})
export class IncomeComponent {

  apiUrl = 'http://localhost:8083/api/incomes';

  incomes: any[] = [];
  filteredIncomes: any[] = [];

  income = {
    description: '',
    amount: 0,
    source: 'Salary'
  };

  searchText = '';

  editMode = false;
  editId = 0;

  constructor(
    private http: HttpClient,
    private router: Router,
    private toastr: ToastrService
  ) {}

  ngOnInit(): void {
    this.loadIncome();
  }

  /* ===================== */

  getHeaders() {

    const token =
      localStorage.getItem('token') || '';

    const payload = JSON.parse(
      atob(token.split('.')[1])
    );

    return {
      headers: {
        'X-User-Email': payload.sub
      }
    };
  }

  /* ===================== */

  loadIncome() {

    this.http.get<any[]>(
      this.apiUrl,
      this.getHeaders()
    ).subscribe({

      next: (data) => {

        this.incomes = data;
        this.filteredIncomes = data;

      },

      error: () => {

        this.toastr.error(
          'Failed to load income'
        );

      }

    });
  }

  /* ===================== */

  addIncome() {

    if (this.editMode) {

      this.http.put(
        `${this.apiUrl}/${this.editId}`,
        this.income,
        this.getHeaders()
      ).subscribe({

        next: () => {

          this.toastr.success(
            'Income updated successfully'
          );

          this.resetForm();
          this.loadIncome();

        },

        error: () => {

          this.toastr.error(
            'Failed to update income'
          );

        }

      });

    } else {

      this.http.post(
        this.apiUrl,
        this.income,
        this.getHeaders()
      ).subscribe({

        next: () => {

          this.toastr.success(
            'Income added successfully'
          );

          this.resetForm();
          this.loadIncome();

        },

        error: () => {

          this.toastr.error(
            'Failed to add income'
          );

        }

      });

    }
  }

  /* ===================== */

  editIncome(i: any) {

    this.editMode = true;
    this.editId = i.id;

    this.income = {
      description: i.description,
      amount: i.amount,
      source: i.source
    };

    this.toastr.info(
      'Editing income'
    );
  }

  /* ===================== */

  deleteIncome(id: number) {

    if (!confirm(
      'Delete this income?'
    )) return;

    this.http.delete(
      `${this.apiUrl}/${id}`,
      {
        ...this.getHeaders(),
        responseType: 'text'
      }
    ).subscribe({

      next: () => {

        this.toastr.success(
          'Income deleted successfully'
        );

        this.loadIncome();

      },

      error: () => {

        this.toastr.error(
          'Failed to delete income'
        );

      }

    });
  }

  /* ===================== */

  resetForm() {

    this.editMode = false;
    this.editId = 0;

    this.income = {
      description: '',
      amount: 0,
      source: 'Salary'
    };
  }

  /* ===================== */

  searchIncome() {

    const text =
      this.searchText.toLowerCase();

    this.filteredIncomes =
      this.incomes.filter(i =>

        i.description
          .toLowerCase()
          .includes(text) ||

        i.source
          .toLowerCase()
          .includes(text)

      );
  }

  /* ===================== */

  logout() {

    localStorage.removeItem('token');

    this.toastr.success(
      'Logged out successfully'
    );

    this.router.navigate([
      '/login'
    ]);
  }

}
