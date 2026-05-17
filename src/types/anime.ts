// src/types/anime.ts
export interface Anime {
  id: number;
  title: string;
  genre: string;
  image: string;
  rating: number;
  description: string; // Nova propriedade para a sinopse
  trailerUrl: string;  // Nova propriedade para o link do YouTube
}