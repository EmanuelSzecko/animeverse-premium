// src/components/Navbar.tsx
'use client';

import { useFavorites } from '../context/FavoritesContext';
import { useRouter } from 'next/navigation';

interface NavbarProps {
  activeTab?: 'inicio' | 'animes' | 'populares' | 'favoritos';
  setActiveTab?: (tab: 'inicio' | 'animes' | 'populares' | 'favoritos') => void;
  // Novas propriedades para a busca
  searchQuery?: string;
  setSearchQuery?: (query: string) => void;
}

export default function Navbar({ 
  activeTab = 'inicio', 
  setActiveTab, 
  searchQuery = '', 
  setSearchQuery 
}: NavbarProps) {
  const { favorites } = useFavorites();
  const router = useRouter();

  const handleTabClick = (tab: 'inicio' | 'animes' | 'populares' | 'favoritos') => {
    if (setActiveTab) {
      setActiveTab(tab);
    } else {
      router.push('/');
    }
  };

  return (
    <nav className="fixed top-0 z-50 w-full bg-black/80 backdrop-blur-md border-b border-gray-900 px-6 py-4 flex items-center justify-between">
      <div className="flex items-center gap-8">
        <h1 
          onClick={() => handleTabClick('inicio')}
          className="text-2xl font-black tracking-wider text-red-600 cursor-pointer hover:opacity-90 transition-opacity"
        >
          ANIME<span className="text-white">VERSE</span>
        </h1>
        
        <ul className="hidden md:flex items-center gap-6 text-sm font-medium">
          <li 
            onClick={() => handleTabClick('inicio')}
            className={`cursor-pointer transition-colors ${activeTab === 'inicio' ? 'text-red-500 font-bold' : 'text-gray-400 hover:text-white'}`}
          >
            Início
          </li>
          <li 
            onClick={() => handleTabClick('animes')}
            className={`cursor-pointer transition-colors ${activeTab === 'animes' ? 'text-red-500 font-bold' : 'text-gray-400 hover:text-white'}`}
          >
            Animes
          </li>
          <li 
            onClick={() => handleTabClick('populares')}
            className={`cursor-pointer transition-colors ${activeTab === 'populares' ? 'text-red-500 font-bold' : 'text-gray-400 hover:text-white'}`}
          >
            Populares
          </li>
          <li 
            onClick={() => handleTabClick('favoritos')}
            className={`cursor-pointer transition-colors flex items-center gap-1.5 ${activeTab === 'favoritos' ? 'text-red-500 font-bold' : 'text-gray-400 hover:text-white'}`}
          >
            Meus Favoritos 
            {favorites.length > 0 && (
              <span className="bg-red-600 text-white text-[10px] px-1.5 py-0.5 rounded-full font-black">
                {favorites.length}
              </span>
            )}
          </li>
        </ul>
      </div>

      {/* Barra de Busca Controlada */}
      <div className="flex items-center gap-4">
        <div className="relative hidden sm:block">
          <input 
            type="text" 
            placeholder="Buscar animes..." 
            value={searchQuery}
            onChange={(e) => {
              if (setSearchQuery) {
                setSearchQuery(e.target.value);
              } else {
                // Se o usuário estiver na página de detalhes e digitar, manda ele para a Home
                router.push('/');
              }
            }}
            className="bg-gray-900 text-white placeholder-gray-500 text-sm rounded-full px-4 py-2 w-64 border border-gray-800 focus:outline-none focus:border-red-600 transition-colors"
          />
          {/* Botãozinho para limpar a busca caso tenha algo digitado */}
          {searchQuery && setSearchQuery && (
            <button 
              onClick={() => setSearchQuery('')}
              className="absolute right-3 top-2 text-gray-500 hover:text-white text-xs"
            >
              ✕
            </button>
          )}
        </div>
        <div className="w-8 h-8 rounded-full bg-red-600 cursor-pointer flex items-center justify-center text-white font-bold text-sm hover:scale-105 transition-transform">
          A
        </div>
      </div>
    </nav>
  );
}