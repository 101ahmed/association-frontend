import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ParentService } from '../../api/parent.service';

@Component({
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <h2>Parents</h2>

    <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:12px">
      <input [(ngModel)]="fullName" placeholder="Full name" />
      <input [(ngModel)]="email" placeholder="Email" />
      <button (click)="create()">Add</button>
    </div>

    <button (click)="prev()" [disabled]="page===0">Prev</button>
    <button (click)="next()" [disabled]="page+1>=totalPages">Next</button>

    <ul>
      <li *ngFor="let p of parents">
        <b>{{p.fullName}}</b> — {{p.email || '-'}}
        <button (click)="remove(p.id)">Delete</button>
      </li>
    </ul>
  `
})
export class ParentsComponent implements OnInit {
  parents: any[] = [];
  page = 0;
  size = 5;
  totalPages = 1;

  fullName = '';
  email = '';

  constructor(private parentApi: ParentService) {}

  ngOnInit() { this.load(); }

  load() {
    this.parentApi.list(this.page, this.size).subscribe(res => {
      this.parents = res.content;
      this.totalPages = res.totalPages;
    });
  }

  next(){ this.page++; this.load(); }
  prev(){ this.page--; this.load(); }

  create() {
    this.parentApi.create({ fullName: this.fullName, email: this.email }).subscribe({
      next: () => { this.fullName=''; this.email=''; this.load(); }
    });
  }

  remove(id: number) {
    this.parentApi.delete(id).subscribe({ next: () => this.load() });
  }
}
