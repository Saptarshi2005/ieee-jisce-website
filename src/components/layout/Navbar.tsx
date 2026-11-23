import React, { useState, useEffect } from 'react';
import { Menu, X, ChevronRight, UserPlus, Lock } from 'lucide-react';
import { useData } from '../../context/DataContext';

interface NavbarProps {
  onNavigateToAdmin?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onNavigateToAdmin }) => {
  const { siteConfig, currentUser } = useData();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  const navLinks = [
    { name: 'HOME', href: '#home' },
    { name: 'ABOUT', href: '#about' },
    { name: 'NOTICES', href: '#announcements' },
    { name: 'CHAPTERS', href: '#chapters' },
    { name: 'EVENTS', href: '#events' },
    { name: 'ACHIEVEMENTS', href: '#achievements' },
    { name: 'PROJECTS', href: '#projects' },
    { name: 'TEAM', href: '#team' },
    { name: 'SPONSOR', href: '#sponsor' },
    { name: 'GALLERY', href: '#gallery' },
    { name: 'CONTACT', href: '#contact' }
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);

      // Determine active section based on scroll position
      const sections = navLinks.map((link) => link.href.substring(1));
      const scrollPos = window.scrollY + 120;

      for (const sectionId of sections) {
        const element = document.getElementById(sectionId);
        if (element) {
          const top = element.offsetTop;
          const height = element.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        isScrolled
          ? 'glass-nav py-3 shadow-xl'
          : 'bg-gradient-to-b from-navy-dark/90 via-navy-dark/40 to-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Left Branding with Official IEEE JISCE Emblem */}
        <a href="#home" className="flex items-center space-x-3 group">
          <div className="relative flex items-center justify-center w-12 h-12 rounded-xl bg-white/5 border border-ieee-bright/40 shadow-lg group-hover:border-ieee-bright group-hover:shadow-ieee-bright/20 transition-all p-1">
            <img
              src={siteConfig.logoUrl || '/images/ieee-jisce-logo.png'}
              alt="IEEE Student Branch JIS College of Engineering Logo"
              className="w-full h-full object-contain filter drop-shadow"
            />
          </div>

          <div className="flex flex-col">
            <span className="font-extrabold text-xs sm:text-sm md:text-base font-heading text-white tracking-wider leading-tight">
              ADVANCING TECHNOLOGY FOR HUMANITY
            </span>
            <span className="text-[9px] sm:text-[10px] text-[#38bdf8] font-bold tracking-widest uppercase">
              IEEE STUDENT BRANCH • JISCE (STB 98451)
            </span>
          </div>
        </a>

        {/* Center / Right Desktop Navigation Links */}
        <nav className="hidden xl:flex items-center space-x-1">
          {navLinks.map((link) => {
            const isActive = activeSection === link.href.substring(1);
            return (
              <a
                key={link.name}
                href={link.href}
                className={`px-2.5 py-1.5 text-[11px] font-bold tracking-wider transition-all relative rounded-lg ${
                  isActive
                    ? 'text-ieee-bright bg-navy-secondary/80 border border-ieee-bright/30'
                    : 'text-slate-muted hover:text-white hover:bg-navy-secondary/40'
                }`}
              >
                {link.name}
                {isActive && (
                  <span className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-4 h-0.5 bg-ieee-bright rounded-full"></span>
                )}
              </a>
            );
          })}
        </nav>

        {/* Right CTA & Admin Shortcut */}
        <div className="hidden sm:flex items-center space-x-2.5">
          <a
            href="#membership"
            className="inline-flex items-center space-x-1.5 px-3.5 py-2 rounded-xl bg-gradient-to-r from-ieee-blue to-ieee-bright text-white text-xs font-extrabold uppercase tracking-wider hover:shadow-lg hover:shadow-ieee-bright/20 transform hover:-translate-y-0.5 transition-all"
          >
            <UserPlus className="w-3.5 h-3.5" />
            <span>JOIN IEEE</span>
          </a>

          {/* Admin shortcut button */}
          <button
            onClick={onNavigateToAdmin}
            className="inline-flex items-center space-x-1 px-3 py-2 rounded-xl bg-navy-secondary border border-navy-border hover:border-ieee-bright text-slate-muted hover:text-white text-xs font-bold transition-all"
            title="IEEE Committee Admin Portal"
          >
            <Lock className="w-3.5 h-3.5 text-ieee-bright" />
            <span>{currentUser ? 'Admin' : 'Login'}</span>
          </button>
        </div>

        {/* Mobile Hamburger Toggle Button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="xl:hidden p-2.5 rounded-xl bg-navy-secondary border border-navy-border text-slate-muted hover:text-white hover:border-ieee-bright transition-all"
          aria-label="Toggle Navigation Menu"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="xl:hidden fixed inset-x-0 top-[73px] bg-navy-dark/95 backdrop-blur-2xl border-b border-navy-border shadow-2xl animate-fade-in p-6 max-h-[85vh] overflow-y-auto">
          <div className="flex flex-col space-y-2">
            {navLinks.map((link) => {
              const isActive = activeSection === link.href.substring(1);
              return (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`flex items-center justify-between px-4 py-3 rounded-xl text-sm font-bold tracking-wider transition-all ${
                    isActive
                      ? 'bg-ieee-blue/20 text-ieee-bright border border-ieee-bright/30'
                      : 'text-slate-muted hover:text-white hover:bg-navy-secondary'
                  }`}
                >
                  <span>{link.name}</span>
                  <ChevronRight className="w-4 h-4 opacity-70" />
                </a>
              );
            })}

            <div className="pt-4 border-t border-navy-border space-y-2">
              <a
                href="#membership"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full flex items-center justify-center space-x-2 py-3 rounded-xl bg-gradient-to-r from-ieee-blue to-ieee-bright text-white font-extrabold text-sm uppercase tracking-wider shadow-lg shadow-ieee-bright/20"
              >
                <UserPlus className="w-4 h-4" />
                <span>JOIN IEEE SB JISCE</span>
              </a>

              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  if (onNavigateToAdmin) onNavigateToAdmin();
                }}
                className="w-full flex items-center justify-center space-x-2 py-2.5 rounded-xl bg-navy-secondary border border-navy-border text-slate-muted hover:text-white text-xs font-bold"
              >
                <Lock className="w-4 h-4 text-ieee-bright" />
                <span>IEEE Committee Admin Console</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
