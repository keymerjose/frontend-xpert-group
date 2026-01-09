import { HttpInterceptorFn } from '@angular/common/http';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  console.log('🚀 Interceptando petición a:', req.url);
  
  // Obtener el token de la cookie app_auth_token
  const token = getTokenFromCookies();
  
  if (token) {
    console.log('✅ Token encontrado:', token.substring(0, 50) + '...');
    
    const authReq = req.clone({
      headers: req.headers.set('Authorization', `Bearer ${token}`)
    });
    
    console.log('🔐 Header Authorization agregado:', authReq.headers.get('Authorization'));
    return next(authReq);
  }

  console.log('❌ No se encontró token, enviando petición sin autorización');
  return next(req);
};

/**
 * Función auxiliar para obtener el token de las cookies
 */
function getTokenFromCookies(): string | null {
  try {
    console.log('🔍 Buscando token en cookie "app_auth_token"...');
    
    if (!document.cookie) {
      console.log('❌ No hay cookies disponibles');
      return null;
    }

    const cookies = document.cookie.split(';');
    
    for (let cookie of cookies) {
      const [name, value] = cookie.trim().split('=');
      
      if (name === 'app_auth_token') {
        console.log('✅ Token encontrado en cookie app_auth_token');
        return decodeURIComponent(value);
      }
    }
    
    console.log('❌ Cookie "app_auth_token" no encontrada');
    console.log('🍪 Cookies disponibles:', cookies.map(c => c.trim().split('=')[0]));
    return null;
    
  } catch (error) {
    console.error('❌ Error al leer cookie app_auth_token:', error);
    return null;
  }
}