// // admin.ts

// import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
// import { CommonModule } from '@angular/common';
// import { Router } from '@angular/router';
// import { HttpClient, HttpHeaders } from '@angular/common/http';

// @Component({
//   selector: 'app-admin',
//   standalone: true,
//   imports: [CommonModule],
//   templateUrl: './admin.html',
//   styleUrls: ['./admin.css']
// })
// export class AdminComponent implements OnInit {

//   api = 'http://localhost:8081/admin';

//   adminName = 'Admin';

//   stats: any = {
//     totalUsers: 0,
//     totalExpenses: 0,
//     totalIncome: 0,
//     totalBudgets: 0
//   };

//   users: any[] = [];
//   filteredUsers: any[] = [];

//   searchText = '';

//   constructor(
//     private http: HttpClient,
//     private router: Router,
//     private cd: ChangeDetectorRef
//   ) {}

//   ngOnInit(): void {
//     this.loadStats();
//     this.loadUsers();
//   }

//   getHeaders() {

//     const token =
//       localStorage.getItem('token') || '';

//     return {
//       headers: new HttpHeaders({
//         Authorization: 'Bearer ' + token
//       })
//     };
//   }

//   loadStats() {

//     this.http.get<any>(
//       this.api + '/stats',
//       this.getHeaders()
//     ).subscribe(res => {

//       this.stats = res;
//       this.cd.detectChanges();

//     });
//   }

//   loadUsers() {

//     this.http.get<any[]>(
//       this.api + '/users',
//       this.getHeaders()
//     ).subscribe(res => {

//       this.users = res;
//       this.filteredUsers = res;

//       this.cd.detectChanges();

//     });
//   }

//   searchUsers(event: any) {

//     const text =
//       event.target.value.toLowerCase();

//     this.filteredUsers =
//       this.users.filter(u =>

//         u.name.toLowerCase().includes(text) ||
//         u.email.toLowerCase().includes(text)

//       );
//   }

//   deleteUser(id: number) {

//     if (!confirm('Delete this user?')) {
//       return;
//     }

//     this.http.delete(
//       this.api + '/users/' + id,
//       {
//         ...this.getHeaders(),
//         responseType: 'text'
//       }
//     ).subscribe(() => {

//       this.loadStats();
//       this.loadUsers();

//     });
//   }

//   scrollToTop() {
//     window.scrollTo({
//       top: 0,
//       behavior: 'smooth'
//     });
//   }

//   scrollToUsers() {
//     document
//       .getElementById('users-section')
//       ?.scrollIntoView({
//         behavior: 'smooth'
//       });
//   }

//   scrollToSystem() {
//     document
//       .getElementById('system-section')
//       ?.scrollIntoView({
//         behavior: 'smooth'
//       });
//   }

//   logout() {
//     localStorage.removeItem('token');
//     this.router.navigate(['/login']);
//   }

// }

// admin.ts

import {
  Component,
  OnInit,
  ChangeDetectorRef
} from '@angular/core';

import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

import {
  HttpClient,
  HttpHeaders
} from '@angular/common/http';

import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-admin',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './admin.html',
  styleUrls: ['./admin.css']
})
export class AdminComponent
implements OnInit {

  api = 'http://localhost:8081/admin';

  adminName = 'Admin';

  stats: any = {
    totalUsers: 0,
    totalExpenses: 0,
    totalIncome: 0,
    totalBudgets: 0
  };

  users: any[] = [];
  filteredUsers: any[] = [];

  searchText = '';

  constructor(
    private http: HttpClient,
    private router: Router,
    private cd: ChangeDetectorRef,
    private toastr: ToastrService
  ) {}

  ngOnInit(): void {
    this.loadStats();
    this.loadUsers();
  }

  /* ===================== */

  getHeaders() {

    const token =
      localStorage.getItem('token') || '';

    return {
      headers: new HttpHeaders({
        Authorization:
          'Bearer ' + token
      })
    };
  }

  /* ===================== */

  loadStats() {

    this.http.get<any>(
      this.api + '/stats',
      this.getHeaders()
    ).subscribe({

      next: (res) => {

        this.stats = res;
        this.cd.detectChanges();

      },

      error: () => {

        this.toastr.error(
          'Failed to load stats'
        );

      }

    });
  }

  /* ===================== */

  loadUsers() {

    this.http.get<any[]>(
      this.api + '/users',
      this.getHeaders()
    ).subscribe({

      next: (res) => {

        this.users = res;
        this.filteredUsers = res;

        this.cd.detectChanges();

      },

      error: () => {

        this.toastr.error(
          'Failed to load users'
        );

      }

    });
  }

  /* ===================== */

  searchUsers(event: any) {

    const text =
      event.target.value
      .toLowerCase();

    this.filteredUsers =
      this.users.filter(u =>

        u.name
          .toLowerCase()
          .includes(text) ||

        u.email
          .toLowerCase()
          .includes(text)

      );
  }

  /* ===================== */

  deleteUser(id: number) {

    if (!confirm(
      'Delete this user?'
    )) return;

    this.http.delete(
      this.api + '/users/' + id,
      {
        ...this.getHeaders(),
        responseType: 'text'
      }
    ).subscribe({

      next: () => {

        this.toastr.success(
          'User deleted successfully'
        );

        this.loadStats();
        this.loadUsers();

      },

      error: () => {

        this.toastr.error(
          'Failed to delete user'
        );

      }

    });
  }

  /* ===================== */

  scrollToTop() {

    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  }

  scrollToUsers() {

    document
      .getElementById(
        'users-section'
      )
      ?.scrollIntoView({
        behavior: 'smooth'
      });
  }

  scrollToSystem() {

    document
      .getElementById(
        'system-section'
      )
      ?.scrollIntoView({
        behavior: 'smooth'
      });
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
