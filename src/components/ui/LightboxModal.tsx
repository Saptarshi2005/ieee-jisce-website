import React, { useEffect } from 'react';
import { X, ChevronLeft, ChevronRight, Calendar, Tag } from 'lucide-react';
import { GalleryItem } from '../../types';

interface LightboxModalProps {
  item: GalleryItem | null;
  items: GalleryItem[];
  onClose: () => void;
  onNavigate: (newItem: GalleryItem) => void;
}

export const LightboxModal: React.FC<LightboxModalProps> = ({
  item,
  items,
  onClose,
  onNavigate
}) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!item) return;
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') handlePrev();
      if (e.key === 'ArrowRight') handleNext();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [item]);

  if (!item) return null;

  const currentIndex = items.findIndex((i) => i.id === item.id);
  const handlePrev = () => {
    const prevIndex = (currentIndex - 1 + items.length) % items.length;
    onNavigate(items[prevIndex]);
  };
  const handleNext = () => {
    const nextIndex = (currentIndex + 1) % items.length;
    onNavigate(items[nextIndex]);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-navy-dark/95 backdrop-blur-xl animate-fade-in">
      {/* Background click overlay */}
      <div className="absolute inset-0" onClick={onClose} />

      {/* Main modal container */}
      <div className="relative z-10 w-full max-w-5xl overflow-hidden rounded-2xl border border-ieee-bright/30 bg-navy-secondary shadow-2xl">
        {/* Top Header Controls */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-navy-border bg-navy-dark/70">
          <div className="flex items-center space-x-3">
            <span className="px-2.5 py-1 text-xs font-semibold rounded-full bg-ieee-blue/30 text-ieee-light border border-ieee-bright/30">
              {item.category}
            </span>
            <span className="text-xs text-slate-muted flex items-center gap-1">
              <Calendar className="w-3.5 h-3.5" />
              {item.date}
            </span>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-full text-slate-muted hover:text-white hover:bg-navy-border transition-colors"
            aria-label="Close modal"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Media content */}
        <div className="relative flex items-center justify-center bg-black/60 max-h-[70vh] min-h-[300px]">
          <img
            src={item.imageUrl}
            alt={item.title}
            className="max-h-[70vh] w-auto max-w-full object-contain"
          />

          {/* Nav arrows */}
          {items.length > 1 && (
            <>
              <button
                onClick={handlePrev}
                className="absolute left-4 p-3 rounded-full bg-navy-dark/80 text-white hover:bg-ieee-bright hover:text-navy-dark transition-all transform hover:scale-110 shadow-lg"
                aria-label="Previous image"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>
              <button
                onClick={handleNext}
                className="absolute right-4 p-3 rounded-full bg-navy-dark/80 text-white hover:bg-ieee-bright hover:text-navy-dark transition-all transform hover:scale-110 shadow-lg"
                aria-label="Next image"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            </>
          )}
        </div>

        {/* Footer info */}
        <div className="p-6 bg-navy-secondary">
          <h3 className="text-xl font-bold text-white font-heading">{item.title}</h3>
          <p className="mt-2 text-sm text-slate-muted leading-relaxed">{item.caption}</p>
        </div>
      </div>
    </div>
  );
};
