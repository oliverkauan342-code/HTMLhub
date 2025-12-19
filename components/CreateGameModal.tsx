
import React, { useState } from 'react';
import { Game } from '../types';
import { getGameDescriptionSuggestion } from '../services/gemini';

interface CreateGameModalProps {
  onClose: () => void;
  onPublish: (game: Omit<Game, 'id' | 'createdAt' | 'views' | 'authorId' | 'authorName' | 'likedBy'>) => void;
}

const CreateGameModal: React.FC<CreateGameModalProps> = ({ onClose, onPublish }) => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [url, setUrl] = useState('');
  const [thumbnail, setThumbnail] = useState('');
  const [tagsString, setTagsString] = useState('');
  const [isAiLoading, setIsAiLoading] = useState(false);

  const handleSuggestDescription = async () => {
    if (!title) return;
    setIsAiLoading(true);
    const suggestion = await getGameDescriptionSuggestion(title);
    setDescription(suggestion);
    setIsAiLoading(false);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !description || !url) return;
    
    const tags = tagsString
      .split(',')
      .map(t => t.trim())
      .filter(t => t.length > 0);

    onPublish({ title, description, url, thumbnail, tags });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-slate-950/80 backdrop-blur-sm" onClick={onClose}></div>
      
      <div className="relative w-full max-w-2xl bg-slate-900 border border-slate-800 rounded-3xl shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-200">
        <div className="p-6 border-b border-slate-800 flex justify-between items-center">
          <div>
            <h2 className="text-2xl font-black text-white">Publicar Novo Jogo</h2>
            <p className="text-slate-400 text-sm">Compartilhe sua criação HTML com o mundo</p>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-slate-800 rounded-xl transition-colors">
            <svg className="w-6 h-6 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-5 max-h-[75vh] overflow-y-auto">
          <div>
            <label className="block text-xs font-bold uppercase tracking-widest text-slate-500 mb-2">Título do Jogo</label>
            <input 
              required
              type="text" 
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Ex: Super Pixel Runner"
              className="w-full bg-slate-950/50 border border-slate-800 rounded-xl py-3 px-4 text-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all"
            />
          </div>

          <div>
            <div className="flex justify-between items-center mb-2">
              <label className="block text-xs font-bold uppercase tracking-widest text-slate-500">Descrição</label>
              <button 
                type="button"
                onClick={handleSuggestDescription}
                disabled={!title || isAiLoading}
                className="text-[10px] font-black uppercase tracking-wider text-indigo-400 hover:text-indigo-300 disabled:opacity-50 flex items-center gap-1 bg-indigo-500/10 px-2.5 py-1 rounded-lg transition-colors"
              >
                {isAiLoading ? "Gerando..." : "IA Sugerir"}
              </button>
            </div>
            <textarea 
              required
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="O que torna seu jogo especial?"
              className="w-full bg-slate-950/50 border border-slate-800 rounded-xl py-3 px-4 text-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all resize-none"
            />
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-widest text-slate-500 mb-2">Tags (separadas por vírgula)</label>
            <input 
              type="text" 
              value={tagsString}
              onChange={(e) => setTagsString(e.target.value)}
              placeholder="Ex: ação, arcade, 8bit"
              className="w-full bg-slate-950/50 border border-slate-800 rounded-xl py-3 px-4 text-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all"
            />
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-widest text-slate-500 mb-2">URL do Jogo (HTML)</label>
            <input 
              required
              type="url" 
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              placeholder="https://exemplo.com/jogo/index.html"
              className="w-full bg-slate-950/50 border border-slate-800 rounded-xl py-3 px-4 text-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all"
            />
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-widest text-slate-500 mb-2">URL da Thumbnail (Opcional)</label>
            <input 
              type="url" 
              value={thumbnail}
              onChange={(e) => setThumbnail(e.target.value)}
              placeholder="https://exemplo.com/preview.jpg"
              className="w-full bg-slate-950/50 border border-slate-800 rounded-xl py-3 px-4 text-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all"
            />
          </div>

          <div className="pt-4 flex gap-3">
            <button 
              type="button"
              onClick={onClose}
              className="flex-1 bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold py-3 rounded-xl transition-all"
            >
              Cancelar
            </button>
            <button 
              type="submit"
              className="flex-[2] bg-indigo-600 hover:bg-indigo-500 text-white font-bold py-3 rounded-xl shadow-lg shadow-indigo-500/20 transition-all active:scale-[0.98]"
            >
              Publicar Jogo
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreateGameModal;
