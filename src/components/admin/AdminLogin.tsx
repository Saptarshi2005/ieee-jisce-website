import React, { useState } from 'react';
import { Lock, User, Eye, EyeOff, ShieldCheck, ArrowLeft, KeyRound, AlertCircle, Sparkles } from 'lucide-react';
import { useData } from '../../context/DataContext';
import { api } from '../../services/api';

interface AdminLoginProps {
  onBackToSite: () => void;
}

export const AdminLogin: React.FC<AdminLoginProps> = ({ onBackToSite }) => {
  const { login, backendConnected } = useData();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setErrorMessage('');

    try {
      if (backendConnected) {
        const res = await api.login(username.trim(), password);
        login(res.user, res.token);
      } else {
        // Local mode fallback authentication
        if (
          (username.trim().toLowerCase() === 'ieee_admin' || username.trim().toLowerCase() === 'counselor.ieee@jisce.ac.in') &&
          password === 'IEEE@Jisce2026'
        ) {
          login(
            {
              id: 'usr-superadmin',
              username: 'ieee_admin',
              name: 'Branch Counselor & Admin',
              email: 'counselor.ieee@jisce.ac.in',
              role: 'superadmin'
            },
            'local_token_superadmin'
          );
        } else if (
          (username.trim().toLowerCase() === 'ieee_editor' || username.trim().toLowerCase() === 'chair.ieee@jisce.ac.in') &&
          password === 'IEEE@Jisce2026'
        ) {
          login(
            {
              id: 'usr-editor',
              username: 'ieee_editor',
              name: 'Webmaster & Content Lead',
              email: 'chair.ieee@jisce.ac.in',
              role: 'editor'
            },
            'local_token_editor'
          );
        } else {
          throw new Error('Invalid credentials. Please verify your administrative username and password.');
        }
      }
    } catch (err: any) {
      setErrorMessage(err.message || 'Login failed. Please check credentials.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleQuickFill = (role: 'admin' | 'editor') => {
    if (role === 'admin') {
      setUsername('ieee_admin');
      setPassword('IEEE@Jisce2026');
    } else {
      setUsername('ieee_editor');
      setPassword('IEEE@Jisce2026');
    }
  };

  return (
    <div className="min-h-screen bg-navy-dark text-slate-offwhite flex items-center justify-center p-4 relative overflow-hidden font-sans">
      {/* Background radial glow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-96 h-96 bg-ieee-blue/20 rounded-full blur-3xl pointer-events-none" />

      {/* Back button */}
      <button
        onClick={onBackToSite}
        className="absolute top-6 left-6 inline-flex items-center space-x-2 text-xs font-bold text-slate-muted hover:text-white transition-colors p-2.5 rounded-xl bg-navy-secondary/80 border border-navy-border"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Return to Public Website</span>
      </button>

      {/* Login Card */}
      <div className="relative z-10 w-full max-w-md rounded-3xl p-8 sm:p-10 bg-navy-secondary/90 border border-ieee-bright/30 shadow-2xl backdrop-blur-xl">
        
        {/* Emblem Crest Header */}
        <div className="text-center mb-8">
          <div className="w-16 h-16 rounded-2xl bg-white/10 border border-ieee-bright/40 p-2 mx-auto mb-4 flex items-center justify-center shadow-lg shadow-ieee-bright/20">
            <img
              src="/images/ieee-jisce-logo.png"
              alt="IEEE JISCE Emblem"
              className="w-full h-full object-contain filter drop-shadow"
            />
          </div>

          <h2 className="text-2xl font-black font-heading text-white tracking-tight">
            IEEE SB JISCE
          </h2>
          <p className="text-xs font-bold text-ieee-bright uppercase tracking-wider mt-0.5">
            Administration Portal
          </p>
          <p className="text-[11px] text-slate-muted mt-1">
            Authorized Executive Committee Access • STB 98451
          </p>
        </div>

        {/* Error Banner */}
        {errorMessage && (
          <div className="mb-6 p-4 rounded-xl bg-rose-500/20 border border-rose-500/40 text-rose-300 flex items-start space-x-3 text-xs animate-fade-in">
            <AlertCircle className="w-4 h-4 mt-0.5 flex-shrink-0" />
            <span>{errorMessage}</span>
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleLogin} className="space-y-5">
          <div>
            <label className="block text-xs font-bold text-slate-muted uppercase tracking-wider mb-2">
              Username or Institutional Email
            </label>
            <div className="relative">
              <User className="w-4 h-4 text-slate-muted absolute left-3.5 top-3" />
              <input
                type="text"
                required
                placeholder="e.g. ieee_admin or counselor.ieee@jisce.ac.in"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-navy-dark border border-navy-border text-white text-xs placeholder:text-slate-500 focus:border-ieee-bright focus:outline-none transition-colors"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-muted uppercase tracking-wider mb-2">
              Administrator Password
            </label>
            <div className="relative">
              <Lock className="w-4 h-4 text-slate-muted absolute left-3.5 top-3" />
              <input
                type={showPassword ? 'text' : 'password'}
                required
                placeholder="••••••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full pl-10 pr-10 py-2.5 rounded-xl bg-navy-dark border border-navy-border text-white text-xs placeholder:text-slate-500 focus:border-ieee-bright focus:outline-none transition-colors"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3.5 top-3 text-slate-muted hover:text-white"
                aria-label="Toggle password visibility"
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="w-full py-3.5 rounded-xl bg-gradient-to-r from-ieee-blue to-ieee-bright text-white font-extrabold text-xs uppercase tracking-wider hover:shadow-xl hover:shadow-ieee-bright/30 transition-all flex items-center justify-center space-x-2 disabled:opacity-50 mt-2"
          >
            <KeyRound className="w-4 h-4" />
            <span>{isLoading ? 'AUTHENTICATING...' : 'SIGN IN TO DASHBOARD'}</span>
          </button>
        </form>

        {/* Committee Handover Credentials Quick Assistance */}
        <div className="mt-8 pt-6 border-t border-navy-border/60">
          <p className="text-[11px] font-bold text-slate-muted uppercase tracking-wider mb-2 text-center">
            Committee Handover Quick Sign-in:
          </p>
          <div className="grid grid-cols-2 gap-2 text-xs">
            <button
              type="button"
              onClick={() => handleQuickFill('admin')}
              className="p-2 rounded-lg bg-navy-dark border border-navy-border hover:border-ieee-bright text-left transition-colors"
            >
              <p className="font-bold text-white text-[11px]">Super Admin</p>
              <p className="text-[10px] text-slate-400">ieee_admin</p>
            </button>
            <button
              type="button"
              onClick={() => handleQuickFill('editor')}
              className="p-2 rounded-lg bg-navy-dark border border-navy-border hover:border-ieee-bright text-left transition-colors"
            >
              <p className="font-bold text-white text-[11px]">Content Editor</p>
              <p className="text-[10px] text-slate-400">ieee_editor</p>
            </button>
          </div>
          <p className="text-[10px] text-slate-400 text-center mt-3">
            Note: Passwords can be changed anytime from the Committee Handover section.
          </p>
        </div>

      </div>
    </div>
  );
};
