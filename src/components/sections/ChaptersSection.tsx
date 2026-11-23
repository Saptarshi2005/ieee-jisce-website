import React from 'react';
import { SectionHeader } from '../ui/SectionHeader';
import { Code, Bot, HeartHandshake, Radio, Zap, Activity, ExternalLink, CheckCircle2, ChevronRight } from 'lucide-react';
import { chaptersData } from '../../data/chapters';

export const ChaptersSection: React.FC = () => {
  const iconMap: Record<string, React.ElementType> = {
    Code: Code,
    Bot: Bot,
    HeartHandshake: HeartHandshake,
    Radio: Radio,
    Zap: Zap,
    Activity: Activity
  };

  return (
    <section id="chapters" className="py-20 md:py-28 relative bg-navy-dark overflow-hidden">
      {/* Background circuit grid */}
      <div className="absolute inset-0 bg-tech-pattern opacity-20 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeader
          badge="SPECIALIZED DOMAINS"
          title="OUR IEEE CHAPTERS &"
          highlightText="SOCIETIES"
          subtitle="Explore our specialized student chapters and affinity groups dedicated to advancing specific engineering disciplines."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {chaptersData.map((chapter) => {
            const IconComponent = iconMap[chapter.iconName] || Code;
            return (
              <div
                key={chapter.id}
                className="rounded-2xl p-6 bg-navy-secondary/80 border border-ieee-bright/20 backdrop-blur-md shadow-xl hover:border-ieee-bright hover:shadow-2xl hover:shadow-ieee-bright/10 transition-all duration-300 flex flex-col justify-between group transform hover:-translate-y-1.5"
              >
                <div>
                  {/* Top bar with Icon & Badge */}
                  <div className="flex items-center justify-between mb-6">
                    <div className="p-3.5 rounded-2xl bg-gradient-to-br from-ieee-blue/40 to-navy-dark border border-ieee-bright/30 text-ieee-bright group-hover:scale-110 transition-transform">
                      <IconComponent className="w-7 h-7" />
                    </div>
                    <div className="text-right">
                      <span className="text-xs font-bold px-3 py-1 rounded-full bg-navy-dark text-ieee-light border border-ieee-bright/20">
                        {chapter.shortCode}
                      </span>
                      <p className="text-[11px] text-slate-muted mt-1">Est. {chapter.establishedYear}</p>
                    </div>
                  </div>

                  {/* Name & Tagline */}
                  <h3 className="text-xl font-bold font-heading text-white group-hover:text-ieee-bright transition-colors">
                    {chapter.name}
                  </h3>
                  
                  <p className="text-xs font-medium text-ieee-light italic my-2">
                    "{chapter.tagline}"
                  </p>

                  <p className="text-sm text-slate-muted leading-relaxed my-3">
                    {chapter.description}
                  </p>

                  {/* Major Activities List */}
                  <div className="mt-4 pt-4 border-t border-navy-border/60">
                    <p className="text-xs font-bold text-slate-offwhite uppercase tracking-wider mb-2">
                      Key Chapter Focus:
                    </p>
                    <ul className="space-y-1.5">
                      {chapter.activities.slice(0, 3).map((act, idx) => (
                        <li key={idx} className="flex items-center text-xs text-slate-muted">
                          <CheckCircle2 className="w-3.5 h-3.5 text-ieee-bright mr-2 flex-shrink-0" />
                          <span className="truncate">{act}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Footer Link */}
                <div className="mt-6 pt-4 border-t border-navy-border/40 flex items-center justify-between">
                  <span className="text-xs font-semibold text-slate-muted">
                    Active Members: <strong className="text-white">{chapter.memberCount}</strong>
                  </span>

                  {chapter.ieeeSocietyUrl && (
                    <a
                      href={chapter.ieeeSocietyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center space-x-1 text-xs font-bold text-ieee-bright hover:text-white transition-colors"
                    >
                      <span>IEEE Society Portal</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
