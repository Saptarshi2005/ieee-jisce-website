import React from 'react';
import { X, Calendar, Clock, MapPin, User, ExternalLink, CheckCircle, ShieldCheck } from 'lucide-react';
import { EventItem } from '../../types';

interface EventModalProps {
  event: EventItem | null;
  onClose: () => void;
}

export const EventModal: React.FC<EventModalProps> = ({ event, onClose }) => {
  if (!event) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-navy-dark/95 backdrop-blur-xl animate-fade-in overflow-y-auto">
      <div className="absolute inset-0" onClick={onClose} />

      <div className="relative z-10 w-full max-w-3xl overflow-hidden rounded-2xl border border-ieee-bright/30 bg-navy-secondary shadow-2xl my-8">
        {/* Banner image */}
        <div className="relative h-64 md:h-80 w-full overflow-hidden">
          <img
            src={event.posterUrl}
            alt={event.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-navy-secondary via-navy-secondary/40 to-transparent" />
          
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 rounded-full bg-navy-dark/80 text-white hover:bg-ieee-bright hover:text-navy-dark transition-all"
            aria-label="Close modal"
          >
            <X className="w-6 h-6" />
          </button>

          <div className="absolute bottom-4 left-6 right-6">
            <span className="px-3 py-1 text-xs font-semibold rounded-full bg-ieee-blue text-white uppercase tracking-wider">
              {event.category}
            </span>
            <h3 className="mt-2 text-2xl md:text-3xl font-extrabold text-white font-heading leading-tight">
              {event.title}
            </h3>
          </div>
        </div>

        {/* Modal content */}
        <div className="p-6 md:p-8 space-y-6">
          {/* Metadata chips */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 p-4 rounded-xl bg-navy-dark/60 border border-navy-border">
            <div className="flex items-center space-x-3 text-slate-offwhite">
              <Calendar className="w-5 h-5 text-ieee-bright flex-shrink-0" />
              <div>
                <p className="text-xs text-slate-muted">Date</p>
                <p className="text-sm font-semibold">{event.date}</p>
              </div>
            </div>
            <div className="flex items-center space-x-3 text-slate-offwhite">
              <Clock className="w-5 h-5 text-ieee-bright flex-shrink-0" />
              <div>
                <p className="text-xs text-slate-muted">Time</p>
                <p className="text-sm font-semibold">{event.time}</p>
              </div>
            </div>
            <div className="flex items-center space-x-3 text-slate-offwhite">
              <MapPin className="w-5 h-5 text-ieee-bright flex-shrink-0" />
              <div>
                <p className="text-xs text-slate-muted">Venue</p>
                <p className="text-sm font-semibold">{event.venue}</p>
              </div>
            </div>
          </div>

          {/* Description */}
          <div>
            <h4 className="text-lg font-bold text-white font-heading mb-2">About Event</h4>
            <p className="text-slate-muted text-base leading-relaxed">{event.fullDescription}</p>
          </div>

          {/* Speaker Info if present */}
          {event.speaker && (
            <div className="p-4 rounded-xl bg-navy-dark/80 border border-ieee-bright/20 flex items-center space-x-4">
              <div className="p-3 rounded-full bg-ieee-blue/20 text-ieee-bright">
                <User className="w-6 h-6" />
              </div>
              <div>
                <p className="text-xs text-ieee-bright font-semibold uppercase tracking-wider">Distinguished Speaker</p>
                <h5 className="text-base font-bold text-white">{event.speaker.name}</h5>
                <p className="text-xs text-slate-muted">{event.speaker.title} — {event.speaker.organization}</p>
              </div>
            </div>
          )}

          {/* Key highlights if present */}
          {event.highlights && event.highlights.length > 0 && (
            <div>
              <h4 className="text-lg font-bold text-white font-heading mb-3">Event Highlights</h4>
              <ul className="grid grid-cols-1 md:grid-cols-2 gap-2">
                {event.highlights.map((item, idx) => (
                  <li key={idx} className="flex items-start space-x-2 text-sm text-slate-offwhite">
                    <CheckCircle className="w-4 h-4 text-ieee-bright mt-0.5 flex-shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Organization */}
          <div className="text-xs text-slate-muted border-t border-navy-border pt-4 flex items-center justify-between">
            <span>Organized by: <strong className="text-white">{event.organizedBy}</strong></span>
            {event.capacity && <span>Capacity: {event.capacity}</span>}
          </div>

          {/* Action buttons */}
          <div className="flex items-center justify-end space-x-4 pt-2">
            <button
              onClick={onClose}
              className="px-5 py-2.5 rounded-lg border border-navy-border text-slate-muted hover:text-white hover:bg-navy-dark transition-all text-sm font-medium"
            >
              Close
            </button>

            {event.registrationOpen && event.registrationUrl ? (
              <a
                href={event.registrationUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center space-x-2 px-6 py-2.5 rounded-lg bg-ieee-bright text-navy-dark font-bold hover:bg-white transition-all text-sm shadow-lg shadow-ieee-bright/20"
              >
                <span>Register Now</span>
                <ExternalLink className="w-4 h-4" />
              </a>
            ) : (
              <span className="px-5 py-2.5 rounded-lg bg-navy-dark text-slate-muted text-sm font-medium border border-navy-border">
                Registration Closed
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
