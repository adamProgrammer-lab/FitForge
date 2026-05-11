import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { environment } from '../../../environments/environment';
import { AuthService } from '../services/auth.service';

export const authInterceptor: HttpInterceptorFn = (request, next) => {
  const authService = inject(AuthService);

  const headers: Record<string, string> = {
    'X-App-Version': environment.appVersion,
  };

  if (authService.token) {
    headers['Authorization'] = `Bearer ${authService.token}`;
  }

  return next(request.clone({ setHeaders: headers }));
};
