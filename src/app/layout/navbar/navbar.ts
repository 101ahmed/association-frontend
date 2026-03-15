import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AuthService } from '../../core/auth/auth.service';

@Component({
  standalone: true,
  selector: 'app-navbar',
  imports: [RouterLink],
  template: `
  <header style="display:flex;gap:12px;align-items:center;padding:12px 16px;border-bottom:1px solid #ddd">
    <b>Association Admin</b>
    <a routerLink="/">Dashboard</a>
    <a routerLink="/users">Users</a>
    <a routerLink="/parents">Parents</a>
    <a routerLink="/students">Students</a>
    <a routerLink="/teachers">Teachers</a>
    <a routerLink="/courses">Courses</a>
    <a routerLink="/enrollments">Enrollments</a>
    <a routerLink="/attendance">Attendance</a>
    <span style="flex:1"></span>
    <button (click)="logout()">Logout</button>
  </header>
  `
})
export class NavbarComponent {
  constructor(private auth: AuthService) {}
  logout() { this.auth.logout().subscribe({ next: () => location.href = '/login' }); }
}
