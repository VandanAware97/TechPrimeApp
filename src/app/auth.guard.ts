// auth.guard.ts
import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { LoginServices } from './services/login-services';

export const authGuard: CanActivateFn = () => {
  const authService = inject(LoginServices);
  const router = inject(Router);

  if (authService.currentUser()) {
    return true;
  } else {
    router.navigate(['/login']);
    return false;
  }
};