
import React, { useState } from 'react';
import { Game, User } from '../types';

interface GamePlayerProps {
  user: User;
  game: Game;
  onBack: () => void;
  onLike: () => void;
  onEdit: () => void;
  onDelete: () => void;
}

const GamePlayer: React.FC<GamePlayerProps> = ({ user, game, onBack, onLike, onEdit, onDelete }) => {
  const [isFullscreen, setIsFullscreen] = useState(false);
  const isOwner = user.id === game.authorId;
  const isLiked = game.likedBy.includes(user.id);

  const toggleFullscreen = () => {
    const iframe = document.getElementById('game-iframe');
    if (iframe) {
      if (!isFullscreen) {
        if (iframe.requestFullscreen) {
          iframe.requestFullscreen();
        }
      } else {
        if (document.exitFullscreen) {
          document.exitFullscreen();
        }
      }
      setIsFullscreen(!isFullscreen);
    }
  };

  return (
    <div className="flex flex-col h-full animate-in slide-in-from-bottom-4 duration-500">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-4">
          <button 
            onClick={onBack}
            className="p-2 hover:bg-slate-900 border border-slate-800 rounded-xl text-slate-400 hover:text-white transition-all"
          >
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
          </button>
          <div>
            <h1 className="text-3xl font-black text-white">{game.title}</h1>
            <p className="text-slate-500 text-sm">By <span className="text-indigo-400 font-medium">{game.authorName}</span></p>
          </div>
        </div>

        <div className="flex items-center gap-2">
           {isOwner && (
             <>
               <button 
                 onClick={onEdit}
                 className="bg-slate-900 border border-slate-800 p-3 rounded-xl hover:bg-blue-600/20 hover:text-blue-400 transition-colors"
                 title="Editar Jogo"
               >
                 <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                 </svg>
               </button>
               <button 
                 onClick={onDelete}
                 className="bg-slate-900 border border-slate-800 p-3 rounded-xl hover:bg-red-600/20 hover:text-red-400 transition-colors"
                 title="Excluir Jogo"
               >
                 <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                 </svg>
               </button>
             </>
           )}
           <button 
             onClick={onLike}
             className={`flex items-center gap-2 px-4 py-3 rounded-xl border transition-all ${isLiked ? 'bg-pink-600/20 border-pink-500/50 text-pink-500' : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-pink-400'}`}
           >
             <svg className={`w-5 h-5 ${isLiked ? 'fill-current' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
             </svg>
             <span className="font-bold">{game.likedBy.length}</span>
           </button>
           <button 
             onClick={toggleFullscreen}
             className="bg-slate-900 border border-slate-800 p-3 rounded-xl hover:bg-slate-800 transition-colors"
             title="Fullscreen"
           >
             <svg className="w-5 h-5 text-slate-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4" />
             </svg>
           </button>
        </div>
      </div>

      <div className="relative w-full aspect-video bg-black rounded-3xl overflow-hidden border-4 border-slate-900 shadow-2xl group">
        <iframe 
          id="game-iframe"
          src={game.url} 
          title={game.title}
          className="w-full h-full border-none"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      </div>

      <div className="mt-8 grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <div>
            <h3 className="text-xl font-bold text-white border-b border-slate-800 pb-2 mb-4">Sobre o Jogo</h3>
            <p className="text-slate-400 leading-relaxed whitespace-pre-wrap">
              {game.description}
            </p>
          </div>
          
          <div className="flex flex-wrap gap-2">
            {game.tags.map(tag => (
              <span key={tag} className="px-3 py-1 bg-indigo-500/10 border border-indigo-500/20 rounded-full text-xs font-bold text-indigo-400">
                #{tag}
              </span>
            ))}
            {game.tags.length === 0 && (
              <span className="text-slate-600 text-sm italic">Sem tags adicionadas.</span>
            )}
          </div>
        </div>
        
        <div className="bg-slate-900 border border-slate-800 p-6 rounded-3xl h-fit">
          <h4 className="font-bold text-white mb-4">Estatísticas</h4>
          <div className="space-y-4">
             <div className="flex justify-between items-center text-sm">
               <span className="text-slate-500">Visualizações</span>
               <span className="text-white font-mono">{game.views.toLocaleString()}</span>
             </div>
             <div className="flex justify-between items-center text-sm">
               <span className="text-slate-500">Curtidas</span>
               <span className="text-pink-400 font-mono">{game.likedBy.length}</span>
             </div>
             <div className="flex justify-between items-center text-sm">
               <span className="text-slate-500">Publicado em</span>
               <span className="text-white">{new Date(game.createdAt).toLocaleDateString()}</span>
             </div>
          </div>
          
          <div className="mt-8 pt-6 border-t border-slate-800">
            <h4 className="font-bold text-white mb-4">Informações do Criador</h4>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-indigo-600 rounded-lg flex items-center justify-center font-bold text-white">
                {game.authorName[0].toUpperCase()}
              </div>
              <div>
                <div className="font-bold text-white text-sm">{game.authorName}</div>
                <div className="text-xs text-slate-500">Autor verificado</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GamePlayer;
