// src/app/anime/[id]/page.tsx
'use client';

import React, { use, useState } from 'react'; // Adicionamos o useState aqui
import Link from 'next/link';
import Navbar from '../../../components/Navbar';
import animesData from '../../../data/animes.json';
import { Anime } from '../../../types/anime';
import { useFavorites } from '../../../context/FavoritesContext';

interface PageProps {
  params: Promise<{ id: string }>;
}

export default function AnimeDetails({ params }: PageProps) {
  const resolvedParams = use(params);
  const animeId = parseInt(resolvedParams.id);

  // NOVO: Estado para controlar se o Modal do Trailer está aberto ou fechado
  const [isTrailerOpen, setIsTrailerOpen] = useState(false);

  const { toggleFavorite, isFavorite } = useFavorites();
  const anime = animesData.find((a: Anime) => a.id === animeId);

  if (!anime) {
    return (
      <div className="min-h-screen bg-[#0a0a0a] text-white flex flex-col items-center justify-center gap-4">
        <h1 className="text-2xl font-bold">Anime não encontrado 😢</h1>
        <Link href="/" className="bg-red-600 px-4 py-2 rounded-lg hover:bg-red-700 text-sm font-semibold">
          Voltar para a Home
        </Link>
      </div>
    );
  }

  const favorited = isFavorite(anime.id);

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white antialiased">
      <Navbar />

      {/* Hero Banner de Detalhes */}
      <div className="relative w-full h-[40vh] md:h-[50vh] overflow-hidden">
        <img 
          src={anime.image} 
          alt={anime.title} 
          className="w-full h-full object-cover opacity-15 blur-md scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] to-transparent" />
      </div>

      {/* Conteúdo Principal */}
      <main className="max-w-6xl mx-auto px-6 -mt-40 md:-mt-60 relative z-10 pb-20">
        <div className="flex flex-col md:flex-row gap-8 items-start">
          
          {/* Poster do Anime */}
          <div className="w-52 md:w-64 aspect-[2/3] rounded-xl overflow-hidden shadow-2xl border border-gray-800 flex-shrink-0 bg-gray-900 mx-auto md:mx-0">
            <img src={anime.image} alt={anime.title} className="w-full h-full object-cover" />
          </div>

          {/* Informações */}
          <div className="flex-1 flex flex-col justify-end pt-4">
            <span className="text-xs uppercase tracking-widest font-extrabold text-red-500 bg-red-500/10 px-3 py-1 rounded-md w-fit mb-3">
              {anime.genre}
            </span>
            <h1 className="text-3xl md:text-5xl font-black tracking-tight mb-2 text-center md:text-left">
              {anime.title}
            </h1>
            
            <div className="flex items-center justify-center md:justify-start gap-4 text-sm text-gray-400 font-medium mb-6">
              <span className="flex items-center gap-1 text-yellow-500">
                ★ <span className="text-white font-bold">{anime.rating.toFixed(1)}</span>
              </span>
              <span>•</span>
              <span>2024</span>
              <span>•</span>
              <span className="border border-gray-700 px-1.5 py-0.5 rounded text-[10px] text-gray-300">16+</span>
            </div>

            <p className="text-gray-300 leading-relaxed text-sm md:text-base mb-6 text-center md:text-left">
              {anime.description || "Nenhuma sinopse disponível para este anime."}
            </p>

            {/* Ações */}
            <div className="flex flex-wrap items-center justify-center md:justify-start gap-4">
              
              {/* ATUALIZADO: Ao clicar, muda o estado para abrir o modal */}
              <button 
                onClick={() => setIsTrailerOpen(true)}
                className="bg-red-600 hover:bg-red-700 transition-colors font-bold px-8 py-3 rounded-lg text-sm flex items-center gap-2 shadow-lg"
              >
                <span>▶</span> Assistir Trailer
              </button>
              
              <button 
                onClick={() => toggleFavorite(anime.id)}
                className={`transition-colors font-semibold px-6 py-3 rounded-lg text-sm border backdrop-blur-sm ${
                  favorited 
                    ? 'bg-red-600/20 text-red-400 border-red-500 hover:bg-red-600/30' 
                    : 'bg-gray-900/80 text-white border-gray-700 hover:bg-gray-800'
                }`}
              >
                {favorited ? '❤️ Favoritado' : '🤍 Adicionar aos Favoritos'}
              </button>

              <Link href="/" className="bg-gray-950 hover:bg-gray-900 border border-gray-850 transition-colors font-semibold px-6 py-3 rounded-lg text-sm text-gray-400">
                ← Voltar
              </Link>
            </div>
          </div>
        </div>
      </main>

      {/* NOVO: COMPONENTE DO MODAL DO YOUTUBE */}
      {isTrailerOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-sm p-4 animate-fadeIn">
          <div className="relative w-full max-w-4xl aspect-video bg-black rounded-2xl overflow-hidden border border-gray-800 shadow-2xl">
            
            {/* Botão para fechar o trailer */}
            <button 
              onClick={() => setIsTrailerOpen(false)}
              className="absolute top-4 right-4 z-10 w-10 h-10 bg-black/60 hover:bg-red-600 rounded-full flex items-center justify-center font-bold text-white transition-colors border border-white/10"
            >
              ✕
            </button>

            {/* O Player do YouTube (iframe inteligente) */}
            {anime.trailerUrl ? (
              <iframe
                src={`${anime.trailerUrl}?autoplay=1`} // O autoplay=1 faz o vídeo começar sozinho
                title={`Trailer ${anime.title}`}
                className="w-full h-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              ></iframe>
            ) : (
              <div className="w-full h-full flex flex-col items-center justify-center text-gray-400">
                <span>📺 Trailer indisponível para este título.</span>
              </div>
            )}

          </div>
        </div>
      )}
    </div>
  );
}