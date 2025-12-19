
import React from 'react';
import { User, Game } from '../types';

interface UserProfileProps {
  user: User; // Logged user
  displayUser: User; // User to show
  games: Game[];
  onPlay: (game: Game) => void;
  onEdit: (game: Game) => void;
  onDelete: (id: string) => void;
  onUpdateAvatar: (url: string) => void;
}

const UserProfile: React.FC<UserProfileProps> = ({ user, displayUser, games, onPlay, onEdit, onDelete, onUpdateAvatar }) => {
  const isOwner = user.id === displayUser.id;

  const handleChangeAvatar = () => {
    if (!isOwner) return;
    const newUrl = prompt("Insira a URL da sua nova foto de perfil:", displayUser.avatarUrl || "");
    if (newUrl !== null && newUrl.trim() !== "") {
      onUpdateAvatar(newUrl);
    }
  };

  return (
    <div className="animate-in fade-in duration-500">
      {/* Profile Hero */}
      <div className="bg-slate-900 border border-slate-800 p-8 rounded-3xl mb-12 flex flex-col md:flex-row items-center gap-8 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-600/10 rounded-full blur-[80px] -mr-32 -mt-32"></div>
        
        <div className="relative z-10 group">
          <img 
            src={displayUser.avatarUrl || `https://api.dicebear.com/7.x/bottts/svg?seed=${displayUser.username}`} 
            alt={displayUser.username}
            className={`w-24 h-24 md:w-32 md:h-32 bg-slate-800 rounded-3xl object-cover shadow-2xl shadow-black/50 border-4 border-slate-800 transition-transform ${isOwner ? 'group-hover:scale-105' : ''}`}
          />
          {isOwner && (
            <button 
              onClick={handleChangeAvatar}
              className="absolute -bottom-2 -right-2 bg-indigo-600 p-2 rounded-xl border-4 border-slate-900 shadow-lg cursor-pointer hover:bg-indigo-500 transition-colors z-20"
              title="Trocar foto de perfil"
            >
              <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
              </svg>
            </button>
          )}
        </div>
        
        <div className="flex-grow text-center md:text-left z-10">
          <h1 className="text-4xl font-black text-white mb-1">{displayUser.name}</h1>
          <p className="text-indigo-400 font-bold text-lg mb-1">@{displayUser.username}</p>
          {isOwner && <p className="text-slate-400 mb-4">{displayUser.email}</p>}
          
          <div className="flex flex-wrap justify-center md:justify-start gap-4 mt-4">
             <div className="bg-slate-950 px-4 py-2 rounded-xl border border-slate-800">
               <span className="block text-xs font-bold text-slate-500 uppercase">Publicações</span>
               <span className="text-xl font-bold text-white">{games.length}</span>
             </div>
             <div className="bg-slate-950 px-4 py-2 rounded-xl border border-slate-800">
               <span className="block text-xs font-bold text-slate-500 uppercase">Total Likes</span>
               <span className="text-xl font-bold text-pink-400">
                 {games.reduce((acc, curr) => acc + curr.likedBy.length, 0).toLocaleString()}
               </span>
             </div>
             <div className="bg-slate-950 px-4 py-2 rounded-xl border border-slate-800">
               <span className="block text-xs font-bold text-slate-500 uppercase">Total Plays</span>
               <span className="text-xl font-bold text-indigo-400">
                 {games.reduce((acc, curr) => acc + curr.views, 0).toLocaleString()}
               </span>
             </div>
          </div>
        </div>
      </div>

      {/* Published Games */}
      <div>
        <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
          <svg className="w-6 h-6 text-indigo-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
          </svg>
          {isOwner ? 'Meus Jogos Publicados' : `Jogos de ${displayUser.username}`}
        </h2>

        {games.length === 0 ? (
          <div className="bg-slate-900/50 border-2 border-dashed border-slate-800 rounded-3xl py-20 text-center">
            <p className="text-slate-500 font-medium">Nenhum jogo publicado ainda.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {games.map(game => (
              <div key={game.id} className="bg-slate-900 border border-slate-800 rounded-2xl p-4 flex flex-col gap-4 hover:border-indigo-500/30 transition-all group">
                <div className="flex gap-4">
                  <img 
                    src={game.thumbnail || `https://picsum.photos/seed/${game.id}/100/100`} 
                    alt={game.title}
                    className="w-16 h-16 rounded-xl object-cover"
                  />
                  <div className="flex-grow min-w-0">
                    <h3 className="font-bold text-white truncate">{game.title}</h3>
                    <div className="flex items-center gap-2 mt-1">
                       <span className="text-[10px] text-slate-500 flex items-center gap-1">
                         <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20"><path d="M10 12a2 2 0 100-4 2 2 0 000 4z" /><path fillRule="evenodd" d="M.458 10C1.732 5.943 5.522 3 10 3s8.268 2.943 9.542 7c-1.274 4.057-5.064 7-9.542 7S1.732 14.057.458 10zM14 10a4 4 0 11-8 0 4 4 0 018 0z" clipRule="evenodd" /></svg>
                         {game.views}
                       </span>
                       <span className="text-[10px] text-pink-500 flex items-center gap-1">
                         <svg className="w-3 h-3 fill-current" viewBox="0 0 20 20"><path d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" /></svg>
                         {game.likedBy.length}
                       </span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2 pt-2 border-t border-slate-800">
                  <button 
                    onClick={() => onPlay(game)}
                    className="flex-1 text-[11px] font-bold bg-indigo-600 hover:bg-indigo-500 text-white py-2 rounded-lg transition-colors"
                  >
                    Jogar
                  </button>
                  {isOwner && (
                    <>
                      <button 
                        onClick={() => onEdit(game)}
                        className="flex-1 text-[11px] font-bold bg-slate-800 hover:bg-slate-700 text-slate-300 py-2 rounded-lg transition-colors"
                      >
                        Editar
                      </button>
                      <button 
                        onClick={() => onDelete(game.id)}
                        className="p-2 bg-slate-800 hover:bg-red-500/20 text-slate-500 hover:text-red-400 rounded-lg transition-colors"
                      >
                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                        </svg>
                      </button>
                    </>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default UserProfile;
