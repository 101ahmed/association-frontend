import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

export interface Student {
  id: number;
  fullName: string;
  schoolLevel?: string;
  parentId?: number;
  parentName?: string;
}

@Injectable({ providedIn: 'root' })
export class StudentService {
  constructor(private http: HttpClient) {}

  list(page = 0, size = 10) {
    return this.http.get<any>(`/api/students?page=${page}&size=${size}`);
  }

  create(payload: any) {
    return this.http.post<Student>('/api/students', payload);
  }

  delete(id: number) {
    return this.http.delete<void>(`/api/students/${id}`);
  }
}
