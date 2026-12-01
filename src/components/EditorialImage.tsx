import React, { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { CrestMark } from './CrestMark';

const KNOWN_IMAGE_DIMENSIONS: Record<string, { width: number; height: number }> = {
  '/src/assets/images/hero_campus_architecture_1796018905483.jpg': { width: 1376, height: 768 },
  '/src/assets/images/innovation_robotics_lab_1796018906687.jpg': { width: 1376, height: 768 },
  '/src/assets/images/academics_early_years_1796018905938.jpg': { width: 1200, height: 896 },
  '/src/assets/images/academics_primary_study_1796018906470.jpg': { width: 1200, height: 896 },
  '/src/assets/images/student_life_arts_music_1796018907422.jpg': { width: 1200, height: 896 },
  '/src/assets/images/student_life_athletics_1796018907774.jpg': { width: 1200, height: 896 },
};

export function resolveLocalWebpAndDimensions(
  src: string,
  explicitWebp?: string,
  explicitWidth?: number,
  explicitHeight?: number
) {
  const webpSrc =
    explicitWebp ||
    (/^\/src\/assets\/images\/.+\.jpg$/i.test(src)
      ? src.replace(/\.jpg$/i, '.webp')
      : undefined);
  const dims = KNOWN_IMAGE_DIMENSIONS[src];
  return {
    webpSrc,
    width: explicitWidth ?? dims?.width,
    height: explicitHeight ?? dims?.height,
  };
}

interface EditorialImageProps {
  src: string;
  webpSrc?: string;
  width?: number;
  height?: number;
  alt: string;
  caption?: string;
  aspectClassName?: string;
  className?: string;
  imgClassName?: string;
  priority?: boolean;
  slotLabel?: string;
}

export const EditorialImage: React.FC<EditorialImageProps> = ({
  src,
  webpSrc,
  width,
  height,
  alt,
  caption,
  aspectClassName = 'aspect-[4/3]',
  className = '',
  imgClassName = '',
  priority = false,
  slotLabel,
}) => {
  const [hasError, setHasError] = useState(false);
  const prefersReducedMotion = useReducedMotion();
  const resolved = resolveLocalWebpAndDimensions(src, webpSrc, width, height);

  return (
    <figure className={`group ${className}`}>
      <div
        className={`relative overflow-hidden rounded-[20px] bg-[#E9E8E2] border border-[#14264A]/12 gma-photo-depth ${aspectClassName}`}
      >
        {!hasError ? (
          <>
            <picture className="block h-full w-full">
              {resolved.webpSrc && (
                <source srcSet={resolved.webpSrc} type="image/webp" />
              )}
              <motion.img
                src={src}
                alt={alt}
                width={resolved.width}
                height={resolved.height}
                loading={priority ? 'eager' : 'lazy'}
                decoding={priority ? 'sync' : 'async'}
                fetchPriority={priority ? 'high' : undefined}
                referrerPolicy="no-referrer"
                onError={() => setHasError(true)}
                initial={
                  prefersReducedMotion ? false : { opacity: 0.88, scale: 1.025 }
                }
                whileInView={
                  prefersReducedMotion ? undefined : { opacity: 1, scale: 1 }
                }
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                className={`h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.02] ${imgClassName}`}
              />
            </picture>
            <div
              className="pointer-events-none absolute inset-0 shadow-[inset_0_1px_0_rgba(255,255,255,0.22)]"
              aria-hidden="true"
            />
          </>
        ) : (
          <div
            className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#14264A] via-[#1C335E] to-[#243D70] p-8 text-center text-[#FAFAF7]"
            role="img"
            aria-label={alt}
          >
            <CrestMark variant="light" className="mb-4 h-10 w-10 opacity-90" />
            <p className="font-display text-sm font-medium tracking-wide text-[#FAFAF7]">
              {slotLabel || 'Growing Minds Academy Photography Slot'}
            </p>
            <p className="mt-1.5 max-w-xs text-xs text-[#FAFAF7]/70">
              {alt}
            </p>
          </div>
        )}
      </div>
      {caption && (
        <figcaption className="mt-2.5 flex items-center justify-between gap-4 border-b border-[#14264A]/10 pb-2 text-xs text-[#17243A]/65">
          <span>{caption}</span>
          {slotLabel && (
            <span className="shrink-0 text-[11px] text-[#17243A]/50 tabular-nums">
              {slotLabel}
            </span>
          )}
        </figcaption>
      )}
    </figure>
  );
};
