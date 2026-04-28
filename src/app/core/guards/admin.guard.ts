import { CanActivateFn, Router } from '@angular/router';
import { inject } from '@angular/core';

export const adminGuard: CanActivateFn = () => {

  const router = inject(Router);
  const token = localStorage.getItem('token');

  if (!token) {
    router.navigate(['/login']);
    return false;
  }

  try {

    const payload: any = JSON.parse(atob(token.split('.')[1]));

    const role = payload.role;
    const exp = payload.exp;

    const now = Math.floor(Date.now() / 1000);

    if (exp && exp < now) {
      localStorage.removeItem('token');
      router.navigate(['/login']);
      return false;
    }

    if (role === 'ADMIN') {
      return true;
    }

    router.navigate(['/dashboard']);
    return false;

  } catch (error) {

    localStorage.removeItem('token');
    router.navigate(['/login']);
    return false;

  }

};
