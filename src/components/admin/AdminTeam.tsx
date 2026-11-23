import React, { useState } from 'react';
import {
  Plus,
  Search,
  Users,
  Edit2,
  Trash2,
  X,
  Calendar,
  Upload,
  AlertTriangle,
  Archive,
  Linkedin,
  Mail,
  Github
} from 'lucide-react';
import { useData } from '../../context/DataContext';
import { TeamMember, TeamRoleGroup } from '../../types';

export const AdminTeam: React.FC = () => {
  const { team, addTeamMember, updateTeamMember, deleteTeamMember } = useData();
  const [searchQuery, setSearchQuery] = useState('');
  const [yearFilter, setYearFilter] = useState<string>('2025-2026');

  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingMember, setEditingMember] = useState<TeamMember | null>(null);
  const [deleteConfirmId, setDeleteConfirmId] = useState<string | null>(null);

  const initialFormState: Omit<TeamMember, 'id'> = {
    name: '',
    role: '',
    roleGroup: 'Executive Committee',
    department: 'Computer Science & Engineering',
    yearOfStudy: '3rd Year, B.Tech',
    academicYear: '2025-2026',
    photoUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80',
    bio: '',
    linkedinUrl: '',
    githubUrl: '',
    email: '',
    ieeeMemberId: '',
    isArchived: false
  };

  const [formData, setFormData] = useState<Omit<TeamMember, 'id'>>(initialFormState);

  const availableYears = Array.from(
    new Set(team.map((m) => m.academicYear || '2025-2026'))
  ).sort().reverse();

  const filteredMembers = team.filter((m) => {
    const memberYear = m.academicYear || '2025-2026';
    const matchesYear = yearFilter === 'ALL' || memberYear === yearFilter;
    const matchesSearch =
      searchQuery.trim() === '' ||
      m.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      m.role.toLowerCase().includes(searchQuery.toLowerCase()) ||
      m.department.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesYear && matchesSearch;
  });

  const handleOpenCreateModal = () => {
    setEditingMember(null);
    setFormData(initialFormState);
    setIsModalOpen(true);
  };

  const handleOpenEditModal = (member: TeamMember) => {
    setEditingMember(member);
    setFormData({
      name: member.name,
      role: member.role,
      roleGroup: member.roleGroup,
      department: member.department,
      yearOfStudy: member.yearOfStudy || '',
      academicYear: member.academicYear || '2025-2026',
      photoUrl: member.photoUrl,
      bio: member.bio || '',
      linkedinUrl: member.linkedinUrl || '',
      githubUrl: member.githubUrl || '',
      email: member.email || '',
      ieeeMemberId: member.ieeeMemberId || '',
      isArchived: Boolean(member.isArchived)
    });
    setIsModalOpen(true);
  };

  const handleImageFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        if (typeof reader.result === 'string') {
          setFormData((prev) => ({ ...prev, photoUrl: reader.result as string }));
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (editingMember) {
      await updateTeamMember(editingMember.id, formData);
    } else {
      await addTeamMember(formData);
    }
    setIsModalOpen(false);
  };

  const handleDelete = async (id: string) => {
    await deleteTeamMember(id);
    setDeleteConfirmId(null);
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header and Add button */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-4 border-b border-navy-border/60">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold font-heading text-white">Executive Committee Management</h2>
          <p className="text-xs text-slate-muted mt-0.5">
            Manage student officers, chapter leads, and preserve previous academic year committee archives.
          </p>
        </div>

        <button
          onClick={handleOpenCreateModal}
          className="inline-flex items-center space-x-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-ieee-blue to-ieee-bright text-white text-xs font-bold uppercase tracking-wider hover:shadow-lg hover:shadow-ieee-bright/20 transition-all"
        >
          <Plus className="w-4 h-4" />
          <span>Add Committee Member</span>
        </button>
      </div>

      {/* Filter and Search Bar */}
      <div className="flex flex-col md:flex-row items-center justify-between gap-4">
        {/* Tenure Year Tabs */}
        <div className="flex items-center flex-wrap gap-2 w-full md:w-auto">
          <button
            onClick={() => setYearFilter('ALL')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all border ${
              yearFilter === 'ALL'
                ? 'bg-ieee-blue/40 text-ieee-bright border-ieee-bright'
                : 'bg-navy-secondary text-slate-muted border-navy-border hover:text-white'
            }`}
          >
            All Tenures
          </button>
          {availableYears.map((yr) => (
            <button
              key={yr}
              onClick={() => setYearFilter(yr)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all border flex items-center space-x-1.5 ${
                yearFilter === yr
                  ? 'bg-ieee-blue/40 text-ieee-bright border-ieee-bright shadow-lg shadow-ieee-bright/10'
                  : 'bg-navy-secondary text-slate-muted border-navy-border hover:text-white'
              }`}
            >
              <Calendar className="w-3 h-3" />
              <span>Tenure {yr}</span>
              {yr === '2025-2026' && (
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
              )}
            </button>
          ))}
        </div>

        {/* Search */}
        <div className="relative w-full md:w-64">
          <Search className="w-4 h-4 text-slate-muted absolute left-3.5 top-3" />
          <input
            type="text"
            placeholder="Search officers..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 rounded-xl bg-navy-dark border border-navy-border text-white text-xs placeholder:text-slate-500 focus:border-ieee-bright focus:outline-none"
          />
        </div>
      </div>

      {/* Members Grid */}
      {filteredMembers.length === 0 ? (
        <div className="text-center py-16 p-8 rounded-2xl bg-navy-secondary/40 border border-navy-border">
          <Users className="w-10 h-10 text-ieee-bright mx-auto mb-2 opacity-50" />
          <p className="text-sm font-bold text-white">No committee members found.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredMembers.map((member) => (
            <div
              key={member.id}
              className="p-5 rounded-2xl bg-navy-secondary/80 border border-ieee-bright/20 flex flex-col justify-between hover:border-ieee-bright/50 transition-all shadow-md group"
            >
              <div>
                <div className="flex items-start space-x-4">
                  <img
                    src={member.photoUrl}
                    alt={member.name}
                    className="w-16 h-16 rounded-2xl object-cover object-top border border-ieee-bright/30 flex-shrink-0"
                  />
                  <div className="space-y-0.5 min-w-0">
                    <div className="flex items-center space-x-1.5">
                      <span className="px-2 py-0.5 rounded-md bg-ieee-blue/30 text-ieee-bright text-[10px] font-bold uppercase truncate">
                        {member.roleGroup}
                      </span>
                      <span className="text-[10px] text-slate-400 font-mono">
                        {member.academicYear}
                      </span>
                    </div>

                    <h3 className="font-bold text-white text-base leading-snug truncate">
                      {member.name}
                    </h3>
                    <p className="text-xs font-semibold text-ieee-light truncate">
                      {member.role}
                    </p>
                    <p className="text-[11px] text-slate-muted truncate">
                      {member.department}
                    </p>
                  </div>
                </div>

                {member.bio && (
                  <p className="text-xs text-slate-muted mt-3 line-clamp-2 leading-relaxed">
                    {member.bio}
                  </p>
                )}
              </div>

              {/* Action Buttons & Links */}
              <div className="mt-4 pt-3 border-t border-navy-border/60 flex items-center justify-between text-xs">
                <span className="text-[10px] text-slate-400 font-mono">
                  {member.ieeeMemberId ? `ID: ${member.ieeeMemberId}` : 'IEEE Member'}
                </span>

                <div className="flex items-center space-x-2">
                  <button
                    onClick={() => handleOpenEditModal(member)}
                    className="p-1.5 rounded-lg bg-navy-dark text-slate-muted hover:text-white hover:border-ieee-bright border border-navy-border transition-colors"
                    title="Edit Member"
                  >
                    <Edit2 className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={() => setDeleteConfirmId(member.id)}
                    className="p-1.5 rounded-lg bg-navy-dark text-slate-muted hover:text-rose-400 hover:border-rose-500 border border-navy-border transition-colors"
                    title="Delete Member"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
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
            <h3 className="text-base font-bold text-white">Remove Member?</h3>
            <p className="text-xs text-slate-muted">
              Are you sure you want to delete this officer from the directory?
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
                {editingMember ? 'Edit Officer Information' : 'Add New Committee Officer'}
              </h3>
              <button
                onClick={() => setIsModalOpen(false)}
                className="p-1 rounded-lg text-slate-muted hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4 mt-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-muted uppercase tracking-wider mb-1">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Saptarshi Ghosh"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl bg-navy-dark border border-navy-border text-white text-xs focus:border-ieee-bright focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-muted uppercase tracking-wider mb-1">
                    Official Role / Designation *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Chairperson / Secretary / WIE Lead"
                    value={formData.role}
                    onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl bg-navy-dark border border-navy-border text-white text-xs focus:border-ieee-bright focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-muted uppercase tracking-wider mb-1">
                    Role Group *
                  </label>
                  <select
                    value={formData.roleGroup}
                    onChange={(e) => setFormData({ ...formData, roleGroup: e.target.value as TeamRoleGroup })}
                    className="w-full px-4 py-2.5 rounded-xl bg-navy-dark border border-navy-border text-white text-xs focus:border-ieee-bright focus:outline-none"
                  >
                    <option value="Student Leadership">Student Leadership</option>
                    <option value="Executive Committee">Executive Committee</option>
                    <option value="Core Team">Core Team</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-muted uppercase tracking-wider mb-1">
                    Academic Year Tenure *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. 2025-2026"
                    value={formData.academicYear}
                    onChange={(e) => setFormData({ ...formData, academicYear: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl bg-navy-dark border border-navy-border text-white text-xs focus:border-ieee-bright focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-muted uppercase tracking-wider mb-1">
                    Year of Study
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. 4th Year, B.Tech"
                    value={formData.yearOfStudy}
                    onChange={(e) => setFormData({ ...formData, yearOfStudy: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl bg-navy-dark border border-navy-border text-white text-xs focus:border-ieee-bright focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-muted uppercase tracking-wider mb-1">
                  Department *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Computer Science & Engineering"
                  value={formData.department}
                  onChange={(e) => setFormData({ ...formData, department: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl bg-navy-dark border border-navy-border text-white text-xs focus:border-ieee-bright focus:outline-none"
                />
              </div>

              {/* Photo URL & Local Upload */}
              <div>
                <label className="block text-xs font-bold text-slate-muted uppercase tracking-wider mb-1">
                  Officer Photograph
                </label>
                <div className="flex items-center space-x-3">
                  <input
                    type="text"
                    placeholder="Photo URL (https://...)"
                    value={formData.photoUrl}
                    onChange={(e) => setFormData({ ...formData, photoUrl: e.target.value })}
                    className="flex-1 px-4 py-2.5 rounded-xl bg-navy-dark border border-navy-border text-white text-xs focus:border-ieee-bright focus:outline-none"
                  />
                  <label className="px-3.5 py-2.5 rounded-xl bg-navy-dark border border-navy-border hover:border-ieee-bright text-xs font-bold text-slate-muted hover:text-white cursor-pointer flex items-center space-x-1.5 transition-colors">
                    <Upload className="w-3.5 h-3.5" />
                    <span>Upload</span>
                    <input type="file" accept="image/*" onChange={handleImageFileUpload} className="hidden" />
                  </label>
                </div>
              </div>

              {/* Bio */}
              <div>
                <label className="block text-xs font-bold text-slate-muted uppercase tracking-wider mb-1">
                  Short Bio / Leadership Summary
                </label>
                <textarea
                  rows={2}
                  placeholder="1-2 sentences on their leadership, technical focus, or achievements..."
                  value={formData.bio}
                  onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
                  className="w-full px-4 py-2 rounded-xl bg-navy-dark border border-navy-border text-white text-xs focus:border-ieee-bright focus:outline-none"
                />
              </div>

              {/* Social and Contact Links */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2 border-t border-navy-border/60">
                <div>
                  <label className="block text-xs font-bold text-slate-muted uppercase tracking-wider mb-1">
                    LinkedIn Profile URL
                  </label>
                  <input
                    type="url"
                    placeholder="https://linkedin.com/in/..."
                    value={formData.linkedinUrl}
                    onChange={(e) => setFormData({ ...formData, linkedinUrl: e.target.value })}
                    className="w-full px-4 py-2 rounded-xl bg-navy-dark border border-navy-border text-white text-xs focus:border-ieee-bright focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-muted uppercase tracking-wider mb-1">
                    Official Email
                  </label>
                  <input
                    type="email"
                    placeholder="chair.ieee@jisce.ac.in"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-4 py-2 rounded-xl bg-navy-dark border border-navy-border text-white text-xs focus:border-ieee-bright focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-muted uppercase tracking-wider mb-1">
                    IEEE Member ID
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. 98451234"
                    value={formData.ieeeMemberId}
                    onChange={(e) => setFormData({ ...formData, ieeeMemberId: e.target.value })}
                    className="w-full px-4 py-2 rounded-xl bg-navy-dark border border-navy-border text-white text-xs focus:border-ieee-bright focus:outline-none"
                  />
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
                  {editingMember ? 'Save Member' : 'Add to Committee'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
