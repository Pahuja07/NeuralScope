'use client';

import { useState } from 'react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  fallbackIcon?: string;
}

export function ResilientImage({
  src,
  alt,
  className = 'w-full h-full object-cover',
  fallbackTitle = 'NeuralScope Editorial Visual',
  fallbackIcon = 'neurology',
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError || !src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className="w-full h-full flex flex-col items-center justify-center gap-gutter-sm bg-gradient-to-br from-light-surface-container via-light-surface-container-high to-light-surface-variant p-gutter-lg text-center"
      >
        <div className="w-12 h-12 rounded bg-light-primary/10 border border-light-outline-variant flex items-center justify-center text-light-primary">
          <span className="material-symbols-outlined text-headline-md" aria-hidden="true">
            {fallbackIcon}
          </span>
        </div>
        <span className="font-label text-label-md uppercase text-light-on-surface-variant max-w-xs text-balance">
          {fallbackTitle}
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
}
