import { Observable } from 'rxjs';
import { ApiResponse, PaginatedResponse, PaginationParams } from './common.interface';

/**
 * Interface genérica para servicios de datos
 * Principio DIP: Dependency Inversion Principle
 */
export interface DataService<T> {
  getAll(params?: PaginationParams): Observable<PaginatedResponse<T>>;
  getById(id: string): Observable<ApiResponse<T>>;
  create(item: Partial<T>): Observable<ApiResponse<T>>;
  update(id: string, item: Partial<T>): Observable<ApiResponse<T>>;
  delete(id: string): Observable<ApiResponse<boolean>>;
}

/**
 * Interface para servicios de autenticación
 */
export interface AuthService {
  login(credentials: LoginCredentials): Observable<AuthResponse>;
  logout(): Observable<void>;
  isAuthenticated(): boolean;
  getCurrentUser(): Observable<User | null>;
  refreshToken(): Observable<AuthResponse>;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface AuthResponse {
  token: string;
  refreshToken: string;
  user: User;
  expiresIn: number;
}

export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  role: UserRole;
}

export enum UserRole {
  ADMIN = 'admin',
  USER = 'user',
  MODERATOR = 'moderator'
}