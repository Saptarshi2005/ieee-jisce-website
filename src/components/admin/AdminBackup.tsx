import React, { useState } from 'react';
import {
  Download,
  Upload,
  RefreshCw,
  AlertTriangle,
  CheckCircle2,
  Database,
  FileJson,
  ShieldCheck,
  HardDrive
} from 'lucide-react';
import { useData } from '../../context/DataContext';

export const AdminBackup: React.FC = () => {
  const {
    events,
    announcements,
    team,
    gallery,
    siteConfig,
    inquiries,
    activityLogs,
    restoreFullDatabase,
    resetToDefaultSeed,
    backendConnected
  } = useData();

  const [restoreSuccess, setRestoreSuccess] = useState(false);
  const [resetConfirmOpen, setResetConfirmOpen] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const handleExportBackup = () => {
    const fullBackup = {
      version: '1.0.0',
      branch: 'IEEE Student Branch JIS College of Engineering (STB 98451)',
      exportedAt: new Date().toISOString(),
      siteConfig,
      events,
      announcements,
      team,
      gallery,
      inquiries,
      activityLogs
    };

    const dataStr = 'data:text/json;charset=utf-8,' + encodeURIComponent(JSON.stringify(fullBackup, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute('href', dataStr);
    downloadAnchor.setAttribute(
      'download',
      `IEEE_JISCE_Database_Backup_${new Date().toISOString().split('T')[0]}.json`
    );
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setErrorMessage('');
    const reader = new FileReader();
    reader.onload = async (event) => {
      try {
        const json = JSON.parse(event.target?.result as string);
        if (!json || typeof json !== 'object') {
          throw new Error('Invalid JSON format');
        }
        await restoreFullDatabase(json);
        setRestoreSuccess(true);
        setTimeout(() => setRestoreSuccess(false), 4000);
      } catch (err: any) {
        setErrorMessage('Failed to restore backup: ' + err.message);
      }
    };
    reader.readAsText(file);
  };

  const handleResetToSeed = () => {
    resetToDefaultSeed();
    setResetConfirmOpen(false);
    setRestoreSuccess(true);
    setTimeout(() => setRestoreSuccess(false), 4000);
  };

  return (
    <div className="space-y-8 animate-fade-in max-w-4xl">
      {/* Header */}
      <div className="pb-4 border-b border-navy-border/60">
        <h2 className="text-xl sm:text-2xl font-bold font-heading text-white">Database Backup & Recovery</h2>
        <p className="text-xs text-slate-muted mt-0.5">
          Export full site backups, restore from archived JSON snapshots, or reset to verified institutional defaults.
        </p>
      </div>

      {restoreSuccess && (
        <div className="p-4 rounded-xl bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 flex items-center space-x-3 text-xs animate-fade-in font-bold">
          <CheckCircle2 className="w-5 h-5 flex-shrink-0" />
          <span>Operation completed successfully! Database state has been updated.</span>
        </div>
      )}

      {errorMessage && (
        <div className="p-4 rounded-xl bg-rose-500/20 border border-rose-500/40 text-rose-300 flex items-center space-x-3 text-xs animate-fade-in">
          <AlertTriangle className="w-5 h-5 flex-shrink-0" />
          <span>{errorMessage}</span>
        </div>
      )}

      {/* Database State Summary */}
      <div className="p-6 rounded-2xl bg-navy-secondary/80 border border-ieee-bright/20 shadow-xl space-y-4">
        <h3 className="text-sm font-bold text-white uppercase tracking-wider flex items-center space-x-2">
          <Database className="w-4 h-4 text-ieee-bright" />
          <span>Current Database Census</span>
        </h3>

        <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 text-xs">
          <div className="p-3 rounded-xl bg-navy-dark border border-navy-border text-center">
            <span className="text-2xl font-black text-white">{events.length}</span>
            <p className="text-[10px] text-slate-muted uppercase font-bold mt-1">Events</p>
          </div>

          <div className="p-3 rounded-xl bg-navy-dark border border-navy-border text-center">
            <span className="text-2xl font-black text-white">{announcements.length}</span>
            <p className="text-[10px] text-slate-muted uppercase font-bold mt-1">Notices</p>
          </div>

          <div className="p-3 rounded-xl bg-navy-dark border border-navy-border text-center">
            <span className="text-2xl font-black text-white">{team.length}</span>
            <p className="text-[10px] text-slate-muted uppercase font-bold mt-1">Officers</p>
          </div>

          <div className="p-3 rounded-xl bg-navy-dark border border-navy-border text-center">
            <span className="text-2xl font-black text-white">{gallery.length}</span>
            <p className="text-[10px] text-slate-muted uppercase font-bold mt-1">Gallery</p>
          </div>

          <div className="p-3 rounded-xl bg-navy-dark border border-navy-border text-center">
            <span className="text-2xl font-black text-white">{inquiries.length}</span>
            <p className="text-[10px] text-slate-muted uppercase font-bold mt-1">Inquiries</p>
          </div>
        </div>
      </div>

      {/* Backup and Restore Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Export Backup Card */}
        <div className="p-6 rounded-2xl bg-navy-secondary/80 border border-ieee-bright/20 shadow-xl space-y-4 flex flex-col justify-between">
          <div className="space-y-2">
            <div className="w-10 h-10 rounded-xl bg-ieee-blue/20 text-ieee-bright flex items-center justify-center">
              <Download className="w-5 h-5" />
            </div>
            <h4 className="text-base font-bold text-white font-heading">Export Database Snapshot</h4>
            <p className="text-xs text-slate-muted leading-relaxed">
              Download the entire website content database (events, circulars, officers, media links, and settings) as a portable JSON backup file.
            </p>
          </div>

          <button
            onClick={handleExportBackup}
            className="w-full py-3 rounded-xl bg-gradient-to-r from-ieee-blue to-ieee-bright text-white text-xs font-bold uppercase tracking-wider hover:shadow-lg hover:shadow-ieee-bright/20 transition-all flex items-center justify-center space-x-2"
          >
            <Download className="w-4 h-4" />
            <span>Download Backup (.json)</span>
          </button>
        </div>

        {/* Restore Backup Card */}
        <div className="p-6 rounded-2xl bg-navy-secondary/80 border border-ieee-bright/20 shadow-xl space-y-4 flex flex-col justify-between">
          <div className="space-y-2">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center">
              <Upload className="w-5 h-5" />
            </div>
            <h4 className="text-base font-bold text-white font-heading">Restore from Backup File</h4>
            <p className="text-xs text-slate-muted leading-relaxed">
              Upload a previously exported IEEE JISCE JSON backup to instantly restore all website content records across all sections.
            </p>
          </div>

          <label className="w-full py-3 rounded-xl bg-navy-dark border border-ieee-bright/40 hover:border-ieee-bright text-white text-xs font-bold uppercase tracking-wider transition-all flex items-center justify-center space-x-2 cursor-pointer">
            <FileJson className="w-4 h-4 text-ieee-bright" />
            <span>Select Backup File to Restore</span>
            <input type="file" accept=".json" onChange={handleFileUpload} className="hidden" />
          </label>
        </div>

      </div>

      {/* Factory Reset Danger Zone */}
      <div className="p-6 rounded-2xl bg-navy-secondary/60 border border-rose-500/30 shadow-xl space-y-4">
        <h4 className="text-sm font-bold text-rose-300 uppercase tracking-wider flex items-center space-x-2">
          <AlertTriangle className="w-4 h-4 text-rose-400" />
          <span>Reset to Verified Factory Baseline</span>
        </h4>
        <p className="text-xs text-slate-muted leading-relaxed">
          Need to revert all changes? This will restore the official baseline IEEE Student Branch JISCE records (STB 98451 verified committee, flagship events, and institutional settings).
        </p>

        <button
          onClick={() => setResetConfirmOpen(true)}
          className="px-5 py-2.5 rounded-xl bg-rose-500/20 text-rose-300 border border-rose-500/40 hover:bg-rose-500/30 text-xs font-bold transition-all flex items-center space-x-2"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          <span>Reset to Factory Defaults</span>
        </button>
      </div>

      {/* Confirmation Modal */}
      {resetConfirmOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-navy-dark/95 backdrop-blur-md">
          <div className="w-full max-w-sm rounded-2xl bg-navy-secondary border border-rose-500/40 p-6 text-center shadow-2xl space-y-4">
            <div className="w-12 h-12 rounded-full bg-rose-500/20 text-rose-400 flex items-center justify-center mx-auto">
              <AlertTriangle className="w-6 h-6" />
            </div>
            <h3 className="text-base font-bold text-white">Reset to Factory Defaults?</h3>
            <p className="text-xs text-slate-muted">
              All custom events and announcements will be reverted to the initial verified IEEE JISCE baseline seed data.
            </p>
            <div className="flex items-center space-x-3 pt-2">
              <button
                onClick={() => setResetConfirmOpen(false)}
                className="flex-1 py-2.5 rounded-xl bg-navy-dark border border-navy-border text-xs font-bold text-slate-muted hover:text-white"
              >
                Cancel
              </button>
              <button
                onClick={handleResetToSeed}
                className="flex-1 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold"
              >
                Confirm Reset
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
