import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AuthService } from '../auth/services/auth.service';

/**
 * Componente Home
 * Implementa principio SRP: Página principal de la aplicación
 */
@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss']
})
export class HomeComponent implements OnInit {
  private authService = inject(AuthService);
  constructor() {
    // Forzar actualización después de un pequeño delay
    setTimeout(() => {
      this.authService.updateAuthStatus();
    }, 1000);
  }
  title = 'Bienvenido';

  ngOnInit(): void {
    // Lógica de inicialización si es necesaria
  }
}