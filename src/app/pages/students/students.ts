import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { StudentService } from '../../api/student.service';

@Component({
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <h2>Students</h2>

    <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:12px">
      <input [(ngModel)]="fullName" placeholder="Full name" />
      <input [(ngModel)]="schoolLevel" placeholder="Level (CM2...)" />
      <input [(ngModel)]="parentId" type="number" placeholder="Parent ID" />
      <button (click)="create()">Add</button>
    </div>

    <button (click)="prev()" [disabled]="page===0">Prev</button>
    <button (click)="next()" [disabled]="page+1>=totalPages">Next</button>

    <ul>
      <li *ngFor="let s of students">
        <b>{{s.fullName}}</b> — {{s.schoolLevel || '-'}} — Parent: {{s.parentName || s.parentId || '-'}}
        <button (click)="remove(s.id)">Delete</button>
      </li>
    </ul>
  `
})
export class StudentsComponent implements OnInit {
  students: any[] = [];
  page = 0;
  size = 5;
  totalPages = 1;

  fullName = '';
  schoolLevel = '';
  parentId: number | null = null;

  constructor(private studentApi: StudentService) {}

  ngOnInit() { this.load(); }

  load() {
    this.studentApi.list(this.page, this.size).subscribe(res => {
      this.students = res.content;
      this.totalPages = res.totalPages;
    });
  }

  next(){ this.page++; this.load(); }
  prev(){ this.page--; this.load(); }

  create() {
    if (!this.parentId) return;
    this.studentApi.create({
      fullName: this.fullName,
      schoolLevel: this.schoolLevel,
      parentId: this.parentId
    }).subscribe({ next: () => { this.fullName=''; this.schoolLevel=''; this.parentId=null; this.load(); }});
  }

  remove(id: number) {
    this.studentApi.delete(id).subscribe({ next: () => this.load() });
  }
}
