import React from 'react';
import { Linkedin, Instagram, Facebook, Youtube, Github, Lock } from 'lucide-react';
import { useData } from '../../context/DataContext';

interface FooterProps {
  onNavigateToAdmin?: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigateToAdmin }) => {
  const { siteConfig } = useData();

  return (
    <footer className="bg-navy-dark border-t border-navy-border/80 pt-16 pb-12 relative overflow-hidden text-slate-muted">
      {/* Top subtle glow bar */}
      <div className="absolute top-0 inset-x-0 h-0.5 bg-gradient-to-r from-transparent via-ieee-bright to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-navy-border/60">
          
          {/* Brand Info (5 cols) */}
          <div className="lg:col-span-5 space-y-4">
            <div className="flex items-center space-x-3">
              <div className="flex items-center justify-center w-14 h-14 rounded-2xl bg-white/5 border border-ieee-bright/40 text-ieee-bright shadow-lg p-1.5">
                <img
                  src={siteConfig.logoUrl || '/images/ieee-jisce-logo.png'}
                  alt="IEEE Student Branch JIS College of Engineering Emblem"
                  className="w-full h-full object-contain filter drop-shadow"
                />
              </div>

              <div>
                <h3 className="font-extrabold text-xl font-heading text-white">IEEE Student Branch</h3>
                <p className="text-xs font-semibold text-ieee-bright">{siteConfig.parentInstitute}</p>
              </div>
            </div>

            <p className="text-xs text-slate-muted leading-relaxed max-w-md">
              Official digital platform of the IEEE Student Branch (STB 98451) at JIS College of Engineering, Kalyani, West Bengal. Promoting technical innovation, student research, and leadership excellence across IEEE Region 10 Kolkata Section.
            </p>

            <div className="flex items-center space-x-3 pt-2">
              <a
                href={siteConfig.socialLinks.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg bg-navy-secondary text-slate-muted hover:text-ieee-bright hover:bg-navy-border transition-all"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href={siteConfig.socialLinks.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg bg-navy-secondary text-slate-muted hover:text-pink-400 hover:bg-navy-border transition-all"
                aria-label="Instagram"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href={siteConfig.socialLinks.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg bg-navy-secondary text-slate-muted hover:text-blue-400 hover:bg-navy-border transition-all"
                aria-label="Facebook"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a
                href={siteConfig.socialLinks.youtube}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg bg-navy-secondary text-slate-muted hover:text-red-500 hover:bg-navy-border transition-all"
                aria-label="YouTube"
              >
                <Youtube className="w-4 h-4" />
              </a>
              <a
                href={siteConfig.socialLinks.github}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg bg-navy-secondary text-slate-muted hover:text-white hover:bg-navy-border transition-all"
                aria-label="GitHub"
              >
                <Github className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links (3 cols) */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider font-heading">
              QUICK NAVIGATION
            </h4>
            <ul className="space-y-2 text-xs">
              <li><a href="#home" className="hover:text-ieee-bright transition-colors">Home</a></li>
              <li><a href="#about" className="hover:text-ieee-bright transition-colors">About IEEE JISCE</a></li>
              <li><a href="#announcements" className="hover:text-ieee-bright transition-colors">News & Announcements</a></li>
              <li><a href="#chapters" className="hover:text-ieee-bright transition-colors">IEEE Societies & Chapters</a></li>
              <li><a href="#events" className="hover:text-ieee-bright transition-colors">Events & Hackathons</a></li>
              <li><a href="#achievements" className="hover:text-ieee-bright transition-colors">Achievements & Awards</a></li>
              <li><a href="#projects" className="hover:text-ieee-bright transition-colors">Student Innovations</a></li>
              <li><a href="#team" className="hover:text-ieee-bright transition-colors">Executive Team</a></li>
              <li><a href="#sponsor" className="hover:text-ieee-bright transition-colors">Sponsorship Opportunities</a></li>
              <li><a href="#contact" className="hover:text-ieee-bright transition-colors">Contact Information</a></li>
            </ul>
          </div>

          {/* External IEEE Resources (4 cols) */}
          <div className="lg:col-span-4 space-y-3">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider font-heading">
              OFFICIAL RESOURCES
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <a href="https://www.ieee.org" target="_blank" rel="noopener noreferrer" className="hover:text-ieee-bright transition-colors">
                  IEEE Official Website (ieee.org)
                </a>
              </li>
              <li>
                <a href="https://www.ieee.org/membership/join/index.html" target="_blank" rel="noopener noreferrer" className="hover:text-ieee-bright transition-colors">
                  IEEE Student Membership Portal
                </a>
              </li>
              <li>
                <a href="https://ieeexplore.ieee.org" target="_blank" rel="noopener noreferrer" className="hover:text-ieee-bright transition-colors">
                  IEEE Xplore Digital Library
                </a>
              </li>
              <li>
                <a href="https://r10.ieee.org/" target="_blank" rel="noopener noreferrer" className="hover:text-ieee-bright transition-colors">
                  IEEE Region 10 (Asia-Pacific)
                </a>
              </li>
              <li>
                <a href="https://ieeekolkata.org/" target="_blank" rel="noopener noreferrer" className="hover:text-ieee-bright transition-colors">
                  IEEE Kolkata Section
                </a>
              </li>
              <li>
                <a href="https://www.jisce.ac.in/" target="_blank" rel="noopener noreferrer" className="hover:text-ieee-bright transition-colors">
                  JIS College of Engineering (Official)
                </a>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom copyright & Admin portal link */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-muted gap-4 text-center sm:text-left">
          <p>
            © 2026 IEEE Student Branch, JIS College of Engineering (STB 98451). All Rights Reserved.
          </p>

          <div className="flex items-center space-x-4">
            <p className="flex items-center space-x-1">
              <span>Maintained by</span>
              <strong className="text-slate-offwhite">IEEE SB JISCE Committee</strong>
            </p>

            {onNavigateToAdmin && (
              <button
                onClick={onNavigateToAdmin}
                className="inline-flex items-center space-x-1 text-slate-muted hover:text-ieee-bright text-xs font-semibold transition-colors"
                title="Committee Admin Console"
              >
                <Lock className="w-3.5 h-3.5" />
                <span>Admin Portal</span>
              </button>
            )}
          </div>
        </div>

      </div>
    </footer>
  );
};
