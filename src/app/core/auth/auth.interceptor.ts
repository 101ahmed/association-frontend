import { Injectable } from '@angular/core';
import {
  HttpInterceptor, HttpRequest, HttpHandler, HttpEvent, HttpErrorResponse
} from '@angular/common/http';
import { Observable, throwError, switchMap, catchError } from 'rxjs';
import { TokenStorage } from '../auth/token-storage';
import { AuthService } from '../auth/auth.service';

@Injectable()
export class AuthInterceptor implements HttpInterceptor {
  private refreshing = false;

  constructor(private auth: AuthService) {}

  intercept(req: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
    const token = TokenStorage.accessToken;

    const authReq = token
      ? req.clone({ setHeaders: { Authorization: `Bearer ${token}` } })
      : req;

    return next.handle(authReq).pipe(
      catchError((err: any) => {
        // لو 401 → جرّب refresh مرة واحدة
        if (err instanceof HttpErrorResponse && err.status === 401 && !this.refreshing) {
          this.refreshing = true;
          return this.auth.refresh().pipe(
            switchMap(() => {
              this.refreshing = false;
              const newToken = TokenStorage.accessToken;
              const retryReq = newToken
                ? req.clone({ setHeaders: { Authorization: `Bearer ${newToken}` } })
                : req;
              return next.handle(retryReq);
            }),
            catchError(e => {
              this.refreshing = false;
              TokenStorage.clear();
              return throwError(() => e);
            })
          );
        }

        return throwError(() => err);
      })
    );
  }
}
