import React, { useState } from 'react';
import { SectionHeader } from '../ui/SectionHeader';
import { Bell, Pin, Calendar, Tag, ExternalLink, Download, Search, CheckCircle2, X } from 'lucide-react';
import { AnnouncementItem, AnnouncementCategory } from '../../types';

interface AnnouncementsSectionProps {
  announcements: AnnouncementItem[];
}

export const AnnouncementsSection: React.FC<AnnouncementsSectionProps> = ({ announcements }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedAnnouncement, setSelectedAnnouncement] = useState<AnnouncementItem | null>(null);

  const categories: string[] = ['ALL', 'REGISTRATIONS', 'NOTICES', 'OPPORTUNITIES', 'CALL FOR PAPERS'];

  const published = announcements.filter((a) => a.isPublished);

  const filtered = published.filter((item) => {
    const matchesCategory = selectedCategory === 'ALL' || item.category === selectedCategory;
    const matchesSearch =
      searchQuery.trim() === '' ||
      item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.content.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  // Sort pinned to top, then by date descending
  const sorted = [...filtered].sort((a, b) => {
    if (a.isPinned && !b.isPinned) return -1;
    if (!a.isPinned && b.isPinned) return 1;
    return new Date(b.date).getTime() - new Date(a.date).getTime();
  });

  return (
    <section id="announcements" className="py-20 md:py-28 relative bg-navy-secondary/30 border-y border-navy-border/60 overflow-hidden">
      {/* Decorative Glow */}
      <div className="absolute top-1/2 left-10 w-80 h-80 bg-ieee-bright/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeader
          badge="OFFICIAL CIRCULARS"
          title="NEWS &"
          highlightText="ANNOUNCEMENTS"
          subtitle="Stay updated with official Student Branch notices, competition registrations, calls for papers, and IEEE opportunities."
        />

        {/* Filter and Search Bar */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-10">
          {/* Category Tabs */}
          <div className="flex items-center flex-wrap gap-2 w-full md:w-auto">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all border ${
                  selectedCategory === cat
                    ? 'bg-ieee-blue/40 text-ieee-bright border-ieee-bright shadow-lg shadow-ieee-bright/10'
                    : 'bg-navy-secondary/80 text-slate-muted border-navy-border hover:text-white hover:border-slate-500'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Search Box */}
          <div className="relative w-full md:w-72">
            <Search className="w-4 h-4 text-slate-muted absolute left-3.5 top-3" />
            <input
              type="text"
              placeholder="Search notices..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 rounded-xl bg-navy-dark border border-navy-border text-white text-xs placeholder:text-slate-muted focus:border-ieee-bright focus:outline-none transition-colors"
            />
          </div>
        </div>

        {/* Announcements List / Grid */}
        {sorted.length === 0 ? (
          <div className="text-center py-12 p-8 rounded-2xl bg-navy-secondary/40 border border-navy-border max-w-md mx-auto">
            <Bell className="w-10 h-10 text-ieee-bright mx-auto mb-3 opacity-60" />
            <h4 className="text-base font-bold text-white">No Circulars Found</h4>
            <p className="text-xs text-slate-muted mt-1">
              No notices match your current filters. Check back soon for fresh updates.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {sorted.map((item) => (
              <div
                key={item.id}
                onClick={() => setSelectedAnnouncement(item)}
                className={`rounded-2xl p-6 bg-navy-secondary/90 border transition-all duration-300 flex flex-col justify-between cursor-pointer group transform hover:-translate-y-1 relative shadow-xl ${
                  item.isPinned
                    ? 'border-ieee-bright/60 bg-gradient-to-b from-navy-secondary to-navy-card/90 shadow-ieee-bright/10'
                    : 'border-ieee-bright/20 hover:border-ieee-bright hover:shadow-ieee-bright/10'
                }`}
              >
                {item.isPinned && (
                  <div className="absolute -top-3 right-5 flex items-center space-x-1 px-2.5 py-0.5 rounded-full bg-gradient-to-r from-amber-500 to-amber-600 text-navy-dark text-[10px] font-black uppercase tracking-wider shadow-md">
                    <Pin className="w-3 h-3 fill-navy-dark" />
                    <span>PINNED NOTICE</span>
                  </div>
                )}

                <div>
                  {/* Category and Date */}
                  <div className="flex items-center justify-between mb-3 text-xs">
                    <span className="px-2.5 py-0.5 rounded-full bg-ieee-blue/30 text-ieee-bright border border-ieee-bright/30 font-bold text-[10px] uppercase">
                      {item.category}
                    </span>
                    <span className="text-slate-muted text-[11px] flex items-center gap-1">
                      <Calendar className="w-3 h-3" />
                      {item.date}
                    </span>
                  </div>

                  {/* Title */}
                  <h3 className="text-base font-bold font-heading text-white group-hover:text-ieee-bright transition-colors line-clamp-2 leading-snug">
                    {item.title}
                  </h3>

                  {/* Content snippet */}
                  <p className="text-xs text-slate-muted mt-2.5 line-clamp-3 leading-relaxed">
                    {item.content}
                  </p>
                </div>

                {/* Footer bar */}
                <div className="mt-5 pt-3 border-t border-navy-border/60 flex items-center justify-between text-xs">
                  <span className="text-[11px] text-slate-400 font-medium">
                    By: <strong className="text-slate-200">{item.author || 'IEEE SB JISCE'}</strong>
                  </span>
                  <span className="text-ieee-bright font-bold text-[11px] flex items-center space-x-1 group-hover:underline">
                    <span>Read Details</span>
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Modal for viewing announcement details */}
        {selectedAnnouncement && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-navy-dark/95 backdrop-blur-xl animate-fade-in">
            <div className="absolute inset-0" onClick={() => setSelectedAnnouncement(null)} />
            <div className="relative z-10 w-full max-w-2xl rounded-2xl border border-ieee-bright/40 bg-navy-secondary p-6 md:p-8 shadow-2xl space-y-6">
              
              {/* Top controls */}
              <div className="flex items-center justify-between border-b border-navy-border pb-4">
                <div className="flex items-center space-x-2">
                  <span className="px-3 py-1 rounded-full bg-ieee-blue/30 text-ieee-bright border border-ieee-bright/30 text-xs font-bold uppercase">
                    {selectedAnnouncement.category}
                  </span>
                  {selectedAnnouncement.isPinned && (
                    <span className="px-2.5 py-0.5 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/30 text-[10px] font-bold">
                      Pinned
                    </span>
                  )}
                </div>
                <button
                  onClick={() => setSelectedAnnouncement(null)}
                  className="p-1.5 rounded-lg text-slate-muted hover:text-white hover:bg-navy-dark transition-colors"
                  aria-label="Close"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Title & Metadata */}
              <div>
                <h3 className="text-xl md:text-2xl font-bold font-heading text-white">
                  {selectedAnnouncement.title}
                </h3>
                <div className="flex items-center space-x-4 text-xs text-slate-muted mt-2">
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5 text-ieee-bright" />
                    Published: {selectedAnnouncement.date}
                  </span>
                  <span>Issued By: {selectedAnnouncement.author || 'IEEE SB JISCE'}</span>
                </div>
              </div>

              {/* Full Content */}
              <div className="p-5 rounded-xl bg-navy-dark/70 border border-navy-border/60 text-sm text-slate-offwhite leading-relaxed whitespace-pre-line">
                {selectedAnnouncement.content}
              </div>

              {/* Actions & Links */}
              <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                {selectedAnnouncement.attachmentName && (
                  <div className="flex items-center space-x-2 text-xs text-ieee-light bg-navy-dark px-3 py-2 rounded-lg border border-navy-border">
                    <Download className="w-4 h-4 text-ieee-bright" />
                    <span>{selectedAnnouncement.attachmentName}</span>
                  </div>
                )}

                <div className="flex items-center space-x-3 ml-auto">
                  {selectedAnnouncement.externalLink && (
                    <a
                      href={selectedAnnouncement.externalLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center space-x-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-ieee-blue to-ieee-bright text-white text-xs font-bold uppercase tracking-wider hover:shadow-lg transition-all"
                    >
                      <span>Action Link / Register</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}
                  <button
                    onClick={() => setSelectedAnnouncement(null)}
                    className="px-5 py-2.5 rounded-xl bg-navy-dark border border-navy-border text-slate-muted hover:text-white text-xs font-bold transition-all"
                  >
                    Close
                  </button>
                </div>
              </div>

            </div>
          </div>
        )}
      </div>
    </section>
  );
};
