import { useState } from 'react';
import { Sprout } from 'lucide-react';

interface CropImageProps {
  src: string;
  alt: string;
  className?: string;
}

export function CropImage({ src, alt, className = '' }: CropImageProps) {
  const [failedSrc, setFailedSrc] = useState<string | null>(null);
  const hasError = failedSrc === src || !src;

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-light-surface-container-high text-light-secondary select-none ${className}`}
      >
        <Sprout className="w-6 h-6 opacity-70" aria-hidden="true" />
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailedSrc(src)}
      className={className}
    />
  );
}
