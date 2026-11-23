import React, { useState } from 'react';
import {
  Plus,
  Search,
  Bell,
  Pin,
  Calendar,
  Edit2,
  Trash2,
  X,
  CheckCircle2,
  AlertTriangle,
  Eye,
  EyeOff,
  ExternalLink
} from 'lucide-react';
import { useData } from '../../context/DataContext';
import { AnnouncementItem, AnnouncementCategory } from '../../types';

export const AdminAnnouncements: React.FC = () => {
  const { announcements, addAnnouncement, updateAnnouncement, deleteAnnouncement } = useData();
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<string>('ALL');

  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<AnnouncementItem | null>(null);
  const [deleteConfirmId, setDeleteConfirmId] = useState<string | null>(null);

  const initialFormState: Omit<AnnouncementItem, 'id'> = {
    title: '',
    content: '',
    category: 'NOTICES',
    date: new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }),
    isPinned: false,
    isPublished: true,
    author: 'IEEE SB JISCE Executive Committee',
    externalLink: '',
    attachmentName: ''
  };

  const [formData, setFormData] = useState<Omit<AnnouncementItem, 'id'>>(initialFormState);

  const categories: string[] = ['ALL', 'REGISTRATIONS', 'NOTICES', 'OPPORTUNITIES', 'CALL FOR PAPERS', 'GENERAL'];

  const filtered = announcements.filter((item) => {
    const matchesCat = categoryFilter === 'ALL' || item.category === categoryFilter;
    const matchesSearch =
      searchQuery.trim() === '' ||
      item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.content.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCat && matchesSearch;
  });

  const handleOpenCreateModal = () => {
    setEditingItem(null);
    setFormData(initialFormState);
    setIsModalOpen(true);
  };

  const handleOpenEditModal = (item: AnnouncementItem) => {
    setEditingItem(item);
    setFormData({
      title: item.title,
      content: item.content,
      category: item.category,
      date: item.date,
      isPinned: item.isPinned,
      isPublished: item.isPublished,
      author: item.author || '',
      externalLink: item.externalLink || '',
      attachmentName: item.attachmentName || ''
    });
    setIsModalOpen(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (editingItem) {
      await updateAnnouncement(editingItem.id, formData);
    } else {
      await addAnnouncement(formData);
    }
    setIsModalOpen(false);
  };

  const handleDelete = async (id: string) => {
    await deleteAnnouncement(id);
    setDeleteConfirmId(null);
  };

  const handleTogglePin = async (item: AnnouncementItem) => {
    await updateAnnouncement(item.id, { isPinned: !item.isPinned });
  };

  const handleTogglePublish = async (item: AnnouncementItem) => {
    await updateAnnouncement(item.id, { isPublished: !item.isPublished });
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header and Add button */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-4 border-b border-navy-border/60">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold font-heading text-white">Announcements & Notices Management</h2>
          <p className="text-xs text-slate-muted mt-0.5">
            Publish circulars, call for volunteers, paper submissions, and pin priority notices.
          </p>
        </div>

        <button
          onClick={handleOpenCreateModal}
          className="inline-flex items-center space-x-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-ieee-blue to-ieee-bright text-white text-xs font-bold uppercase tracking-wider hover:shadow-lg hover:shadow-ieee-bright/20 transition-all"
        >
          <Plus className="w-4 h-4" />
          <span>Post New Notice</span>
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
            placeholder="Search circulars..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 rounded-xl bg-navy-dark border border-navy-border text-white text-xs placeholder:text-slate-500 focus:border-ieee-bright focus:outline-none"
          />
        </div>
      </div>

      {/* Announcements List */}
      {filtered.length === 0 ? (
        <div className="text-center py-16 p-8 rounded-2xl bg-navy-secondary/40 border border-navy-border">
          <Bell className="w-10 h-10 text-ieee-bright mx-auto mb-2 opacity-50" />
          <p className="text-sm font-bold text-white">No notices found.</p>
        </div>
      ) : (
        <div className="space-y-3">
          {filtered.map((item) => (
            <div
              key={item.id}
              className={`p-4 sm:p-5 rounded-2xl bg-navy-secondary/80 border transition-all flex flex-col md:flex-row items-start md:items-center justify-between gap-4 shadow-md ${
                item.isPinned ? 'border-amber-500/50' : 'border-ieee-bright/20'
              }`}
            >
              <div className="space-y-1.5 flex-1">
                <div className="flex items-center space-x-2">
                  <span className="px-2 py-0.5 rounded-md bg-ieee-blue/30 text-ieee-bright border border-ieee-bright/30 text-[10px] font-bold uppercase">
                    {item.category}
                  </span>
                  {item.isPinned && (
                    <span className="px-2 py-0.5 rounded-md bg-amber-500/20 text-amber-300 border border-amber-500/30 text-[10px] font-bold flex items-center space-x-1">
                      <Pin className="w-2.5 h-2.5 fill-amber-300" />
                      <span>PINNED</span>
                    </span>
                  )}
                  <span
                    className={`px-2 py-0.5 rounded-md text-[10px] font-bold uppercase ${
                      item.isPublished
                        ? 'bg-emerald-500/20 text-emerald-400'
                        : 'bg-slate-700/60 text-slate-400'
                    }`}
                  >
                    {item.isPublished ? 'Published Live' : 'Draft Only'}
                  </span>
                </div>

                <h3 className="font-bold text-white text-sm sm:text-base leading-snug">
                  {item.title}
                </h3>

                <p className="text-xs text-slate-muted line-clamp-2 leading-relaxed">
                  {item.content}
                </p>

                <div className="flex items-center space-x-4 text-xs text-slate-400 pt-1">
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5 text-ieee-bright" />
                    {item.date}
                  </span>
                  <span>By: <strong className="text-slate-300">{item.author || 'IEEE SB JISCE'}</strong></span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center space-x-2 w-full md:w-auto justify-end pt-2 md:pt-0 border-t md:border-t-0 border-navy-border/60">
                <button
                  onClick={() => handleTogglePin(item)}
                  className={`p-2 rounded-xl border text-xs font-bold transition-colors ${
                    item.isPinned
                      ? 'bg-amber-500/20 text-amber-300 border-amber-500/40'
                      : 'bg-navy-dark text-slate-muted border-navy-border hover:text-white'
                  }`}
                  title={item.isPinned ? 'Unpin Notice' : 'Pin to Top'}
                >
                  <Pin className="w-4 h-4" />
                </button>

                <button
                  onClick={() => handleTogglePublish(item)}
                  className={`p-2 rounded-xl border text-xs font-bold transition-colors ${
                    item.isPublished
                      ? 'bg-emerald-500/20 text-emerald-400 border-emerald-500/40'
                      : 'bg-navy-dark text-slate-muted border-navy-border hover:text-white'
                  }`}
                  title={item.isPublished ? 'Unpublish (Set to Draft)' : 'Publish to Live Site'}
                >
                  {item.isPublished ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
                </button>

                <button
                  onClick={() => handleOpenEditModal(item)}
                  className="p-2 rounded-xl bg-navy-dark border border-navy-border text-slate-muted hover:text-white hover:border-ieee-bright transition-colors"
                  title="Edit Notice"
                >
                  <Edit2 className="w-4 h-4" />
                </button>

                <button
                  onClick={() => setDeleteConfirmId(item.id)}
                  className="p-2 rounded-xl bg-navy-dark border border-navy-border text-slate-muted hover:text-rose-400 hover:border-rose-500 transition-colors"
                  title="Delete Notice"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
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
            <h3 className="text-base font-bold text-white">Delete Notice?</h3>
            <p className="text-xs text-slate-muted">
              Are you sure you want to permanently remove this announcement?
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

      {/* Create / Edit Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-navy-dark/95 backdrop-blur-xl overflow-y-auto">
          <div className="relative w-full max-w-2xl rounded-3xl bg-navy-secondary border border-ieee-bright/40 p-6 sm:p-8 shadow-2xl my-8">
            <div className="flex items-center justify-between pb-4 border-b border-navy-border">
              <h3 className="text-lg font-bold font-heading text-white">
                {editingItem ? 'Edit Notice' : 'Post Official Notice'}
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
                  Title / Subject *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Call for Student Coordinators & Technical Volunteers"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl bg-navy-dark border border-navy-border text-white text-xs focus:border-ieee-bright focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-muted uppercase tracking-wider mb-1">
                    Category *
                  </label>
                  <select
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value as AnnouncementCategory })}
                    className="w-full px-4 py-2.5 rounded-xl bg-navy-dark border border-navy-border text-white text-xs focus:border-ieee-bright focus:outline-none"
                  >
                    <option value="NOTICES">NOTICES</option>
                    <option value="REGISTRATIONS">REGISTRATIONS</option>
                    <option value="OPPORTUNITIES">OPPORTUNITIES</option>
                    <option value="CALL FOR PAPERS">CALL FOR PAPERS</option>
                    <option value="GENERAL">GENERAL</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-muted uppercase tracking-wider mb-1">
                    Publication Date
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.date}
                    onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl bg-navy-dark border border-navy-border text-white text-xs focus:border-ieee-bright focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-muted uppercase tracking-wider mb-1">
                  Full Announcement Content *
                </label>
                <textarea
                  rows={5}
                  required
                  placeholder="Enter detailed notice, instructions, contact points..."
                  value={formData.content}
                  onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl bg-navy-dark border border-navy-border text-white text-xs focus:border-ieee-bright focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-muted uppercase tracking-wider mb-1">
                    Issuing Authority / Author
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Branch Counselor / Executive Committee"
                    value={formData.author}
                    onChange={(e) => setFormData({ ...formData, author: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl bg-navy-dark border border-navy-border text-white text-xs focus:border-ieee-bright focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-muted uppercase tracking-wider mb-1">
                    Action Link / Registration URL
                  </label>
                  <input
                    type="url"
                    placeholder="https://..."
                    value={formData.externalLink}
                    onChange={(e) => setFormData({ ...formData, externalLink: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl bg-navy-dark border border-navy-border text-white text-xs focus:border-ieee-bright focus:outline-none"
                  />
                </div>
              </div>

              {/* Toggles */}
              <div className="flex flex-wrap items-center gap-6 pt-2 border-t border-navy-border/60">
                <div className="flex items-center space-x-2">
                  <input
                    type="checkbox"
                    id="isPinned"
                    checked={formData.isPinned}
                    onChange={(e) => setFormData({ ...formData, isPinned: e.target.checked })}
                    className="rounded bg-navy-dark border-navy-border text-amber-500 focus:ring-0"
                  />
                  <label htmlFor="isPinned" className="text-xs font-bold text-white cursor-pointer flex items-center space-x-1">
                    <Pin className="w-3.5 h-3.5 text-amber-400" />
                    <span>Pin Notice to Top</span>
                  </label>
                </div>

                <div className="flex items-center space-x-2">
                  <input
                    type="checkbox"
                    id="isPublished"
                    checked={formData.isPublished}
                    onChange={(e) => setFormData({ ...formData, isPublished: e.target.checked })}
                    className="rounded bg-navy-dark border-navy-border text-emerald-500 focus:ring-0"
                  />
                  <label htmlFor="isPublished" className="text-xs font-bold text-white cursor-pointer">
                    Publish Live on Website
                  </label>
                </div>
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
                  {editingItem ? 'Save Notice' : 'Publish Notice'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
