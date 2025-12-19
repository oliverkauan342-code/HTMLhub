
export interface User {
  id: string;
  name: string;
  username: string; // Apelido
  email: string;
  avatarUrl?: string;
}

export interface RegisteredUser extends User {
  password: string;
}

export interface Game {
  id: string;
  title: string;
  description: string;
  url: string;
  thumbnail?: string;
  authorId: string;
  authorName: string;
  authorAvatar?: string;
  createdAt: number;
  views: number;
  tags: string[];
  likedBy: string[];
}

export type View = 'home' | 'profile' | 'create' | 'playing' | 'player-profile';

export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
}
