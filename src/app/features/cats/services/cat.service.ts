import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpErrorResponse, HttpParams } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { map, catchError } from 'rxjs/operators';
import { 
  CatBreed, 
  CatImage, 
  BreedsListResponse, 
  BreedsSearchResponse, 
  BreedDetailResponse,
  ImagesResponse 
} from '../interfaces/cat.interface';
import { environment } from 'src/environments/environment';

@Injectable({
  providedIn: 'root'
})
export class CatsService {
  private http = inject(HttpClient);
  private apiUrl = environment.apiUrl + '/cats';

  /**
   * Obtener todas las razas de gatos
   */
  getAllBreeds(): Observable<CatBreed[]> {
    console.log('🐱 Obteniendo todas las razas...');
    console.log('🔗 URL:', `${this.apiUrl}/breeds`);
    
    // El interceptor agregará automáticamente el token desde app_auth_token
    return this.http.get<BreedsListResponse>(`${this.apiUrl}/breeds`).pipe(
      map(response => {
        console.log('✅ Respuesta de breeds:', response);
        
        if (response && response.breeds && Array.isArray(response.breeds)) {
          console.log(`📊 Total de razas: ${response.total}, Cargadas: ${response.breeds.length}`);
          return response.breeds;
        } else {
          console.warn('⚠️ Estructura de respuesta inesperada:', response);
          return [];
        }
      }),
      catchError(error => this.handleError(error, 'obtener todas las razas'))
    );
  }

  /**
   * Buscar razas por nombre
   * Endpoint: GET /api/cats/breeds/search?q=query
   * Respuesta: { message, query, total, breeds: [] }
   */
  searchBreeds(query: string): Observable<CatBreed[]> {
    console.log('🔍 Buscando razas con query:', query);
    
    const params = new HttpParams().set('q', query.trim());
    
    return this.http.get<BreedsSearchResponse>(`${this.apiUrl}/breeds/search`, { params }).pipe(
      map(response => {
        console.log('✅ Búsqueda completada:', response);
        
        if (response && response.breeds && Array.isArray(response.breeds)) {
          console.log(`🔍 Query: "${response.query}", Total: ${response.total}, Encontradas: ${response.breeds.length}`);
          return response.breeds;
        } else {
          console.warn('⚠️ Estructura de respuesta de búsqueda inesperada:', response);
          return [];
        }
      }),
      catchError(error => this.handleError(error, 'buscar razas'))
    );
  }

  /**
   * Obtener información de una raza específica
   * Endpoint: GET /api/cats/breeds/:breedId
   * Respuesta: { message, breed: {} }
   */
  getBreedById(breedId: string): Observable<CatBreed> {
    console.log('🐱 Obteniendo raza por ID:', breedId);
    
    return this.http.get<BreedDetailResponse>(`${this.apiUrl}/breeds/${breedId}`).pipe(
      map(response => {
        console.log('✅ Raza obtenida:', response);
        
        if (response && response.breed && response.breed.id) {
          console.log(`📋 Raza cargada: ${response.breed.name} (${response.breed.id})`);
          return response.breed;
        } else {
          console.warn('⚠️ Estructura de respuesta de detalle inesperada:', response);
          throw new Error(`Raza con ID "${breedId}" no encontrada`);
        }
      }),
      catchError(error => this.handleError(error, `obtener raza ${breedId}`))
    );
  }

  /**
   * Obtener imágenes de una raza específica
   * Endpoint: GET /api/cats/imagesbybreedid?breed_id=breedId
   * Respuesta: { message, breedId, total, images: [] }
   */
  getImagesByBreedId(breedId: string): Observable<CatImage[]> {
    console.log('📸 Obteniendo imágenes para raza:', breedId);
    
    const params = new HttpParams().set('breed_id', breedId);
    
    return this.http.get<ImagesResponse>(`${this.apiUrl}/imagesbybreedid`, { params }).pipe(
      map(response => {
        console.log('✅ Imágenes obtenidas:', response);
        
        if (response && response.images && Array.isArray(response.images)) {
          console.log(`📸 Breed: ${response.breedId}, Total: ${response.total}, Cargadas: ${response.images.length}`);
          return response.images;
        } else {
          console.warn('⚠️ No se encontraron imágenes o estructura inesperada:', response);
          return [];
        }
      }),
      catchError(error => this.handleError(error, `obtener imágenes para raza ${breedId}`))
    );
  }

  /**
   * Manejar errores de la API con contexto mejorado
   */
  private handleError(error: HttpErrorResponse, context: string): Observable<never> {
    console.error(`❌ Error al ${context}:`, error);
    
    let errorMessage = `Error al ${context}`;
    
    if (error.error instanceof ErrorEvent) {
      // Error del lado del cliente
      errorMessage = `Error de conexión: ${error.error.message}`;
    } else {
      // Error del lado del servidor
      if (error.error?.message) {
        errorMessage = error.error.message;
      } else {
        switch (error.status) {
          case 401:
            errorMessage = 'No autorizado. Verifica que tengas una sesión válida.';
            console.log('🔍 Revisar cookie app_auth_token en Developer Tools');
            break;
          case 403:
            errorMessage = 'Acceso denegado. No tienes permisos suficientes.';
            break;
          case 400:
            errorMessage = `Solicitud inválida al ${context}`;
            break;
          case 404:
            errorMessage = `No encontrado al ${context}`;
            break;
          case 500:
            errorMessage = `Error interno del servidor al ${context}`;
            break;
          case 0:
            errorMessage = 'No se pudo conectar al servidor. Verifica tu conexión.';
            break;
          default:
            errorMessage = `Error ${error.status} al ${context}: ${error.statusText}`;
        }
      }
    }

    return throwError(() => ({ error: errorMessage, status: error.status }));
  }

  /**
   * Método auxiliar para validar si una URL de imagen es válida
   */
  isValidImageUrl(url: string): boolean {
    return !!(url && (url.startsWith('http://') || url.startsWith('https://')));
}

  /**
   * Método auxiliar para obtener información resumida de una raza
   */
  getBreedSummary(breed: CatBreed): string {
    const parts = [];
    if (breed.origin) parts.push(`Origen: ${breed.origin}`);
    if (breed.lifeSpan) parts.push(`Vida: ${breed.lifeSpan} años`);
    if (breed.temperament) {
      const traits = breed.temperament.split(', ').slice(0, 3).join(', ');
      parts.push(`Temperamento: ${traits}`);
    }
    return parts.join(' • ');
  }
}