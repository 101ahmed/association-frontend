import { Routes } from '@angular/router';
import { authGuard } from './core/auth/auth.guard';
import { ShellComponent } from './layout/shell/shell';

export const routes: Routes = [
  { path: 'login', loadComponent: () => import('./pages/login/login').then(m => m.Login) },

  {
    path: '',
    component: ShellComponent,
    canActivate: [authGuard],
    children: [
      { path: '', loadComponent: () => import('./pages/dashboard/dashboard').then(m => m.Dashboard) },
      { path: 'users', loadComponent: () => import('./pages/users/users').then(m => m.UsersComponent) },

      { path: 'parents', loadComponent: () => import('./pages/parents/parents').then(m => m.ParentsComponent) },
      { path: 'students', loadComponent: () => import('./pages/students/students').then(m => m.StudentsComponent) },
      { path: 'teachers', loadComponent: () => import('./pages/teachers/teachers').then(m => m.Teachers) },
      { path: 'courses', loadComponent: () => import('./pages/courses/courses').then(m => m.Courses) },
      { path: 'enrollments', loadComponent: () => import('./pages/enrollments/enrollments').then(m => m.Enrollments) },
      { path: 'attendance', loadComponent: () => import('./pages/attendance/attendance').then(m => m.Attendance) },
    ],
  },

  { path: '**', redirectTo: '' },
];
