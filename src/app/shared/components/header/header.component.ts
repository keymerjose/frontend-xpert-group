import { Component, inject, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { Subscription } from 'rxjs';

import { AuthService } from '../../../features/auth/services/auth.service';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss']
})
export class HeaderComponent implements OnInit, OnDestroy {
  private authService = inject(AuthService);
  private router = inject(Router);
  
  title = 'Frontend Xpert Group';
  isMobileMenuOpen = false;
  isAuthenticated = false;
  
  private authSubscription?: Subscription;

  ngOnInit() {
    console.log('🏠 HeaderComponent inicializado');
    
    // Suscribirse a cambios en el estado de autenticación
    this.authSubscription = this.authService.authStatus$.subscribe(
      isAuth => {
        console.log(`🔐 Header recibió cambio de estado: ${isAuth}`);
        this.isAuthenticated = isAuth;
      }
    );
    
    // Verificar estado inicial
    this.authService.updateAuthStatus();
  }

  ngOnDestroy() {
    console.log('🏠 HeaderComponent destruido');
    if (this.authSubscription) {
      this.authSubscription.unsubscribe();
    }
  }

  /**
   * Toggle del menú móvil
   */
  toggleMobileMenu(): void {
    this.isMobileMenuOpen = !this.isMobileMenuOpen;
  }

  /**
   * Cerrar menú móvil
   */
  closeMobileMenu(): void {
    this.isMobileMenuOpen = false;
  }

  /**
   * Cerrar sesión
   */
  logout(): void {
    console.log('🚪 Cerrando sesión desde header...');
    this.authService.clearToken();
    this.closeMobileMenu();
    this.router.navigate(['/login']);
  }
}