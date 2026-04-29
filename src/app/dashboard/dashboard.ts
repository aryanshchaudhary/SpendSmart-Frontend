// import { Component } from '@angular/core';
// import { CommonModule } from '@angular/common';
// import {
//   Router,
//   RouterLink,
//   NavigationEnd
// } from '@angular/router';

// import { HttpClient, HttpClientModule } from '@angular/common/http';
// import { filter } from 'rxjs/operators';

// import {
//   Chart,
//   PieController,
//   ArcElement,
//   Tooltip,
//   Legend
// } from 'chart.js';

// Chart.register(
//   PieController,
//   ArcElement,
//   Tooltip,
//   Legend
// );

// @Component({
//   selector: 'app-dashboard',
//   standalone: true,
//   imports: [CommonModule, RouterLink, HttpClientModule],
//   templateUrl: './dashboard.html',
//   styleUrl: './dashboard.css'
// })
// export class DashboardComponent {

//   incomeApi = 'http://localhost:8083/api/incomes';
//   expenseApi = 'http://localhost:8082/api/expenses';

//   totalIncome = 0;
//   totalExpense = 0;
//   balance = 0;

//   recentExpenses: any[] = [];

//   chart: any;

//   constructor(
//     private http: HttpClient,
//     private router: Router
//   ) {

//     /* FIX: Load data every time dashboard route opens */
//     this.router.events
//       .pipe(
//         filter(event => event instanceof NavigationEnd)
//       )
//       .subscribe(() => {

//         if (this.router.url === '/dashboard') {
//           this.loadDashboardData();
//         }

//       });

//   }

//   ngOnInit(): void {
//     this.loadDashboardData();
//   }

//   /* ========================= */

//   loadDashboardData() {
//     this.loadIncome();
//     this.loadExpenses();
//   }

//   /* ========================= */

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

//   /* ========================= */

//   loadIncome() {

//     this.http.get<any[]>(
//       this.incomeApi,
//       this.getHeaders()
//     ).subscribe(

//       (data) => {

//         this.totalIncome = data.reduce(
//           (sum, item) => sum + item.amount,
//           0
//         );

//         this.calculateBalance();

//       },

//       (error) => {
//         console.error(error);
//       }

//     );
//   }

//   /* ========================= */

//   loadExpenses() {

//     this.http.get<any[]>(
//       this.expenseApi,
//       this.getHeaders()
//     ).subscribe(

//       (data) => {

//         this.recentExpenses = data
//           .slice(-5)
//           .reverse();

//         this.totalExpense = data.reduce(
//           (sum, item) => sum + item.amount,
//           0
//         );

//         this.createPieChart(data);

//         this.calculateBalance();

//       },

//       (error) => {
//         console.error(error);
//       }

//     );
//   }

//   /* ========================= */

//   calculateBalance() {
//     this.balance =
//       this.totalIncome - this.totalExpense;
//   }

//   /* ========================= */

//   createPieChart(expenses: any[]) {

//     const totals: any = {};

//     expenses.forEach(e => {

//       totals[e.category] =
//         (totals[e.category] || 0)
//         + e.amount;

//     });

//     const labels = Object.keys(totals);
//     const values = Object.values(totals);

//     if (this.chart) {
//       this.chart.destroy();
//     }

//     this.chart = new Chart('expenseChart', {

//       type: 'pie',

//       data: {
//         labels: labels,

//         datasets: [
//           {
//             data: values,

//             backgroundColor: [
//               '#4f46e5',
//               '#10b981',
//               '#f59e0b',
//               '#ef4444',
//               '#8b5cf6',
//               '#06b6d4',
//               '#f97316'
//             ],

//             borderColor: '#ffffff',
//             borderWidth: 2
//           }
//         ]
//       },

//       options: {
//         responsive: true,
//         maintainAspectRatio: false,

//         plugins: {
//           legend: {
//             position: 'bottom'
//           }
//         }
//       }

//     });
//   }

//   /* ========================= */

//   exportPDF() {
//     window.print();
//   }

//   logout() {
//     localStorage.removeItem('token');
//     this.router.navigate(['/login']);
//   }

// }




import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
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

