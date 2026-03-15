import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { tap } from 'rxjs/operators';
import { Observable } from 'rxjs';
import { TokenStorage } from './token-storage';

export interface LoginRequest {
  email: string;
  password: string;
}
export interface LoginResponse {
  accessToken: string;
  refreshToken: string;
}
export interface RefreshRequest {
  refreshToken: string;
}

@Injectable({ providedIn: 'root' })
export class AuthService {
  constructor(private http: HttpClient) {}

  login(req: LoginRequest): Observable<LoginResponse> {
    return this.http.post<LoginResponse>('/api/auth/login', req).pipe(
      tap(res => {
        TokenStorage.accessToken = res.accessToken;
        TokenStorage.refreshToken = res.refreshToken;
      })
    );
  }

  refresh(): Observable<LoginResponse> {
    const refreshToken = TokenStorage.refreshToken;
    return this.http.post<LoginResponse>('/api/auth/refresh', { refreshToken } as RefreshRequest).pipe(
      tap(res => {
        TokenStorage.accessToken = res.accessToken;
        TokenStorage.refreshToken = res.refreshToken;
      })
    );
  }

  logout(): Observable<void> {
    const refreshToken = TokenStorage.refreshToken;
    return this.http.post<void>('/api/auth/logout', { refreshToken }).pipe(
      tap(() => TokenStorage.clear())
    );
  }

  isLoggedIn(): boolean {
    return !!TokenStorage.accessToken;
  }
}
