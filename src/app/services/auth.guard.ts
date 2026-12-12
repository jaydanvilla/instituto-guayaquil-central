import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from './auth.service';

/**
 * Guard funcional que protege las rutas del panel de administración.
 *
 * Permite el acceso solo si existe un token y aún no ha expirado. Si el token
 * falta o está vencido, limpia la sesión y redirige al login.
 */
export const authGuard: CanActivateFn = () => {
  const authService = inject(AuthService);
  const router = inject(Router);

  if (authService.isLoggedIn() && !authService.isTokenExpired()) {
    return true;
  }

  authService.logout();
  router.navigate(['/login']);
  return false;
};
