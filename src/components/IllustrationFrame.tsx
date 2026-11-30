import { useState } from 'react';

interface IllustrationFrameProps {
  src: string;
  alt: string;
  fallbackLabel: string;
  className?: string;
}

export function IllustrationFrame({
  src,
  alt,
  fallbackLabel,
  className = '',
}: IllustrationFrameProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#FEF5D4] via-[#FFFBF2] to-[#FCE5E2] text-center p-6 ${className}`}
      >
        <svg
          width="56"
          height="56"
          viewBox="0 0 56 56"
          fill="none"
          aria-hidden="true"
          className="mb-3 text-[#E86B5E]"
        >
          <circle cx="28" cy="28" r="24" stroke="currentColor" strokeWidth="1.5" strokeDasharray="4 4" />
          <path
            d="M28 14C31.5 19 36 22 41 28C36 34 31.5 37 28 42C24.5 37 20 34 15 28C20 22 24.5 19 28 14Z"
            fill="#FCE79C"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <circle cx="28" cy="28" r="4" fill="currentColor" />
        </svg>
        <p className="font-display text-base font-semibold text-[#2C211D]">{fallbackLabel}</p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={`w-full h-full object-cover ${className}`}
    />
  );
}
