import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Lock, User, UtensilsCrossed, AlertCircle } from 'lucide-react';
import { useData } from '../hooks';

export default function AdminLogin() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { settings } = useData();
  const navigate = useNavigate();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (settings && username === settings.admin.username && password === settings.admin.password) {
      sessionStorage.setItem('admin_auth', 'true');
      navigate('/admin/dashboard');
    } else {
      setError('Invalid username or password');
      setTimeout(() => setError(''), 3000);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-dark-bg px-4">
      <div className="max-w-md w-full space-y-8 bg-white dark:bg-card-dark p-10 rounded-[2.5rem] shadow-2xl border border-gray-100 dark:border-gray-800">
        <div className="text-center space-y-4">
          <div className="bg-primary w-16 h-16 rounded-2xl flex items-center justify-center mx-auto shadow-lg shadow-red-500/30">
            <UtensilsCrossed className="text-white w-8 h-8" />
          </div>
          <h1 className="text-3xl font-display font-extrabold">Admin Portal</h1>
          <p className="text-gray-500">Please sign in to manage your business.</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-6">
          <div className="space-y-4">
            <div className="relative">
              <User className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input 
                type="text" 
                placeholder="Username"
                value={username}
                onChange={e => setUsername(e.target.value)}
                className="w-full bg-gray-50 dark:bg-gray-800 border-none rounded-2xl py-4 pl-12 pr-4 focus:ring-2 focus:ring-primary outline-none transition-all"
              />
            </div>
            <div className="relative">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input 
                type="password" 
                placeholder="Password"
                value={password}
                onChange={e => setPassword(e.target.value)}
                className="w-full bg-gray-50 dark:bg-gray-800 border-none rounded-2xl py-4 pl-12 pr-4 focus:ring-2 focus:ring-primary outline-none transition-all"
              />
            </div>
          </div>

          {error && (
            <div className="flex items-center gap-2 text-red-500 bg-red-50 dark:bg-red-900/20 p-4 rounded-xl animate-shake">
              <AlertCircle className="w-5 h-5" />
              <span className="text-sm font-bold">{error}</span>
            </div>
          )}

          <button 
            type="submit"
            className="w-full btn btn-primary py-4 text-lg shadow-xl"
          >
            Sign In
          </button>
        </form>
        
        <div className="text-center">
          <button 
            onClick={() => navigate('/')}
            className="text-sm text-gray-500 hover:text-primary transition-colors"
          >
            Back to Website
          </button>
        </div>
      </div>
    </div>
  );
}
