/**
 * Interface base para entidades
 * Principio ISP: Interface segregation principle
 */
export interface BaseEntity {
  id: string;
  createdAt: Date;
  updatedAt: Date;
}

/**
 * Interface para objetos que pueden ser eliminados
 */
export interface Deletable {
  deletedAt?: Date;
  isDeleted?: boolean;
}

/**
 * Interface para objetos auditables
 */
export interface Auditable {
  createdBy: string;
  updatedBy: string;
}

/**
 * Interface para respuestas de API
 */
export interface ApiResponse<T> {
  data: T;
  message: string;
  success: boolean;
  timestamp: Date;
}

/**
 * Interface para paginación
 */
export interface PaginationParams {
  page: number;
  limit: number;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
}

export interface PaginatedResponse<T> extends ApiResponse<T[]> {
  pagination: {
    currentPage: number;
    totalPages: number;
    totalItems: number;
    itemsPerPage: number;
  };
}