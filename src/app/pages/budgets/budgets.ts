// // budgets.ts

// import { Component } from '@angular/core';
// import { CommonModule } from '@angular/common';
// import { FormsModule } from '@angular/forms';
// import { Router, RouterLink } from '@angular/router';
// import { HttpClient, HttpClientModule } from '@angular/common/http';

// @Component({
//   selector: 'app-budgets',
//   standalone: true,
//   imports: [CommonModule, FormsModule, RouterLink, HttpClientModule],
//   templateUrl: './budgets.html',
//   styleUrl: './budgets.css'
// })
// export class BudgetsComponent {

//   budgetApi = 'http://localhost:8085/api/budgets';
//   expenseApi = 'http://localhost:8082/api/expenses';

//   budgets: any[] = [];
//   expenses: any[] = [];

//   budget = {
//     category: 'Food',
//     limitAmount: 0
//   };

//   editMode = false;
//   editId: number = 0;

//   constructor(
//     private http: HttpClient,
//     private router: Router
//   ) {}

//   ngOnInit(): void {
//     this.loadBudgets();
//     this.loadExpenses();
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

//   loadBudgets() {
//     this.http.get<any[]>(this.budgetApi, this.getHeaders())
//       .subscribe(data => {
//         this.budgets = data;
//       });
//   }

//   loadExpenses() {
//     this.http.get<any[]>(this.expenseApi, this.getHeaders())
//       .subscribe(data => {
//         this.expenses = data;
//       });
//   }

//   addBudget() {

//     if (this.editMode) {

//       this.http.put(
//         `${this.budgetApi}/${this.editId}`,
//         this.budget,
//         this.getHeaders()
//       ).subscribe(() => {
//         this.cancelEdit();
//         this.loadBudgets();
//       });

//     } else {

//       this.http.post(
//         this.budgetApi,
//         this.budget,
//         this.getHeaders()
//       ).subscribe(() => {
//         this.resetForm();
//         this.loadBudgets();
//       });

//     }
//   }

//   editBudget(b: any) {
//     this.editMode = true;
//     this.editId = b.id;

//     this.budget = {
//       category: b.category,
//       limitAmount: b.limitAmount
//     };
//   }

//   cancelEdit() {
//     this.editMode = false;
//     this.editId = 0;
//     this.resetForm();
//   }

//   resetForm() {
//     this.budget = {
//       category: 'Food',
//       limitAmount: 0
//     };
//   }

//   deleteBudget(id: number) {
//     this.http.delete(
//       `${this.budgetApi}/${id}`,
//       {
//         ...this.getHeaders(),
//         responseType: 'text'
//       }
//     ).subscribe(() => {
//       this.loadBudgets();
//     });
//   }

//   getSpent(category: string): number {
//     return this.expenses
//       .filter(e => e.category === category)
//       .reduce((sum, e) => sum + e.amount, 0);
//   }

//   getPercent(limit: number, spent: number): number {
//     if (limit === 0) return 0;
//     return Math.min((spent / limit) * 100, 100);
//   }

//   logout() {
//     localStorage.removeItem('token');
//     this.router.navigate(['/login']);
//   }

// }


// budgets.ts

import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-budgets',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    RouterLink,
    HttpClientModule
  ],
  templateUrl: './budgets.html',
  styleUrl: './budgets.css'
})
export class BudgetsComponent {

  budgetApi = 'http://localhost:8085/api/budgets';
  expenseApi = 'http://localhost:8082/api/expenses';

  budgets: any[] = [];
  expenses: any[] = [];

  budget = {
    category: 'Food',
    limitAmount: 0
  };

  editMode = false;
  editId = 0;

  constructor(
    private http: HttpClient,
    private router: Router,
    private toastr: ToastrService
  ) {}

  ngOnInit(): void {
    this.loadBudgets();
    this.loadExpenses();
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

  loadBudgets() {

    this.http.get<any[]>(
      this.budgetApi,
      this.getHeaders()
    ).subscribe({

      next: (data) => {

        this.budgets = data;

      },

      error: () => {

        this.toastr.error(
          'Failed to load budgets'
        );

      }

    });
  }

  /* ===================== */

  loadExpenses() {

    this.http.get<any[]>(
      this.expenseApi,
      this.getHeaders()
    ).subscribe({

      next: (data) => {

        this.expenses = data;

      },

      error: () => {

        this.toastr.error(
          'Failed to load expenses'
        );

      }

    });
  }

  /* ===================== */

  addBudget() {

    if (this.editMode) {

      this.http.put(
        `${this.budgetApi}/${this.editId}`,
        this.budget,
        this.getHeaders()
      ).subscribe({

        next: () => {

          this.toastr.success(
            'Budget updated successfully'
          );

          this.cancelEdit();
          this.loadBudgets();

        },

        error: () => {

          this.toastr.error(
            'Failed to update budget'
          );

        }

      });

    } else {

      this.http.post(
        this.budgetApi,
        this.budget,
        this.getHeaders()
      ).subscribe({

        next: () => {

          this.toastr.success(
            'Budget added successfully'
          );

          this.resetForm();
          this.loadBudgets();

        },

        error: () => {

          this.toastr.error(
            'Failed to add budget'
          );

        }

      });

    }
  }

  /* ===================== */

  editBudget(b: any) {

    this.editMode = true;
    this.editId = b.id;

    this.budget = {
      category: b.category,
      limitAmount: b.limitAmount
    };

    this.toastr.info(
      'Editing budget'
    );
  }

  /* ===================== */

  cancelEdit() {

    this.editMode = false;
    this.editId = 0;

    this.resetForm();
  }

  /* ===================== */

  resetForm() {

    this.budget = {
      category: 'Food',
      limitAmount: 0
    };
  }

  /* ===================== */

  deleteBudget(id: number) {

    if (!confirm(
      'Delete this budget?'
    )) return;

    this.http.delete(
      `${this.budgetApi}/${id}`,
      {
        ...this.getHeaders(),
        responseType: 'text'
      }
    ).subscribe({

      next: () => {

        this.toastr.success(
          'Budget deleted successfully'
        );

        this.loadBudgets();

      },

      error: () => {

        this.toastr.error(
          'Failed to delete budget'
        );

      }

    });
  }

  /* ===================== */

  getSpent(category: string): number {

    return this.expenses
      .filter(e =>
        e.category === category
      )
      .reduce(
        (sum, e) =>
          sum + e.amount,
        0
      );
  }

  /* ===================== */

  getPercent(
    limit: number,
    spent: number
  ): number {

    if (limit === 0) return 0;

    return Math.min(
      (spent / limit) * 100,
      100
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
