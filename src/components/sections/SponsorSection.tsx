import React from 'react';
import { SectionHeader } from '../ui/SectionHeader';
import { Building2, CheckCircle2, ShieldCheck, Sparkles, Handshake, ArrowRight } from 'lucide-react';
import { sponsorBenefits, sponsorTiers } from '../../data/sponsors';

interface SponsorSectionProps {
  onOpenSponsorModal: (tierName?: string) => void;
}

export const SponsorSection: React.FC<SponsorSectionProps> = ({ onOpenSponsorModal }) => {
  return (
    <section id="sponsor" className="py-20 md:py-28 relative bg-navy-secondary/40 border-y border-navy-border/60 overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-ieee-blue/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeader
          badge="INDUSTRY COLLABORATION"
          title="PARTNER WITH"
          highlightText="IEEE JISCE"
          subtitle="Empower the next generation of engineers, gain brand prominence, and recruit top technological talent from JIS College of Engineering."
        />

        {/* Benefits Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {sponsorBenefits.map((benefit, idx) => (
            <div
              key={idx}
              className="p-6 rounded-2xl bg-navy-secondary/90 border border-ieee-bright/20 backdrop-blur-md shadow-xl hover:border-ieee-bright/50 transition-all"
            >
              <div className="w-10 h-10 rounded-xl bg-ieee-blue/20 text-ieee-bright flex items-center justify-center mb-4">
                <Handshake className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold font-heading text-white mb-2">{benefit.title}</h3>
              <p className="text-xs text-slate-muted leading-relaxed">{benefit.description}</p>
            </div>
          ))}
        </div>

        {/* Sponsorship Tiers Heading */}
        <div className="text-center mb-10">
          <h3 className="text-2xl font-bold font-heading text-white">Sponsorship Packages & Packages</h3>
          <p className="text-sm text-slate-muted mt-1">Structured partnership packages tailored for enterprise sponsors & tech startups.</p>
        </div>

        {/* Tiers Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {sponsorTiers.map((tier) => (
            <div
              key={tier.id}
              className="rounded-3xl p-8 bg-navy-secondary/90 border border-ieee-bright/30 backdrop-blur-md shadow-2xl hover:border-ieee-bright hover:shadow-ieee-bright/20 transition-all flex flex-col justify-between group transform hover:-translate-y-2 relative"
            >
              <div>
                {/* Header Badge */}
                <div className="flex items-center justify-between mb-4">
                  <span className={`px-3 py-1 rounded-full text-xs font-extrabold text-navy-dark uppercase tracking-wider bg-gradient-to-r ${tier.badgeColor}`}>
                    {tier.tierName}
                  </span>
                  <Sparkles className="w-5 h-5 text-ieee-bright" />
                </div>

                <p className="text-xs text-slate-muted italic mb-6">
                  Ideal for: {tier.idealFor}
                </p>

                {/* Benefits List */}
                <ul className="space-y-3 mb-8">
                  {tier.benefits.map((b, idx) => (
                    <li key={idx} className="flex items-start space-x-2.5 text-xs text-slate-offwhite">
                      <CheckCircle2 className="w-4 h-4 text-ieee-bright mt-0.5 flex-shrink-0" />
                      <span className="leading-snug">{b}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <button
                  onClick={() => onOpenSponsorModal(tier.tierName)}
                  className="w-full py-3.5 rounded-xl bg-gradient-to-r from-ieee-blue to-ieee-bright text-white font-extrabold text-xs uppercase tracking-wider hover:shadow-lg hover:shadow-ieee-bright/20 transition-all flex items-center justify-center space-x-2"
                >
                  <span>BECOME A SPONSOR</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
