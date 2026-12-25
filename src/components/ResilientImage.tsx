import React, { useState } from 'react';
import { Stethoscope } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
}

export const ResilientImage: React.FC<ResilientImageProps> = ({
  src,
  alt,
  className = '',
  fallbackLabel,
}) => {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#E0F2FE] via-slate-50 to-[#D1FAE5] text-[#0F2942] p-6 text-center ${className}`}
      >
        <div className="w-12 h-12 rounded-xl bg-white/90 border border-slate-200 flex items-center justify-center mb-3 text-[#0284C7]">
          <Stethoscope className="w-6 h-6" />
        </div>
        <span className="text-sm font-medium text-[#0F2942] max-w-[220px]">
          {fallbackLabel || alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
};
