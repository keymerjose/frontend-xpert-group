import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { CatsService } from '../../services/cat.service';
import { AuthService } from '../../../auth/services/auth.service'; // Ajusta la ruta
import { CatBreed, CatImage } from '../../interfaces/cat.interface';

@Component({
  selector: 'app-cats-main',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './main.component.html',
  styleUrls: ['./main.component.scss']
})
export class CatsMainComponent implements OnInit {
  private catsService = inject(CatsService);
  private authService = inject(AuthService); // 🔍 Para debug temporal
  private router = inject(Router);

  // Estado del componente
  breeds: CatBreed[] = [];
  selectedBreedId: string = '';
  selectedBreed: CatBreed | null = null;
  breedImages: CatImage[] = [];
  currentImageIndex: number = 0;
  
  // Estados de carga
  isLoadingBreeds: boolean = true;
  isLoadingBreedInfo: boolean = false;
  isLoadingImages: boolean = false;
  
  // Control de errores
  errorMessage: string = '';
  
  // Filtros y búsqueda
  searchTerm: string = '';
  filteredBreeds: CatBreed[] = [];

  ngOnInit(): void {
    this.authService.debugToken(); // 🔍 Debug temporal
    this.loadAllBreeds();
  }

  /**
   * Cargar todas las razas
   */
  loadAllBreeds(): void {
    this.isLoadingBreeds = true;
    this.errorMessage = '';
    
    this.catsService.getAllBreeds().subscribe({
      next: (breeds) => {
        console.log('🐱 Razas cargadas:', breeds);
        this.breeds = breeds;
        this.filteredBreeds = breeds;
        this.isLoadingBreeds = false;
      },
      error: (error) => {
        console.error('❌ Error cargando razas:', error);
        this.errorMessage = error.error || 'Error al cargar las razas';
        this.isLoadingBreeds = false;
      }
    });
  }

  /**
   * Filtrar razas por búsqueda
   */
  onSearchChange(): void {
    if (this.searchTerm.trim() === '') {
      this.filteredBreeds = this.breeds;
    } else {
      this.filteredBreeds = this.breeds.filter(breed =>
        breed.name.toLowerCase().includes(this.searchTerm.toLowerCase())
      );
    }
  }

  /**
   * Seleccionar una raza
   */
  onBreedSelect(): void {
    if (!this.selectedBreedId) {
      this.selectedBreed = null;
      this.breedImages = [];
      return;
    }

    console.log('🎯 Raza seleccionada:', this.selectedBreedId);
    this.loadBreedInfo();
    this.loadBreedImages();
  }

  /**
   * Cargar información de la raza seleccionada
   */
  private loadBreedInfo(): void {
    this.isLoadingBreedInfo = true;
    this.selectedBreed = null;
    
    this.catsService.getBreedById(this.selectedBreedId).subscribe({
      next: (breed) => {
        console.log('📋 Información de raza cargada:', breed);
        this.selectedBreed = breed;
        this.isLoadingBreedInfo = false;
      },
      error: (error) => {
        console.error('❌ Error cargando información de raza:', error);
        this.errorMessage = error.error || 'Error al cargar información de la raza';
        this.isLoadingBreedInfo = false;
      }
    });
  }

  /**
   * Cargar imágenes de la raza seleccionada
   */
  private loadBreedImages(): void {
    this.isLoadingImages = true;
    this.breedImages = [];
    this.currentImageIndex = 0;
    
    this.catsService.getImagesByBreedId(this.selectedBreedId).subscribe({
      next: (images) => {
        console.log('📸 Imágenes cargadas:', images);
        this.breedImages = images;
        this.isLoadingImages = false;
      },
      error: (error) => {
        console.error('❌ Error cargando imágenes:', error);
        this.errorMessage = error.error || 'Error al cargar las imágenes';
        this.isLoadingImages = false;
      }
    });
  }

  /**
   * Navegación del carrusel
   */
  previousImage(): void {
    if (this.breedImages.length > 0) {
      this.currentImageIndex = this.currentImageIndex === 0 
        ? this.breedImages.length - 1 
        : this.currentImageIndex - 1;
    }
  }

  nextImage(): void {
    if (this.breedImages.length > 0) {
      this.currentImageIndex = this.currentImageIndex === this.breedImages.length - 1 
        ? 0 
        : this.currentImageIndex + 1;
    }
  }

  goToImage(index: number): void {
    this.currentImageIndex = index;
  }

  /**
   * Obtener nivel descriptivo
   */
  getLevelDescription(level: number | undefined): string {
    if (!level) return 'No especificado';
    
    switch (level) {
      case 1: return 'Muy bajo';
      case 2: return 'Bajo';
      case 3: return 'Moderado';
      case 4: return 'Alto';
      case 5: return 'Muy alto';
      default: return 'No especificado';
    }
  }

  /**
   * Navegar a la tabla de razas
   */
  goToBreedsTable(): void {
    this.router.navigate(['/cats/breeds-table']);
  }

  /**
   * Limpiar errores
   */
  clearError(): void {
    this.errorMessage = '';
  }
}
