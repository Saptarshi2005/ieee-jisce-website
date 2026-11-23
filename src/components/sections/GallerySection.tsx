import React, { useState } from 'react';
import { SectionHeader } from '../ui/SectionHeader';
import { Maximize2, Calendar, Tag, Image as ImageIcon } from 'lucide-react';
import { GalleryItem } from '../../types';
import { useData } from '../../context/DataContext';

interface GallerySectionProps {
  onSelectImage: (item: GalleryItem) => void;
}

export const GallerySection: React.FC<GallerySectionProps> = ({ onSelectImage }) => {
  const { gallery } = useData();
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');

  const categories = ['ALL', 'WORKSHOPS', 'HACKATHONS', 'SEMINARS', 'ACTIVITIES', 'CAMPUS'];

  const filteredItems = gallery.filter((item) => {
    if (selectedCategory === 'ALL') return true;
    return item.category === selectedCategory;
  });

  return (
    <section id="gallery" className="py-20 md:py-28 relative bg-navy-dark overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeader
          badge="EVENT MEMORIES"
          title="OUR"
          highlightText="MOMENTS"
          subtitle="Glimpses into IEEE Student Branch JISCE workshops, national hackathons, technical symposiums, and student branch celebrations."
        />

        {/* Category Filters */}
        <div className="flex items-center justify-center flex-wrap gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all border ${
                selectedCategory === cat
                  ? 'bg-ieee-blue/40 text-ieee-bright border-ieee-bright shadow-lg shadow-ieee-bright/10'
                  : 'bg-navy-secondary text-slate-muted border-navy-border hover:text-white hover:border-slate-500'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Responsive Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              onClick={() => onSelectImage(item)}
              className="group relative rounded-2xl overflow-hidden bg-navy-secondary border border-ieee-bright/20 shadow-xl cursor-pointer hover:border-ieee-bright hover:shadow-2xl hover:shadow-ieee-bright/20 transition-all duration-500 transform hover:-translate-y-1.5 h-72"
            >
              <img
                src={item.imageUrl}
                alt={item.title}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy-dark via-navy-dark/40 to-transparent opacity-80 group-hover:opacity-95 transition-opacity" />

              {/* Top Badge */}
              <div className="absolute top-3 left-3">
                <span className="px-2.5 py-1 rounded-full bg-navy-dark/80 text-ieee-bright border border-ieee-bright/30 text-[10px] font-bold uppercase">
                  {item.category}
                </span>
              </div>

              {/* Hover Zoom Icon */}
              <div className="absolute top-3 right-3 p-2 rounded-full bg-navy-dark/80 text-white opacity-0 group-hover:opacity-100 transition-opacity transform group-hover:scale-110">
                <Maximize2 className="w-4 h-4 text-ieee-bright" />
              </div>

              {/* Bottom Info */}
              <div className="absolute bottom-4 left-4 right-4 text-left">
                <span className="text-[11px] text-slate-muted block mb-1">{item.date}</span>
                <h3 className="text-sm font-bold text-white font-heading leading-tight group-hover:text-ieee-bright transition-colors">
                  {item.title}
                </h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
