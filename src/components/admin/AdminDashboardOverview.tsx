import React from 'react';
import {
  Calendar,
  Bell,
  Users,
  Image as ImageIcon,
  MessageSquare,
  PlusCircle,
  ShieldCheck,
  CheckCircle2,
  Clock,
  Sparkles,
  ArrowRight,
  Database
} from 'lucide-react';
import { useData } from '../../context/DataContext';
import { AdminTab } from './AdminLayout';

interface AdminDashboardOverviewProps {
  onNavigateTab: (tab: AdminTab) => void;
}

export const AdminDashboardOverview: React.FC<AdminDashboardOverviewProps> = ({ onNavigateTab }) => {
  const {
    events,
    announcements,
    team,
    gallery,
    inquiries,
    activityLogs,
    backendConnected,
    siteConfig
  } = useData();

  const upcomingEvents = events.filter((e) => e.isUpcoming).length;
  const pinnedNotices = announcements.filter((a) => a.isPinned).length;
  const activeMembers = team.filter((m) => !m.isArchived).length;
  const newInquiries = inquiries.filter((i) => i.status === 'NEW').length;

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Top Welcome Banner */}
      <div className="rounded-3xl p-6 sm:p-8 bg-gradient-to-r from-navy-secondary via-navy-card to-navy-secondary border border-ieee-bright/30 shadow-xl relative overflow-hidden">
        <div className="relative z-10 max-w-2xl">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-ieee-blue/30 border border-ieee-bright/30 text-ieee-bright text-xs font-bold uppercase tracking-wider mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>EXECUTIVE MANAGEMENT CONSOLE</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-black font-heading text-white">
            IEEE SB JISCE Website Administration
          </h2>
          <p className="text-xs sm:text-sm text-slate-muted mt-2 leading-relaxed">
            Welcome to the official content administration portal. Manage events, circulars, executive members, gallery media, and contact inquiries without editing source code.
          </p>
        </div>
      </div>

      {/* KPI Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        {/* Events */}
        <div
          onClick={() => onNavigateTab('events')}
          className="p-5 rounded-2xl bg-navy-secondary/90 border border-ieee-bright/20 hover:border-ieee-bright transition-all cursor-pointer group shadow-lg"
        >
          <div className="flex items-center justify-between mb-3">
            <div className="p-2.5 rounded-xl bg-ieee-blue/20 text-ieee-bright group-hover:scale-110 transition-transform">
              <Calendar className="w-5 h-5" />
            </div>
            <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-navy-dark text-ieee-light">
              {upcomingEvents} Upcoming
            </span>
          </div>
          <div className="text-3xl font-black font-heading text-white">{events.length}</div>
          <p className="text-xs font-bold text-slate-muted uppercase tracking-wider mt-1">Events & Workshops</p>
        </div>

        {/* Announcements */}
        <div
          onClick={() => onNavigateTab('announcements')}
          className="p-5 rounded-2xl bg-navy-secondary/90 border border-ieee-bright/20 hover:border-ieee-bright transition-all cursor-pointer group shadow-lg"
        >
          <div className="flex items-center justify-between mb-3">
            <div className="p-2.5 rounded-xl bg-ieee-blue/20 text-ieee-bright group-hover:scale-110 transition-transform">
              <Bell className="w-5 h-5" />
            </div>
            <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-navy-dark text-amber-300">
              {pinnedNotices} Pinned
            </span>
          </div>
          <div className="text-3xl font-black font-heading text-white">{announcements.length}</div>
          <p className="text-xs font-bold text-slate-muted uppercase tracking-wider mt-1">Official Notices</p>
        </div>

        {/* Committee */}
        <div
          onClick={() => onNavigateTab('team')}
          className="p-5 rounded-2xl bg-navy-secondary/90 border border-ieee-bright/20 hover:border-ieee-bright transition-all cursor-pointer group shadow-lg"
        >
          <div className="flex items-center justify-between mb-3">
            <div className="p-2.5 rounded-xl bg-ieee-blue/20 text-ieee-bright group-hover:scale-110 transition-transform">
              <Users className="w-5 h-5" />
            </div>
            <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-navy-dark text-emerald-400">
              {activeMembers} Active
            </span>
          </div>
          <div className="text-3xl font-black font-heading text-white">{team.length}</div>
          <p className="text-xs font-bold text-slate-muted uppercase tracking-wider mt-1">Committee Members</p>
        </div>

        {/* Gallery */}
        <div
          onClick={() => onNavigateTab('gallery')}
          className="p-5 rounded-2xl bg-navy-secondary/90 border border-ieee-bright/20 hover:border-ieee-bright transition-all cursor-pointer group shadow-lg"
        >
          <div className="flex items-center justify-between mb-3">
            <div className="p-2.5 rounded-xl bg-ieee-blue/20 text-ieee-bright group-hover:scale-110 transition-transform">
              <ImageIcon className="w-5 h-5" />
            </div>
            <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-navy-dark text-slate-400">
              Photos
            </span>
          </div>
          <div className="text-3xl font-black font-heading text-white">{gallery.length}</div>
          <p className="text-xs font-bold text-slate-muted uppercase tracking-wider mt-1">Gallery Moments</p>
        </div>

        {/* Inquiries */}
        <div
          onClick={() => onNavigateTab('inquiries')}
          className="p-5 rounded-2xl bg-navy-secondary/90 border border-ieee-bright/20 hover:border-ieee-bright transition-all cursor-pointer group shadow-lg"
        >
          <div className="flex items-center justify-between mb-3">
            <div className="p-2.5 rounded-xl bg-ieee-blue/20 text-ieee-bright group-hover:scale-110 transition-transform">
              <MessageSquare className="w-5 h-5" />
            </div>
            {newInquiries > 0 ? (
              <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-rose-500/20 text-rose-300 border border-rose-500/30">
                {newInquiries} New
              </span>
            ) : (
              <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-navy-dark text-slate-400">
                Inbox
              </span>
            )}
          </div>
          <div className="text-3xl font-black font-heading text-white">{inquiries.length}</div>
          <p className="text-xs font-bold text-slate-muted uppercase tracking-wider mt-1">Public Inquiries</p>
        </div>
      </div>

      {/* Quick Launch Buttons */}
      <div>
        <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-4 flex items-center space-x-2">
          <span>Quick Actions</span>
        </h3>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          <button
            onClick={() => onNavigateTab('events')}
            className="p-4 rounded-2xl bg-navy-secondary/70 border border-navy-border hover:border-ieee-bright text-left transition-all group flex flex-col justify-between h-28"
          >
            <PlusCircle className="w-5 h-5 text-ieee-bright group-hover:scale-110 transition-transform" />
            <div>
              <p className="font-bold text-white text-xs">Create New Event</p>
              <p className="text-[11px] text-slate-400 mt-0.5">Post workshop or hackathon</p>
            </div>
          </button>

          <button
            onClick={() => onNavigateTab('announcements')}
            className="p-4 rounded-2xl bg-navy-secondary/70 border border-navy-border hover:border-ieee-bright text-left transition-all group flex flex-col justify-between h-28"
          >
            <PlusCircle className="w-5 h-5 text-amber-400 group-hover:scale-110 transition-transform" />
            <div>
              <p className="font-bold text-white text-xs">Post Official Notice</p>
              <p className="text-[11px] text-slate-400 mt-0.5">Circular or call for papers</p>
            </div>
          </button>

          <button
            onClick={() => onNavigateTab('team')}
            className="p-4 rounded-2xl bg-navy-secondary/70 border border-navy-border hover:border-ieee-bright text-left transition-all group flex flex-col justify-between h-28"
          >
            <PlusCircle className="w-5 h-5 text-emerald-400 group-hover:scale-110 transition-transform" />
            <div>
              <p className="font-bold text-white text-xs">Add Committee Officer</p>
              <p className="text-[11px] text-slate-400 mt-0.5">Appoint new member</p>
            </div>
          </button>

          <button
            onClick={() => onNavigateTab('gallery')}
            className="p-4 rounded-2xl bg-navy-secondary/70 border border-navy-border hover:border-ieee-bright text-left transition-all group flex flex-col justify-between h-28"
          >
            <PlusCircle className="w-5 h-5 text-pink-400 group-hover:scale-110 transition-transform" />
            <div>
              <p className="font-bold text-white text-xs">Upload Photo</p>
              <p className="text-[11px] text-slate-400 mt-0.5">Add to event moments</p>
            </div>
          </button>
        </div>
      </div>

      {/* System Status & Recent Activity Row */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* System & Institutional Credentials Card (5 cols) */}
        <div className="lg:col-span-5 space-y-4">
          <div className="p-6 rounded-2xl bg-navy-secondary/80 border border-ieee-bright/20 shadow-xl space-y-4">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider flex items-center space-x-2">
              <Database className="w-4 h-4 text-ieee-bright" />
              <span>System & Branch Registry</span>
            </h4>

            <div className="space-y-3 text-xs">
              <div className="flex items-center justify-between p-2.5 rounded-xl bg-navy-dark border border-navy-border">
                <span className="text-slate-muted">IEEE SB Code:</span>
                <strong className="text-white font-mono">STB 98451</strong>
              </div>

              <div className="flex items-center justify-between p-2.5 rounded-xl bg-navy-dark border border-navy-border">
                <span className="text-slate-muted">Parent Institute:</span>
                <strong className="text-white truncate max-w-[180px]">{siteConfig.parentInstitute}</strong>
              </div>

              <div className="flex items-center justify-between p-2.5 rounded-xl bg-navy-dark border border-navy-border">
                <span className="text-slate-muted">IEEE Section:</span>
                <strong className="text-white">{siteConfig.ieeeSection}</strong>
              </div>

              <div className="flex items-center justify-between p-2.5 rounded-xl bg-navy-dark border border-navy-border">
                <span className="text-slate-muted">Persistence Engine:</span>
                <span className="font-bold text-emerald-400 flex items-center space-x-1">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>{backendConnected ? 'Node REST API' : 'Browser Storage Sync'}</span>
                </span>
              </div>
            </div>

            <div className="pt-2">
              <button
                onClick={() => onNavigateTab('backup')}
                className="w-full py-2.5 rounded-xl bg-navy-dark border border-navy-border hover:border-ieee-bright text-xs font-bold text-slate-offwhite transition-colors flex items-center justify-center space-x-2"
              >
                <span>Export Instant Database Backup</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>

        {/* Recent Activity Audit Logs (7 cols) */}
        <div className="lg:col-span-7">
          <div className="p-6 rounded-2xl bg-navy-secondary/80 border border-ieee-bright/20 shadow-xl space-y-4">
            <div className="flex items-center justify-between">
              <h4 className="text-sm font-bold text-white uppercase tracking-wider flex items-center space-x-2">
                <Clock className="w-4 h-4 text-ieee-bright" />
                <span>Recent Administrative Activity</span>
              </h4>
              <button
                onClick={() => onNavigateTab('logs')}
                className="text-xs font-bold text-ieee-bright hover:underline"
              >
                View Full Audit Log
              </button>
            </div>

            {activityLogs.length === 0 ? (
              <p className="text-xs text-slate-muted py-8 text-center">No recent actions recorded.</p>
            ) : (
              <div className="space-y-2.5">
                {activityLogs.slice(0, 6).map((log) => (
                  <div
                    key={log.id}
                    className="p-3 rounded-xl bg-navy-dark/70 border border-navy-border text-xs flex items-start justify-between gap-3"
                  >
                    <div>
                      <div className="flex items-center space-x-2">
                        <span className="font-bold text-white">{log.action}</span>
                        <span className="text-[10px] text-ieee-light">by {log.user}</span>
                      </div>
                      <p className="text-[11px] text-slate-muted mt-0.5">{log.details}</p>
                    </div>
                    <span className="text-[10px] text-slate-500 whitespace-nowrap">
                      {new Date(log.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

      </div>
    </div>
  );
};
