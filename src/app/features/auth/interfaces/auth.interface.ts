export interface RegisterRequest {
  name: string;
  email: string;
  password: string;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface User {
  id: string;
  email: string;
  name?: string;
}

export interface RegisterResponse {
  success: boolean;
  message?: string;
  user?: User;
  data?: any; // Para manejar diferentes estructuras de respuesta
  token?: string;
}

export interface LoginResponse {
  success: boolean;
  message?: string;
  token?: string;
  user?: User;
  data?: any; // Para manejar diferentes estructuras de respuesta
}

export interface ApiResponse<T = any> {
  success: boolean;
  message: string;
  data: T;
}