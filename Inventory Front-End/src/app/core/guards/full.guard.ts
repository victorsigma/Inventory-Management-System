import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../services/auth.service';
import { inject } from '@angular/core';

export const fullGuard: CanActivateFn = (route, state) => {
  const authService = inject(AuthService);
  const router = inject(Router);

  if (!authService.isLoggedIn()) {
    router.navigate(['/auth/login']);
    return false;
  }

  const rolesPermitidos = route.data['roles'] as string[];
  const rolUsuario = authService.getRol();

  if (rolesPermitidos && !rolesPermitidos.includes(rolUsuario)) {
    router.navigate(['/auth/login']);
    return false;
  }

  return true;
};
