import React, { useState } from 'react';
import {
  LayoutDashboard,
  Calendar,
  Bell,
  Users,
  Image as ImageIcon,
  Settings,
  MessageSquare,
  ShieldCheck,
  FileText,
  Download,
  LogOut,
  ExternalLink,
  Menu,
  X,
  CheckCircle2,
  AlertCircle
} from 'lucide-react';
import { useData } from '../../context/DataContext';

export type AdminTab =
  | 'dashboard'
  | 'events'
  | 'announcements'
  | 'team'
  | 'gallery'
  | 'settings'
  | 'inquiries'
  | 'logs'
  | 'backup'
  | 'handover';

interface AdminLayoutProps {
  currentTab: AdminTab;
  onSelectTab: (tab: AdminTab) => void;
  onExitAdmin: () => void;
  children: React.ReactNode;
}

export const AdminLayout: React.FC<AdminLayoutProps> = ({
  currentTab,
  onSelectTab,
  onExitAdmin,
  children
}) => {
  const { currentUser, logout, inquiries, backendConnected, siteConfig } = useData();
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);

  const unreadInquiries = inquiries.filter((i) => i.status === 'NEW').length;

  const navItems: { id: AdminTab; label: string; icon: React.ElementType; badge?: number }[] = [
    { id: 'dashboard', label: 'Overview Dashboard', icon: LayoutDashboard },
    { id: 'events', label: 'Events & Workshops', icon: Calendar },
    { id: 'announcements', label: 'News & Notices', icon: Bell },
    { id: 'team', label: 'Executive Committee', icon: Users },
    { id: 'gallery', label: 'Event Photo Gallery', icon: ImageIcon },
    { id: 'settings', label: 'Website Settings & Stats', icon: Settings },
    { id: 'inquiries', label: 'Contact Inquiries', icon: MessageSquare, badge: unreadInquiries },
    { id: 'logs', label: 'Audit Activity Logs', icon: FileText },
    { id: 'backup', label: 'Backup & Restore', icon: Download },
    { id: 'handover', label: 'Committee Handover', icon: ShieldCheck }
  ];

  const handleNavClick = (tab: AdminTab) => {
    onSelectTab(tab);
    setMobileSidebarOpen(false);
  };

  return (
    <div className="min-h-screen bg-navy-dark text-slate-offwhite flex flex-col font-sans">
      {/* Top Admin App Bar */}
      <header className="sticky top-0 z-40 bg-navy-secondary/95 border-b border-ieee-bright/20 backdrop-blur-md px-4 sm:px-6 py-3 shadow-lg">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          
          {/* Left: Branding & Role */}
          <div className="flex items-center space-x-3">
            <button
              onClick={() => setMobileSidebarOpen(!mobileSidebarOpen)}
              className="lg:hidden p-2 rounded-xl bg-navy-dark text-slate-muted hover:text-white border border-navy-border"
              aria-label="Toggle Sidebar"
            >
              {mobileSidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>

            <div className="flex items-center space-x-3">
              <div className="w-9 h-9 rounded-xl bg-white/10 border border-ieee-bright/40 p-1 flex items-center justify-center">
                <img
                  src={siteConfig.logoUrl || '/images/ieee-jisce-logo.png'}
                  alt="IEEE JISCE Logo"
                  className="w-full h-full object-contain"
                />
              </div>

              <div>
                <div className="flex items-center space-x-2">
                  <h1 className="font-extrabold text-sm sm:text-base font-heading text-white tracking-wide">
                    IEEE SB JISCE Admin
                  </h1>
                  <span className="text-[10px] font-extrabold px-2 py-0.5 rounded bg-ieee-blue/40 text-ieee-bright border border-ieee-bright/30 uppercase">
                    {currentUser?.role === 'superadmin' ? 'SUPER ADMIN' : 'CONTENT EDITOR'}
                  </span>
                </div>
                <p className="text-[11px] text-slate-muted hidden sm:block">
                  JIS College of Engineering • Kalyani, WB
                </p>
              </div>
            </div>
          </div>

          {/* Right: Status indicator & Actions */}
          <div className="flex items-center space-x-3">
            {/* Backend connection pill */}
            <div
              className={`hidden sm:flex items-center space-x-1.5 px-3 py-1 rounded-full text-[11px] font-bold border ${
                backendConnected
                  ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30'
                  : 'bg-amber-500/10 text-amber-300 border-amber-500/30'
              }`}
            >
              <span
                className={`w-2 h-2 rounded-full ${
                  backendConnected ? 'bg-emerald-400 animate-pulse' : 'bg-amber-400'
                }`}
              />
              <span>{backendConnected ? 'REST API Active' : 'Local Storage Sync'}</span>
            </div>

            {/* View Public Website button */}
            <button
              onClick={onExitAdmin}
              className="inline-flex items-center space-x-1.5 px-3 sm:px-4 py-1.5 rounded-xl bg-navy-dark border border-navy-border text-slate-muted hover:text-white hover:border-ieee-bright text-xs font-bold transition-all"
            >
              <span>Public Website</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </button>

            {/* Logout button */}
            <button
              onClick={logout}
              className="inline-flex items-center space-x-1 px-3 py-1.5 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-300 hover:bg-rose-500/20 text-xs font-bold transition-all"
              title="Sign Out"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Logout</span>
            </button>
          </div>

        </div>
      </header>

      {/* Main Admin Workspace (Sidebar + Content) */}
      <div className="flex-1 flex max-w-7xl w-full mx-auto relative">
        
        {/* Desktop Sidebar */}
        <aside className="hidden lg:block w-64 border-r border-navy-border/60 bg-navy-dark/95 p-4 flex-shrink-0">
          <div className="space-y-1">
            <p className="text-[11px] font-bold text-slate-muted uppercase tracking-wider px-3 mb-2">
              Website Management
            </p>
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = currentTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-bold transition-all ${
                    isActive
                      ? 'bg-gradient-to-r from-ieee-blue to-ieee-bright text-white shadow-lg shadow-ieee-bright/20'
                      : 'text-slate-muted hover:text-white hover:bg-navy-secondary'
                  }`}
                >
                  <div className="flex items-center space-x-3">
                    <Icon className="w-4 h-4 flex-shrink-0" />
                    <span>{item.label}</span>
                  </div>
                  {item.badge !== undefined && item.badge > 0 && (
                    <span className="px-1.5 py-0.5 rounded-full bg-rose-500 text-white text-[10px] font-black">
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          {/* Officer identity block */}
          <div className="mt-8 p-3.5 rounded-2xl bg-navy-secondary/60 border border-navy-border text-xs">
            <p className="text-[10px] font-bold text-slate-muted uppercase">Signed in as:</p>
            <p className="font-bold text-white mt-0.5 truncate">{currentUser?.name || 'Authorized Admin'}</p>
            <p className="text-[11px] text-ieee-light truncate">{currentUser?.email || 'admin@jisce.ac.in'}</p>
          </div>
        </aside>

        {/* Mobile Sidebar Overlay Drawer */}
        {mobileSidebarOpen && (
          <div className="fixed inset-0 z-50 lg:hidden flex">
            <div className="fixed inset-0 bg-black/70 backdrop-blur-sm" onClick={() => setMobileSidebarOpen(false)} />
            <div className="relative w-72 bg-navy-dark border-r border-navy-border p-5 flex flex-col justify-between shadow-2xl z-10">
              <div>
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center space-x-2">
                    <span className="font-bold text-white text-sm">Dashboard Navigation</span>
                  </div>
                  <button
                    onClick={() => setMobileSidebarOpen(false)}
                    className="p-1 rounded-lg text-slate-muted hover:text-white"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <div className="space-y-1">
                  {navItems.map((item) => {
                    const Icon = item.icon;
                    const isActive = currentTab === item.id;
                    return (
                      <button
                        key={item.id}
                        onClick={() => handleNavClick(item.id)}
                        className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-bold transition-all ${
                          isActive
                            ? 'bg-gradient-to-r from-ieee-blue to-ieee-bright text-white shadow-lg'
                            : 'text-slate-muted hover:text-white hover:bg-navy-secondary'
                        }`}
                      >
                        <div className="flex items-center space-x-3">
                          <Icon className="w-4 h-4 flex-shrink-0" />
                          <span>{item.label}</span>
                        </div>
                        {item.badge !== undefined && item.badge > 0 && (
                          <span className="px-1.5 py-0.5 rounded-full bg-rose-500 text-white text-[10px] font-black">
                            {item.badge}
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="pt-4 border-t border-navy-border">
                <button
                  onClick={logout}
                  className="w-full flex items-center justify-center space-x-2 py-2.5 rounded-xl bg-rose-500/20 text-rose-300 font-bold text-xs"
                >
                  <LogOut className="w-4 h-4" />
                  <span>Sign Out</span>
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Dynamic Center Main Content Area */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 overflow-y-auto">
          {children}
        </main>

      </div>
    </div>
  );
};
