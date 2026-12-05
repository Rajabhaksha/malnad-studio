import { useState } from 'react';

interface SiteImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackIcon?: string;
  fallbackLabel?: string;
}

export function SiteImage({
  src,
  alt,
  className = '',
  fallbackIcon = 'architecture',
  fallbackLabel = 'Architectural photograph',
}: SiteImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`${className} flex flex-col items-center justify-center gap-3 bg-light-surface-container-low text-light-on-surface-variant px-6 py-10 text-center`}
      >
        <span className="w-12 h-12 rounded-full bg-light-secondary-container text-light-on-secondary-container flex items-center justify-center">
          <span className="material-symbols-outlined text-headline-md" aria-hidden="true">
            {fallbackIcon}
          </span>
        </span>
        <span className="font-label text-label-md text-light-on-surface">{fallbackLabel}</span>
        <span className="font-body text-body-sm text-light-on-surface-variant max-w-md">{alt}</span>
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
