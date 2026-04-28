// // import { Component } from '@angular/core';
// // import { FormsModule } from '@angular/forms';
// // import { Router, RouterLink } from '@angular/router';
// // import { AuthService } from '../../core/services/auth.service';

// // @Component({
// //   selector: 'app-login',
// //   standalone: true,
// //   imports: [FormsModule, RouterLink],
// //   templateUrl: './login.html',
// //   styleUrl: './login.css'
// // })
// // export class LoginComponent {

// //   user = {
// //     email: '',
// //     password: ''
// //   };

// //   errorMessage = '';

// //   constructor(
// //     private auth: AuthService,
// //     private router: Router
// //   ) {}

// //   login() {

// //     this.errorMessage = '';

// //     this.auth.login(this.user).subscribe({

// //       next: (res: string) => {

// //         localStorage.setItem('token', res);

// //         const payload = JSON.parse(atob(res.split('.')[1]));
// //         const role = payload.role;

// //         if (role === 'ADMIN') {
// //           this.router.navigate(['/admin']);
// //         } else {
// //           this.router.navigate(['/dashboard']);
// //         }

// //       },

// //       error: () => {
// //         this.errorMessage = 'Invalid Email or Password';
// //       }

// //     });
// //   }

// // }




// import { Component } from '@angular/core';
// import { FormsModule } from '@angular/forms';
// import { Router, RouterLink } from '@angular/router';
// import { AuthService } from '../../core/services/auth.service';

// @Component({
//   selector: 'app-login',
//   standalone: true,
//   imports: [FormsModule, RouterLink],
//   templateUrl: './login.html',
//   styleUrl: './login.css'
// })
// export class LoginComponent {

//   user = {
//     email: '',
//     password: ''
//   };

//   errorMessage = '';

//   constructor(
//     private auth: AuthService,
//     private router: Router
//   ) {}

//   login() {

//     this.errorMessage = '';

//     this.auth.login(this.user).subscribe({

//       next: (res: string) => {

//         /* Save token first */
//         localStorage.setItem('token', res);

//         const payload = JSON.parse(
//           atob(res.split('.')[1])
//         );

//         const role = payload.role;

//         /* allow storage cycle to settle */
//         setTimeout(() => {

//           if (role === 'ADMIN') {
//             this.router.navigateByUrl('/admin', {
//               replaceUrl: true
//             });

//           } else {

//             this.router.navigateByUrl('/dashboard', {
//               replaceUrl: true
//             });

//           }

//         }, 50);

//       },

//       error: () => {
//         this.errorMessage =
//           'Invalid Email or Password';
//       }

//     });

//   }

// }



// login.ts

import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [
    FormsModule,
    RouterLink
  ],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class LoginComponent {

  user = {
    email: '',
    password: ''
  };

  errorMessage = '';

  constructor(
    private auth: AuthService,
    private router: Router,
    private toastr: ToastrService
  ) {}

  login() {

    this.errorMessage = '';

    this.auth.login(
      this.user
    ).subscribe({

      next: (res: string) => {

        localStorage.setItem(
          'token',
          res
        );

        const payload =
          JSON.parse(
            atob(
              res.split('.')[1]
            )
          );

        const role =
          payload.role;

        this.toastr.success(
          'Login successful'
        );

        setTimeout(() => {

          if (
            role === 'ADMIN'
          ) {

            this.router
              .navigateByUrl(
                '/admin',
                {
                  replaceUrl:true
                }
              );

          } else {

            this.router
              .navigateByUrl(
                '/dashboard',
                {
                  replaceUrl:true
                }
              );

          }

        }, 300);

      },

      error: () => {

        this.errorMessage =
          'Invalid Email or Password';

        this.toastr.error(
          'Invalid credentials'
        );

      }

    });

  }

}
