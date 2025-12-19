
import React, { useState, useEffect } from 'react';
import { User, RegisteredUser } from '../types';

interface AuthFormProps {
  onLogin: (user: User) => void;
}

const AuthForm: React.FC<AuthFormProps> = ({ onLogin }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [name, setName] = useState('');
  const [nickname, setNickname] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [avatarUrl, setAvatarUrl] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    setError('');
  }, [isLogin]);

  const getRegisteredUsers = (): RegisteredUser[] => {
    const data = localStorage.getItem('htmlhub_registered_users');
    return data ? JSON.parse(data) : [];
  };

  const saveUser = (newUser: RegisteredUser) => {
    const users = getRegisteredUsers();
    users.push(newUser);
    localStorage.setItem('htmlhub_registered_users', JSON.stringify(users));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    const users = getRegisteredUsers();

    if (isLogin) {
      const user = users.find(u => u.email === email);
      if (!user) {
        setError('Nenhuma conta encontrada com este e-mail.');
        return;
      }
      if (user.password !== password) {
        setError('Senha incorreta.');
        return;
      }
      
      onLogin({
        id: user.id,
        name: user.name,
        username: user.username,
        email: user.email,
        avatarUrl: user.avatarUrl
      });
    } else {
      if (users.some(u => u.email === email)) {
        setError('Este e-mail já está cadastrado.');
        return;
      }
      if (users.some(u => u.username === nickname)) {
        setError('Este apelido já está em uso.');
        return;
      }

      const newUser: RegisteredUser = {
        id: Math.random().toString(36).substr(2, 9),
        name: name,
        username: nickname,
        email: email,
        password: password,
        avatarUrl: avatarUrl || `https://api.dicebear.com/7.x/bottts/svg?seed=${nickname}`
      };

      saveUser(newUser);
      onLogin({
        id: newUser.id,
        name: newUser.name,
        username: newUser.username,
        email: newUser.email,
        avatarUrl: newUser.avatarUrl
      });
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-slate-950 relative overflow-hidden">
      <div className="absolute top-0 -left-20 w-96 h-96 bg-indigo-600/20 rounded-full blur-[100px]"></div>
      <div className="absolute bottom-0 -right-20 w-96 h-96 bg-cyan-600/10 rounded-full blur-[100px]"></div>

      <div className="w-full max-w-md bg-slate-900/50 backdrop-blur-xl border border-slate-800 p-8 rounded-3xl shadow-2xl z-10">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-indigo-600 rounded-2xl mb-4 shadow-xl shadow-indigo-500/30">
            <svg className="w-8 h-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
            </svg>
          </div>
          <h1 className="text-3xl font-black text-white">HTML<span className="text-indigo-500">hub</span></h1>
          <p className="text-slate-400 mt-2">
            {isLogin ? 'Bem-vindo de volta!' : 'Crie sua conta no hub'}
          </p>
        </div>

        {error && (
          <div className="mb-6 p-4 bg-red-500/10 border border-red-500/50 rounded-xl text-red-400 text-sm font-medium flex items-center gap-3">
            <svg className="w-5 h-5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          {!isLogin && (
            <>
              <div>
                <label className="block text-xs font-bold uppercase tracking-widest text-slate-500 mb-1.5 ml-1">Nome</label>
                <input required type="text" value={name} onChange={(e) => setName(e.target.value)} className="w-full bg-slate-950/50 border border-slate-800 rounded-xl py-3 px-4 text-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500" />
              </div>
              <div>
                <label className="block text-xs font-bold uppercase tracking-widest text-slate-500 mb-1.5 ml-1">Apelido</label>
                <input required type="text" value={nickname} onChange={(e) => setNickname(e.target.value)} className="w-full bg-slate-950/50 border border-slate-800 rounded-xl py-3 px-4 text-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500" />
              </div>
              <div>
                <label className="block text-xs font-bold uppercase tracking-widest text-slate-500 mb-1.5 ml-1">URL da Foto de Perfil (Opcional)</label>
                <input type="url" value={avatarUrl} onChange={(e) => setAvatarUrl(e.target.value)} placeholder="https://..." className="w-full bg-slate-950/50 border border-slate-800 rounded-xl py-3 px-4 text-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500" />
              </div>
            </>
          )}
          
          <div>
            <label className="block text-xs font-bold uppercase tracking-widest text-slate-500 mb-1.5 ml-1">E-mail</label>
            <input required type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="w-full bg-slate-950/50 border border-slate-800 rounded-xl py-3 px-4 text-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500" />
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-widest text-slate-500 mb-1.5 ml-1">Senha</label>
            <input required type="password" value={password} onChange={(e) => setPassword(e.target.value)} className="w-full bg-slate-950/50 border border-slate-800 rounded-xl py-3 px-4 text-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500" />
          </div>

          <button type="submit" className="w-full bg-indigo-600 hover:bg-indigo-500 text-white font-bold py-4 rounded-xl shadow-lg transition-all active:scale-[0.98] mt-4">
            {isLogin ? 'Entrar' : 'Cadastrar'}
          </button>
        </form>

        <div className="mt-8 pt-6 border-t border-slate-800 text-center">
          <p className="text-slate-500 text-sm">
            {isLogin ? "Não tem uma conta?" : "Já possui conta?"}
            <button onClick={() => setIsLogin(!isLogin)} className="ml-2 text-indigo-400 font-bold hover:text-indigo-300">
              {isLogin ? 'Cadastre-se' : 'Entrar'}
            </button>
          </p>
        </div>
      </div>
    </div>
  );
};

export default AuthForm;
