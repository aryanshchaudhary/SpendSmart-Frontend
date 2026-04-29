// import { Component } from '@angular/core';
// import { CommonModule } from '@angular/common';
// import { FormsModule } from '@angular/forms';

// import {
//   Router,
//   RouterLink,
//   NavigationEnd
// } from '@angular/router';

// import {
//   HttpClient,
//   HttpClientModule
// } from '@angular/common/http';

// import { filter } from 'rxjs/operators';

// @Component({
//   selector: 'app-expenses',
//   standalone: true,
//   imports: [CommonModule, FormsModule, RouterLink, HttpClientModule],
//   templateUrl: './expenses.html',
//   styleUrl: './expenses.css'
// })
// export class ExpensesComponent {

//   apiUrl = 'http://localhost:8082/api/expenses';

//   expenses: any[] = [];
//   filteredExpenses: any[] = [];

//   expense = {
//     title: '',
//     amount: 0,
//     category: 'Food'
//   };

//   searchText = '';

//   editMode = false;
//   editId = 0;

//   constructor(
//     private http: HttpClient,
//     private router: Router
//   ) {

//     /* FIX: reload data every time route opens */
//     this.router.events
//       .pipe(
//         filter(event => event instanceof NavigationEnd)
//       )
//       .subscribe(() => {

//         if (this.router.url === '/expenses') {
//           this.loadExpenses();
//         }

//       });

//   }

//   ngOnInit(): void {
//     this.loadExpenses();
//   }

//   /* ======================= */

//   getHeaders() {

//     const token = localStorage.getItem('token') || '';

//     if (!token) {
//       return {};
//     }

//     const payload = JSON.parse(
//       atob(token.split('.')[1])
//     );

//     return {
//       headers: {
//         'X-User-Email': payload.sub
//       }
//     };
//   }

//   /* ======================= */

//   loadExpenses() {

//     this.http.get<any[]>(
//       this.apiUrl,
//       this.getHeaders()
//     ).subscribe({

//       next: (data) => {

//         this.expenses = data;
//         this.filteredExpenses = data;

//       },

//       error: (error) => {
//         console.error(error);
//       }

//     });
//   }

//   /* ======================= */

//   addExpense() {

//     if (this.editMode) {

//       this.http.put(
//         `${this.apiUrl}/${this.editId}`,
//         this.expense,
//         this.getHeaders()
//       ).subscribe(() => {

//         this.resetForm();
//         this.loadExpenses();

//       });

//     } else {

//       this.http.post(
//         this.apiUrl,
//         this.expense,
//         this.getHeaders()
//       ).subscribe(() => {

//         this.resetForm();
//         this.loadExpenses();

//       });

//     }
//   }

//   /* ======================= */

//   editExpense(e: any) {

//     this.editMode = true;
//     this.editId = e.id;

//     this.expense = {
//       title: e.title,
//       amount: e.amount,
//       category: e.category
//     };
//   }

//   /* ======================= */

//   deleteExpense(id: number) {

//     if (!confirm('Delete this expense?')) {
//       return;
//     }

//     this.http.delete(
//       `${this.apiUrl}/${id}`,
//       {
//         ...this.getHeaders(),
//         responseType: 'text'
//       }
//     ).subscribe(() => {

//       this.loadExpenses();

//     });
//   }

//   /* ======================= */

//   resetForm() {

//     this.editMode = false;
//     this.editId = 0;

//     this.expense = {
//       title: '',
//       amount: 0,
//       category: 'Food'
//     };
//   }

//   /* ======================= */

//   searchExpense() {

//     const text =
//       this.searchText.toLowerCase();

//     this.filteredExpenses =
//       this.expenses.filter(e =>

//         e.title.toLowerCase().includes(text) ||
//         e.category.toLowerCase().includes(text)

//       );
//   }

//   /* ======================= */

//   logout() {

