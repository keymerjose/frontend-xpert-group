import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { BaseDataService } from './base-data.service';
import { Injectable } from '@angular/core';
import { environment } from '../../../environments/environment';

// Implementación de prueba del servicio base
@Injectable()
class TestDataService extends BaseDataService<any> {
  protected endpoint = 'test-items';
}

/**
 * Pruebas unitarias para BaseDataService
 * Verifica principios SOLID y funcionalidad CRUD
 */
describe('BaseDataService', () => {
  let service: TestDataService;
  let httpMock: HttpTestingController;
  const baseUrl = `${environment.apiUrl}/test-items`;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [TestDataService]
    });
    
    service = TestBed.inject(TestDataService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  describe('getAll', () => {
    it('should fetch all items without params', () => {
      const mockResponse = {
        data: [{ id: '1', name: 'Test' }],
        success: true,
        message: 'Success',
        timestamp: new Date(),
        pagination: {
          currentPage: 1,
          totalPages: 1,
          totalItems: 1,
          itemsPerPage: 10
        }
      };

      service.getAll().subscribe(response => {
        expect(response).toEqual(mockResponse);
      });

      const req = httpMock.expectOne(baseUrl);
      expect(req.request.method).toBe('GET');
      expect(req.request.params.keys().length).toBe(0);
      req.flush(mockResponse);
    });

    it('should fetch all items with pagination params', () => {
      const params = {
        page: 2,
        limit: 5,
        sortBy: 'name',
        sortOrder: 'asc' as const
      };

      service.getAll(params).subscribe();

      const req = httpMock.expectOne(request => 
        request.url === baseUrl && 
        request.params.get('page') === '2' &&
        request.params.get('limit') === '5' &&
        request.params.get('sortBy') === 'name' &&
        request.params.get('sortOrder') === 'asc'
      );
      
      expect(req.request.method).toBe('GET');
      req.flush({});
    });
  });

  describe('getById', () => {
    it('should fetch item by id', () => {
      const itemId = '123';
      const mockResponse = {
        data: { id: itemId, name: 'Test Item' },
        success: true,
        message: 'Success',
        timestamp: new Date()
      };

      service.getById(itemId).subscribe(response => {
        expect(response).toEqual(mockResponse);
      });

      const req = httpMock.expectOne(`${baseUrl}/${itemId}`);
      expect(req.request.method).toBe('GET');
      req.flush(mockResponse);
    });
  });

  describe('create', () => {
    it('should create new item', () => {
      const newItem = { name: 'New Item' };
      const mockResponse = {
        data: { id: '456', ...newItem },
        success: true,
        message: 'Created',
        timestamp: new Date()
      };

      service.create(newItem).subscribe(response => {
        expect(response).toEqual(mockResponse);
      });

      const req = httpMock.expectOne(baseUrl);
      expect(req.request.method).toBe('POST');
      expect(req.request.body).toEqual(newItem);
      req.flush(mockResponse);
    });
  });

  describe('update', () => {
    it('should update existing item', () => {
      const itemId = '789';
      const updateData = { name: 'Updated Item' };
      const mockResponse = {
        data: { id: itemId, ...updateData },
        success: true,
        message: 'Updated',
        timestamp: new Date()
      };

      service.update(itemId, updateData).subscribe(response => {
        expect(response).toEqual(mockResponse);
      });

      const req = httpMock.expectOne(`${baseUrl}/${itemId}`);
      expect(req.request.method).toBe('PUT');
      expect(req.request.body).toEqual(updateData);
      req.flush(mockResponse);
    });
  });

  describe('delete', () => {
    it('should delete item', () => {
      const itemId = '999';
      const mockResponse = {
        data: true,
        success: true,
        message: 'Deleted',
        timestamp: new Date()
      };

      service.delete(itemId).subscribe(response => {
        expect(response).toEqual(mockResponse);
      });

      const req = httpMock.expectOne(`${baseUrl}/${itemId}`);
      expect(req.request.method).toBe('DELETE');
      req.flush(mockResponse);
    });
  });

  describe('customRequest', () => {
    it('should handle GET custom request', () => {
      const endpoint = 'custom-endpoint';
      const mockData = { custom: 'data' };

      (service as any).customRequest('GET', endpoint).subscribe(response => {
        expect(response).toEqual(mockData);
      });

      const req = httpMock.expectOne(`${baseUrl}/${endpoint}`);
      expect(req.request.method).toBe('GET');
      req.flush(mockData);
    });

    it('should handle POST custom request with body', () => {
      const endpoint = 'custom-post';
      const body = { data: 'test' };
      const mockResponse = { success: true };

      (service as any).customRequest('POST', endpoint, body).subscribe(response => {
        expect(response).toEqual(mockResponse);
      });

      const req = httpMock.expectOne(`${baseUrl}/${endpoint}`);
      expect(req.request.method).toBe('POST');
      expect(req.request.body).toEqual(body);
      req.flush(mockResponse);
    });

    it('should throw error for unsupported HTTP method', () => {
      expect(() => {
        (service as any).customRequest('INVALID', 'endpoint');
      }).toThrowError('Método HTTP no soportado: INVALID');
    });
  });
});