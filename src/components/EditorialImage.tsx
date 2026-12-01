import React, { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { CrestMark } from './CrestMark';

const KNOWN_IMAGE_DIMENSIONS: Record<string, { width: number; height: number }> = {
  '/src/assets/images/gma_hero_913097233.jpg': { width: 1920, height: 1080 },
  '/src/assets/images/gma_campus_courtyard.jpg': { width: 1008, height: 756 },
  '/src/assets/images/gma_campus_grounds.jpg': { width: 1080, height: 810 },
  '/src/assets/images/gma_early_years.jpg': { width: 810, height: 1080 },
  '/src/assets/images/gma_primary_study.jpg': { width: 1008, height: 756 },
  '/src/assets/images/gma_primary_reading.jpg': { width: 810, height: 1080 },
  '/src/assets/images/gma_robotics_studio.jpg': { width: 810, height: 1080 },
  '/src/assets/images/gma_creative_arts.jpg': { width: 810, height: 1080 },
  '/src/assets/images/gma_music_ensemble.jpg': { width: 810, height: 1080 },
  '/src/assets/images/gma_sports_athletics.jpg': { width: 810, height: 1080 },
  '/src/assets/images/gma_student_community.jpg': { width: 810, height: 1080 },
  '/src/assets/images/gma_campus_life_a.jpg': { width: 1182, height: 2560 },
  '/src/assets/images/gma_campus_life_b.jpg': { width: 1182, height: 2560 },
  '/src/assets/images/gma_grad_01.jpg': { width: 1024, height: 2218 },
  '/src/assets/images/gma_grad_02.jpg': { width: 1024, height: 2218 },
  '/src/assets/images/gma_grad_03.jpg': { width: 1024, height: 2218 },
  '/src/assets/images/gma_grad_04.jpg': { width: 471, height: 1020 },
  '/src/assets/images/gma_grad_05.jpg': { width: 1024, height: 2218 },
  '/src/assets/images/gma_grad_06.jpg': { width: 1024, height: 2218 },
  '/src/assets/images/gma_grad_07.jpg': { width: 1024, height: 2218 },
  '/src/assets/images/gma_grad_08.jpg': { width: 1024, height: 2218 },
  '/src/assets/images/gma_helix_arts.jpg': { width: 1280, height: 848 },
  '/src/assets/images/gma_helix_sports.jpg': { width: 1280, height: 848 },
  '/src/assets/images/gma_helix_primary.jpg': { width: 1280, height: 848 },
  '/src/assets/images/gma_helix_robotics.jpg': { width: 1280, height: 848 },
  '/src/assets/images/gma_helix_campus.jpg': { width: 1280, height: 848 },
  '/src/assets/images/gma_deck_robotics.jpg': { width: 1280, height: 848 },
  '/src/assets/images/gma_deck_coding.jpg': { width: 1280, height: 848 },
  '/src/assets/images/gma_deck_ict.jpg': { width: 1280, height: 848 },
  '/src/assets/images/gma_deck_digital.jpg': { width: 1280, height: 848 },
  '/src/assets/images/gma_deck_practical.jpg': { width: 1280, height: 848 },
  '/src/assets/images/gma_collage_studio.jpg': { width: 1280, height: 848 },
  '/src/assets/images/gma_collage_campus.jpg': { width: 1280, height: 848 },
  '/src/assets/images/gma_innovation_studio.jpg': { width: 1280, height: 848 },
  '/src/assets/images/gma_studentlife_sports.jpg': { width: 1280, height: 848 },
  '/src/assets/images/gma_contact_hero.jpg': { width: 1920, height: 1272 },
  '/src/assets/images/gma_programme_toddler.jpg': { width: 1280, height: 848 },
  '/src/assets/images/gma_programme_ecd_a.jpg': { width: 1280, height: 848 },
  '/src/assets/images/gma_programme_ecd_b.jpg': { width: 1280, height: 848 },
  '/src/assets/images/gma_pillar_music.jpg': { width: 1280, height: 848 },
  '/src/assets/images/gma_pillar_events.jpg': { width: 1280, height: 848 },
  '/src/assets/images/gma_pillar_clubs.jpg': { width: 1280, height: 848 },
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
