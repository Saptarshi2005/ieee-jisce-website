import React from 'react';
import { SectionHeader } from '../ui/SectionHeader';
import { Globe2, Lightbulb, Rocket, Award } from 'lucide-react';
import { ImageWithFallback } from '../ui/ImageWithFallback';

export const AboutSection: React.FC = () => {
  const pillarPoints = [
    {
      title: 'Emerging Technologies & Innovation',
      desc: 'Hands-on exposure to AI/ML, Robotics, IoT, 5G/6G Networks, and Smart Energy Grids.',
      icon: Lightbulb
    },
    {
      title: 'Skill Development & Workshops',
      desc: 'Industry-led technical bootcamps, coding hackathons, and hardware prototyping labs.',
      icon: Rocket
    },
    {
      title: 'Research & IEEE Publications',
      desc: 'Mentorship for writing peer-reviewed papers for IEEE conferences and journal publishing.',
      icon: Award
    },
    {
      title: 'Global IEEE Professional Network',
      desc: 'Direct connection with IEEE Region 10 (Asia-Pacific), global chapters, and industry pioneers.',
      icon: Globe2
    }
  ];

  return (
    <section id="about" className="py-20 md:py-28 relative bg-navy-dark overflow-hidden">
      {/* Subtle background glow */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-ieee-blue/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeader
          badge="KNOW OUR BRANCH"
          title="ABOUT IEEE"
          highlightText="JISCE"
          subtitle="Empowering engineering minds through innovation, technical skill acquisition, research, and global professional networking."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Text Column */}
          <div className="lg:col-span-7 space-y-6">
            <div className="p-8 rounded-2xl bg-navy-secondary/80 border border-ieee-bright/20 backdrop-blur-md shadow-xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-ieee-bright/5 rounded-bl-full pointer-events-none" />
              
              <h3 className="text-2xl md:text-3xl font-bold font-heading text-white mb-4">
                Fostering Technological Excellence & Leadership
              </h3>

              <p className="text-slate-muted text-base leading-relaxed mb-4">
                Established with the vision of bridging academic fundamentals with real-world engineering solutions, the <strong className="text-white">IEEE Student Branch at JIS College of Engineering (Kalyani)</strong> stands as one of the most active student communities in the IEEE Kolkata Section (Region 10).
              </p>

              <p className="text-slate-muted text-base leading-relaxed mb-6">
                Our student branch offers an inclusive, collaborative platform where aspiring engineers cultivate practical expertise, participate in high-stakes hackathons, author technical research papers, and develop leadership qualities under the mentorship of esteemed faculty advisors.
              </p>

              {/* Grid of Pillar Feature Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-navy-border/60">
                {pillarPoints.map((point, idx) => {
                  const Icon = point.icon;
                  return (
                    <div key={idx} className="flex items-start space-x-3 p-3 rounded-xl bg-navy-dark/60 border border-navy-border/50">
                      <div className="p-2 rounded-lg bg-ieee-blue/20 text-ieee-bright flex-shrink-0 mt-0.5">
                        <Icon className="w-5 h-5" />
                      </div>
                      <div>
                        <h4 className="text-sm font-bold text-white mb-1">{point.title}</h4>
                        <p className="text-xs text-slate-muted leading-normal">{point.desc}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Visual Image Card */}
          <div className="lg:col-span-5">
            <div className="relative rounded-2xl overflow-hidden border border-ieee-bright/30 shadow-2xl group">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1000&q=80"
                alt="IEEE JISCE Student Branch Activity"
                className="w-full h-[450px] object-cover object-center group-hover:scale-105 transition-transform duration-700"
                fallbackTitle="IEEE JISCE Student Activities"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy-dark via-navy-dark/40 to-transparent" />

              {/* Overlay card */}
              <div className="absolute bottom-6 left-6 right-6 p-6 rounded-xl bg-navy-secondary/90 border border-ieee-bright/30 backdrop-blur-md">
                <div className="flex items-center space-x-3 mb-2">
                  <span className="w-3 h-3 rounded-full bg-ieee-bright animate-ping"></span>
                  <span className="text-xs font-bold text-ieee-bright uppercase tracking-wider">
                    JIS College of Engineering
                  </span>
                </div>
                <p className="text-sm text-white font-semibold">
                  Autonomous Institution • NAAC 'A' Accredited • Kalyani, WB
                </p>
                <p className="text-xs text-slate-muted mt-1">
                  IEEE SB Code: STB 98451 • Region 10 Kolkata Section
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
