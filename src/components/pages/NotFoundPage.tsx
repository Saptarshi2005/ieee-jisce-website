import React from 'react';
import { ArrowLeft, Home, Calendar, HelpCircle, ShieldAlert } from 'lucide-react';

interface NotFoundPageProps {
  onGoHome: () => void;
}

export const NotFoundPage: React.FC<NotFoundPageProps> = ({ onGoHome }) => {
  return (
    <div className="min-h-screen bg-navy-dark text-slate-offwhite flex items-center justify-center p-6 relative overflow-hidden font-sans">
      {/* Background glow */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-96 h-96 bg-ieee-blue/20 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 max-w-lg w-full text-center p-8 sm:p-12 rounded-3xl bg-navy-secondary/90 border border-ieee-bright/30 shadow-2xl backdrop-blur-xl space-y-6">
        
        {/* Crest */}
        <div className="w-20 h-20 rounded-2xl bg-white/10 border border-ieee-bright/40 p-2 mx-auto flex items-center justify-center shadow-lg shadow-ieee-bright/20">
          <img
            src="/images/ieee-jisce-logo.png"
            alt="IEEE JISCE Logo"
            className="w-full h-full object-contain"
          />
        </div>

        <div className="space-y-2">
          <span className="text-5xl sm:text-6xl font-black font-heading text-ieee-bright tracking-tight">
            404
          </span>
          <h2 className="text-2xl font-bold font-heading text-white">Resource Not Found</h2>
          <p className="text-xs sm:text-sm text-slate-muted leading-relaxed">
            The page, circular, or resource you are attempting to access does not exist or has been relocated by the IEEE SB JISCE webmaster.
          </p>
        </div>

        <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-3">
          <button
            onClick={onGoHome}
            className="w-full sm:w-auto inline-flex items-center justify-center space-x-2 px-6 py-3 rounded-xl bg-gradient-to-r from-ieee-blue to-ieee-bright text-white text-xs font-bold uppercase tracking-wider hover:shadow-lg transition-all"
          >
            <Home className="w-4 h-4" />
            <span>Return to Homepage</span>
          </button>

          <a
            href="#events"
            onClick={onGoHome}
            className="w-full sm:w-auto inline-flex items-center justify-center space-x-2 px-6 py-3 rounded-xl bg-navy-dark border border-navy-border text-slate-muted hover:text-white text-xs font-bold transition-all"
          >
            <Calendar className="w-4 h-4" />
            <span>Browse Events</span>
          </a>
        </div>

        <p className="text-[11px] text-slate-500 pt-4 border-t border-navy-border/60">
          IEEE Student Branch • JIS College of Engineering • Kalyani, West Bengal (STB 98451)
        </p>

      </div>
    </div>
  );
};
