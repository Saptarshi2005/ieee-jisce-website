import React, { useState } from 'react';
import {
  Plus,
  Search,
  Image as ImageIcon,
  Trash2,
  X,
  Upload,
  Calendar,
  AlertTriangle
} from 'lucide-react';
import { useData } from '../../context/DataContext';
import { GalleryItem } from '../../types';

export const AdminGallery: React.FC = () => {
  const { gallery, addGalleryItem, deleteGalleryItem } = useData();
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<string>('ALL');

  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [deleteConfirmId, setDeleteConfirmId] = useState<string | null>(null);

  const initialFormState: Omit<GalleryItem, 'id'> = {
    title: '',
    category: 'WORKSHOPS',
    date: new Date().toLocaleDateString('en-US', { month: 'long', year: 'numeric' }),
    imageUrl: '',
    caption: ''
  };

  const [formData, setFormData] = useState<Omit<GalleryItem, 'id'>>(initialFormState);

  const categories = ['ALL', 'WORKSHOPS', 'HACKATHONS', 'SEMINARS', 'ACTIVITIES', 'CAMPUS'];

  const filtered = gallery.filter((item) => {
    const matchesCat = categoryFilter === 'ALL' || item.category === categoryFilter;
    const matchesSearch =
      searchQuery.trim() === '' ||
      item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.caption.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCat && matchesSearch;
  });

  const handleImageFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        if (typeof reader.result === 'string') {
          setFormData((prev) => ({ ...prev, imageUrl: reader.result as string }));
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.imageUrl) {
      alert('Please upload or provide an image URL');
      return;
    }
    await addGalleryItem(formData);
    setIsModalOpen(false);
  };

  const handleDelete = async (id: string) => {
    await deleteGalleryItem(id);
    setDeleteConfirmId(null);
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header and Add button */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-4 border-b border-navy-border/60">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold font-heading text-white">Event Photo Gallery Management</h2>
          <p className="text-xs text-slate-muted mt-0.5">
            Upload photographs, organize into event albums, and showcase IEEE student moments.
          </p>
        </div>

        <button
          onClick={() => {
            setFormData(initialFormState);
            setIsModalOpen(true);
          }}
          className="inline-flex items-center space-x-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-ieee-blue to-ieee-bright text-white text-xs font-bold uppercase tracking-wider hover:shadow-lg hover:shadow-ieee-bright/20 transition-all"
        >
          <Plus className="w-4 h-4" />
          <span>Upload Photograph</span>
        </button>
      </div>

      {/* Filter and Search Bar */}
      <div className="flex flex-col md:flex-row items-center justify-between gap-4">
        {/* Category Tabs */}
        <div className="flex items-center flex-wrap gap-2 w-full md:w-auto">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setCategoryFilter(cat)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all border ${
                categoryFilter === cat
                  ? 'bg-ieee-blue/40 text-ieee-bright border-ieee-bright'
                  : 'bg-navy-secondary text-slate-muted border-navy-border hover:text-white'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Search */}
        <div className="relative w-full md:w-64">
          <Search className="w-4 h-4 text-slate-muted absolute left-3.5 top-3" />
          <input
            type="text"
            placeholder="Search photos..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 rounded-xl bg-navy-dark border border-navy-border text-white text-xs placeholder:text-slate-500 focus:border-ieee-bright focus:outline-none"
          />
        </div>
      </div>

      {/* Gallery Grid */}
      {filtered.length === 0 ? (
        <div className="text-center py-16 p-8 rounded-2xl bg-navy-secondary/40 border border-navy-border">
          <ImageIcon className="w-10 h-10 text-ieee-bright mx-auto mb-2 opacity-50" />
          <p className="text-sm font-bold text-white">No gallery photos match your filters.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {filtered.map((item) => (
            <div
              key={item.id}
              className="rounded-2xl overflow-hidden bg-navy-secondary border border-ieee-bright/20 shadow-md group relative hover:border-ieee-bright transition-all"
            >
              <div className="relative h-44 overflow-hidden bg-navy-dark">
                <img
                  src={item.imageUrl}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-2 left-2">
                  <span className="px-2 py-0.5 rounded-md bg-navy-dark/90 text-ieee-bright border border-ieee-bright/30 text-[10px] font-bold uppercase">
                    {item.category}
                  </span>
                </div>
                <button
                  onClick={() => setDeleteConfirmId(item.id)}
                  className="absolute top-2 right-2 p-1.5 rounded-lg bg-rose-600/90 hover:bg-rose-600 text-white shadow-md transition-transform"
                  title="Delete Photo"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>

              <div className="p-4 space-y-1">
                <span className="text-[10px] text-slate-muted flex items-center gap-1">
                  <Calendar className="w-3 h-3 text-ieee-bright" />
                  {item.date}
                </span>
                <h4 className="font-bold text-white text-xs line-clamp-1">{item.title}</h4>
                <p className="text-[11px] text-slate-muted line-clamp-2 leading-relaxed">{item.caption}</p>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {deleteConfirmId && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-navy-dark/95 backdrop-blur-md">
          <div className="w-full max-w-sm rounded-2xl bg-navy-secondary border border-rose-500/40 p-6 text-center shadow-2xl space-y-4">
            <div className="w-12 h-12 rounded-full bg-rose-500/20 text-rose-400 flex items-center justify-center mx-auto">
              <AlertTriangle className="w-6 h-6" />
            </div>
            <h3 className="text-base font-bold text-white">Delete Photograph?</h3>
            <p className="text-xs text-slate-muted">
              Are you sure you want to remove this photo from the gallery album?
            </p>
            <div className="flex items-center space-x-3 pt-2">
              <button
                onClick={() => setDeleteConfirmId(null)}
                className="flex-1 py-2.5 rounded-xl bg-navy-dark border border-navy-border text-xs font-bold text-slate-muted hover:text-white"
              >
                Cancel
              </button>
              <button
                onClick={() => handleDelete(deleteConfirmId)}
                className="flex-1 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold"
              >
                Confirm Delete
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Upload Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-navy-dark/95 backdrop-blur-xl overflow-y-auto">
          <div className="relative w-full max-w-lg rounded-3xl bg-navy-secondary border border-ieee-bright/40 p-6 sm:p-8 shadow-2xl my-8">
            <div className="flex items-center justify-between pb-4 border-b border-navy-border">
              <h3 className="text-lg font-bold font-heading text-white">
                Upload Event Photograph
              </h3>
              <button
                onClick={() => setIsModalOpen(false)}
                className="p-1 rounded-lg text-slate-muted hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4 mt-6">
              <div>
                <label className="block text-xs font-bold text-slate-muted uppercase tracking-wider mb-1">
                  Photo Title / Event Name *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Flagship Hackathon Winners Award Ceremony"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl bg-navy-dark border border-navy-border text-white text-xs focus:border-ieee-bright focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-muted uppercase tracking-wider mb-1">
                    Album / Category *
                  </label>
                  <select
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value as any })}
                    className="w-full px-4 py-2.5 rounded-xl bg-navy-dark border border-navy-border text-white text-xs focus:border-ieee-bright focus:outline-none"
                  >
                    <option value="WORKSHOPS">WORKSHOPS</option>
                    <option value="HACKATHONS">HACKATHONS</option>
                    <option value="SEMINARS">SEMINARS</option>
                    <option value="ACTIVITIES">ACTIVITIES</option>
                    <option value="CAMPUS">CAMPUS</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-muted uppercase tracking-wider mb-1">
                    Date / Month
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. October 2025"
                    value={formData.date}
                    onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl bg-navy-dark border border-navy-border text-white text-xs focus:border-ieee-bright focus:outline-none"
                  />
                </div>
              </div>

              {/* Image Input & Preview */}
              <div>
                <label className="block text-xs font-bold text-slate-muted uppercase tracking-wider mb-1">
                  Photo Source (Upload or URL) *
                </label>
                <div className="flex items-center space-x-3 mb-2">
                  <input
                    type="text"
                    required
                    placeholder="https://... or upload local file"
                    value={formData.imageUrl}
                    onChange={(e) => setFormData({ ...formData, imageUrl: e.target.value })}
                    className="flex-1 px-4 py-2.5 rounded-xl bg-navy-dark border border-navy-border text-white text-xs focus:border-ieee-bright focus:outline-none"
                  />
                  <label className="px-3.5 py-2.5 rounded-xl bg-navy-dark border border-navy-border hover:border-ieee-bright text-xs font-bold text-slate-muted hover:text-white cursor-pointer flex items-center space-x-1.5 transition-colors">
                    <Upload className="w-3.5 h-3.5" />
                    <span>Upload</span>
                    <input type="file" accept="image/*" onChange={handleImageFileUpload} className="hidden" />
                  </label>
                </div>

                {formData.imageUrl && (
                  <div className="h-32 rounded-xl overflow-hidden border border-navy-border mt-2">
                    <img src={formData.imageUrl} alt="Preview" className="w-full h-full object-cover" />
                  </div>
                )}
              </div>

              {/* Caption */}
              <div>
                <label className="block text-xs font-bold text-slate-muted uppercase tracking-wider mb-1">
                  Caption Description
                </label>
                <textarea
                  rows={2}
                  placeholder="Describe the moment and participants..."
                  value={formData.caption}
                  onChange={(e) => setFormData({ ...formData, caption: e.target.value })}
                  className="w-full px-4 py-2 rounded-xl bg-navy-dark border border-navy-border text-white text-xs focus:border-ieee-bright focus:outline-none"
                />
              </div>

              {/* Form Actions */}
              <div className="flex items-center justify-end space-x-3 pt-6 border-t border-navy-border/60">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-5 py-2.5 rounded-xl bg-navy-dark border border-navy-border text-xs font-bold text-slate-muted hover:text-white"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-ieee-blue to-ieee-bright text-white text-xs font-extrabold uppercase tracking-wider hover:shadow-lg transition-all"
                >
                  Save Photo
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
