import React from 'react';
import { UserPlus, Globe, ExternalLink, ShieldCheck, Sparkles, CheckCircle2 } from 'lucide-react';
import { siteConfig } from '../../data/site';

export const MembershipCTASection: React.FC = () => {
  const benefits = [
    'Access to IEEE Xplore Digital Library research publications',
    'Discounted registration fees for IEEE conferences worldwide',
    'Eligibility for IEEE Student Scholarships & Travel Grants',
    'Join specialized IEEE Societies (Computer, Robotics, WIE, ComSoc)',
    'Global IEEE email alias (@ieee.org) & Google Workspace tools',
    'Leadership development and executive committee opportunities'
  ];

  return (
    <section id="membership" className="py-20 relative bg-gradient-to-r from-navy-dark via-navy-secondary to-navy-dark border-y border-ieee-bright/30 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="rounded-3xl p-8 md:p-14 bg-navy-secondary/90 border border-ieee-bright/40 shadow-2xl relative overflow-hidden backdrop-blur-xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            
            {/* Left Content */}
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center space-x-2 px-3.5 py-1 rounded-full bg-ieee-blue/30 border border-ieee-bright/40 text-ieee-bright text-xs font-extrabold uppercase tracking-widest">
                <Sparkles className="w-4 h-4 text-ieee-bright" />
                <span>GLOBAL PROFESSIONAL NETWORK</span>
              </div>

              <h2 className="text-3xl md:text-4xl lg:text-5xl font-black font-heading text-white tracking-tight leading-tight">
                BECOME PART OF THE <br />
                <span className="bg-gradient-to-r from-ieee-bright via-ieee-light to-white bg-clip-text text-transparent">
                  WORLD'S LARGEST TECH COMMUNITY
                </span>
              </h2>

              <p className="text-slate-muted text-base leading-relaxed">
                Joining the IEEE Student Branch at JIS College of Engineering gives you direct access to world-class technical publications, global student competitions, chapter networking, and professional career advancement.
              </p>

              {/* Benefits Checklist */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                {benefits.map((benefit, idx) => (
                  <div key={idx} className="flex items-start space-x-2.5 text-xs text-slate-offwhite">
                    <CheckCircle2 className="w-4 h-4 text-ieee-bright mt-0.5 flex-shrink-0" />
                    <span>{benefit}</span>
                  </div>
                ))}
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row items-center gap-4 pt-6">
                <a
                  href="https://www.ieee.org/membership/join/index.html"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto inline-flex items-center justify-center space-x-3 px-8 py-4 rounded-xl bg-gradient-to-r from-ieee-blue to-ieee-bright text-white font-extrabold text-sm uppercase tracking-wider hover:shadow-xl hover:shadow-ieee-bright/30 transform hover:-translate-y-0.5 transition-all"
                >
                  <UserPlus className="w-5 h-5" />
                  <span>JOIN IEEE OFFICIAL PORTAL</span>
                  <ExternalLink className="w-4 h-4" />
                </a>

                <a
                  href="#about"
                  className="w-full sm:w-auto inline-flex items-center justify-center space-x-2 px-6 py-4 rounded-xl bg-navy-dark border border-navy-border text-slate-offwhite hover:text-white hover:border-ieee-bright text-sm font-bold transition-all"
                >
                  <span>Learn SB Activities</span>
                </a>
              </div>
            </div>

            {/* Right Card / Badge visual */}
            <div className="lg:col-span-5 flex justify-center">
              <div className="relative p-8 rounded-3xl bg-navy-dark border border-ieee-bright/40 text-center shadow-2xl max-w-sm w-full group">
                <div className="w-20 h-20 rounded-3xl bg-gradient-to-br from-ieee-blue to-ieee-bright border border-white/20 text-white flex items-center justify-center mx-auto mb-6 shadow-lg shadow-ieee-bright/20 group-hover:scale-110 transition-transform">
                  <Globe className="w-10 h-10" />
                </div>

                <h3 className="text-2xl font-bold font-heading text-white">420,000+</h3>
                <p className="text-xs font-semibold text-ieee-bright uppercase tracking-wider mt-1">
                  Global Members across 160+ Countries
                </p>

                <div className="mt-6 pt-6 border-t border-navy-border text-xs text-slate-muted space-y-2">
                  <p>IEEE SB JISCE Code: <strong>STB 98451</strong></p>
                  <p>IEEE Region: <strong>Region 10 (Asia-Pacific)</strong></p>
                  <p>Section: <strong>IEEE Kolkata Section</strong></p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};
