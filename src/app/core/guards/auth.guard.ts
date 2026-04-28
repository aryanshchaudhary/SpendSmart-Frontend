// import { CanActivateFn, Router } from '@angular/router';
// import { inject } from '@angular/core';

// export const authGuard: CanActivateFn = () => {

//   const router = inject(Router);
//   const token = localStorage.getItem('token');

//   if (!token) {
//     router.navigate(['/login']);
//     return false;
//   }

//   try {

//     const payload: any = JSON.parse(atob(token.split('.')[1]));

//     const role = payload.role;
//     const exp = payload.exp;

//     const now = Math.floor(Date.now() / 1000);

//     if (exp && exp < now) {
//       localStorage.removeItem('token');
//       router.navigate(['/login']);
//       return false;
//     }

//     if (role === 'USER') {
//       return true;
//     }

//     if (role === 'ADMIN') {
//       router.navigate(['/admin']);
//       return false;
//     }

//     router.navigate(['/login']);
//     return false;

//   } catch (error) {

//     localStorage.removeItem('token');
//     router.navigate(['/login']);
//     return false;

//   }

// };



import { CanActivateFn, Router } from '@angular/router';
import { inject } from '@angular/core';

export const authGuard: CanActivateFn = () => {

  const router = inject(Router);
  const token = localStorage.getItem('token');

  if (!token) {
    return router.createUrlTree(['/login']);
  }

  try {

    const payload: any = JSON.parse(
      atob(token.split('.')[1])
    );

    const role = payload.role;
    const exp = payload.exp;

    const now = Math.floor(Date.now() / 1000);

    /* Token Expired */
    if (exp && exp < now) {
      localStorage.removeItem('token');
      return router.createUrlTree(['/login']);
    }

    /* USER can access user pages */
    if (role === 'USER') {
      return true;
    }

    /* ADMIN redirected to admin */
    if (role === 'ADMIN') {
      return router.createUrlTree(['/admin']);
    }

    return router.createUrlTree(['/login']);

  } catch (error) {

    localStorage.removeItem('token');
    return router.createUrlTree(['/login']);

  }

};
