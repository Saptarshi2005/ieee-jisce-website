import React from 'react';
import { Calendar, Clock, MapPin, Sparkles, ExternalLink, ShieldCheck, ArrowRight } from 'lucide-react';
import { featuredEvent as defaultFeaturedEvent } from '../../data/events';
import { EventItem } from '../../types';
import { useData } from '../../context/DataContext';

interface FeaturedEventSectionProps {
  onSelectEvent: (event: EventItem) => void;
}

export const FeaturedEventSection: React.FC<FeaturedEventSectionProps> = ({ onSelectEvent }) => {
  const { events } = useData();
  const currentFeatured = events.find((e) => e.isFeatured) || events[0] || defaultFeaturedEvent;

  if (!currentFeatured) return null;

  return (
    <section className="py-16 bg-gradient-to-b from-navy-dark via-navy-secondary/30 to-navy-dark border-y border-ieee-bright/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Pill Label */}
        <div className="flex items-center justify-between mb-8">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1 rounded-full bg-ieee-blue/20 border border-ieee-bright/40 text-ieee-bright text-xs font-extrabold uppercase tracking-widest">
            <Sparkles className="w-4 h-4 animate-spin" />
            <span>FEATURED FLAGSHIP EVENT</span>
          </div>

          <span className="hidden sm:inline-block text-xs text-slate-muted font-medium">
            Organized by {currentFeatured.organizedBy}
          </span>
        </div>

        {/* Featured Card */}
        <div className="relative rounded-3xl overflow-hidden border border-ieee-bright/40 bg-navy-secondary/90 shadow-2xl backdrop-blur-xl">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            
            {/* Image Side */}
            <div className="lg:col-span-6 relative h-80 lg:h-auto overflow-hidden">
              <img
                src={currentFeatured.posterUrl}
                alt={currentFeatured.title}
                className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t lg:bg-gradient-to-r from-navy-secondary via-navy-secondary/50 to-transparent" />
              
              <div className="absolute top-6 left-6">
                <span className="px-3.5 py-1.5 rounded-full bg-ieee-bright text-navy-dark font-extrabold text-xs uppercase tracking-wider shadow-lg">
                  {currentFeatured.category}
                </span>
              </div>
            </div>

            {/* Information Side */}
            <div className="lg:col-span-6 p-8 lg:p-12 flex flex-col justify-between">
              <div>
                <h3 className="text-2xl sm:text-3xl lg:text-4xl font-black font-heading text-white tracking-tight leading-tight">
                  {currentFeatured.title}
                </h3>

                <p className="mt-4 text-slate-muted text-base leading-relaxed">
                  {currentFeatured.shortDescription}
                </p>

                {/* Key metadata grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 my-6 p-4 rounded-2xl bg-navy-dark/70 border border-navy-border">
                  <div className="flex items-center space-x-3 text-slate-offwhite">
                    <Calendar className="w-5 h-5 text-ieee-bright flex-shrink-0" />
                    <div>
                      <p className="text-[11px] text-slate-muted uppercase font-bold">Date</p>
                      <p className="text-xs font-semibold">{currentFeatured.date}</p>
                    </div>
                  </div>

                  <div className="flex items-center space-x-3 text-slate-offwhite">
                    <Clock className="w-5 h-5 text-ieee-bright flex-shrink-0" />
                    <div>
                      <p className="text-[11px] text-slate-muted uppercase font-bold">Time</p>
                      <p className="text-xs font-semibold">{currentFeatured.time}</p>
                    </div>
                  </div>

                  <div className="flex items-center space-x-3 text-slate-offwhite sm:col-span-2">
                    <MapPin className="w-5 h-5 text-ieee-bright flex-shrink-0" />
                    <div>
                      <p className="text-[11px] text-slate-muted uppercase font-bold">Venue</p>
                      <p className="text-xs font-semibold">{currentFeatured.venue}</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row items-center gap-4 pt-4 border-t border-navy-border/60">
                {currentFeatured.registrationOpen && currentFeatured.registrationUrl && (
                  <a
                    href={currentFeatured.registrationUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full sm:w-auto inline-flex items-center justify-center space-x-2 px-8 py-3.5 rounded-xl bg-gradient-to-r from-ieee-blue to-ieee-bright text-white font-extrabold text-sm uppercase tracking-wider hover:shadow-xl hover:shadow-ieee-bright/30 transform hover:-translate-y-0.5 transition-all"
                  >
                    <span>REGISTER NOW</span>
                    <ExternalLink className="w-4 h-4" />
                  </a>
                )}

                <button
                  onClick={() => onSelectEvent(currentFeatured)}
                  className="w-full sm:w-auto inline-flex items-center justify-center space-x-2 px-6 py-3.5 rounded-xl bg-navy-dark border border-navy-border text-slate-offwhite hover:text-white hover:border-ieee-bright text-sm font-bold transition-all"
                >
                  <span>View Agenda & Details</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};
