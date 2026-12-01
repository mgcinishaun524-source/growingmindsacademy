import React from 'react';

interface CrestMarkProps {
  className?: string;
  variant?: 'navy' | 'light';
}

/**
 * Official Growing Minds Academy crest.
 *
 * Rendered from the academy's real brand logo
 * (`src/assets/images/brand_logo.png`) instead of the earlier line-art
 * placeholder. The `variant` prop is kept so existing call sites continue to
 * work unchanged; the raster crest carries its own colouring and therefore
 * needs no per-variant stroke switching.
 */
export const CrestMark: React.FC<CrestMarkProps> = ({
  className = 'w-8 h-8',
  variant = 'navy',
}) => {
  return (
    <img
      src="/src/assets/images/brand_logo.png"
      alt=""
      width={256}
      height={256}
      decoding="async"
      draggable={false}
      aria-hidden="true"
      data-variant={variant}
      className={`${className} object-contain select-none`}
    />
  );
};
