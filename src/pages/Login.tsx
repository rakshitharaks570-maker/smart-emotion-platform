import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Mail, Lock, LogIn, GraduationCap, Shield } from 'lucide-react';

interface LoginProps {
  onLogin: (role: 'student' | 'admin', email: string, name: string) => void;
}

export default function Login({ onLogin }: LoginProps) {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      setError('Please fill in all fields');
      return;
    }

    // Standard login simulation
    if (email === 'admin@platform.com') {
      onLogin('admin', email, 'Administrator');
    } else {
      const name = email.split('@')[0];
      const displayName = name.charAt(0).toUpperCase() + name.slice(1);
      onLogin('student', email, displayName || 'Alex Carter');
    }
  };

  const handleDemoLogin = (role: 'student' | 'admin') => {
    if (role === 'admin') {
      setEmail('admin@platform.com');
      setPassword('admin123');
      onLogin('admin', 'admin@platform.com', 'Administrator');
    } else {
      setEmail('alex.carter@student.com');
      setPassword('student123');
      onLogin('student', 'alex.carter@student.com', 'Alex Carter');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-radial from-slate-950 via-slate-900 to-indigo-950 px-4 relative overflow-hidden">
      {/* Background glowing decorations */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-600/20 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-600/20 rounded-full blur-3xl animate-pulse delay-1000" />

      <div className="w-full max-w-md backdrop-blur-xl bg-slate-900/60 border border-slate-700/50 p-8 rounded-2xl shadow-2xl relative z-10">
        <div className="text-center mb-8">
          <div className="inline-flex p-3 rounded-full bg-gradient-to-tr from-blue-500 to-purple-600 text-white mb-4 shadow-[0_0_20px_rgba(139,92,246,0.5)]">
            <GraduationCap className="h-8 w-8" />
          </div>
          <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-400 via-indigo-300 to-purple-400 bg-clip-text text-transparent tracking-tight">
            Smart Emotion-Based
          </h1>
          <p className="text-slate-400 text-sm mt-1">Learning Platform</p>
        </div>

        {error && (
          <div className="mb-4 p-3 rounded-lg bg-red-500/10 border border-red-500/20 text-red-400 text-sm">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
              Email Address
            </label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-slate-500">
                <Mail className="h-5 w-5" />
              </span>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="student@platform.com"
                className="w-full pl-10 pr-4 py-2.5 bg-slate-950/50 border border-slate-800 rounded-lg text-slate-200 placeholder-slate-600 focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition-all text-sm"
              />
            </div>
          </div>

          <div>
            <div className="flex justify-between items-center mb-2">
              <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider">
                Password
              </label>
              <button
                type="button"
                onClick={() => alert('Password recovery is not implemented in this demo. Please use the quick credentials below.')}
                className="text-xs text-purple-400 hover:text-purple-300 transition-colors"
              >
                Forgot password?
              </button>
            </div>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-slate-500">
                <Lock className="h-5 w-5" />
              </span>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full pl-10 pr-4 py-2.5 bg-slate-950/50 border border-slate-800 rounded-lg text-slate-200 placeholder-slate-600 focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition-all text-sm"
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full py-3 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white font-medium rounded-lg shadow-lg hover:shadow-purple-500/20 active:scale-[0.98] transition-all flex items-center justify-center gap-2 cursor-pointer mt-2"
          >
            <LogIn className="h-5 w-5" />
            Sign In
          </button>
        </form>

        <div className="mt-6 text-center text-sm text-slate-400">
          Don't have an account?{' '}
          <button
            onClick={() => navigate('/register')}
            className="text-purple-400 hover:text-purple-300 font-semibold transition-colors cursor-pointer"
          >
            Register here
          </button>
        </div>

        {/* Quick Demo Accounts */}
        <div className="mt-8 pt-6 border-t border-slate-800/80">
          <p className="text-center text-xs text-slate-500 mb-3 uppercase tracking-wider font-semibold">
            Quick Demo Access
          </p>
          <div className="grid grid-cols-2 gap-3">
            <button
              onClick={() => handleDemoLogin('student')}
              className="py-2 px-3 bg-slate-800/40 hover:bg-slate-800 border border-slate-700/40 hover:border-slate-600 rounded-lg text-slate-300 hover:text-white transition-all text-xs flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <GraduationCap className="h-4 w-4 text-blue-400" />
              Student View
            </button>
            <button
              onClick={() => handleDemoLogin('admin')}
              className="py-2 px-3 bg-slate-800/40 hover:bg-slate-800 border border-slate-700/40 hover:border-slate-600 rounded-lg text-slate-300 hover:text-white transition-all text-xs flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <Shield className="h-4 w-4 text-purple-400" />
              Admin View
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
