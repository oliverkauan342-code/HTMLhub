
import React from 'react';
import { User } from '../types';

interface HeaderProps {
  user: User;
  onSearch: (q: string) => void;
  onCreateClick: () => void;
  onProfileClick: () => void;
  onHomeClick: () => void;
  onLogout: () => void;
}

const Header: React.FC<HeaderProps> = ({ user, onSearch, onCreateClick, onProfileClick, onHomeClick, onLogout }) => {
  return (
    <header className="sticky top-0 z-40 bg-slate-950/80 backdrop-blur-md border-b border-slate-800">
      <div className="container mx-auto px-4 h-20 flex items-center justify-between gap-4">
        {/* Logo */}
        <div 
          className="flex items-center gap-2 cursor-pointer group"
          onClick={onHomeClick}
        >
          <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-500/20 group-hover:scale-105 transition-transform">
            <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
            </svg>
          </div>
          <span className="text-2xl font-black tracking-tighter text-white">HTML<span className="text-indigo-500">hub</span></span>
        </div>

        {/* Search */}
        <div className="flex-grow max-w-xl hidden md:block">
          <div className="relative">
            <svg className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <input 
              type="text" 
              placeholder="Pesquisar jogos ou criadores..." 
              className="w-full bg-slate-900 border border-slate-800 rounded-2xl py-3 pl-12 pr-4 text-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
              onChange={(e) => onSearch(e.target.value)}
            />
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-3">
          <button 
            onClick={onCreateClick}
            className="bg-indigo-600 hover:bg-indigo-500 text-white px-5 py-2.5 rounded-xl font-bold text-sm shadow-lg shadow-indigo-500/20 transition-all active:scale-95 flex items-center gap-2"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
            <span className="hidden sm:inline">Criar Jogo</span>
          </button>
          
          <div className="flex items-center gap-2 bg-slate-900 border border-slate-800 p-1.5 rounded-2xl">
            <button 
              onClick={onProfileClick}
              className="flex items-center gap-2 pr-3 pl-1 py-1 hover:bg-slate-800 rounded-xl transition-colors group"
            >
              <img 
                src={user.avatarUrl || `https://api.dicebear.com/7.x/initials/svg?seed=${user.username}`} 
                alt={user.username}
                className="w-8 h-8 rounded-lg object-cover border border-slate-700 group-hover:border-indigo-500 transition-colors"
              />
              <span className="text-sm font-bold text-slate-300 group-hover:text-white">{user.username}</span>
            </button>
            <div className="w-px h-6 bg-slate-800 mx-1"></div>
            <button 
              onClick={onLogout}
              className="p-2 hover:bg-red-500/10 text-slate-500 hover:text-red-400 rounded-xl transition-colors"
              title="Sair"
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
