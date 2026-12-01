import React from 'react';

interface CrestMarkProps {
  className?: string;
  variant?: 'navy' | 'light';
}

export const CrestMark: React.FC<CrestMarkProps> = ({
  className = 'w-8 h-8',
  variant = 'navy',
}) => {
  const strokePrimary = variant === 'navy' ? '#14264A' : '#FAFAF7';
  const strokeAccent = '#C9A45C';

  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect
        x="3"
        y="3"
        width="42"
        height="42"
        stroke={strokePrimary}
        strokeWidth="1.5"
      />
      <path
        d="M15 34V14H26C31.5228 14 35 17.5817 35 24C35 30.4183 31.5228 34 26 34H15Z"
        stroke={strokeAccent}
        strokeWidth="1.75"
      />
      <line
        x1="23"
        y1="24"
        x2="35"
        y2="24"
        stroke={strokePrimary}
        strokeWidth="1.75"
      />
      <line
        x1="15"
        y1="24"
        x2="19"
        y2="24"
        stroke={strokeAccent}
        strokeWidth="1.75"
      />
    </svg>
  );
};
