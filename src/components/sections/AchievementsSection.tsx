import React from 'react';
import { SectionHeader } from '../ui/SectionHeader';
import { Trophy, Award, BookOpen, Star, Medal, CheckCircle2 } from 'lucide-react';
import { achievementsData } from '../../data/achievements';

export const AchievementsSection: React.FC = () => {
  return (
    <section id="achievements" className="py-20 md:py-28 relative bg-navy-dark overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-1/2 left-0 w-80 h-80 bg-ieee-blue/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeader
          badge="RECOGNITIONS & MILESTONES"
          title="OUR"
          highlightText="ACHIEVEMENTS"
          subtitle="Celebrating excellence in regional IEEE awards, national hackathons, research publications, and student leadership."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {achievementsData.map((ach) => (
            <div
              key={ach.id}
              className="rounded-2xl p-6 bg-navy-secondary/80 border border-ieee-bright/20 backdrop-blur-md shadow-xl hover:border-ieee-bright hover:shadow-2xl hover:shadow-ieee-bright/10 transition-all duration-300 flex flex-col justify-between group transform hover:-translate-y-1.5"
            >
              <div>
                {/* Image if available */}
                {ach.imageUrl && (
                  <div className="relative h-40 rounded-xl overflow-hidden mb-4 border border-navy-border">
                    <img
                      src={ach.imageUrl}
                      alt={ach.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute top-2 right-2">
                      <span className="px-2.5 py-0.5 rounded-full bg-ieee-blue text-white text-[10px] font-extrabold uppercase">
                        {ach.badge}
                      </span>
                    </div>
                  </div>
                )}

                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-bold text-ieee-bright uppercase tracking-wider">
                    {ach.category}
                  </span>
                  <span className="text-xs text-slate-muted">{ach.date}</span>
                </div>

                <h3 className="text-base font-bold font-heading text-white group-hover:text-ieee-bright transition-colors">
                  {ach.title}
                </h3>

                <p className="text-xs text-slate-muted mt-2 leading-relaxed">
                  {ach.description}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-navy-border/60 flex items-center justify-between">
                <span className="text-xs text-slate-offwhite font-medium">
                  Recipient: <strong className="text-ieee-light">{ach.recipient}</strong>
                </span>
                <Trophy className="w-4 h-4 text-amber-400" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
