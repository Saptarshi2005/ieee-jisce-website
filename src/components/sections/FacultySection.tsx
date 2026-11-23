import React from 'react';
import { SectionHeader } from '../ui/SectionHeader';
import { Linkedin, Mail, Quote, BookOpen, UserCheck } from 'lucide-react';
import { facultyMentors } from '../../data/team';

export const FacultySection: React.FC = () => {
  return (
    <section id="faculty" className="py-20 md:py-28 relative bg-navy-dark overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeader
          badge="ACADEMIC GUIDANCE"
          title="FACULTY ADVISORS &"
          highlightText="MENTORS"
          subtitle="Distinguished professors guiding the vision, research endeavors, and technical development of IEEE Student Branch JISCE."
        />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {facultyMentors.map((faculty) => (
            <div
              key={faculty.id}
              className="rounded-2xl p-6 bg-navy-secondary/80 border border-ieee-bright/20 backdrop-blur-md shadow-xl hover:border-ieee-bright hover:shadow-2xl hover:shadow-ieee-bright/10 transition-all duration-300 flex flex-col justify-between group transform hover:-translate-y-1.5"
            >
              <div>
                {/* Photo & Role */}
                <div className="flex items-center space-x-4 mb-6">
                  <img
                    src={faculty.photoUrl}
                    alt={faculty.name}
                    className="w-20 h-20 rounded-2xl object-cover border-2 border-ieee-bright/40 shadow-lg group-hover:border-ieee-bright transition-all"
                  />
                  <div>
                    <span className="text-[11px] font-extrabold uppercase px-2.5 py-0.5 rounded bg-ieee-blue/30 text-ieee-bright border border-ieee-bright/30">
                      {faculty.ieeeRole}
                    </span>
                    <h3 className="text-lg font-bold font-heading text-white mt-1">
                      {faculty.name}
                    </h3>
                    <p className="text-xs text-slate-muted">{faculty.designation}</p>
                    <p className="text-[11px] text-slate-400">{faculty.department}</p>
                  </div>
                </div>

                {/* Message quote */}
                <div className="p-4 rounded-xl bg-navy-dark/70 border border-navy-border relative my-4">
                  <Quote className="w-5 h-5 text-ieee-bright/40 absolute top-2 right-2" />
                  <p className="text-xs text-slate-offwhite italic leading-relaxed">
                    "{faculty.message}"
                  </p>
                </div>

                {/* Research Focus tags */}
                {faculty.researchFocus && (
                  <div className="mt-4">
                    <p className="text-[11px] font-bold text-slate-muted uppercase tracking-wider mb-2">
                      Research & Specialization:
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {faculty.researchFocus.map((rf, idx) => (
                        <span key={idx} className="px-2 py-0.5 rounded bg-navy-dark text-ieee-light text-[11px] border border-navy-border">
                          {rf}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Social / Email Links */}
              <div className="mt-6 pt-4 border-t border-navy-border/60 flex items-center justify-between">
                {faculty.email && (
                  <a
                    href={`mailto:${faculty.email}`}
                    className="inline-flex items-center space-x-1.5 text-xs text-slate-muted hover:text-ieee-bright transition-colors"
                  >
                    <Mail className="w-3.5 h-3.5" />
                    <span>{faculty.email}</span>
                  </a>
                )}

                {faculty.linkedinUrl && (
                  <a
                    href={faculty.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 rounded-lg bg-navy-dark text-slate-muted hover:text-ieee-bright hover:bg-navy-secondary transition-all"
                    aria-label={`${faculty.name} LinkedIn Profile`}
                  >
                    <Linkedin className="w-4 h-4" />
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
