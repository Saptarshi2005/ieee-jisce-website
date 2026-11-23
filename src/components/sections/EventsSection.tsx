import React, { useState } from 'react';
import { SectionHeader } from '../ui/SectionHeader';
import { Calendar, Clock, MapPin, ExternalLink, Info, Filter, CheckCircle2 } from 'lucide-react';
import { EventCategory, EventItem } from '../../types';
import { useData } from '../../context/DataContext';

interface EventsSectionProps {
  onSelectEvent: (event: EventItem) => void;
  events?: EventItem[];
}

export const EventsSection: React.FC<EventsSectionProps> = ({ onSelectEvent, events: propEvents }) => {
  const { events: contextEvents } = useData();
  const allEvents = propEvents || contextEvents;
  const [activeCategory, setActiveCategory] = useState<EventCategory>('ALL');
  const [activeTab, setActiveTab] = useState<'upcoming' | 'past'>('upcoming');

  const categories: EventCategory[] = [
    'ALL',
    'WORKSHOPS',
    'SEMINARS',
    'HACKATHONS',
    'COMPETITIONS',
    'WEBINARS',
    'TECHNICAL EVENTS'
  ];

  const filteredEvents = allEvents.filter((event) => {
    const matchesTab = activeTab === 'upcoming' ? event.isUpcoming : !event.isUpcoming;
    const matchesCategory = activeCategory === 'ALL' || event.category === activeCategory;
    return matchesTab && matchesCategory;
  });

  return (
    <section id="events" className="py-20 md:py-28 relative bg-navy-dark overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeader
          badge="LEARNING & COMPETITIONS"
          title="IEEE SB EVENTS &"
          highlightText="WORKSHOPS"
          subtitle="Join our hands-on workshops, hackathons, guest lectures, and competitions designed to build real-world engineering capability."
        />

        {/* Tab Toggle (Upcoming vs. Past Events) */}
        <div className="flex justify-center mb-8">
          <div className="p-1 rounded-2xl bg-navy-secondary border border-navy-border flex space-x-2">
            <button
              onClick={() => setActiveTab('upcoming')}
              className={`px-6 py-2.5 rounded-xl text-xs md:text-sm font-bold tracking-wider transition-all ${
                activeTab === 'upcoming'
                  ? 'bg-gradient-to-r from-ieee-blue to-ieee-bright text-white shadow-lg'
                  : 'text-slate-muted hover:text-white'
              }`}
            >
              UPCOMING EVENTS
            </button>
            <button
              onClick={() => setActiveTab('past')}
              className={`px-6 py-2.5 rounded-xl text-xs md:text-sm font-bold tracking-wider transition-all ${
                activeTab === 'past'
                  ? 'bg-gradient-to-r from-ieee-blue to-ieee-bright text-white shadow-lg'
                  : 'text-slate-muted hover:text-white'
              }`}
            >
              PAST ARCHIVES
            </button>
          </div>
        </div>

        {/* Category Filters Bar */}
        <div className="flex items-center justify-center flex-wrap gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all border ${
                activeCategory === cat
                  ? 'bg-ieee-blue/40 text-ieee-bright border-ieee-bright shadow-lg shadow-ieee-bright/10'
                  : 'bg-navy-secondary/60 text-slate-muted border-navy-border hover:text-white hover:border-slate-500'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Events Grid */}
        {filteredEvents.length === 0 ? (
          <div className="text-center py-16 p-8 rounded-2xl bg-navy-secondary/40 border border-navy-border max-w-xl mx-auto">
            <Info className="w-12 h-12 text-ieee-bright mx-auto mb-3" />
            <h4 className="text-lg font-bold text-white">No Events Found in Category</h4>
            <p className="text-sm text-slate-muted mt-1">
              There are currently no events matching "{activeCategory}" under {activeTab} events. Check back soon!
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredEvents.map((evt) => (
              <div
                key={evt.id}
                className="rounded-2xl overflow-hidden bg-navy-secondary/80 border border-ieee-bright/20 backdrop-blur-md shadow-xl hover:border-ieee-bright hover:shadow-2xl hover:shadow-ieee-bright/10 transition-all duration-300 flex flex-col justify-between group transform hover:-translate-y-1.5"
              >
                <div>
                  {/* Poster Image */}
                  <div className="relative h-48 overflow-hidden">
                    <img
                      src={evt.posterUrl}
                      alt={evt.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-navy-secondary via-transparent to-transparent" />
                    
                    <div className="absolute top-3 left-3">
                      <span className="px-3 py-1 rounded-full bg-navy-dark/90 text-ieee-bright border border-ieee-bright/30 text-[11px] font-bold uppercase tracking-wider">
                        {evt.category}
                      </span>
                    </div>

                    {!evt.isUpcoming && (
                      <div className="absolute top-3 right-3">
                        <span className="px-2.5 py-1 rounded-full bg-slate-800/90 text-slate-300 text-[10px] font-bold uppercase">
                          Completed
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Body Content */}
                  <div className="p-6">
                    <h3 className="text-lg font-bold font-heading text-white group-hover:text-ieee-bright transition-colors line-clamp-2">
                      {evt.title}
                    </h3>

                    <p className="text-xs text-slate-muted mt-2 line-clamp-3 leading-relaxed">
                      {evt.shortDescription}
                    </p>

                    {/* Quick Metadata */}
                    <div className="mt-4 pt-4 border-t border-navy-border/60 space-y-2 text-xs text-slate-offwhite">
                      <div className="flex items-center space-x-2">
                        <Calendar className="w-4 h-4 text-ieee-bright flex-shrink-0" />
                        <span>{evt.date}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Clock className="w-4 h-4 text-ieee-bright flex-shrink-0" />
                        <span>{evt.time}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <MapPin className="w-4 h-4 text-ieee-bright flex-shrink-0" />
                        <span className="truncate">{evt.venue}</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Footer Action Buttons */}
                <div className="p-6 pt-0 flex items-center justify-between gap-3">
                  <button
                    onClick={() => onSelectEvent(evt)}
                    className="flex-1 py-2.5 px-3 rounded-xl bg-navy-dark border border-navy-border text-slate-muted hover:text-white hover:border-ieee-bright text-xs font-bold transition-all text-center"
                  >
                    View Details
                  </button>

                  {evt.isUpcoming && evt.registrationOpen && evt.registrationUrl ? (
                    <a
                      href={evt.registrationUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 py-2.5 px-3 rounded-xl bg-gradient-to-r from-ieee-blue to-ieee-bright text-white text-xs font-extrabold uppercase tracking-wider hover:shadow-lg transition-all text-center flex items-center justify-center space-x-1"
                    >
                      <span>Register</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  ) : (
                    <span className="py-2.5 px-3 text-xs text-slate-muted font-medium text-center">
                      Archived
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};
