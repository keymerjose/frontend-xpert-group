import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { DataService } from '@core/interfaces/services.interface';
import { ApiResponse, PaginatedResponse, PaginationParams } from '@core/interfaces/common.interface';
import { environment } from '../../../environments/environment';

/**
 * Servicio base genérico que implementa operaciones CRUD
 * Principios aplicados:
 * - SRP: Responsabilidad única de manejo de datos
 * - OCP: Abierto para extensión, cerrado para modificación
 * - LSP: Puede ser sustituido por cualquier implementación
 * - DIP: Depende de abstracciones (interfaces)
 */
@Injectable()
export abstract class BaseDataService<T> implements DataService<T> {
  protected abstract endpoint: string;

  constructor(protected http: HttpClient) {}

  private get baseUrl(): string {
    return `${environment.apiUrl}/${this.endpoint}`;
  }

  getAll(params?: PaginationParams): Observable<PaginatedResponse<T>> {
    let httpParams = new HttpParams();
    
    if (params) {
      if (params.page) httpParams = httpParams.set('page', params.page.toString());
      if (params.limit) httpParams = httpParams.set('limit', params.limit.toString());
      if (params.sortBy) httpParams = httpParams.set('sortBy', params.sortBy);
      if (params.sortOrder) httpParams = httpParams.set('sortOrder', params.sortOrder);
    }

    return this.http.get<PaginatedResponse<T>>(this.baseUrl, { params: httpParams });
  }

  getById(id: string): Observable<ApiResponse<T>> {
    return this.http.get<ApiResponse<T>>(`${this.baseUrl}/${id}`);
  }

  create(item: Partial<T>): Observable<ApiResponse<T>> {
    return this.http.post<ApiResponse<T>>(this.baseUrl, item);
  }

  update(id: string, item: Partial<T>): Observable<ApiResponse<T>> {
    return this.http.put<ApiResponse<T>>(`${this.baseUrl}/${id}`, item);
  }

  delete(id: string): Observable<ApiResponse<boolean>> {
    return this.http.delete<ApiResponse<boolean>>(`${this.baseUrl}/${id}`);
  }

  /**
   * Método protegido para extensiones personalizadas
   */
  protected customRequest<R>(method: string, endpoint: string, body?: any): Observable<R> {
    const url = `${this.baseUrl}/${endpoint}`;
    
    switch (method.toUpperCase()) {
      case 'GET':
        return this.http.get<R>(url);
      case 'POST':
        return this.http.post<R>(url, body);
      case 'PUT':
        return this.http.put<R>(url, body);
      case 'PATCH':
        return this.http.patch<R>(url, body);
      case 'DELETE':
        return this.http.delete<R>(url);
      default:
        throw new Error(`Método HTTP no soportado: ${method}`);
    }
  }
}