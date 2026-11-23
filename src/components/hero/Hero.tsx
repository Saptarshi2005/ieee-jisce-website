import React from 'react';
import { ArrowRight, UserPlus, Terminal, Cpu, ShieldCheck, Award } from 'lucide-react';
import { CircuitBackground } from './CircuitBackground';
import { useData } from '../../context/DataContext';

export const Hero: React.FC = () => {
  const { siteConfig } = useData();
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center pt-24 pb-16 overflow-hidden bg-navy-dark">
      {/* Dynamic Canvas Circuit Node Animations */}
      <CircuitBackground />

      {/* Hero Background with Authentic JISCE Campus Photograph */}
      <div className="absolute inset-0 z-0">
        <img
          src="/images/jisce-campus.jpg"
          alt="JIS College of Engineering Campus Building"
          className="w-full h-full object-cover object-center opacity-30 filter contrast-125"
          onError={(e) => {
            // fallback if relative path needed
            (e.target as HTMLImageElement).src = './images/jisce-campus.jpg';
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-navy-dark via-navy-dark/85 to-black/70" />
      </div>

      {/* Decorative Glow Nodes */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-96 h-96 bg-ieee-blue/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-10 w-72 h-72 bg-ieee-bright/10 rounded-full blur-3xl pointer-events-none" />

      {/* Hero Content */}
      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center flex flex-col items-center">
        
        {/* Official IEEE JISCE Student Branch Crest */}
        <div className="mb-6 relative group cursor-pointer">
          <div className="absolute -inset-1 rounded-full bg-gradient-to-r from-ieee-bright via-[#149dcc] to-ieee-blue opacity-75 blur group-hover:opacity-100 transition duration-500 animate-pulse"></div>
          <div className="relative p-2 rounded-full bg-navy-secondary border-2 border-ieee-bright/50 shadow-2xl backdrop-blur-md">
            <img
              src="/images/ieee-jisce-logo.png"
              alt="IEEE Student Branch JIS College of Engineering Official Emblem"
              className="w-24 h-24 sm:w-28 sm:h-28 md:w-32 md:h-32 object-contain filter drop-shadow-xl transform group-hover:scale-105 transition-transform"
              onError={(e) => {
                (e.target as HTMLImageElement).src = './images/ieee-jisce-logo.png';
              }}
            />
          </div>
        </div>

        {/* Small Pill Label */}
        <div className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-black/75 border border-[#149dcc]/50 text-[#149dcc] text-xs md:text-sm font-bold tracking-widest uppercase mb-6 shadow-lg backdrop-blur-md">
          <Terminal className="w-4 h-4 text-[#149dcc]" />
          <span>IEEE REGION 10 • KOLKATA SECTION • STB 98451</span>
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
        </div>

        {/* Main Heading: Exact Golden-Yellow Title Requested */}
        <h1 className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-black font-heading tracking-tight uppercase leading-tight mb-4 text-[#FFF59D] drop-shadow-[0_4px_16px_rgba(0,0,0,0.9)]">
          <span className="block">WELCOME TO IEEE STUDENT BRANCH</span>
          <span className="block text-white">JIS COLLEGE OF ENGINEERING</span>
          <span className="block text-2xl sm:text-4xl md:text-5xl text-[#38bdf8] font-extrabold mt-1">
            KALYANI, WEST BENGAL.
          </span>
        </h1>

        {/* Accent Bar */}
        <div className="w-24 h-1.5 bg-gradient-to-r from-ieee-blue via-[#149dcc] to-[#38bdf8] rounded-full my-6 shadow-lg shadow-[#149dcc]/50"></div>

        {/* Supporting Tagline */}
        <p className="max-w-3xl text-lg sm:text-xl md:text-2xl text-slate-offwhite font-light leading-relaxed mb-10 text-center">
          "{siteConfig.tagline || 'Connecting Students Through Technology, Innovation, Leadership and Professional Development.'}"
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center gap-4 sm:gap-6 w-full sm:w-auto">
          <a
            href="#events"
            className="w-full sm:w-auto inline-flex items-center justify-center space-x-3 px-8 py-4 rounded-full bg-[#149dcc] hover:bg-[#0d6786] text-white font-extrabold text-sm uppercase tracking-wider hover:shadow-xl hover:shadow-[#149dcc]/30 transform hover:-translate-y-1 transition-all group"
          >
            <span>EXPLORE OUR ACTIVITIES</span>
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </a>

          <a
            href="#membership"
            className="w-full sm:w-auto inline-flex items-center justify-center space-x-3 px-8 py-4 rounded-full bg-[#00629B] hover:bg-[#004b75] border border-white/20 text-white font-extrabold text-sm uppercase tracking-wider transform hover:-translate-y-1 transition-all shadow-lg"
          >
            <UserPlus className="w-5 h-5 text-white" />
            <span>JOIN IEEE GLOBAL</span>
          </a>
        </div>

        {/* Quick Feature Badges */}
        <div className="mt-16 pt-10 border-t border-navy-border/60 w-full grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl text-left">
          <div className="p-3.5 rounded-xl bg-navy-secondary/40 border border-navy-border/40 backdrop-blur-sm flex items-center space-x-3">
            <div className="p-2 rounded-lg bg-ieee-blue/20 text-ieee-bright">
              <Cpu className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs font-bold text-white">IEEE Region 10</p>
              <p className="text-[11px] text-slate-muted">Kolkata Section</p>
            </div>
          </div>

          <div className="p-3.5 rounded-xl bg-navy-secondary/40 border border-navy-border/40 backdrop-blur-sm flex items-center space-x-3">
            <div className="p-2 rounded-lg bg-emerald-500/20 text-emerald-400">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs font-bold text-white">Branch Code</p>
              <p className="text-[11px] text-slate-muted">STB 98451</p>
            </div>
          </div>

          <div className="p-3.5 rounded-xl bg-navy-secondary/40 border border-navy-border/40 backdrop-blur-sm flex items-center space-x-3">
            <div className="p-2 rounded-lg bg-amber-500/20 text-amber-400">
              <Award className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs font-bold text-white">4 Chapters</p>
              <p className="text-[11px] text-slate-muted">CS, PES, WIE, RAS</p>
            </div>
          </div>

          <div className="p-3.5 rounded-xl bg-navy-secondary/40 border border-navy-border/40 backdrop-blur-sm flex items-center space-x-3">
            <div className="p-2 rounded-lg bg-purple-500/20 text-purple-400">
              <Terminal className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs font-bold text-white">Campus Location</p>
              <p className="text-[11px] text-slate-muted">Kalyani, Nadia (WB)</p>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};
