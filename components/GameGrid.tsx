
import React from 'react';
import { Game, User } from '../types';

interface GameGridProps {
  games: Game[];
  onPlay: (game: Game) => void;
  onViewAuthor: (user: User) => void;
  searchQuery: string;
}

const GameGrid: React.FC<GameGridProps> = ({ games, onPlay, onViewAuthor, searchQuery }) => {
  if (games.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center">
        <div className="w-20 h-20 bg-slate-900 rounded-full flex items-center justify-center mb-6">
          <svg className="w-10 h-10 text-slate-700" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </div>
        <h3 className="text-xl font-bold text-slate-300">Nenhum jogo encontrado</h3>
        <p className="text-slate-500 mt-2">Tente pesquisar por outros termos ou publique o seu!</p>
      </div>
    );
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <h2 className="text-2xl font-extrabold flex items-center gap-3">
          <span className="w-2 h-8 bg-indigo-600 rounded-full"></span>
          {searchQuery ? `Resultados para "${searchQuery}"` : 'Explorar Jogos'}
        </h2>
        <span className="text-sm text-slate-500 bg-slate-900 px-3 py-1 rounded-full border border-slate-800">
          {games.length} Jogos
        </span>
      </div>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {games.map((game) => (
          <div 
            key={game.id} 
            className="group bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden hover:border-indigo-500/50 hover:shadow-2xl hover:shadow-indigo-500/5 transition-all duration-300 flex flex-col"
          >
            {/* Thumbnail */}
            <div className="relative aspect-video overflow-hidden">
              <img 
                src={game.thumbnail || `https://picsum.photos/seed/${game.id}/400/225`} 
                alt={game.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 cursor-pointer"
                onClick={() => onPlay(game)}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 to-transparent opacity-60 pointer-events-none"></div>
              
              <div className="absolute top-3 right-3 flex gap-2">
                 <span className="bg-black/60 backdrop-blur-md text-[10px] font-bold px-2 py-1 rounded flex items-center gap-1 text-pink-400">
                   <svg className="w-3 h-3 fill-current" viewBox="0 0 20 20">
                     <path d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" />
                   </svg>
                   {game.likedBy.length}
                 </span>
              </div>

              <div className="absolute bottom-3 left-3 right-3 flex justify-between items-center">
                 <span className="bg-black/60 backdrop-blur-md text-[10px] font-bold px-2 py-1 rounded flex items-center gap-1 text-indigo-300">
                   <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                     <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                     <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                   </svg>
                   {game.views.toLocaleString()}
                 </span>
              </div>
            </div>

            {/* Content */}
            <div className="p-5 flex flex-col flex-grow">
              <h3 
                className="text-lg font-bold text-white mb-1 group-hover:text-indigo-400 transition-colors cursor-pointer"
                onClick={() => onPlay(game)}
              >
                {game.title}
              </h3>
              
              <div className="flex flex-wrap gap-1 mb-3">
                {game.tags.slice(0, 3).map(tag => (
                  <span key={tag} className="text-[9px] bg-slate-800 text-slate-400 px-1.5 py-0.5 rounded uppercase tracking-wider">
                    {tag}
                  </span>
                ))}
              </div>

              <p className="text-slate-400 text-sm line-clamp-2 mb-4 flex-grow">{game.description}</p>
              
              <div className="flex items-center justify-between mt-auto pt-4 border-t border-slate-800/50">
                <button 
                  onClick={() => onViewAuthor({ id: game.authorId, username: game.authorName, name: game.authorName, email: '', avatarUrl: game.authorAvatar })}
                  className="flex items-center gap-2 group/author hover:opacity-80 transition-all"
                >
                  <img 
                    src={game.authorAvatar || `https://api.dicebear.com/7.x/initials/svg?seed=${game.authorName}`} 
                    alt={game.authorName}
                    className="w-6 h-6 rounded-md object-cover border border-slate-700"
                  />
                  <div className="flex flex-col text-left">
                    <span className="text-[10px] uppercase tracking-widest text-slate-500 font-bold">Autor</span>
                    <span className="text-xs text-slate-300 font-medium truncate max-w-[80px] group-hover/author:text-indigo-400">{game.authorName}</span>
                  </div>
                </button>
                <button 
                  onClick={() => onPlay(game)}
                  className="bg-slate-800 hover:bg-indigo-600 text-white px-3 py-1.5 rounded-lg text-xs font-bold transition-all active:scale-95 flex items-center gap-1.5"
                >
                  Jogar
                  <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd" />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default GameGrid;
