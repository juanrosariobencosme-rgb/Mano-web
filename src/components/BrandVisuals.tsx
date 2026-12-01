import React, { useState } from 'react';
import { Sprout } from 'lucide-react';

export function ManoAManoMark({
  className = 'w-9 h-9',
  inverted = false,
}: {
  className?: string;
  inverted?: boolean;
}) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect
        width="40"
        height="40"
        rx="10"
        fill={inverted ? '#FAF8F5' : '#1B4332'}
      />
      {/* Leaf sprout */}
      <path
        d="M20 9C20 9 14 11.5 14 17C14 19.8 16.5 22 20 22C23.5 22 26 19.8 26 17C26 11.5 20 9 20 9Z"
        fill={inverted ? '#2D6A4F' : '#D8F3DC'}
      />
      <path
        d="M20 12V22"
        stroke={inverted ? '#FAF8F5' : '#1B4332'}
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      {/* Interlocking hands / cradle */}
      <path
        d="M10.5 23.5C12.8 21.8 15.8 22.4 18.2 24.4L20 26L21.8 24.4C24.2 22.4 27.2 21.8 29.5 23.5C30.8 24.5 31 26.3 29.8 27.5L23.2 31.6C21.2 32.8 18.8 32.8 16.8 31.6L10.2 27.5C9 26.3 9.2 24.5 10.5 23.5Z"
        fill="#E07A5F"
      />
    </svg>
  );
}

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
}

export function SafeImage({
  src,
  alt,
  className = '',
  fallbackTitle = 'Campo dominicano',
}: SafeImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#D8F3DC] via-[#FAF8F5] to-[#D8F3DC]/60 text-[#1B4332] p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <Sprout className="w-10 h-10 text-[#2D6A4F] mb-3" strokeWidth={1.75} />
        <p className="text-sm font-semibold">{fallbackTitle}</p>
        <p className="text-xs text-[#343A40]/75 mt-1 max-w-xs">{alt}</p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      loading="lazy"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}

export function GooglePlayIcon({ className = 'w-6 h-6' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path
        fill="#4285F4"
        d="M3.609 1.814L13.792 12 3.61 22.186a1.83 1.83 0 0 1-.61-1.368V3.182c0-.528.226-1.015.609-1.368z"
      />
      <path
        fill="#34A853"
        d="M17.209 8.583L13.792 12l3.417 3.417 3.861-2.192c.78-.443.78-1.564 0-2.007l-3.861-2.635z"
      />
      <path
        fill="#FBBC05"
        d="M3.609 22.186L13.792 12l3.417 3.417-12.14 6.893c-.51.29-1.094.212-1.46-.124z"
      />
      <path
        fill="#EA4335"
        d="M17.209 8.583L5.069 1.69c-.51-.29-1.094-.212-1.46.124L13.792 12l3.417-3.417z"
      />
    </svg>
  );
}

export function AppStoreIcon({ className = 'w-6 h-6' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.96 6.32c.64-.78 1.08-1.86.96-2.94-.93.04-2.06.62-2.72 1.4-.58.68-1.1 1.79-.96 2.84 1.04.08 2.08-.52 2.72-1.3z" />
    </svg>
  );
}

export function QrCodePlaceholder({ className = 'w-32 h-32' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="Espacio reservado para código QR de descarga"
    >
      <rect width="120" height="120" rx="12" fill="#FAF8F5" />
      {/* Top-left finder */}
      <rect x="14" y="14" width="28" height="28" rx="4" stroke="#1B4332" strokeWidth="4" />
      <rect x="23" y="23" width="10" height="10" rx="2" fill="#1B4332" />
      {/* Top-right finder */}
      <rect x="78" y="14" width="28" height="28" rx="4" stroke="#1B4332" strokeWidth="4" />
      <rect x="87" y="23" width="10" height="10" rx="2" fill="#1B4332" />
      {/* Bottom-left finder */}
      <rect x="14" y="78" width="28" height="28" rx="4" stroke="#1B4332" strokeWidth="4" />
      <rect x="23" y="87" width="10" height="10" rx="2" fill="#1B4332" />
      {/* Subtle center brand leaf motif */}
      <rect x="49" y="49" width="22" height="22" rx="6" fill="#D8F3DC" />
      <path
        d="M60 53.5C60 53.5 55.5 55.5 55.5 59.5C55.5 61.8 57.5 63.5 60 63.5C62.5 63.5 64.5 61.8 64.5 59.5C64.5 55.5 60 53.5 60 53.5Z"
        fill="#1B4332"
      />
      <circle cx="60" cy="66" r="2" fill="#E07A5F" />
      {/* Geometric matrix modules */}
      <rect x="52" y="14" width="6" height="6" rx="1.5" fill="#2D6A4F" opacity="0.45" />
      <rect x="62" y="14" width="6" height="6" rx="1.5" fill="#2D6A4F" opacity="0.85" />
      <rect x="52" y="24" width="6" height="6" rx="1.5" fill="#2D6A4F" opacity="0.85" />
      <rect x="62" y="32" width="6" height="6" rx="1.5" fill="#2D6A4F" opacity="0.45" />
      <rect x="14" y="52" width="6" height="6" rx="1.5" fill="#2D6A4F" opacity="0.7" />
      <rect x="24" y="58" width="6" height="6" rx="1.5" fill="#2D6A4F" opacity="0.45" />
      <rect x="34" y="52" width="6" height="6" rx="1.5" fill="#2D6A4F" opacity="0.85" />
      <rect x="82" y="52" width="6" height="6" rx="1.5" fill="#2D6A4F" opacity="0.85" />
      <rect x="94" y="56" width="6" height="6" rx="1.5" fill="#2D6A4F" opacity="0.5" />
      <rect x="80" y="68" width="6" height="6" rx="1.5" fill="#2D6A4F" opacity="0.65" />
      <rect x="92" y="78" width="6" height="6" rx="1.5" fill="#2D6A4F" opacity="0.85" />
      <rect x="78" y="88" width="6" height="6" rx="1.5" fill="#2D6A4F" opacity="0.5" />
      <rect x="98" y="96" width="8" height="8" rx="2" fill="#E07A5F" opacity="0.8" />
      <rect x="52" y="80" width="6" height="6" rx="1.5" fill="#2D6A4F" opacity="0.7" />
      <rect x="62" y="92" width="6" height="6" rx="1.5" fill="#2D6A4F" opacity="0.85" />
    </svg>
  );
}

export function BotanicalContour({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 360 220"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M12 190C80 140 148 168 214 114C268 70 308 82 350 32"
        stroke="#2D6A4F"
        strokeWidth="1.25"
        strokeDasharray="4 6"
      />
      <path
        d="M36 208C104 164 166 190 232 138C284 96 320 106 356 64"
        stroke="#1B4332"
        strokeWidth="1"
      />
      <path
        d="M276 46C276 46 264 56 264 68C264 74 269 78 276 78C283 78 288 74 288 68C288 56 276 46 276 46Z"
        stroke="#2D6A4F"
        strokeWidth="1.25"
      />
    </svg>
  );
}
