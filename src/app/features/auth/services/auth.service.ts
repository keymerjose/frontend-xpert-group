import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpErrorResponse, HttpHeaders } from '@angular/common/http';
import { Observable, throwError, BehaviorSubject } from 'rxjs';
import { map, catchError } from 'rxjs/operators';
import { CookieService } from '../../../core/services/cookieservice';
import { 
  RegisterRequest, 
  RegisterResponse, 
  LoginRequest, 
  LoginResponse,
  ApiResponse,
  User 
} from '../interfaces/auth.interface';
import { environment } from 'src/environments/environment';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private http = inject(HttpClient);
  private cookieService = inject(CookieService);
  private apiUrl = environment.apiUrl + '/users'; // Tu API backend

  // Nombres de las cookies
  private readonly TOKEN_COOKIE = 'app_auth_token';
  private readonly USER_COOKIE = 'app_user_data';

  // 🔄 Observable para el estado de autenticación
  private authStatusSubject = new BehaviorSubject<boolean>(false);
  public authStatus$: Observable<boolean> = this.authStatusSubject.asObservable();

  register(userData: RegisterRequest): Observable<RegisterResponse> {
    return this.http.post<any>(`${this.apiUrl}/register`, userData)
      .pipe(
        map(response => this.handleAuthResponse(response, 'Usuario registrado exitosamente')),
        catchError(error => this.handleError(error))
      );
  }

  login(credentials: LoginRequest): Observable<LoginResponse> {
    const headers = new HttpHeaders({
      'Content-Type': 'application/json',
      'Accept': 'application/json'
    });

    console.log('🔐 Enviando datos de login:', { email: credentials.email, password: '***' });

    return this.http.post<any>(`${this.apiUrl}/login`, credentials, { headers })
      .pipe(
        map(response => {
          console.log('✅ Login exitoso:', response);
          const authResponse = this.handleAuthResponse(response, 'Login exitoso');
          
          // Guardar en cookies
          if (authResponse.token) {
            this.saveToken(authResponse.token);
          }
          if (authResponse.user) {
            this.saveUser(authResponse.user);
          }
          
          return authResponse;
        }),
        catchError(error => {
          console.error('❌ Error en login:', error);
          return this.handleError(error);
        })
      );
  }

  private handleAuthResponse(response: any, defaultMessage: string): RegisterResponse | LoginResponse {
    console.log('🔄 Procesando respuesta:', response);
    
    if (response.success !== undefined) {
      return {
        success: response.success,
        message: response.message || defaultMessage,
        user: this.extractUserData(response.data || response.user),
        token: response.token || response.data?.token
      };
    } else if (response.data) {
      return {
        success: true,
        message: response.message || defaultMessage,
        user: this.extractUserData(response.data),
        token: response.data.token || response.token
      };
    } else {
      return {
        success: true,
        message: defaultMessage,
        user: this.extractUserData(response),
        token: response.token
      };
    }
  }

  private extractUserData(userData: any): User | undefined {
    console.log('👤 Extrayendo datos de usuario:', userData);
    
    if (!userData) {
      console.log('⚠️ No hay datos de usuario');
      return undefined;
    }

    let fullName = '';
    if (userData.firstName && userData.lastName) {
      fullName = `${userData.firstName} ${userData.lastName}`.trim();
    } else if (userData.name) {
      fullName = userData.name.toString().trim();
    } else if (userData.firstName) {
      fullName = userData.firstName.toString().trim();
    } else if (userData.lastName) {
      fullName = userData.lastName.toString().trim();
    }

    const extractedUser = {
      id: userData.id || userData._id || userData.userId,
      email: userData.email,
      firstName: userData.firstName || userData.first_name,
      lastName: userData.lastName || userData.last_name,
      name: fullName,
      phone: userData.phone
    };

    console.log('✅ Usuario extraído:', extractedUser);
    return extractedUser;
  }

  private handleError(error: HttpErrorResponse): Observable<never> {
    let errorMessage = 'Ocurrió un error inesperado';
    if (error.error instanceof ErrorEvent) {
      // Error del lado del cliente
      errorMessage = `Error: ${error.error.message}`;
    } else {
      // Error del lado del servidor
      if (error.error?.error) {
        errorMessage = error.error.error;
      } else {
        switch (error.status) {
          case 400:
            errorMessage = 'Datos inválidos';
            break;
          case 401:
            errorMessage = 'Credenciales incorrectas';
            break;
          case 409:
            errorMessage = 'El usuario ya existe';
            break;
          case 500:
            errorMessage = 'Error interno del servidor';
            break;
          default:
            errorMessage = `Error: ${error.status} - ${error.message}`;
        }
      }
    }

    console.error('Error en AuthService:', error);
    return throwError(() => ({ error: errorMessage }));
  }

  // Métodos adicionales útiles
  logout(): void {
    console.log('🚪 Cerrando sesión...');
    this.cookieService.remove(this.TOKEN_COOKIE);
    this.cookieService.remove(this.USER_COOKIE);
    // No eliminamos el email recordado
    console.log('✅ Sesión cerrada');
  }

  saveToken(token: string, rememberMe: boolean = false): void {
    const days = rememberMe ? 30 : 7; // 30 días si "recordarme", 7 días normal
    this.cookieService.setSecure(this.TOKEN_COOKIE, token, days);
    console.log('🔐 Token guardado en cookie');
  }

  getToken(): string | null {
    const token = this.cookieService.get(this.TOKEN_COOKIE);
    return token || null;
  }

  saveUser(user: User): void {
    const userData = JSON.stringify(user);
    this.cookieService.set(this.USER_COOKIE, userData, { expires: 7 });
    console.log('👤 Usuario guardado en cookie');
  }

  getUser(): User | null {
    const userStr = this.cookieService.get(this.USER_COOKIE);
    if (userStr) {
      try {
        return JSON.parse(userStr);
      } catch (error) {
        console.error('Error parsing user data from cookie:', error);
        this.cookieService.remove(this.USER_COOKIE);
        return null;
      }
    }
    return null;
  }

  /**
   * Verificar si el usuario está autenticado
   */
  isAuthenticated(): boolean {
    const token = this.getToken();
    if (!token) {
      console.log('❌ No hay token en app_auth_token');
      return false;
    }
    
    const isValid = !this.isTokenExpired(token);
    console.log(`🔐 Token válido: ${isValid}`);
    return isValid;
  }

  /**
   * Actualizar el estado de autenticación y notificar a los observadores
   */
  updateAuthStatus(): void {
    const isAuth = this.isAuthenticated();
    console.log(`🔄 Actualizando estado de autenticación: ${isAuth}`);
    this.authStatusSubject.next(isAuth);
  }

  /**
   * Limpiar token y actualizar estado
   */
  clearToken(): void {
    // Eliminar la cookie app_auth_token
    document.cookie = 'app_auth_token=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/; domain=' + window.location.hostname;
    document.cookie = 'app_user_data=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/; domain=' + window.location.hostname;
    console.log('🗑️ Cookies eliminadas');
    
    // Actualizar estado
    this.updateAuthStatus();
  }

  /**
   * Método para llamar después del login exitoso
   */
  onLoginSuccess(): void {
    console.log('✅ Login exitoso - actualizando estado');
    this.updateAuthStatus();
  }

  /**
   * Verificar el estado del token (para debugging)
   */
  debugToken(): void {
    console.log('🔍 === DEBUG TOKEN ===');
    console.log('🍪 Todas las cookies:', document.cookie);
    
    const token = this.getToken();
    if (token) {
      console.log('✅ Token encontrado:', token.substring(0, 50) + '...');
      console.log('🔐 Token válido:', !this.isTokenExpired(token));
      
      try {
        const payload = JSON.parse(atob(token.split('.')[1]));
        console.log('📄 Payload del token:', payload);
      } catch (error) {
        console.error('❌ Error al decodificar token:', error);
      }
    } else {
      console.log('❌ No hay token en app_auth_token');
    }
    console.log('===================');
  }

  /**
   * Verificar si el token ha expirado
   */
  private isTokenExpired(token: string): boolean {
    try {
      const payload = JSON.parse(atob(token.split('.')[1]));
      const currentTime = Math.floor(Date.now() / 1000);
      
      if (payload.exp) {
        const isExpired = payload.exp < currentTime;
        console.log(`⏰ Token expira: ${new Date(payload.exp * 1000)}`);
        console.log(`⏰ Tiempo actual: ${new Date()}`);
        console.log(`⏰ Token expirado: ${isExpired}`);
        return isExpired;
      }
      
      return false;
    } catch (error) {
      console.error('❌ Error al verificar expiración del token:', error);
      return true;
    }
  }
}
