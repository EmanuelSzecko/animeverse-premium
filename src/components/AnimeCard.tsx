// src/components/AnimeCard.tsx
'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { Anime } from '../types/anime';

interface AnimeCardProps {
  anime: Anime;
}

export default function AnimeCard({ anime }: AnimeCardProps) {
  return (
    // O Link diz para onde o usuário vai ao clicar no card
    <Link href={`/anime/${anime.id}`}>
      <motion.div
        whileHover={{ y: -8, scale: 1.02 }}
        transition={{ duration: 0.3 }}
        className="group relative overflow-hidden rounded-xl bg-gray-950 cursor-pointer shadow-lg hover:shadow-red-600/10 aspect-[2/3] border border-gray-900"
      >
        {/* Imagem do Anime */}
        <img
          src={anime.image}
          alt={`Capa de ${anime.title}`}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
          loading="lazy"
        />

        {/* Gradiente Escuro */}
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent opacity-80 group-hover:opacity-95 transition-opacity duration-300" />

        {/* Conteúdo Informativo */}
        <div className="absolute bottom-0 left-0 w-full p-4 flex flex-col justify-end">
          <span className="text-[10px] uppercase tracking-wider font-extrabold text-red-500 mb-1">
            {anime.genre}
          </span>
          <h3 className="text-base font-bold text-white line-clamp-1 group-hover:text-red-400 transition-colors">
            {anime.title}
          </h3>
          
          {/* Detalhes expandidos no Hover */}
          <div className="h-0 overflow-hidden opacity-0 group-hover:h-6 group-hover:opacity-100 group-hover:mt-2 transition-all duration-300 flex items-center justify-between text-xs text-gray-400">
            <div className="flex items-center gap-1">
              <span className="text-yellow-500">★</span>
              <span className="text-white font-semibold">{anime.rating.toFixed(1)}</span>
            </div>
            <span className="text-[10px] bg-gray-800 px-1.5 py-0.5 rounded text-gray-300 font-bold">HD</span>
          </div>
        </div>
      </motion.div>
    </Link>
  );
}