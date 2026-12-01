import React from 'react';

const BRAND_NAME = 'Growing Minds Academy';

/**
 * Splits any string containing "Growing Minds Academy" and renders every
 * occurrence of the school name in Old English typography while preserving
 * surrounding prose styling.
 */
export function renderBrandText(text: string): React.ReactNode {
  if (!text.includes(BRAND_NAME)) {
    return text;
  }

  const parts = text.split(BRAND_NAME);
  return parts.map((part, idx) => (
    <React.Fragment key={idx}>
      {part}
      {idx < parts.length - 1 && (
        <span className="font-old-english normal-case tracking-[0.015em] text-[1.14em] leading-none">
          {BRAND_NAME}
        </span>
      )}
    </React.Fragment>
  ));
}

export const BrandWordmark: React.FC<{
  className?: string;
  children?: React.ReactNode;
}> = ({ className = '', children = BRAND_NAME }) => (
  <span
    className={`font-old-english normal-case tracking-[0.015em] ${className}`.trim()}
  >
    {children}
  </span>
);
