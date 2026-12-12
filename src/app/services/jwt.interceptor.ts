import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { catchError, throwError } from 'rxjs';

/**
 * Agrega el JWT a cada petición y centraliza el manejo de sesiones vencidas.
 *
 * Si el backend responde 401 (token expirado o inválido) se limpia la sesión
 * y se redirige al login. Se excluye el propio login para no interferir con
 * el mensaje de "usuario o contraseña inválidos".
 */
export const jwtInterceptor: HttpInterceptorFn = (req, next) => {
  const router = inject(Router);
  const token = localStorage.getItem('token');

  const peticion = token
    ? req.clone({
        setHeaders: {
          Authorization: `Bearer ${token}`,
        },
      })
    : req;

  return next(peticion).pipe(
    catchError((error: HttpErrorResponse) => {
      const esLogin = req.url.includes('/api/auth/login');

      if (error.status === 401 && !esLogin) {
        localStorage.removeItem('token');
        localStorage.removeItem('username');
        router.navigate(['/login']);
      }

      return throwError(() => error);
    })
  );
};
