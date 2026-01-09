import { Injectable, inject } from '@angular/core';
import { CanActivate, CanActivateChild, Router, ActivatedRouteSnapshot, RouterStateSnapshot } from '@angular/router';
import { AuthService } from '../../features/auth/services/auth.service';

@Injectable({
  providedIn: 'root'
})
export class AuthGuard implements CanActivate, CanActivateChild {
  private authService = inject(AuthService);
  private router = inject(Router);

  canActivate(
    route: ActivatedRouteSnapshot,
    state: RouterStateSnapshot
  ): boolean {
    return this.checkAuth(state.url);
  }

  canActivateChild(
    childRoute: ActivatedRouteSnapshot,
    state: RouterStateSnapshot
  ): boolean {
    return this.checkAuth(state.url);
  }

  private checkAuth(url: string): boolean {
    console.log('🛡️ AuthGuard: Verificando autenticación...');
    
    if (this.authService.isAuthenticated()) {
      console.log('✅ Usuario autenticado - acceso permitido');
      return true;
    } else {
      console.log('❌ Usuario NO autenticado - redirigiendo a login');
      console.log('🔗 URL intentada:', url);
      
      // Guardar la URL que intentaba acceder para redirigir después del login
      localStorage.setItem('returnUrl', url);
      
      // Redirigir al login
      this.router.navigate(['/login']);
      return false;
    }
  }
}