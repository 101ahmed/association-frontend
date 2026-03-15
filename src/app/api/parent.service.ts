import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

export interface Parent {
  id: number;
  fullName: string;
  phone?: string;
  email?: string;
  address?: string;
}

@Injectable({ providedIn: 'root' })
export class ParentService {
  constructor(private http: HttpClient) {}

  list(page = 0, size = 10) {
    return this.http.get<any>(`/api/parents?page=${page}&size=${size}`);
  }

  create(payload: any) {
    return this.http.post<Parent>('/api/parents', payload);
  }

  delete(id: number) {
    return this.http.delete<void>(`/api/parents/${id}`);
  }
}
