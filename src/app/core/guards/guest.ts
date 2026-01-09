import { Injectable, inject } from '@angular/core';
import { CanActivate, Router } from '@angular/router';
import { AuthService } from '../../features/auth/services/auth.service';

@Injectable({
  providedIn: 'root'
})
export class GuestGuard implements CanActivate {
  private authService = inject(AuthService);
  private router = inject(Router);

  canActivate(): boolean {
    console.log('👤 GuestGuard: Verificando si es invitado...');
    
    if (this.authService.isAuthenticated()) {
      console.log('✅ Usuario ya autenticado - redirigiendo a home');
      this.router.navigate(['/home']);
      return false;
    } else {
      console.log('👤 Usuario invitado - puede acceder a login/register');
      return true;
    }
  }
}