import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { map, catchError } from 'rxjs/operators';

export interface UserProfile {
  id?: string;
  email?: string;
  name?: string;
  createdAt?: string;
  updatedAt?: string;
  // Agrega más campos según lo que regrese tu API
  [key: string]: any;
}

export interface UserProfileResponse {
  message?: string;
  user?: UserProfile;
  profile?: UserProfile;
  data?: UserProfile;
  // Estructura flexible para diferentes formatos de respuesta
}

@Injectable({
  providedIn: 'root'
})
export class UserService {
  private http = inject(HttpClient);
  private apiUrl = 'http://localhost:3000/api/users';

  /**
   * Obtener el perfil del usuario autenticado
   */
  getUserProfile(): Observable<UserProfile> {
    console.log('👤 Obteniendo perfil del usuario...');
    
    return this.http.get<UserProfileResponse>(`${this.apiUrl}/profile`).pipe(
      map(response => {
        console.log('✅ Respuesta del perfil:', response);
        
        // Manejar diferentes estructuras de respuesta
        if (response.user) {
          return response.user;
        } else if (response.profile) {
          return response.profile;
        } else if (response.data) {
          return response.data;
        } else if (response.message) {
          // Si solo hay mensaje, usar el objeto completo excepto el mensaje
          const { message, ...userData } = response;
          return userData as UserProfile;
        } else {
          // Si la respuesta es directamente el usuario
          return response as UserProfile;
        }
      }),
      catchError(error => this.handleError(error))
    );
  }

  /**
   * Manejar errores de la API
   */
  private handleError(error: HttpErrorResponse): Observable<never> {
    console.error('❌ Error en UserService:', error);
    
    let errorMessage = 'Error al obtener el perfil del usuario';
    
    if (error.error instanceof ErrorEvent) {
      errorMessage = `Error de conexión: ${error.error.message}`;
    } else {
      if (error.error?.message) {
        errorMessage = error.error.message;
      } else {
        switch (error.status) {
          case 401:
            errorMessage = 'No autorizado. Por favor, inicia sesión nuevamente.';
            break;
          case 403:
            errorMessage = 'Acceso denegado.';
            break;
          case 404:
            errorMessage = 'Usuario no encontrado.';
            break;
          case 500:
            errorMessage = 'Error interno del servidor.';
            break;
          case 0:
            errorMessage = 'No se pudo conectar al servidor.';
            break;
          default:
            errorMessage = `Error ${error.status}: ${error.statusText}`;
        }
      }
    }

    return throwError(() => ({ error: errorMessage, status: error.status }));
  }
}