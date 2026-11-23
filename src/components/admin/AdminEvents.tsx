import React, { useState } from 'react';
import {
  Plus,
  Search,
  Calendar,
  Clock,
  MapPin,
  Edit2,
  Trash2,
  X,
  Check,
  ExternalLink,
  Upload,
  Sparkles,
  AlertTriangle
} from 'lucide-react';
import { useData } from '../../context/DataContext';
import { EventItem, EventCategory } from '../../types';

export const AdminEvents: React.FC = () => {
  const { events, addEvent, updateEvent, deleteEvent } = useData();
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<string>('ALL');
  
  // Modal states
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingEvent, setEditingEvent] = useState<EventItem | null>(null);
  const [deleteConfirmId, setDeleteConfirmId] = useState<string | null>(null);

  // Form State
  const initialFormState: Omit<EventItem, 'id'> = {
    title: '',
    category: 'WORKSHOPS',
    date: '',
    time: '10:00 AM - 04:00 PM IST',
    venue: 'JIS College of Engineering, Kalyani',
    isUpcoming: true,
    isFeatured: false,
    shortDescription: '',
    fullDescription: '',
    posterUrl: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=800&q=80',
    organizedBy: 'IEEE Student Branch JISCE',
    registrationUrl: '',
    registrationOpen: true,
    capacity: '60 Participants',
    speaker: {
      name: '',
      title: '',
      organization: ''
    }
  };

  const [formData, setFormData] = useState<Omit<EventItem, 'id'>>(initialFormState);

  const categories: EventCategory[] = [
    'ALL',
    'WORKSHOPS',
    'SEMINARS',
    'HACKATHONS',
    'COMPETITIONS',
    'WEBINARS',
    'TECHNICAL EVENTS'
  ];

  const filteredEvents = events.filter((e) => {
    const matchesCat = categoryFilter === 'ALL' || e.category === categoryFilter;
    const matchesSearch =
      searchQuery.trim() === '' ||
      e.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      e.venue.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCat && matchesSearch;
  });

  const handleOpenCreateModal = () => {
    setEditingEvent(null);
    setFormData(initialFormState);
    setIsModalOpen(true);
  };

  const handleOpenEditModal = (event: EventItem) => {
    setEditingEvent(event);
    setFormData({
      title: event.title,
      category: event.category,
      date: event.date,
      time: event.time,
      venue: event.venue,
      isUpcoming: event.isUpcoming,
      isFeatured: Boolean(event.isFeatured),
      shortDescription: event.shortDescription,
      fullDescription: event.fullDescription,
      posterUrl: event.posterUrl,
      organizedBy: event.organizedBy,
      registrationUrl: event.registrationUrl || '',
      registrationOpen: event.registrationOpen,
      capacity: event.capacity || '',
      speaker: event.speaker || { name: '', title: '', organization: '' }
    });
    setIsModalOpen(true);
  };

  const handleImageFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        if (typeof reader.result === 'string') {
          setFormData((prev) => ({ ...prev, posterUrl: reader.result as string }));
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (editingEvent) {
      await updateEvent(editingEvent.id, formData);
    } else {
      await addEvent(formData);
    }
    setIsModalOpen(false);
  };

  const handleDelete = async (id: string) => {
    await deleteEvent(id);
    setDeleteConfirmId(null);
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header and Add button */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-4 border-b border-navy-border/60">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold font-heading text-white">Events & Workshop Management</h2>
          <p className="text-xs text-slate-muted mt-0.5">
            Create, edit, publish, or archive IEEE hackathons, workshops, and seminars.
          </p>
        </div>

        <button
          onClick={handleOpenCreateModal}
          className="inline-flex items-center space-x-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-ieee-blue to-ieee-bright text-white text-xs font-bold uppercase tracking-wider hover:shadow-lg hover:shadow-ieee-bright/20 transition-all"
        >
          <Plus className="w-4 h-4" />
          <span>Add New Event</span>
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
            placeholder="Search events..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 rounded-xl bg-navy-dark border border-navy-border text-white text-xs placeholder:text-slate-500 focus:border-ieee-bright focus:outline-none"
          />
        </div>
      </div>

      {/* Events Table / List */}
      {filteredEvents.length === 0 ? (
        <div className="text-center py-16 p-8 rounded-2xl bg-navy-secondary/40 border border-navy-border">
          <Calendar className="w-10 h-10 text-ieee-bright mx-auto mb-2 opacity-50" />
          <p className="text-sm font-bold text-white">No events match your query.</p>
        </div>
      ) : (
        <div className="space-y-3">
          {filteredEvents.map((evt) => (
            <div
              key={evt.id}
              className="p-4 sm:p-5 rounded-2xl bg-navy-secondary/80 border border-ieee-bright/20 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 hover:border-ieee-bright/50 transition-all shadow-md"
            >
              <div className="flex items-start space-x-4">
                <img
                  src={evt.posterUrl}
                  alt={evt.title}
                  className="w-16 h-16 sm:w-20 sm:h-20 rounded-xl object-cover border border-navy-border flex-shrink-0"
                />

                <div className="space-y-1">
                  <div className="flex items-center space-x-2">
                    <span className="px-2 py-0.5 rounded-md bg-ieee-blue/30 text-ieee-bright border border-ieee-bright/30 text-[10px] font-bold uppercase">
                      {evt.category}
                    </span>
                    {evt.isFeatured && (
                      <span className="px-2 py-0.5 rounded-md bg-amber-500/20 text-amber-300 border border-amber-500/30 text-[10px] font-bold">
                        Featured Flagship
                      </span>
                    )}
                    <span
                      className={`px-2 py-0.5 rounded-md text-[10px] font-bold uppercase ${
                        evt.isUpcoming
                          ? 'bg-emerald-500/20 text-emerald-400'
                          : 'bg-slate-700/60 text-slate-400'
                      }`}
                    >
                      {evt.isUpcoming ? 'Upcoming' : 'Completed'}
                    </span>
                  </div>

                  <h3 className="font-bold text-white text-sm sm:text-base leading-snug">
                    {evt.title}
                  </h3>

                  <div className="flex flex-wrap items-center gap-3 text-xs text-slate-muted">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5 text-ieee-bright" />
                      {evt.date}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-ieee-bright" />
                      {evt.time}
                    </span>
                    <span className="flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5 text-ieee-bright" />
                      <span className="truncate max-w-[200px]">{evt.venue}</span>
                    </span>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center space-x-2 w-full md:w-auto justify-end pt-2 md:pt-0 border-t md:border-t-0 border-navy-border/60">
                <button
                  onClick={() => handleOpenEditModal(evt)}
                  className="p-2 rounded-xl bg-navy-dark border border-navy-border text-slate-muted hover:text-white hover:border-ieee-bright transition-colors"
                  title="Edit Event"
                >
                  <Edit2 className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setDeleteConfirmId(evt.id)}
                  className="p-2 rounded-xl bg-navy-dark border border-navy-border text-slate-muted hover:text-rose-400 hover:border-rose-500 transition-colors"
                  title="Delete Event"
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
            <h3 className="text-base font-bold text-white">Delete Event?</h3>
            <p className="text-xs text-slate-muted">
              Are you sure you want to permanently delete this event? This action will remove it from the public website immediately.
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
                {editingEvent ? 'Edit Event Details' : 'Create New IEEE Event'}
              </h3>
              <button
                onClick={() => setIsModalOpen(false)}
                className="p-1 rounded-lg text-slate-muted hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4 mt-6">
              {/* Title */}
              <div>
                <label className="block text-xs font-bold text-slate-muted uppercase tracking-wider mb-1">
                  Event Title *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. AI & Robotics National Symposium"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl bg-navy-dark border border-navy-border text-white text-xs focus:border-ieee-bright focus:outline-none"
                />
              </div>

              {/* Category & Status */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-muted uppercase tracking-wider mb-1">
                    Category *
                  </label>
                  <select
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value as EventCategory })}
                    className="w-full px-4 py-2.5 rounded-xl bg-navy-dark border border-navy-border text-white text-xs focus:border-ieee-bright focus:outline-none"
                  >
                    <option value="WORKSHOPS">WORKSHOPS</option>
                    <option value="SEMINARS">SEMINARS</option>
                    <option value="HACKATHONS">HACKATHONS</option>
                    <option value="COMPETITIONS">COMPETITIONS</option>
                    <option value="WEBINARS">WEBINARS</option>
                    <option value="TECHNICAL EVENTS">TECHNICAL EVENTS</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-muted uppercase tracking-wider mb-1">
                    Timeline Status
                  </label>
                  <select
                    value={formData.isUpcoming ? 'upcoming' : 'past'}
                    onChange={(e) => setFormData({ ...formData, isUpcoming: e.target.value === 'upcoming' })}
                    className="w-full px-4 py-2.5 rounded-xl bg-navy-dark border border-navy-border text-white text-xs focus:border-ieee-bright focus:outline-none"
                  >
                    <option value="upcoming">Upcoming Event</option>
                    <option value="past">Past / Completed</option>
                  </select>
                </div>

                <div className="flex items-center space-x-2 pt-6">
                  <input
                    type="checkbox"
                    id="isFeatured"
                    checked={formData.isFeatured}
                    onChange={(e) => setFormData({ ...formData, isFeatured: e.target.checked })}
                    className="rounded bg-navy-dark border-navy-border text-ieee-bright focus:ring-0"
                  />
                  <label htmlFor="isFeatured" className="text-xs font-bold text-white cursor-pointer">
                    Flagship Featured
                  </label>
                </div>
              </div>

              {/* Date, Time, Venue */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-muted uppercase tracking-wider mb-1">
                    Date *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. October 24, 2026"
                    value={formData.date}
                    onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl bg-navy-dark border border-navy-border text-white text-xs focus:border-ieee-bright focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-muted uppercase tracking-wider mb-1">
                    Time
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. 10:00 AM - 04:00 PM IST"
                    value={formData.time}
                    onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl bg-navy-dark border border-navy-border text-white text-xs focus:border-ieee-bright focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-muted uppercase tracking-wider mb-1">
                    Venue
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. JISCE Main Auditorium"
                    value={formData.venue}
                    onChange={(e) => setFormData({ ...formData, venue: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl bg-navy-dark border border-navy-border text-white text-xs focus:border-ieee-bright focus:outline-none"
                  />
                </div>
              </div>

              {/* Poster Image URL and Local File Upload */}
              <div>
                <label className="block text-xs font-bold text-slate-muted uppercase tracking-wider mb-1">
                  Event Poster Image
                </label>
                <div className="flex items-center space-x-3">
                  <input
                    type="text"
                    placeholder="Image URL (https://... or /uploads/...)"
                    value={formData.posterUrl}
                    onChange={(e) => setFormData({ ...formData, posterUrl: e.target.value })}
                    className="flex-1 px-4 py-2.5 rounded-xl bg-navy-dark border border-navy-border text-white text-xs focus:border-ieee-bright focus:outline-none"
                  />
                  <label className="px-3.5 py-2.5 rounded-xl bg-navy-dark border border-navy-border hover:border-ieee-bright text-xs font-bold text-slate-muted hover:text-white cursor-pointer flex items-center space-x-1.5 transition-colors">
                    <Upload className="w-3.5 h-3.5" />
                    <span>Upload</span>
                    <input type="file" accept="image/*" onChange={handleImageFileUpload} className="hidden" />
                  </label>
                </div>
              </div>

              {/* Descriptions */}
              <div>
                <label className="block text-xs font-bold text-slate-muted uppercase tracking-wider mb-1">
                  Short Summary (Shown in card)
                </label>
                <textarea
                  rows={2}
                  placeholder="1-2 sentences highlighting the event focus..."
                  value={formData.shortDescription}
                  onChange={(e) => setFormData({ ...formData, shortDescription: e.target.value })}
                  className="w-full px-4 py-2 rounded-xl bg-navy-dark border border-navy-border text-white text-xs focus:border-ieee-bright focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-muted uppercase tracking-wider mb-1">
                  Full Description & Agenda (Shown in detail modal)
                </label>
                <textarea
                  rows={4}
                  placeholder="Detailed breakdown of agenda, hands-on takeaways, guidelines..."
                  value={formData.fullDescription}
                  onChange={(e) => setFormData({ ...formData, fullDescription: e.target.value })}
                  className="w-full px-4 py-2 rounded-xl bg-navy-dark border border-navy-border text-white text-xs focus:border-ieee-bright focus:outline-none"
                />
              </div>

              {/* Registration Settings */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-navy-border/60">
                <div>
                  <label className="block text-xs font-bold text-slate-muted uppercase tracking-wider mb-1">
                    Registration URL (Google Form / VTools / Portal)
                  </label>
                  <input
                    type="url"
                    placeholder="https://forms.gle/..."
                    value={formData.registrationUrl}
                    onChange={(e) => setFormData({ ...formData, registrationUrl: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl bg-navy-dark border border-navy-border text-white text-xs focus:border-ieee-bright focus:outline-none"
                  />
                </div>

                <div className="flex items-center space-x-2 pt-6">
                  <input
                    type="checkbox"
                    id="registrationOpen"
                    checked={formData.registrationOpen}
                    onChange={(e) => setFormData({ ...formData, registrationOpen: e.target.checked })}
                    className="rounded bg-navy-dark border-navy-border text-ieee-bright focus:ring-0"
                  />
                  <label htmlFor="registrationOpen" className="text-xs font-bold text-white cursor-pointer">
                    Registration Currently Open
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
                  {editingEvent ? 'Save Changes' : 'Publish Event'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
