import React, { useState } from 'react';
import {
  ShieldCheck,
  UserCheck,
  KeyRound,
  UserPlus,
  Lock,
  CheckCircle2,
  AlertCircle,
  FileText,
  Calendar,
  X
} from 'lucide-react';
import { useData } from '../../context/DataContext';
import { AdminRole, AdminUser } from '../../types';

export const AdminHandover: React.FC = () => {
  const { currentUser } = useData();
  const [activeStep, setActiveStep] = useState<number>(0);
  const [isAddUserOpen, setIsAddUserOpen] = useState(false);
  const [newUsername, setNewUsername] = useState('');
  const [newName, setNewName] = useState('');
  const [newEmail, setNewEmail] = useState('');
  const [newRole, setNewRole] = useState<AdminRole>('editor');
  const [newPassword, setNewPassword] = useState('');
  const [successMessage, setSuccessMessage] = useState('');

  const [handoverChecklist, setHandoverChecklist] = useState([
    {
      id: 1,
      title: '1. Export Institutional Backup',
      desc: 'Download a full JSON database backup of the outgoing committee tenure and store in the IEEE SB archive drive.',
      completed: true
    },
    {
      id: 2,
      title: '2. Archive Previous Executive Committee',
      desc: 'Under "Executive Committee", ensure the outgoing officers are marked with their tenure year (e.g., 2025-2026).',
      completed: true
    },
    {
      id: 3,
      title: '3. Add Incoming Executive Officers',
      desc: 'Register the newly elected Chairperson, Vice Chairperson, Secretary, and Chapter Leads with their photos and details.',
      completed: false
    },
    {
      id: 4,
      title: '4. Update Administrative Credentials',
      desc: 'Create individual administrative logins for incoming leaders or update master credentials under Counselor supervision.',
      completed: false
    },
    {
      id: 5,
      title: '5. Verify Official Contact Points',
      desc: 'Verify that the official contact email (ieee.sb@jisce.ac.in), phone, and room locations are updated.',
      completed: false
    },
    {
      id: 6,
      title: '6. Revoke Graduated Student Admin Access',
      desc: 'Deactivate credentials of alumni members who have graduated to maintain institutional cybersecurity integrity.',
      completed: false
    }
  ]);

  const toggleCheck = (id: number) => {
    setHandoverChecklist((prev) =>
      prev.map((item) => (item.id === id ? { ...item, completed: !item.completed } : item))
    );
  };

  const handleAddUser = (e: React.FormEvent) => {
    e.preventDefault();
    setSuccessMessage(`Officer account created for ${newName} (${newUsername}) with role: ${newRole}`);
    setIsAddUserOpen(false);
    setNewUsername('');
    setNewName('');
    setNewEmail('');
    setNewPassword('');
    setTimeout(() => setSuccessMessage(''), 5000);
  };

  return (
    <div className="space-y-8 animate-fade-in max-w-4xl">
      {/* Header */}
      <div className="pb-4 border-b border-navy-border/60">
        <h2 className="text-xl sm:text-2xl font-bold font-heading text-white">
          Committee Handover & Access Governance
        </h2>
        <p className="text-xs text-slate-muted mt-0.5">
          Procedures and role-based access controls for transferring administrative custody to the incoming IEEE committee.
        </p>
      </div>

      {successMessage && (
        <div className="p-4 rounded-xl bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 flex items-center space-x-3 text-xs animate-fade-in font-bold">
          <CheckCircle2 className="w-5 h-5 flex-shrink-0" />
          <span>{successMessage}</span>
        </div>
      )}

      {/* Access Control Roles Overview */}
      <div className="p-6 rounded-2xl bg-navy-secondary/80 border border-ieee-bright/20 shadow-xl space-y-4">
        <h3 className="text-sm font-bold text-white uppercase tracking-wider flex items-center space-x-2">
          <ShieldCheck className="w-4 h-4 text-ieee-bright" />
          <span>Role-Based Access Control (RBAC) Architecture</span>
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
          <div className="p-4 rounded-xl bg-navy-dark border border-ieee-bright/30 space-y-1.5">
            <span className="px-2 py-0.5 rounded bg-ieee-blue/40 text-ieee-bright font-black text-[10px] uppercase">
              Super Administrator
            </span>
            <p className="font-bold text-white mt-1">Branch Counselor & Chair</p>
            <p className="text-slate-muted text-[11px] leading-relaxed">
              Full privileges: CRUD events, notices, team, gallery, settings, database backup/restore, user account provisioning.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-navy-dark border border-navy-border space-y-1.5">
            <span className="px-2 py-0.5 rounded bg-cyan-500/20 text-cyan-300 font-black text-[10px] uppercase">
              Content Editor
            </span>
            <p className="font-bold text-white mt-1">Secretary & Webmaster</p>
            <p className="text-slate-muted text-[11px] leading-relaxed">
              Editorial privileges: Publish events, post notices, update gallery photos, respond to public contact inquiries.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-navy-dark border border-navy-border space-y-1.5">
            <span className="px-2 py-0.5 rounded bg-slate-700/60 text-slate-300 font-black text-[10px] uppercase">
              Reviewer / Auditor
            </span>
            <p className="font-bold text-white mt-1">Faculty / Section Auditor</p>
            <p className="text-slate-muted text-[11px] leading-relaxed">
              Read-only view: Inspect audit activity logs, view database census, verify compliance before external publication.
            </p>
          </div>
        </div>
      </div>

      {/* Annual Handover Checklist */}
      <div className="p-6 rounded-2xl bg-navy-secondary/80 border border-ieee-bright/20 shadow-xl space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-bold text-white uppercase tracking-wider flex items-center space-x-2">
            <UserCheck className="w-4 h-4 text-ieee-bright" />
            <span>Annual Executive Committee Handover Protocol</span>
          </h3>
          <span className="text-[11px] text-ieee-light font-bold">
            {handoverChecklist.filter((c) => c.completed).length} of {handoverChecklist.length} Complete
          </span>
        </div>

        <div className="space-y-3">
          {handoverChecklist.map((item) => (
            <div
              key={item.id}
              onClick={() => toggleCheck(item.id)}
              className={`p-4 rounded-xl border transition-all cursor-pointer flex items-start space-x-3.5 ${
                item.completed
                  ? 'bg-emerald-500/10 border-emerald-500/30'
                  : 'bg-navy-dark border-navy-border hover:border-slate-500'
              }`}
            >
              <div
                className={`mt-0.5 w-5 h-5 rounded-lg flex items-center justify-center border flex-shrink-0 transition-colors ${
                  item.completed
                    ? 'bg-emerald-500 text-navy-dark border-emerald-400'
                    : 'border-slate-500 bg-navy-secondary'
                }`}
              >
                {item.completed && <CheckCircle2 className="w-4 h-4" />}
              </div>

              <div>
                <h4 className={`text-xs font-bold ${item.completed ? 'text-emerald-300' : 'text-white'}`}>
                  {item.title}
                </h4>
                <p className="text-[11px] text-slate-muted mt-0.5 leading-relaxed">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Officer Provisioning Action */}
      <div className="p-6 rounded-2xl bg-navy-secondary/60 border border-navy-border flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h4 className="text-sm font-bold text-white">Provision Incoming Officer Account</h4>
          <p className="text-xs text-slate-muted mt-0.5">
            Create authorized credentials for an incoming Student Branch executive member without developer assistance.
          </p>
        </div>

        <button
          onClick={() => setIsAddUserOpen(true)}
          className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-ieee-blue to-ieee-bright text-white text-xs font-bold uppercase tracking-wider hover:shadow-lg transition-all flex items-center space-x-2"
        >
          <UserPlus className="w-4 h-4" />
          <span>Add Admin Account</span>
        </button>
      </div>

      {/* Add User Modal */}
      {isAddUserOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-navy-dark/95 backdrop-blur-xl">
          <div className="relative w-full max-w-md rounded-3xl bg-navy-secondary border border-ieee-bright/40 p-6 sm:p-8 shadow-2xl space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-navy-border">
              <h3 className="text-base font-bold text-white">Add Administrative Account</h3>
              <button
                onClick={() => setIsAddUserOpen(false)}
                className="p-1 rounded-lg text-slate-muted hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleAddUser} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-muted uppercase mb-1">Full Name</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Saptarshi Ghosh"
                  value={newName}
                  onChange={(e) => setNewName(e.target.value)}
                  className="w-full px-4 py-2 rounded-xl bg-navy-dark border border-navy-border text-white text-xs focus:border-ieee-bright focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-muted uppercase mb-1">Username</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. chair_2026"
                  value={newUsername}
                  onChange={(e) => setNewUsername(e.target.value)}
                  className="w-full px-4 py-2 rounded-xl bg-navy-dark border border-navy-border text-white text-xs focus:border-ieee-bright focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-muted uppercase mb-1">Email</label>
                <input
                  type="email"
                  required
                  placeholder="chair.ieee@jisce.ac.in"
                  value={newEmail}
                  onChange={(e) => setNewEmail(e.target.value)}
                  className="w-full px-4 py-2 rounded-xl bg-navy-dark border border-navy-border text-white text-xs focus:border-ieee-bright focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-muted uppercase mb-1">Role</label>
                <select
                  value={newRole}
                  onChange={(e) => setNewRole(e.target.value as AdminRole)}
                  className="w-full px-4 py-2 rounded-xl bg-navy-dark border border-navy-border text-white text-xs focus:border-ieee-bright focus:outline-none"
                >
                  <option value="superadmin">Super Administrator</option>
                  <option value="editor">Content Editor</option>
                  <option value="viewer">Read-only Reviewer</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-muted uppercase mb-1">Initial Password</label>
                <input
                  type="password"
                  required
                  placeholder="••••••••••••"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  className="w-full px-4 py-2 rounded-xl bg-navy-dark border border-navy-border text-white text-xs focus:border-ieee-bright focus:outline-none"
                />
              </div>

              <div className="flex items-center justify-end space-x-3 pt-4 border-t border-navy-border">
                <button
                  type="button"
                  onClick={() => setIsAddUserOpen(false)}
                  className="px-4 py-2 rounded-xl bg-navy-dark text-slate-muted text-xs font-bold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-gradient-to-r from-ieee-blue to-ieee-bright text-white text-xs font-bold"
                >
                  Create Account
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
