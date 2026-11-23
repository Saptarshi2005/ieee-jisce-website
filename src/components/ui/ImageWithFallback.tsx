import React, { useState } from 'react';
import { Image as ImageIcon } from 'lucide-react';

interface ImageWithFallbackProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  fallbackTitle?: string;
}

export const ImageWithFallback: React.FC<ImageWithFallbackProps> = ({
  src,
  alt = 'IEEE JISCE Asset',
  className = '',
  fallbackTitle,
  ...props
}) => {
  const [error, setError] = useState(false);

  if (error || !src) {
    return (
      <div className={`flex flex-col items-center justify-center p-4 bg-gradient-to-br from-navy-secondary via-navy-dark to-navy-card border border-ieee-bright/20 text-slate-muted font-sans text-center ${className}`}>
        <div className="p-3 rounded-full bg-ieee-blue/20 text-ieee-bright mb-2">
          <ImageIcon className="w-6 h-6" />
        </div>
        <span className="text-xs font-semibold text-slate-offwhite">{fallbackTitle || alt}</span>
        <span className="text-[10px] text-ieee-light mt-0.5">IEEE Student Branch JISCE</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      className={className}
      onError={() => setError(true)}
      {...props}
    />
  );
};
