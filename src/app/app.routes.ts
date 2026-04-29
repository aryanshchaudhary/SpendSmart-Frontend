import { Routes } from '@angular/router';

import { LoginComponent } from './auth/login/login';
import { RegisterComponent } from './auth/register/register';

import { DashboardComponent } from './dashboard/dashboard';

import { ExpensesComponent } from './pages/expenses/expenses';
import { IncomeComponent } from './pages/income/income';
import { BudgetsComponent } from './pages/budgets/budgets';
import { RecurringComponent } from './pages/recurring/recurring';

import { AdminComponent } from './admin/admin';

import { authGuard } from './core/guards/auth.guard';
import { adminGuard } from './core/guards/admin.guard';

export const routes: Routes = [

  {
    path: '',
    redirectTo: 'login',
    pathMatch: 'full'
  },

  {
    path: 'login',
    component: LoginComponent
  },

  {
    path: 'register',
    component: RegisterComponent
  },

  {
    path: 'dashboard',
    component: DashboardComponent,
    canActivate: [authGuard]
  },

  {
    path: 'expenses',
    component: ExpensesComponent,
    canActivate: [authGuard]
  },

  {
    path: 'income',
    component: IncomeComponent,
    canActivate: [authGuard]
  },

  {
    path: 'budgets',
    component: BudgetsComponent,
    canActivate: [authGuard]
  },

  {
    path: 'recurring',
    component: RecurringComponent,
    canActivate: [authGuard]
  },

  {
    path: 'admin',
    component: AdminComponent,
    canActivate: [adminGuard]
  },

  {
    path: '**',
    redirectTo: 'login'
  }

];
