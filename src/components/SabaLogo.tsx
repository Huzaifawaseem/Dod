import React from 'react';

interface SabaLogoProps {
  className?: string;
  variant?: 'light' | 'dark';
  size?: 'sm' | 'md' | 'lg';
  showText?: boolean;
}

export const SabaLogo: React.FC<SabaLogoProps> = ({
  className = '',
  variant = 'light',
  size = 'md',
  showText = true,
}) => {
  const isLight = variant === 'light';
  const strokeColor = isLight ? '#ffffff' : '#1c382f';
  const textColor = isLight ? '#ffffff' : '#1c382f';
  const subtextColor = isLight ? 'rgba(255, 255, 255, 0.8)' : '#4a6b5d';

  const iconSizes = {
    sm: 'w-8 h-8',
    md: 'w-10 h-10',
    lg: 'w-14 h-14',
  };

  const textSizes = {
    sm: 'text-sm tracking-wider',
    md: 'text-base tracking-widest',
    lg: 'text-xl tracking-widest',
  };

  return (
    <div className={`flex items-center gap-3 select-none ${className}`}>
      {/* Graceful spa / yoga massage silhouette icon */}
      <svg
        viewBox="0 0 100 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`${iconSizes[size]} shrink-0 transition-transform duration-300 hover:scale-105`}
        aria-hidden="true"
      >
        {/* Soft aura circle */}
        <circle
          cx="50"
          cy="50"
          r="46"
          stroke={strokeColor}
          strokeWidth="1.2"
          strokeDasharray="2 3"
          opacity="0.3"
        />

        {/* Head and elegant swept hair */}
        <ellipse
          cx="48"
          cy="22"
          rx="6"
          ry="7.5"
          stroke={strokeColor}
          strokeWidth="2"
          fill="none"
        />
        <path
          d="M44 23C42 16 52 14 55 18C57 21 54 26 49 26"
          stroke={strokeColor}
          strokeWidth="2"
          strokeLinecap="round"
        />
        {/* Swept bun/hair accent */}
        <path
          d="M54 18C57 15 62 17 60 21C59 23 56 24 53 23"
          stroke={strokeColor}
          strokeWidth="1.8"
          strokeLinecap="round"
        />

        {/* Graceful arched back and torso */}
        <path
          d="M48 29.5C48 35 44 42 41 50C38 58 39 68 47 72C52 74 61 73 66 69C70 65 72 59 70 54"
          stroke={strokeColor}
          strokeWidth="2"
          strokeLinecap="round"
        />

        {/* Contoured chest & arm gently raised */}
        <path
          d="M51 32C56 36 60 41 62 47C64 52 61 58 56 61"
          stroke={strokeColor}
          strokeWidth="1.8"
          strokeLinecap="round"
        />

        {/* Gentle crossed leg / lotus meditation base */}
        <path
          d="M32 77C38 72 45 72 53 74C61 76 69 75 75 72"
          stroke={strokeColor}
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path
          d="M26 80C34 76 43 78 52 80C62 82 72 80 80 76"
          stroke={strokeColor}
          strokeWidth="2"
          strokeLinecap="round"
        />

        {/* Botanical leaf touch */}
        <path
          d="M72 40C76 36 82 37 84 41C85 45 80 49 76 47C74 46 72 43 72 40Z"
          stroke={strokeColor}
          strokeWidth="1.4"
          strokeLinejoin="round"
          opacity="0.75"
        />
      </svg>

      {showText && (
        <div className="flex flex-col text-left">
          <span
            className={`font-display font-semibold uppercase leading-tight ${textSizes[size]}`}
            style={{ color: textColor }}
          >
            Saba Massage
          </span>
          <span
            className="text-[10px] font-sans font-medium uppercase tracking-[0.25em]"
            style={{ color: subtextColor }}
          >
            Karachi
          </span>
        </div>
      )}
    </div>
  );
};
