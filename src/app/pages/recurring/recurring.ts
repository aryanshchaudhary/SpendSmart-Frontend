// // recurring.ts

// import { Component } from '@angular/core';
// import { CommonModule } from '@angular/common';
// import { FormsModule } from '@angular/forms';
// import { Router, RouterLink } from '@angular/router';
// import { HttpClient, HttpClientModule } from '@angular/common/http';

// @Component({
//   selector: 'app-recurring',
//   standalone: true,
//   imports: [CommonModule, FormsModule, RouterLink, HttpClientModule],
//   templateUrl: './recurring.html',
//   styleUrl: './recurring.css'
// })
// export class RecurringComponent {

//   apiUrl = 'http://localhost:8088/api/recurring';

//   recurringList: any[] = [];

//   recurring = {
//     type: 'EXPENSE',
//     title: '',
//     amount: 0,
//     category: 'Bills'
//   };

//   message = '';

//   editMode = false;
//   editId = 0;

//   constructor(
//     private http: HttpClient,
//     private router: Router
//   ) {}

//   ngOnInit(): void {
//     this.loadRecurring();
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

//   loadRecurring() {

//     this.http.get<any[]>(
//       this.apiUrl,
//       this.getHeaders()
//     ).subscribe(data => {

//       this.recurringList = data;

//     });
//   }

//   addRecurring() {

//     if (this.editMode) {

//       this.http.put(
//         `${this.apiUrl}/${this.editId}`,
//         this.recurring,
//         this.getHeaders()
//       ).subscribe(() => {

//         this.resetForm();
//         this.loadRecurring();

//       });

//     } else {

//       this.http.post(
//         this.apiUrl,
//         this.recurring,
//         this.getHeaders()
//       ).subscribe(() => {

//         this.resetForm();
//         this.loadRecurring();

//       });

//     }
//   }

//   editRecurring(r: any) {

//     this.editMode = true;
//     this.editId = r.id;

//     this.recurring = {
//       type: r.type,
//       title: r.title,
//       amount: r.amount,
//       category: r.category
//     };
//   }

//   deleteRecurring(id: number) {

//     if (!confirm('Delete this recurring entry?')) return;

//     this.http.delete(
//       `${this.apiUrl}/${id}`,
//       {
//         ...this.getHeaders(),
//         responseType: 'text'
//       }
//     ).subscribe(() => {

//       this.loadRecurring();

//     });
//   }

//   triggerRecurring() {

//     this.http.post<any>(
//       this.apiUrl + '/trigger',
//       {},
//       this.getHeaders()
//     ).subscribe(res => {

//       this.message = res.message;

//     });
//   }

//   resetForm() {

//     this.editMode = false;
//     this.editId = 0;

//     this.recurring = {
//       type: 'EXPENSE',
//       title: '',
//       amount: 0,
//       category: 'Bills'
//     };
//   }

//   logout() {

//     localStorage.removeItem('token');
//     this.router.navigate(['/login']);
//   }

// }



// recurring.ts

import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-recurring',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    RouterLink,
    HttpClientModule
  ],
  templateUrl: './recurring.html',
  styleUrl: './recurring.css'
})
export class RecurringComponent {

  apiUrl = 'http://localhost:8088/api/recurring';

  recurringList: any[] = [];

  recurring = {
    type: 'EXPENSE',
    title: '',
    amount: 0,
    category: 'Bills'
  };

  message = '';

  editMode = false;
  editId = 0;

  constructor(
    private http: HttpClient,
    private router: Router,
    private toastr: ToastrService
  ) {}

  ngOnInit(): void {
    this.loadRecurring();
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

  loadRecurring() {

    this.http.get<any[]>(
      this.apiUrl,
      this.getHeaders()
    ).subscribe({

      next: (data) => {

        this.recurringList = data;

      },

      error: () => {

        this.toastr.error(
          'Failed to load recurring data'
        );

      }

    });
  }

  /* ===================== */

  addRecurring() {

    if (this.editMode) {

      this.http.put(
        `${this.apiUrl}/${this.editId}`,
        this.recurring,
        this.getHeaders()
      ).subscribe({

        next: () => {

          this.toastr.success(
            'Recurring entry updated'
          );

          this.resetForm();
          this.loadRecurring();

        },

        error: () => {

          this.toastr.error(
            'Failed to update entry'
          );

        }

      });

    } else {

      this.http.post(
        this.apiUrl,
        this.recurring,
        this.getHeaders()
      ).subscribe({

        next: () => {

          this.toastr.success(
            'Recurring entry added'
          );

          this.resetForm();
          this.loadRecurring();

        },

        error: () => {

          this.toastr.error(
            'Failed to add entry'
          );

        }

      });

    }
  }

  /* ===================== */

  editRecurring(r: any) {

    this.editMode = true;
    this.editId = r.id;

    this.recurring = {
      type: r.type,
      title: r.title,
      amount: r.amount,
      category: r.category
    };

    this.toastr.info(
      'Editing recurring entry'
    );
  }

  /* ===================== */

  deleteRecurring(id: number) {

    if (!confirm(
      'Delete this recurring entry?'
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
          'Recurring entry deleted'
        );

        this.loadRecurring();

      },

      error: () => {

        this.toastr.error(
          'Failed to delete entry'
        );

      }

    });
  }

  /* ===================== */

  triggerRecurring() {

    this.http.post<any>(
      this.apiUrl + '/trigger',
      {},
      this.getHeaders()
    ).subscribe({

      next: (res) => {

        this.message = res.message;

        this.toastr.success(
          'Recurring transactions executed'
        );

      },

      error: () => {

        this.toastr.error(
          'Failed to run recurring entries'
        );

      }

    });
  }

  /* ===================== */

  resetForm() {

    this.editMode = false;
    this.editId = 0;

    this.recurring = {
      type: 'EXPENSE',
      title: '',
      amount: 0,
      category: 'Bills'
    };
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
