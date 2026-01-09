import { Injectable } from '@angular/core';

export interface CookieOptions {
  expires?: number; // días
  path?: string;
  domain?: string;
  secure?: boolean;
  sameSite?: 'strict' | 'lax' | 'none';
}

@Injectable({
  providedIn: 'root'
})
export class CookieService {

  /**
   * Establecer una cookie
   */
  set(name: string, value: string, options: CookieOptions = {}): void {
    const {
      expires = 7,
      path = '/',
      domain,
      secure = false,
      sameSite = 'lax'
    } = options;

    let cookieString = `${encodeURIComponent(name)}=${encodeURIComponent(value)}`;
    
    // Agregar fecha de expiración
    if (expires) {
      const date = new Date();
      date.setTime(date.getTime() + (expires * 24 * 60 * 60 * 1000));
      cookieString += `; expires=${date.toUTCString()}`;
    }

    // Agregar path
    cookieString += `; path=${path}`;

    // Agregar domain si se especifica
    if (domain) {
      cookieString += `; domain=${domain}`;
    }

    // Agregar secure flag
    if (secure) {
      cookieString += `; secure`;
    }

    // Agregar SameSite
    cookieString += `; samesite=${sameSite}`;

    document.cookie = cookieString;
    console.log(`🍪 Cookie '${name}' establecida`);
  }

  /**
   * Obtener una cookie
   */
  get(name: string): string | undefined {
    const nameEQ = encodeURIComponent(name) + '=';
    const cookies = document.cookie.split(';');

    for (let cookie of cookies) {
      cookie = cookie.trim();
      if (cookie.indexOf(nameEQ) === 0) {
        const value = decodeURIComponent(cookie.substring(nameEQ.length));
        console.log(`🍪 Cookie '${name}': encontrada`);
        return value;
      }
    }

    console.log(`🍪 Cookie '${name}': no encontrada`);
    return undefined;
  }

  /**
   * Eliminar una cookie
   */
  remove(name: string, path: string = '/', domain?: string): void {
    let cookieString = `${encodeURIComponent(name)}=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=${path}`;
    
    if (domain) {
      cookieString += `; domain=${domain}`;
    }

    document.cookie = cookieString;
    console.log(`🍪 Cookie '${name}' eliminada`);
  }

  /**
   * Verificar si una cookie existe
   */
  exists(name: string): boolean {
    return this.get(name) !== undefined;
  }

  /**
   * Establecer cookie segura (para tokens)
   */
  setSecure(name: string, value: string, days: number = 7): void {
    this.set(name, value, {
      expires: days,
      secure: window.location.protocol === 'https:',
      sameSite: 'strict'
    });
  }

  /**
   * Obtener todas las cookies
   */
  getAll(): { [key: string]: string } {
    const cookies: { [key: string]: string } = {};
    
    if (document.cookie) {
      document.cookie.split(';').forEach(cookie => {
        const [name, ...rest] = cookie.trim().split('=');
        if (name && rest.length > 0) {
          cookies[decodeURIComponent(name)] = decodeURIComponent(rest.join('='));
        }
      });
    }

    return cookies;
  }

  /**
   * Limpiar todas las cookies de la aplicación
   */
  clearAll(): void {
    const cookies = this.getAll();
    Object.keys(cookies).forEach(cookieName => {
      if (cookieName.startsWith('app_')) {
        this.remove(cookieName);
      }
    });
    console.log('🍪 Todas las cookies de la app eliminadas');
  }
}