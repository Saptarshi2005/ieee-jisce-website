import React from 'react';
import { Users, Calendar, Award, Cpu, Sparkles } from 'lucide-react';
import { useData } from '../../context/DataContext';

export const StatsSection: React.FC = () => {
  const { siteConfig } = useData();
  const iconMap: Record<string, React.ElementType> = {
    Users: Users,
    Calendar: Calendar,
    Award: Award,
    Cpu: Cpu
  };

  return (
    <section className="py-12 relative bg-navy-secondary/40 border-y border-navy-border/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {siteConfig.stats.map((stat) => {
            const IconComponent = stat.iconName && iconMap[stat.iconName] ? iconMap[stat.iconName] : Sparkles;
            return (
              <div
                key={stat.id}
                className="relative overflow-hidden rounded-2xl p-6 bg-navy-secondary/80 border border-ieee-bright/20 backdrop-blur-md shadow-xl hover:border-ieee-bright/50 hover:shadow-ieee-bright/10 transition-all duration-300 group transform hover:-translate-y-1"
              >
                {/* Background Glow */}
                <div className="absolute top-0 right-0 w-24 h-24 bg-ieee-bright/5 rounded-bl-full pointer-events-none group-hover:bg-ieee-bright/15 transition-colors" />

                <div className="flex items-center justify-between mb-4">
                  <div className="p-3 rounded-xl bg-ieee-blue/20 text-ieee-bright group-hover:bg-ieee-bright group-hover:text-navy-dark transition-colors">
                    <IconComponent className="w-6 h-6" />
                  </div>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-navy-dark text-ieee-light border border-ieee-bright/20 uppercase tracking-widest">
                    IEEE IMPACT
                  </span>
                </div>

                <div className="text-4xl md:text-5xl font-black font-heading text-white tracking-tight group-hover:text-ieee-bright transition-colors">
                  {stat.value}
                </div>

                <h4 className="mt-2 text-xs md:text-sm font-bold text-slate-offwhite tracking-wider uppercase">
                  {stat.label}
                </h4>

                {stat.subtext && (
                  <p className="mt-1 text-xs text-slate-muted">
                    {stat.subtext}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
