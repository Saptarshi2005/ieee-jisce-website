import React, { useState } from 'react';
import { SectionHeader } from '../ui/SectionHeader';
import { Linkedin, Mail, Github, Calendar, Award } from 'lucide-react';
import { teamMembers as defaultMembers } from '../../data/team';
import { TeamMember, TeamRoleGroup } from '../../types';

interface TeamSectionProps {
  members?: TeamMember[];
}

export const TeamSection: React.FC<TeamSectionProps> = ({ members = defaultMembers }) => {
  const [selectedYear, setSelectedYear] = useState<string>('2025-2026');
  const [selectedGroup, setSelectedGroup] = useState<string>('ALL');

  // Discover all academic years available
  const availableYears = Array.from(
    new Set(members.map((m) => m.academicYear || '2025-2026'))
  ).sort().reverse();

  const groups: string[] = ['ALL', 'Student Leadership', 'Executive Committee', 'Core Team'];

  const filteredMembers = members.filter((tm) => {
    const memberYear = tm.academicYear || '2025-2026';
    const matchesYear = memberYear === selectedYear;
    const matchesGroup = selectedGroup === 'ALL' || tm.roleGroup === selectedGroup;
    return matchesYear && matchesGroup;
  });

  return (
    <section id="team" className="py-20 md:py-28 relative bg-navy-dark overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeader
          badge="STUDENT LEADERSHIP & GOVERNANCE"
          title="EXECUTIVE"
          highlightText="COMMITTEE"
          subtitle="The dedicated executive officers, chapter leads, and student coordinators driving IEEE Student Branch JISCE."
        />

        {/* Academic Year Selection Bar */}
        <div className="flex justify-center mb-6">
          <div className="p-1 rounded-2xl bg-navy-secondary border border-navy-border flex flex-wrap gap-1 shadow-lg">
            {availableYears.map((yr) => (
              <button
                key={yr}
                onClick={() => setSelectedYear(yr)}
                className={`px-5 py-2 rounded-xl text-xs font-bold tracking-wider transition-all flex items-center space-x-2 ${
                  selectedYear === yr
                    ? 'bg-gradient-to-r from-ieee-blue to-ieee-bright text-white shadow-md'
                    : 'text-slate-muted hover:text-white'
                }`}
              >
                <Calendar className="w-3.5 h-3.5" />
                <span>TENURE {yr}</span>
                {yr === '2025-2026' && (
                  <span className="px-1.5 py-0.2 rounded bg-emerald-500/30 text-emerald-300 text-[10px] uppercase font-black">
                    Current
                  </span>
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Role Group Filter Buttons */}
        <div className="flex items-center justify-center flex-wrap gap-2.5 mb-12">
          {groups.map((grp) => (
            <button
              key={grp}
              onClick={() => setSelectedGroup(grp)}
              className={`px-4 py-2 rounded-xl text-xs font-bold tracking-wider transition-all border ${
                selectedGroup === grp
                  ? 'bg-ieee-blue/40 text-ieee-bright border-ieee-bright shadow-lg shadow-ieee-bright/10'
                  : 'bg-navy-secondary text-slate-muted border-navy-border hover:text-white hover:border-slate-500'
              }`}
            >
              {grp}
            </button>
          ))}
        </div>

        {/* Team Grid */}
        {filteredMembers.length === 0 ? (
          <div className="text-center py-12 p-8 rounded-2xl bg-navy-secondary/40 border border-navy-border max-w-md mx-auto">
            <Award className="w-10 h-10 text-ieee-bright mx-auto mb-2 opacity-50" />
            <h4 className="text-base font-bold text-white">No Members Found</h4>
            <p className="text-xs text-slate-muted mt-1">
              No committee members listed under "{selectedGroup}" for academic year {selectedYear}.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredMembers.map((member) => (
              <div
                key={member.id}
                className="rounded-2xl overflow-hidden bg-navy-secondary/80 border border-ieee-bright/20 backdrop-blur-md shadow-xl hover:border-ieee-bright hover:shadow-2xl hover:shadow-ieee-bright/10 transition-all duration-300 flex flex-col justify-between group transform hover:-translate-y-1.5"
              >
                <div>
                  {/* Photo Container */}
                  <div className="relative h-64 overflow-hidden">
                    <img
                      src={member.photoUrl}
                      alt={member.name}
                      className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-navy-secondary via-navy-secondary/30 to-transparent" />

                    <div className="absolute top-3 left-3">
                      <span className="px-2.5 py-1 rounded-full bg-navy-dark/90 text-ieee-bright border border-ieee-bright/30 text-[10px] font-bold uppercase tracking-wider">
                        {member.roleGroup}
                      </span>
                    </div>

                    {member.academicYear && (
                      <div className="absolute top-3 right-3">
                        <span className="px-2 py-0.5 rounded-full bg-navy-dark/90 text-slate-300 text-[10px] font-mono">
                          {member.academicYear}
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Member Details */}
                  <div className="p-6">
                    <h3 className="text-lg font-bold font-heading text-white group-hover:text-ieee-bright transition-colors">
                      {member.name}
                    </h3>

                    <p className="text-xs font-bold text-ieee-light mt-0.5">
                      {member.role}
                    </p>

                    <p className="text-xs text-slate-muted mt-1">
                      {member.department}
                    </p>
                    
                    {member.yearOfStudy && (
                      <p className="text-[11px] text-slate-400">{member.yearOfStudy}</p>
                    )}

                    {member.bio && (
                      <p className="text-xs text-slate-muted mt-3 line-clamp-2 leading-relaxed">
                        {member.bio}
                      </p>
                    )}
                  </div>
                </div>

                {/* Social Links & Member ID */}
                <div className="p-6 pt-0 flex items-center justify-between border-t border-navy-border/50">
                  {member.ieeeMemberId ? (
                    <span className="text-[10px] text-slate-400 font-mono">
                      ID: {member.ieeeMemberId}
                    </span>
                  ) : (
                    <span className="text-[10px] text-slate-400">IEEE Member</span>
                  )}

                  <div className="flex items-center space-x-2">
                    {member.githubUrl && (
                      <a
                        href={member.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-1.5 rounded-lg bg-navy-dark text-slate-muted hover:text-white transition-colors"
                        aria-label={`${member.name} GitHub`}
                      >
                        <Github className="w-3.5 h-3.5" />
                      </a>
                    )}

                    {member.linkedinUrl && (
                      <a
                        href={member.linkedinUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-1.5 rounded-lg bg-navy-dark text-slate-muted hover:text-ieee-bright transition-colors"
                        aria-label={`${member.name} LinkedIn`}
                      >
                        <Linkedin className="w-3.5 h-3.5" />
                      </a>
                    )}

                    {member.email && (
                      <a
                        href={`mailto:${member.email}`}
                        className="p-1.5 rounded-lg bg-navy-dark text-slate-muted hover:text-ieee-bright transition-colors"
                        aria-label={`Email ${member.name}`}
                      >
                        <Mail className="w-3.5 h-3.5" />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};
