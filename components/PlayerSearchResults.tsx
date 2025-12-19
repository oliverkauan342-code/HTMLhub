
import React from 'react';
import { User } from '../types';

interface PlayerSearchResultsProps {
  users: User[];
  onViewProfile: (user: User) => void;
}

const PlayerSearchResults: React.FC<PlayerSearchResultsProps> = ({ users, onViewProfile }) => {
  return (
    <div className="animate-in fade-in slide-in-from-top-4 duration-500">
      <h2 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
        <svg className="w-5 h-5 text-indigo-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
        </svg>
        Jogadores Encontrados
      </h2>
      <div className="flex flex-wrap gap-4">
        {users.map(user => (
          <button 
            key={user.id}
            onClick={() => onViewProfile(user)}
            className="flex items-center gap-3 bg-slate-900 border border-slate-800 p-3 rounded-2xl hover:border-indigo-500/50 hover:bg-slate-800 transition-all group"
          >
            <img 
              src={user.avatarUrl || `https://api.dicebear.com/7.x/bottts/svg?seed=${user.username}`} 
              alt={user.username}
              className="w-12 h-12 rounded-xl object-cover border border-slate-700 group-hover:border-indigo-500"
            />
            <div className="text-left">
              <div className="font-bold text-white text-sm">@{user.username}</div>
              <div className="text-xs text-slate-500">{user.name}</div>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
};

export default PlayerSearchResults;
