import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { CommonModule } from '@angular/common';

@Component({
  standalone: true,
  imports: [CommonModule],
  template: `
    <h2>Users</h2>
    <button (click)="prev()" [disabled]="page===0">Prev</button>
    <button (click)="next()" [disabled]="page+1>=totalPages">Next</button>

    <ul>
      <li *ngFor="let u of users">
        {{u.fullName}} - {{u.email}} ({{u.role}})
      </li>
    </ul>
  `
})
export class UsersComponent implements OnInit {
  users: any[] = [];
  page = 0;
  size = 5;
  totalPages = 1;

  constructor(private http: HttpClient) {}

  ngOnInit() { this.load(); }

  load() {
    this.http.get<any>(`/api/users?page=${this.page}&size=${this.size}`).subscribe(res => {
      this.users = res.content;
      this.totalPages = res.totalPages;
    });
  }

  next() { this.page++; this.load(); }
  prev() { this.page--; this.load(); }
}
