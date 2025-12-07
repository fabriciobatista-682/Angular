import { CanActivateFn, Router } from '@angular/router';
import { CanActivate, Route } from '@angular/router';
import { AuthService } from '../service/authservice';
import { inject, Inject } from '@angular/core';

export const authGuard: CanActivateFn = (route, state) => {
  const authService = inject(AuthService);
  const router = inject(Router)

  if (authService.estaLogado()) {
    return true;
  } else {
    alert("Acesso negado! Faça loguin primeiro.");
    router.navigate(['/loguin']);
    return false;
  }
};
