import React from 'react';

interface SectionHeaderProps {
  badge?: string;
  title: string;
  highlightText?: string;
  subtitle?: string;
  centered?: boolean;
}

export const SectionHeader: React.FC<SectionHeaderProps> = ({
  badge,
  title,
  highlightText,
  subtitle,
  centered = true
}) => {
  return (
    <div className={`mb-12 ${centered ? 'text-center' : 'text-left'}`}>
      {badge && (
        <div className={`inline-flex items-center space-x-2 px-3.5 py-1 rounded-full bg-navy-secondary border border-ieee-bright/30 text-ieee-bright text-xs font-semibold tracking-wider uppercase mb-3 ${centered ? 'mx-auto' : ''}`}>
          <span className="w-2 h-2 rounded-full bg-ieee-bright animate-ping"></span>
          <span>{badge}</span>
        </div>
      )}
      
      <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold font-heading text-white tracking-tight">
        {title}{' '}
        {highlightText && (
          <span className="bg-gradient-to-r from-ieee-bright via-ieee-light to-white bg-clip-text text-transparent">
            {highlightText}
          </span>
        )}
      </h2>

      {subtitle && (
        <p className={`mt-4 text-slate-muted text-base md:text-lg max-w-3xl leading-relaxed ${centered ? 'mx-auto' : ''}`}>
          {subtitle}
        </p>
      )}

      {/* Subtle blue divider bar */}
      <div className={`mt-6 h-1 w-20 rounded-full bg-gradient-to-r from-ieee-blue via-ieee-bright to-transparent ${centered ? 'mx-auto' : ''}`}></div>
    </div>
  );
};