import {
  Chart,
  PieController,
  ArcElement,
  Tooltip,
  Legend
} from 'chart.js';

import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';

Chart.register(
  PieController,
  ArcElement,
  Tooltip,
  Legend
);

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterLink, HttpClientModule],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css'
})
export class DashboardComponent {

  incomeApi = 'http://localhost:8083/api/incomes';
  expenseApi = 'http://localhost:8082/api/expenses';

  totalIncome = 0;
  totalExpense = 0;
  balance = 0;

  recentExpenses: any[] = [];

  chart: any;

  constructor(
    private http: HttpClient,
    private router: Router
  ) {

    this.router.events
      .pipe(
        filter(event => event instanceof NavigationEnd)
      )
      .subscribe(() => {

        if (this.router.url === '/dashboard') {
          this.loadDashboardData();
        }

      });

  }

  ngOnInit(): void {
    this.loadDashboardData();
  }

  /* ========================= */

  loadDashboardData() {
    this.loadIncome();
    this.loadExpenses();
  }

  /* ========================= */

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

  /* ========================= */

  loadIncome() {

    this.http.get<any[]>(
      this.incomeApi,
      this.getHeaders()
    ).subscribe(

      (data) => {

        this.totalIncome = data.reduce(
          (sum, item) => sum + item.amount,
          0
        );

        this.calculateBalance();

      },

      (error) => {
        console.error(error);
      }

    );
  }

  /* ========================= */

  loadExpenses() {

    this.http.get<any[]>(
      this.expenseApi,
      this.getHeaders()
    ).subscribe(

      (data) => {

        this.recentExpenses =
          data.slice(-5).reverse();

        this.totalExpense = data.reduce(
          (sum, item) => sum + item.amount,
          0
        );

        this.createPieChart(data);

        this.calculateBalance();

      },

      (error) => {
        console.error(error);
      }

    );
  }

  /* ========================= */

  calculateBalance() {

    this.balance =
      this.totalIncome - this.totalExpense;
  }

  /* ========================= */

  createPieChart(expenses: any[]) {

    const totals: any = {};

    expenses.forEach(e => {

      totals[e.category] =
        (totals[e.category] || 0)
        + e.amount;

    });

    const labels = Object.keys(totals);
    const values = Object.values(totals);

    if (this.chart) {
      this.chart.destroy();
    }

    this.chart = new Chart(
      'expenseChart',
      {
        type: 'pie',

        data: {
          labels: labels,

          datasets: [
            {
              data: values,

              backgroundColor: [
                '#4f46e5',
                '#10b981',
                '#f59e0b',
                '#ef4444',
                '#8b5cf6',
                '#06b6d4',
                '#f97316'
              ],

              borderColor: '#ffffff',
              borderWidth: 2
            }
          ]
        },

        options: {
          responsive: true,
          maintainAspectRatio: false,

          plugins: {
            legend: {
              position: 'bottom'
            }
          }
        }
      }
    );
  }

  /* ========================= */
  /* PROPER PDF EXPORT */
  /* ========================= */

  exportPDF() {

    const data =
      document.querySelector(
        '.main-content'
      ) as HTMLElement;

    if (!data) return;

    html2canvas(data, {
      scale: 2,
      useCORS: true
    }).then(canvas => {

      const imgWidth = 210;
      const pageHeight = 295;

      const imgHeight =
        canvas.height *
        imgWidth /
        canvas.width;

      let heightLeft = imgHeight;

      const imgData =
        canvas.toDataURL('image/png');

      const pdf =
        new jsPDF('p', 'mm', 'a4');

      let position = 0;

      pdf.addImage(
        imgData,
        'PNG',
        0,
        position,
        imgWidth,
        imgHeight
      );

      heightLeft -= pageHeight;

      while (heightLeft > 0) {

        position =
          heightLeft - imgHeight;

        pdf.addPage();

        pdf.addImage(
          imgData,
          'PNG',
          0,
          position,
          imgWidth,
          imgHeight
        );

        heightLeft -= pageHeight;
      }

      pdf.save(
        'SpendSmart_Report.pdf'
      );

    });

  }

  /* ========================= */

  logout() {

    localStorage.removeItem('token');
    this.router.navigate(['/login']);
  }

}
