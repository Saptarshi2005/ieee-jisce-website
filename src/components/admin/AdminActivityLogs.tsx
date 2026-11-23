import React, { useState } from 'react';
import { FileText, Search, ShieldCheck, Clock, User, Filter } from 'lucide-react';
import { useData } from '../../context/DataContext';

export const AdminActivityLogs: React.FC = () => {
  const { activityLogs } = useData();
  const [searchQuery, setSearchQuery] = useState('');
  const [actionFilter, setActionFilter] = useState('ALL');

  const actionTypes = [
    'ALL',
    'CREATE_EVENT',
    'UPDATE_EVENT',
    'DELETE_EVENT',
    'CREATE_ANNOUNCEMENT',
    'UPDATE_ANNOUNCEMENT',
    'DELETE_ANNOUNCEMENT',
    'CREATE_TEAM_MEMBER',
    'UPDATE_TEAM_MEMBER',
    'ADMIN_LOGIN'
  ];

  const filteredLogs = activityLogs.filter((log) => {
    const matchesAction = actionFilter === 'ALL' || log.action === actionFilter;
    const matchesSearch =
      searchQuery.trim() === '' ||
      log.user.toLowerCase().includes(searchQuery.toLowerCase()) ||
      log.action.toLowerCase().includes(searchQuery.toLowerCase()) ||
      log.details.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesAction && matchesSearch;
  });

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-4 border-b border-navy-border/60">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold font-heading text-white">Administrative Activity Audit Logs</h2>
          <p className="text-xs text-slate-muted mt-0.5">
            Full compliance audit trail recording all administrative logins, event publications, circulars, and committee edits.
          </p>
        </div>

        <div className="relative w-full sm:w-64">
          <Search className="w-4 h-4 text-slate-muted absolute left-3.5 top-3" />
          <input
            type="text"
            placeholder="Search logs..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 rounded-xl bg-navy-dark border border-navy-border text-white text-xs placeholder:text-slate-500 focus:border-ieee-bright focus:outline-none"
          />
        </div>
      </div>

      {/* Action Filter Pills */}
      <div className="flex items-center flex-wrap gap-2">
        {actionTypes.map((act) => (
          <button
            key={act}
            onClick={() => setActionFilter(act)}
            className={`px-3 py-1 rounded-lg text-[11px] font-bold transition-all border ${
              actionFilter === act
                ? 'bg-ieee-blue/40 text-ieee-bright border-ieee-bright'
                : 'bg-navy-secondary text-slate-muted border-navy-border hover:text-white'
            }`}
          >
            {act}
          </button>
        ))}
      </div>

      {/* Log Entries Table */}
      {filteredLogs.length === 0 ? (
        <div className="text-center py-16 p-8 rounded-2xl bg-navy-secondary/40 border border-navy-border">
          <FileText className="w-10 h-10 text-ieee-bright mx-auto mb-2 opacity-50" />
          <p className="text-sm font-bold text-white">No logs found matching criteria.</p>
        </div>
      ) : (
        <div className="space-y-2.5">
          {filteredLogs.map((log) => (
            <div
              key={log.id}
              className="p-4 rounded-xl bg-navy-secondary/80 border border-navy-border/70 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs shadow-sm hover:border-ieee-bright/40 transition-colors"
            >
              <div className="space-y-1">
                <div className="flex items-center space-x-2">
                  <span className="font-extrabold text-white text-xs px-2 py-0.5 rounded bg-navy-dark border border-ieee-bright/30 text-ieee-bright">
                    {log.action}
                  </span>
                  <span className="text-slate-muted">
                    by <strong className="text-white">{log.user}</strong> ({log.role})
                  </span>
                  {log.ip && (
                    <span className="text-[10px] text-slate-500 font-mono">[{log.ip}]</span>
                  )}
                </div>
                <p className="text-slate-offwhite text-xs">{log.details}</p>
              </div>

              <div className="text-slate-400 text-[11px] whitespace-nowrap flex items-center space-x-1.5 self-end sm:self-center">
                <Clock className="w-3.5 h-3.5 text-ieee-bright" />
                <span>
                  {new Date(log.timestamp).toLocaleString([], {
                    month: 'short',
                    day: 'numeric',
                    year: 'numeric',
                    hour: '2-digit',
                    minute: '2-digit',
                    second: '2-digit'
                  })}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
