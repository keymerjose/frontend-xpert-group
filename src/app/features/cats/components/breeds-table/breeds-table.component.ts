import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';

import { CatsService } from '../../services/cat.service';
import { CatBreed } from '../../interfaces/cat.interface';

@Component({
  selector: 'app-breeds-table',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './breeds-table.component.html',
  styleUrls: ['./breeds-table.component.scss']
})
export class BreedsTableComponent implements OnInit {
  private catsService = inject(CatsService);
  private router = inject(Router);

  // Propiedades del componente
  breeds: CatBreed[] = [];
  filteredBreeds: CatBreed[] = [];
  isLoading = false;
  errorMessage = '';
  searchTerm = '';
  
  // Propiedades para paginación
  currentPage = 1;
  itemsPerPage = 10;
  totalPages = 0;

  // Propiedades para ordenamiento
  sortColumn: keyof CatBreed = 'name';
  sortDirection: 'asc' | 'desc' = 'asc';

  ngOnInit() {
    this.loadBreeds();
  }

  /**
   * Cargar todas las razas
   */
  loadBreeds(): void {
    this.isLoading = true;
    this.errorMessage = '';

    this.catsService.getAllBreeds().subscribe({
      next: (breeds) => {
        console.log('✅ Razas cargadas para tabla:', breeds.length);
        this.breeds = breeds;
        this.filteredBreeds = [...breeds];
        this.calculatePagination();
        this.isLoading = false;
      },
      error: (error) => {
        console.error('❌ Error cargando razas para tabla:', error);
        this.errorMessage = error.error || 'Error al cargar las razas';
        this.isLoading = false;
      }
    });
  }

  /**
   * Filtrar razas por término de búsqueda
   */
  onSearchChange(): void {
    if (!this.searchTerm.trim()) {
      this.filteredBreeds = [...this.breeds];
    } else {
      const term = this.searchTerm.toLowerCase();
      this.filteredBreeds = this.breeds.filter(breed =>
        breed.name.toLowerCase().includes(term) ||
        breed.origin?.toLowerCase().includes(term) ||
        breed.temperament?.toLowerCase().includes(term)
      );
    }
    
    this.currentPage = 1; // Resetear a la primera página
    this.calculatePagination();
  }

  /**
   * Ordenar por columna
   */
  sort(column: keyof CatBreed): void {
    if (this.sortColumn === column) {
      this.sortDirection = this.sortDirection === 'asc' ? 'desc' : 'asc';
    } else {
      this.sortColumn = column;
      this.sortDirection = 'asc';
    }

    this.filteredBreeds.sort((a, b) => {
      const aValue = a[column] || '';
      const bValue = b[column] || '';
      
      let comparison = 0;
      if (aValue > bValue) comparison = 1;
      if (aValue < bValue) comparison = -1;
      
      return this.sortDirection === 'desc' ? comparison * -1 : comparison;
    });
  }

  /**
   * Calcular paginación
   */
  calculatePagination(): void {
    this.totalPages = Math.ceil(this.filteredBreeds.length / this.itemsPerPage);
    if (this.currentPage > this.totalPages) {
      this.currentPage = 1;
    }
  }

  /**
   * Obtener razas de la página actual
   */
  get paginatedBreeds(): CatBreed[] {
    const start = (this.currentPage - 1) * this.itemsPerPage;
    const end = start + this.itemsPerPage;
    return this.filteredBreeds.slice(start, end);
  }

  /**
   * Cambiar página
   */
  goToPage(page: number): void {
    if (page >= 1 && page <= this.totalPages) {
      this.currentPage = page;
    }
  }

  /**
   * Ver detalles de una raza
   */
  viewBreedDetails(breedId: string): void {
    console.log('🔍 Navegando a detalles de raza:', breedId);
    this.router.navigate(['/cats'], { queryParams: { breed: breedId } });
  }

  /**
   * Volver a la vista principal
   */
  goBack(): void {
    this.router.navigate(['/cats']);
  }

  /**
   * Limpiar error
   */
  clearError(): void {
    this.errorMessage = '';
  }

  /**
   * Obtener icono de ordenamiento
   */
  getSortIcon(column: keyof CatBreed): string {
    if (this.sortColumn !== column) return 'bi bi-arrow-down-up';
    return this.sortDirection === 'asc' ? 'bi bi-arrow-up' : 'bi bi-arrow-down';
  }
}
