export interface CatBreed {
  id: string;
  name: string;
  description?: string;
  temperament?: string;
  origin?: string;
  lifeSpan?: string;
  wikipediaUrl?: string;
  imageUrl?: string;
}

export interface CatImage {
  id: string;
  url: string;
  width: number;
  height: number;
  breedId: string;
  breedName: string;
  // Propiedades legacy por compatibilidad
  breeds?: CatBreed[];
}

// Interface para la respuesta de listado de breeds
export interface BreedsListResponse {
  message: string;
  total: number;
  breeds: CatBreed[];
}

// Interface para la respuesta de búsqueda
export interface BreedsSearchResponse {
  message: string;
  query: string;
  total: number;
  breeds: CatBreed[];
}

// Interface para la respuesta de breed individual
export interface BreedDetailResponse {
  message: string;
  breed: CatBreed;
}

// Interface para la respuesta de imágenes ✨ NUEVA
export interface ImagesResponse {
  message: string;
  breedId: string;
  total: number;
  images: CatImage[];
}