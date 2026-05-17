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
  const [searchQuery, setSearchQuery] = useState('');
  
  // NOVO: Estado para armazenar o gênero selecionado ('Todos' por padrão)
  const [selectedGenre, setSelectedGenre] = useState<string>('Todos');

  const { favorites } = useFavorites();
  const listagemAnimes: Anime[] = animesData;

  // Lista dinâmica de gêneros gerada automaticamente a partir do seu JSON
  const generosDisponiveis = ['Todos', ...Array.from(new Set(listagemAnimes.map(anime => anime.genre)))];

  const animeDestaque = listagemAnimes[0] || {
    title: "Solo Leveling",
    genre: "Ação",
    image: "https://i.pinimg.com/736x/21/df/b7/21dfb731ddf9ee0662d0dd4b8bb61db3.jpg",
    rating: 9.5
  };

  // Lógica de filtragem tripla combinada (Aba + Busca + Gênero)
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

    // 2º Filtro: Por Gênero (Apenas se não for 'Todos')
    if (selectedGenre !== 'Todos') {
      filtrados = filtrados.filter(anime => anime.genre.toLowerCase() === selectedGenre.toLowerCase());
    }

    // 3º Filtro: Pelo texto digitado na barra de pesquisa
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

      {/* Conteúdo Principal */}
      <main className={`max-w-7xl mx-auto px-6 pb-12 ${activeTab !== 'inicio' || searchQuery ? 'pt-28' : 'pt-12'}`}>
        
        {/* NOVO: Fileira de botões rápidos para filtro de gênero */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-8 no-scrollbar">
          {generosDisponiveis.map((genero) => (
            <button
              key={genero}
              onClick={() => setSelectedGenre(genero)}
              className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all border whitespace-nowrap ${
                selectedGenre === genero
                  ? 'bg-red-600 text-white border-red-600 shadow-md shadow-red-600/20 scale-105'
                  : 'bg-gray-900 text-gray-400 border-gray-850 hover:text-white hover:bg-gray-800'
              }`}
            >
              {genero}
            </button>
          ))}
        </div>

        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-xl md:text-2xl font-black tracking-tight flex items-center gap-2">
              <span className="w-1.5 h-6 bg-red-600 rounded-full"></span>
              {getSectionTitle()}
              {selectedGenre !== 'Tech' && selectedGenre !== 'Todos' && (
                <span className="text-gray-500 font-medium text-sm md:text-base">({selectedGenre})</span>
              )}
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
            <p className="text-gray-400 font-medium text-sm">Nenhum anime corresponde aos filtros selecionados.</p>
            <button 
              onClick={() => {
                setSearchQuery('');
                setSelectedGenre('Todos');
              }} 
              className="mt-4 text-xs font-bold text-red-500 hover:underline"
            >
              Resetar todos os filtros
            </button>
          </div>
        )}
      </main>
    </div>
  );
}