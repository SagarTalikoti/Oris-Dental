import React from 'react';

interface BrandMarkProps {
  className?: string;
  accentColor?: string;
  strokeColor?: string;
  variant?: 'default' | 'watermark';
}

export const BrandMark: React.FC<BrandMarkProps> = ({
  className = 'w-8 h-8',
  accentColor = '#E1FC69',
  strokeColor = '#FFFFFF',
  variant = 'default',
}) => {
  if (variant === 'watermark') {
    return (
      <svg
        viewBox="0 0 120 120"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={className}
        aria-hidden="true"
      >
        <circle cx="60" cy="60" r="49" stroke="currentColor" strokeWidth="3.5" strokeOpacity="0.45" />
        <path
          d="M38 28C26 28 20 38 21 53C22 66 29 77 33.5 92C36 100 43 102 47.5 93C52 83 55.5 77 60 77C64.5 77 68 83 72.5 93C77 102 84 100 86.5 92C91 77 98 66 99 53C100 38 94 28 82 28C73 28 66 32.5 60 32.5C54 32.5 47 28 38 28Z"
          stroke="currentColor"
          strokeWidth="4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M45 48C49.5 52.5 54.5 54.5 60 54.5C65.5 54.5 70.5 52.5 75 48"
          stroke="currentColor"
          strokeWidth="4"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Orbital "O" ring representing Oris Dental */}
      <circle cx="20" cy="20" r="17" stroke={strokeColor} strokeOpacity="0.28" strokeWidth="2.2" />
      <path
        d="M13.5 11.5C10 11.5 8.2 14.3 8.6 18.6C9 22.6 11 25.6 12.4 29.7C13 31.6 14.9 31.8 16 29.7C17.1 27.4 18.3 25.5 20 25.5C21.7 25.5 22.9 27.4 24 29.7C25.1 31.8 27 31.6 27.6 29.7C29 25.6 31 22.6 31.4 18.6C31.8 14.3 30 11.5 26.5 11.5C24 11.5 22.1 12.7 20 12.7C17.9 12.7 16 11.5 13.5 11.5Z"
        fill={strokeColor}
      />
      <path
        d="M15.2 18.2C16.6 19.6 18.2 20.2 20 20.2C21.8 20.2 23.4 19.6 24.8 18.2"
        stroke={accentColor}
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <circle cx="31" cy="9" r="2.8" fill={accentColor} />
    </svg>
  );
};
