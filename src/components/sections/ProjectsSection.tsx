import React from 'react';
import { SectionHeader } from '../ui/SectionHeader';
import { Code, Github, ExternalLink, Trophy, Users, Terminal } from 'lucide-react';
import { projectsData } from '../../data/projects';

export const ProjectsSection: React.FC = () => {
  return (
    <section id="projects" className="py-20 md:py-28 relative bg-navy-secondary/30 border-y border-navy-border/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeader
          badge="HANDS-ON ENGINEERING"
          title="STUDENT"
          highlightText="INNOVATION & PROJECTS"
          subtitle="Showcasing cutting-edge student hardware and software builds, AI applications, IoT solutions, and research prototypes."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projectsData.map((project) => (
            <div
              key={project.id}
              className="rounded-2xl overflow-hidden bg-navy-secondary/90 border border-ieee-bright/20 backdrop-blur-md shadow-xl hover:border-ieee-bright hover:shadow-2xl hover:shadow-ieee-bright/10 transition-all duration-300 flex flex-col justify-between group transform hover:-translate-y-1.5"
            >
              <div>
                {/* Image */}
                <div className="relative h-60 overflow-hidden">
                  <img
                    src={project.imageUrl}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-secondary via-navy-secondary/40 to-transparent" />

                  {project.award && (
                    <div className="absolute top-4 left-4">
                      <span className="inline-flex items-center space-x-1 px-3 py-1 rounded-full bg-amber-500/90 text-navy-dark font-extrabold text-xs">
                        <Trophy className="w-3.5 h-3.5" />
                        <span>{project.award}</span>
                      </span>
                    </div>
                  )}

                  <div className="absolute bottom-4 left-6 right-6">
                    <span className="text-xs font-semibold text-ieee-bright uppercase tracking-wider">
                      IEEE Student Project • {project.year}
                    </span>
                    <h3 className="text-xl font-bold font-heading text-white leading-snug mt-1">
                      {project.title}
                    </h3>
                  </div>
                </div>

                {/* Description & Tech Tags */}
                <div className="p-6">
                  <p className="text-sm text-slate-muted leading-relaxed">
                    {project.fullDescription}
                  </p>

                  {/* Technology Badges */}
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {project.technologies.map((tech, idx) => (
                      <span
                        key={idx}
                        className="px-2.5 py-1 rounded-md bg-navy-dark text-ieee-light text-xs font-semibold border border-navy-border"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Team Members */}
                  <div className="mt-4 pt-4 border-t border-navy-border/60">
                    <p className="text-xs font-bold text-slate-offwhite uppercase tracking-wider mb-1 flex items-center gap-1">
                      <Users className="w-3.5 h-3.5 text-ieee-bright" />
                      <span>Project Developers:</span>
                    </p>
                    <p className="text-xs text-slate-muted">
                      {project.teamMembers.join(', ')}
                    </p>
                  </div>
                </div>
              </div>

              {/* Action Links */}
              <div className="p-6 pt-0 flex items-center space-x-4">
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center space-x-2 text-xs font-bold text-slate-muted hover:text-white transition-colors"
                  >
                    <Github className="w-4 h-4" />
                    <span>View Repository</span>
                  </a>
                )}

                {project.liveDemoUrl && (
                  <a
                    href={project.liveDemoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center space-x-2 text-xs font-bold text-ieee-bright hover:text-white transition-colors"
                  >
                    <ExternalLink className="w-4 h-4" />
                    <span>Live Demo Portal</span>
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
