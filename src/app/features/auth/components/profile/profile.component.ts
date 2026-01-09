import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

import { UserService, UserProfile } from '../../services/profile.service';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './profile.component.html',
  styleUrls: ['./profile.component.scss']
})
export class ProfileComponent implements OnInit {
  private userService = inject(UserService);
  private router = inject(Router);

  userProfile: UserProfile | null = null;
  isLoading = true;
  errorMessage = '';

  ngOnInit() {
    this.loadUserProfile();
  }

  /**
   * Cargar perfil del usuario desde la API
   */
  loadUserProfile(): void {
    this.isLoading = true;
    this.errorMessage = '';
    
    this.userService.getUserProfile().subscribe({
      next: (profile) => {
        console.log('✅ Perfil de usuario cargado:', profile);
        this.userProfile = profile;
        this.isLoading = false;
      },
      error: (error) => {
        console.error('❌ Error cargando perfil:', error);
        this.errorMessage = error.error || 'Error al cargar el perfil';
        this.isLoading = false;
      }
    });
  }



  /**
   * Navegar a la galería de gatos
   */
  goToCats(): void {
    this.router.navigate(['/cats']);
  }

  /**
   * Refrescar información del usuario
   */
  refreshProfile(): void {
    this.loadUserProfile();
  }

  /**
   * Limpiar mensaje de error
   */
  clearError(): void {
    this.errorMessage = '';
  }

  /**
   * Formatear fecha
   */
  formatDate(dateString: string | undefined): string {
    if (!dateString) return 'No disponible';
    
    try {
      const date = new Date(dateString);
      return new Intl.DateTimeFormat('es-CO', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      }).format(date);
    } catch (error) {
      return 'Fecha inválida';
    }
  }

  /**
   * Obtener propiedades del perfil para mostrar
   */
  getProfileProperties(): Array<{key: string, value: any, label: string, icon: string}> {
    if (!this.userProfile) return [];

    const properties = [];

    if (this.userProfile.email) {
      properties.push({
        key: 'email',
        value: this.userProfile.email,
        label: 'Email',
        icon: 'bi-envelope'
      });
    }

    if (this.userProfile.name) {
      properties.push({
        key: 'name',
        value: this.userProfile.name,
        label: 'Nombre',
        icon: 'bi-person'
      });
    }

    if (this.userProfile.createdAt) {
      properties.push({
        key: 'createdAt',
        value: this.formatDate(this.userProfile.createdAt),
        label: 'Fecha de Registro',
        icon: 'bi-calendar-plus'
      });
    }

    if (this.userProfile.updatedAt) {
      properties.push({
        key: 'updatedAt',
        value: this.formatDate(this.userProfile.updatedAt),
        label: 'Última Actualización',
        icon: 'bi-clock-history'
      });
    }

    // Agregar otras propiedades dinámicamente
    Object.keys(this.userProfile).forEach(key => {
      if (!['id', 'email', 'name', 'createdAt', 'updatedAt'].includes(key)) {
        properties.push({
          key,
          value: this.userProfile![key],
          label: this.formatLabel(key),
          icon: 'bi-info-circle'
        });
      }
    });

    return properties;
  }

  /**
   * Formatear etiqueta de propiedad
   */
  private formatLabel(key: string): string {
    return key
      .replace(/([A-Z])/g, ' $1')
      .replace(/^./, str => str.toUpperCase())
      .trim();
  }
}