//     localStorage.removeItem('token');
//     this.router.navigate(['/login']);
//   }

// }


import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import {
  Router,
  RouterLink,
  NavigationEnd
} from '@angular/router';

import {
  HttpClient,
  HttpClientModule
} from '@angular/common/http';

import { filter } from 'rxjs/operators';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-expenses',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    RouterLink,
    HttpClientModule
  ],
  templateUrl: './expenses.html',
  styleUrl: './expenses.css'
})
export class ExpensesComponent {

  apiUrl = 'http://localhost:8082/api/expenses';

  expenses: any[] = [];
  filteredExpenses: any[] = [];

  expense = {
    title: '',
    amount: 0,
    category: 'Food'
  };

  searchText = '';

  editMode = false;
  editId = 0;

  constructor(
    private http: HttpClient,
    private router: Router,
    private toastr: ToastrService
  ) {

    this.router.events
      .pipe(
        filter(event =>
          event instanceof NavigationEnd
        )
      )
      .subscribe(() => {

        if (
          this.router.url === '/expenses'
        ) {
          this.loadExpenses();
        }

      });

  }

  ngOnInit(): void {
    this.loadExpenses();
  }

  /* ======================= */

  getHeaders() {

    const token =
      localStorage.getItem('token') || '';

    if (!token) {
      return {};
    }

    const payload = JSON.parse(
      atob(token.split('.')[1])
    );

    return {
      headers: {
        'X-User-Email': payload.sub
      }
    };
  }

  /* ======================= */

  loadExpenses() {

    this.http.get<any[]>(
      this.apiUrl,
      this.getHeaders()
    ).subscribe({

      next: (data) => {

        this.expenses = data;
        this.filteredExpenses = data;

      },

      error: () => {

        this.toastr.error(
          'Failed to load expenses'
        );

      }

    });
  }

  /* ======================= */

  addExpense() {

    if (this.editMode) {

      this.http.put(
        `${this.apiUrl}/${this.editId}`,
        this.expense,
        this.getHeaders()
      ).subscribe({

        next: () => {

          this.toastr.success(
            'Expense updated successfully'
          );

          this.resetForm();
          this.loadExpenses();

        },

        error: () => {

          this.toastr.error(
            'Failed to update expense'
          );

        }

      });

    } else {

      this.http.post(
        this.apiUrl,
        this.expense,
        this.getHeaders()
      ).subscribe({

        next: () => {

          this.toastr.success(
            'Expense added successfully'
          );

          this.resetForm();
          this.loadExpenses();

        },

        error: () => {

          this.toastr.error(
            'Failed to add expense'
          );

        }

      });

    }
  }

  /* ======================= */

  editExpense(e: any) {

    this.editMode = true;
    this.editId = e.id;

    this.expense = {
      title: e.title,
      amount: e.amount,
      category: e.category
    };

    this.toastr.info(
      'Editing expense'
    );
  }

  /* ======================= */

  deleteExpense(id: number) {

    if (!confirm(
      'Delete this expense?'
    )) {
      return;
    }

    this.http.delete(
      `${this.apiUrl}/${id}`,
      {
        ...this.getHeaders(),
        responseType: 'text'
      }
    ).subscribe({

      next: () => {

        this.toastr.success(
          'Expense deleted successfully'
        );

        this.loadExpenses();

      },

      error: () => {

        this.toastr.error(
          'Failed to delete expense'
        );

      }

    });
  }

  /* ======================= */

  resetForm() {

    this.editMode = false;
    this.editId = 0;

    this.expense = {
      title: '',
      amount: 0,
      category: 'Food'
    };
  }

  /* ======================= */

  searchExpense() {

    const text =
      this.searchText.toLowerCase();

    this.filteredExpenses =
      this.expenses.filter(e =>

        e.title
          .toLowerCase()
          .includes(text) ||

        e.category
          .toLowerCase()
          .includes(text)

      );
  }

  /* ======================= */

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
