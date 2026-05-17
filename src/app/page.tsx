// src/app/page.tsx
'use client';

import { useState } from 'react';
import Navbar from '../components/Navbar';
import AnimeCard from '../components/AnimeCard';
import animesData from '../data/animes.json';
import { Anime } from '../types/anime';
import { useFavorites } from '../context/FavoritesContext';

export default function Home() {
  const [activeTab, setActiveTab] = useState<'inicio' | 'animes' | 'populares' | 'favoritos'>('inicio');
  // NOVO: Estado para armazenar o que o usuário digita na busca
  const [searchQuery, setSearchQuery] = useState('');
  
  const { favorites } = useFavorites();
  const listagemAnimes: Anime[] = animesData;

  const animeDestaque = listagemAnimes[0] || {
    title: "Solo Leveling",
    genre: "Action",
    image: "https://cdn.myanimelist.net/images/anime/1170/141143.jpg",
    rating: 9.5
  };

  // Lógica de filtragem avançada (Aba + Busca por texto)
  const getFilteredAnimes = () => {
    let filtrados = listagemAnimes;

    // 1º Filtro: Pela Aba selecionada
    switch (activeTab) {
      case 'populares':
        filtrados = filtrados.filter(anime => anime.rating >= 9.0);
        break;
      case 'favoritos':
        filtrados = filtrados.filter(anime => favorites.includes(anime.id));
        break;
      case 'animes':
      case 'inicio':
      default:
        break;
    }

    // 2º Filtro: Pelo texto da pesquisa (ignora maiúsculas/minúsculas)
    if (searchQuery.trim() !== '') {
      filtrados = filtrados.filter(anime => 
        anime.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        anime.genre.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    return filtrados;
  };

  const animesExibidos = getFilteredAnimes();

  const getSectionTitle = () => {
    if (searchQuery) return `Resultados para: "${searchQuery}"`;
    
    switch (activeTab) {
      case 'animes': return 'Todos os Animes';
      case 'populares': return 'Títulos em Alta (Top Ratings)';
      case 'favoritos': return 'Minha Lista de Favoritos';
      default: return 'Recomendados para Você';
    }
  };

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white antialiased">
      {/* Passamos as novas propriedades de busca para a Navbar */}
      <Navbar 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
      />

      {/* O Banner esconde automaticamente se o usuário começar a pesquisar algo */}
      {activeTab === 'inicio' && !searchQuery && (
        <section className="relative w-full h-[55vh] md:h-[70vh] flex items-end overflow-hidden border-b border-gray-900">
          <div className="absolute inset-0 z-0">
            <img 
              src={animeDestaque.image} 
              alt="Destaque Background" 
              className="w-full h-full object-cover object-top opacity-20 blur-sm scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-[#0a0a0a]/40 to-transparent" />
          </div>

          <div className="relative z-10 max-w-7xl mx-auto w-full px-6 pb-12 flex flex-col items-start gap-4">
            <span className="bg-red-600 text-white text-[10px] font-extrabold px-3 py-1 rounded-full uppercase tracking-widest animate-pulse">
              Em Destaque
            </span>
            <h2 className="text-4xl md:text-6xl font-black tracking-tight max-w-2xl text-white drop-shadow-xl">
              {animeDestaque.title}
            </h2>
            <p className="text-gray-400 text-sm md:text-base max-w-xl line-clamp-3">
              Explore os mistérios, assista aos trailers e favorite os episódios mais marcantes desse e de outros títulos aqui no AnimeVerse.
            </p>
          </div>
        </section>
      )}

      {/* Se estiver buscando ou fora da home inicial, empurra o conteúdo para baixo da navbar fixa */}
      <main className={`max-w-7xl mx-auto px-6 pb-12 ${activeTab !== 'inicio' || searchQuery ? 'pt-28' : 'pt-12'}`}>
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-xl md:text-2xl font-black tracking-tight flex items-center gap-2">
              <span className="w-1.5 h-6 bg-red-600 rounded-full"></span>
              {getSectionTitle()}
            </h2>
            <p className="text-xs text-gray-500 mt-1">
              Encontrados: {animesExibidos.length} título(s)
            </p>
          </div>
        </div>

        {animesExibidos.length > 0 ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
            {animesExibidos.map((anime) => (
              <AnimeCard key={anime.id} anime={anime} />
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-20 border border-dashed border-gray-900 rounded-2xl bg-gray-950/30">
            <span className="text-4xl mb-3">🔍</span>
            <p className="text-gray-400 font-medium text-sm">Nenhum anime corresponde à sua busca.</p>
            <button 
              onClick={() => setSearchQuery('')} 
              className="mt-4 text-xs font-bold text-red-500 hover:underline"
            >
              Limpar pesquisa
            </button>
          </div>
        )}
      </main>
    </div>
  );
}