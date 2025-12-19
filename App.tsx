
import React, { useState, useEffect, useMemo } from 'react';
import { User, Game, View, RegisteredUser } from './types';
import AuthForm from './components/AuthForm';
import Header from './components/Header';
import GameGrid from './components/GameGrid';
import CreateGameModal from './components/CreateGameModal';
import EditGameModal from './components/EditGameModal';
import GamePlayer from './components/GamePlayer';
import UserProfile from './components/UserProfile';
import PlayerSearchResults from './components/PlayerSearchResults';

const App: React.FC = () => {
  // Estado do usuário logado
  const [user, setUser] = useState<User | null>(() => {
    const saved = localStorage.getItem('htmlhub_user');
    return saved ? JSON.parse(saved) : null;
  });

  // Estado da lista global de jogos
  const [games, setGames] = useState<Game[]>(() => {
    const saved = localStorage.getItem('htmlhub_games');
    return saved ? JSON.parse(saved) : [];
  });

  // Estado de todos os usuários registrados para busca
  const [registeredUsers, setRegisteredUsers] = useState<RegisteredUser[]>(() => {
    const saved = localStorage.getItem('htmlhub_registered_users');
    return saved ? JSON.parse(saved) : [];
  });

  const [currentView, setCurrentView] = useState<View>('home');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeGame, setActiveGame] = useState<Game | null>(null);
  const [viewedUser, setViewedUser] = useState<User | null>(null);
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [gameToEdit, setGameToEdit] = useState<Game | null>(null);

  // Persistir Jogos
  useEffect(() => {
    localStorage.setItem('htmlhub_games', JSON.stringify(games));
  }, [games]);

  // Persistir Usuário Logado
  useEffect(() => {
    if (user) {
      localStorage.setItem('htmlhub_user', JSON.stringify(user));
    } else {
      localStorage.removeItem('htmlhub_user');
    }
  }, [user]);

  // Filtro de Jogos
  const filteredGames = useMemo(() => {
    return games.filter(g => 
      g.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      g.authorName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      g.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()))
    );
  }, [games, searchQuery]);

  // Filtro de Jogadores
  const filteredUsers = useMemo(() => {
    if (!searchQuery) return [];
    return registeredUsers.filter(u => 
      u.username.toLowerCase().includes(searchQuery.toLowerCase()) ||
      u.name.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [registeredUsers, searchQuery]);

  const handleLogin = (userData: User) => {
    setUser(userData);
    // Sincroniza lista de usuários registrados após login/registro
    const savedUsers = localStorage.getItem('htmlhub_registered_users');
    if (savedUsers) setRegisteredUsers(JSON.parse(savedUsers));
  };

  const handleLogout = () => {
    setUser(null);
    setCurrentView('home');
    setActiveGame(null);
  };

  const handleUpdateAvatar = (newAvatarUrl: string) => {
    if (!user) return;
    
    const updatedUser = { ...user, avatarUrl: newAvatarUrl };
    setUser(updatedUser);

    // Atualiza na base de usuários (localStorage + State)
    const updatedUsersList = registeredUsers.map(u => 
      u.id === user.id ? { ...u, avatarUrl: newAvatarUrl } : u
    );
    setRegisteredUsers(updatedUsersList);
    localStorage.setItem('htmlhub_registered_users', JSON.stringify(updatedUsersList));

    // Atualiza a foto em todos os jogos criados pelo usuário
    setGames(prev => prev.map(g => 
      g.authorId === user.id ? { ...g, authorAvatar: newAvatarUrl } : g
    ));
  };

  const handleAddGame = (newGameData: Omit<Game, 'id' | 'createdAt' | 'views' | 'authorId' | 'authorName' | 'likedBy' | 'authorAvatar'>) => {
    if (!user) return;
    const game: Game = {
      ...newGameData,
      id: Math.random().toString(36).substr(2, 9),
      authorId: user.id,
      authorName: user.username,
      authorAvatar: user.avatarUrl,
      createdAt: Date.now(),
      views: 0,
      likedBy: []
    };
    setGames([game, ...games]);
    setIsCreateModalOpen(false);
  };

  const handleViewProfile = (profileUser: User) => {
    setViewedUser(profileUser);
    setCurrentView(profileUser.id === user?.id ? 'profile' : 'player-profile');
    setActiveGame(null);
    setSearchQuery('');
  };

  const handlePlayGame = (game: Game) => {
    setGames(prev => {
      const updated = prev.map(g => g.id === game.id ? { ...g, views: g.views + 1 } : g);
      const target = updated.find(g => g.id === game.id);
      if (target) setActiveGame(target);
      return updated;
    });
    setCurrentView('playing');
  };

  const handleToggleLike = (gameId: string) => {
    if (!user) return;
    setGames(prev => {
      const updated = prev.map(g => {
        if (g.id !== gameId) return g;
        const isLiked = g.likedBy.includes(user.id);
        const newLikedBy = isLiked 
          ? g.likedBy.filter(id => id !== user.id)
          : [...g.likedBy, user.id];
        const updatedGame = { ...g, likedBy: newLikedBy };
        if (activeGame?.id === gameId) setActiveGame(updatedGame);
        return updatedGame;
      });
      return updated;
    });
  };

  if (!user) {
    return <AuthForm onLogin={handleLogin} />;
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header 
        user={user} 
        onSearch={setSearchQuery} 
        onCreateClick={() => setIsCreateModalOpen(true)}
        onProfileClick={() => handleViewProfile(user)}
        onHomeClick={() => {
          setCurrentView('home');
          setActiveGame(null);
          setSearchQuery('');
        }}
        onLogout={handleLogout}
      />

      <main className="flex-grow container mx-auto px-4 py-8">
        {currentView === 'home' && (
          <div className="space-y-12">
            {searchQuery && filteredUsers.length > 0 && (
              <PlayerSearchResults 
                users={filteredUsers} 
                onViewProfile={handleViewProfile} 
              />
            )}
            
            <GameGrid 
              games={filteredGames} 
              onPlay={handlePlayGame} 
              searchQuery={searchQuery}
              onViewAuthor={handleViewProfile}
            />
          </div>
        )}

        {(currentView === 'profile' || currentView === 'player-profile') && viewedUser && (
          <UserProfile 
            user={user} 
            displayUser={viewedUser}
            games={games.filter(g => g.authorId === viewedUser.id)}
            onPlay={handlePlayGame}
            onEdit={setGameToEdit}
            onDelete={(id) => setGames(prev => prev.filter(g => g.id !== id))}
            onUpdateAvatar={handleUpdateAvatar}
          />
        )}

        {currentView === 'playing' && activeGame && (
          <GamePlayer 
            user={user}
            game={activeGame} 
            onBack={() => {
              setCurrentView('home');
              setActiveGame(null);
            }} 
            onLike={() => handleToggleLike(activeGame.id)}
            onEdit={() => setGameToEdit(activeGame)}
            onDelete={() => {
              if (window.confirm('Excluir este jogo permanentemente?')) {
                setGames(prev => prev.filter(g => g.id !== activeGame.id));
                setCurrentView('home');
                setActiveGame(null);
              }
            }}
          />
        )}
      </main>

      {isCreateModalOpen && (
        <CreateGameModal 
          onClose={() => setIsCreateModalOpen(false)} 
          onPublish={handleAddGame}
        />
      )}

      {gameToEdit && (
        <EditGameModal 
          game={gameToEdit}
          onClose={() => setGameToEdit(null)} 
          onSave={(updated) => {
            setGames(prev => prev.map(g => g.id === updated.id ? updated : g));
            if (activeGame?.id === updated.id) setActiveGame(updated);
            setGameToEdit(null);
          }}
        />
      )}

      <footer className="py-8 text-center text-slate-500 text-sm border-t border-slate-900">
        &copy; {new Date().getFullYear()} HTMLhub. Plataforma 100% persistente.
      </footer>
    </div>
  );
};

export default App;
