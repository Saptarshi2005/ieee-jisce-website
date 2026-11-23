import React, { useState } from 'react';
import {
  MessageSquare,
  Mail,
  Calendar,
  CheckCircle2,
  Clock,
  Trash2,
  Reply,
  AlertTriangle
} from 'lucide-react';
import { useData } from '../../context/DataContext';
import { InquiryItem } from '../../types';

export const AdminInquiries: React.FC = () => {
  const { inquiries, updateInquiryStatus, deleteInquiry } = useData();
  const [statusFilter, setStatusFilter] = useState<'ALL' | 'NEW' | 'IN_REVIEW' | 'RESOLVED'>('ALL');
  const [deleteConfirmId, setDeleteConfirmId] = useState<string | null>(null);

  const filtered = inquiries.filter((inq) => {
    if (statusFilter === 'ALL') return true;
    return inq.status === statusFilter;
  });

  const handleDelete = async (id: string) => {
    await deleteInquiry(id);
    setDeleteConfirmId(null);
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-4 border-b border-navy-border/60">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold font-heading text-white">Contact Inquiries & Messages</h2>
          <p className="text-xs text-slate-muted mt-0.5">
            Messages and inquiries submitted by students, participants, and industry sponsors through the public contact form.
          </p>
        </div>

        {/* Status Filter Tabs */}
        <div className="flex items-center space-x-2">
          {(['ALL', 'NEW', 'IN_REVIEW', 'RESOLVED'] as const).map((st) => (
            <button
              key={st}
              onClick={() => setStatusFilter(st)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all border ${
                statusFilter === st
                  ? 'bg-ieee-blue/40 text-ieee-bright border-ieee-bright'
                  : 'bg-navy-secondary text-slate-muted border-navy-border hover:text-white'
              }`}
            >
              {st}
            </button>
          ))}
        </div>
      </div>

      {/* Inquiries List */}
      {filtered.length === 0 ? (
        <div className="text-center py-16 p-8 rounded-2xl bg-navy-secondary/40 border border-navy-border">
          <MessageSquare className="w-10 h-10 text-ieee-bright mx-auto mb-2 opacity-50" />
          <p className="text-sm font-bold text-white">No inquiries in this category.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {filtered.map((inq) => (
            <div
              key={inq.id}
              className={`p-5 rounded-2xl bg-navy-secondary/80 border transition-all shadow-md ${
                inq.status === 'NEW' ? 'border-ieee-bright/50' : 'border-navy-border/60'
              }`}
            >
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 mb-3">
                <div className="flex items-center space-x-2.5">
                  <span
                    className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                      inq.status === 'NEW'
                        ? 'bg-ieee-blue/30 text-ieee-bright border border-ieee-bright/40'
                        : inq.status === 'IN_REVIEW'
                        ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40'
                        : 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                    }`}
                  >
                    {inq.status}
                  </span>
                  <span className="text-xs font-bold text-white">{inq.subject}</span>
                </div>

                <span className="text-[11px] text-slate-muted flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5 text-ieee-bright" />
                  {new Date(inq.submittedAt).toLocaleDateString([], {
                    month: 'short',
                    day: 'numeric',
                    year: 'numeric',
                    hour: '2-digit',
                    minute: '2-digit'
                  })}
                </span>
              </div>

              {/* Message Body */}
              <div className="p-4 rounded-xl bg-navy-dark/70 border border-navy-border text-xs text-slate-offwhite leading-relaxed my-3 whitespace-pre-line">
                {inq.message}
              </div>

              {/* Sender info and Actions */}
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 pt-2 text-xs">
                <div className="text-slate-muted">
                  From: <strong className="text-white">{inq.name}</strong> ({' '}
                  <a href={`mailto:${inq.email}`} className="text-ieee-light hover:underline">
                    {inq.email}
                  </a>{' '}
                  )
                </div>

                <div className="flex items-center space-x-2 w-full sm:w-auto justify-end">
                  {/* Status Dropdown */}
                  <select
                    value={inq.status}
                    onChange={(e) => updateInquiryStatus(inq.id, e.target.value as any)}
                    className="px-2.5 py-1.5 rounded-lg bg-navy-dark border border-navy-border text-white text-xs focus:border-ieee-bright focus:outline-none"
                  >
                    <option value="NEW">Mark NEW</option>
                    <option value="IN_REVIEW">Mark IN REVIEW</option>
                    <option value="RESOLVED">Mark RESOLVED</option>
                  </select>

                  <a
                    href={`mailto:${inq.email}?subject=RE: [IEEE SB JISCE] ${encodeURIComponent(inq.subject)}`}
                    className="px-3 py-1.5 rounded-lg bg-ieee-blue/30 text-ieee-bright hover:bg-ieee-bright hover:text-navy-dark transition-colors flex items-center space-x-1 font-bold text-xs"
                  >
                    <Reply className="w-3.5 h-3.5" />
                    <span>Reply</span>
                  </a>

                  <button
                    onClick={() => setDeleteConfirmId(inq.id)}
                    className="p-1.5 rounded-lg bg-navy-dark border border-navy-border text-slate-muted hover:text-rose-400 hover:border-rose-500 transition-colors"
                    title="Delete Message"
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
            <h3 className="text-base font-bold text-white">Delete Inquiry?</h3>
            <p className="text-xs text-slate-muted">
              Are you sure you want to permanently delete this message record?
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
    </div>
  );
};
