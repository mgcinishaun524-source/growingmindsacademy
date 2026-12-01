import React from 'react';
import { motion, MotionValue, useTransform } from 'motion/react';
import { INNOVATION_DISCIPLINES } from '../data/academyData';
import { resolveLocalWebpAndDimensions } from './EditorialImage';

export interface InnovationDeckVisual {
  shortLabel: string;
  tag: string;
  image: string;
  alt: string;
}

interface InnovationCardItemProps {
  disc: (typeof INNOVATION_DISCIPLINES)[number];
  visual: InnovationDeckVisual;
  index: number;
  smoothIndex: MotionValue<number>;
  zoomOut: MotionValue<number>;
  fanSpread: 'mobile' | 'tablet' | 'desktop';
  onSelect: (index: number) => void;
}

const InnovationCardItem: React.FC<InnovationCardItemProps> = ({
  disc,
  visual,
  index,
  smoothIndex,
  zoomOut,
  fanSpread,
  onSelect,
}) => {
  const resolved = resolveLocalWebpAndDimensions(visual.image);
  const stepX =
    fanSpread === 'mobile' ? 92 : fanSpread === 'tablet' ? 156 : 210;
  const rotateStep = fanSpread === 'mobile' ? 8 : 10;

  // Continuous signed distance from the current spotlight scroll position
  const diff = useTransform(smoothIndex, (cur) => index - cur);

  const x = useTransform([diff, zoomOut], ([dVal, zVal]) => {
    const d = dVal as number;
    const z = zVal as number;
    const absD = Math.abs(d);
    const fanDist = absD <= 1 ? absD : 1 + (absD - 1) * 0.86;
    const baseX = Math.sign(d) * stepX * fanDist;
    // During zoom-out exit, cards spread outward like parting wings
    const exitSpread = (d === 0 ? 0 : Math.sign(d) * 140) * z;
    return baseX + exitSpread;
  });

  const y = useTransform([diff, zoomOut], ([dVal, zVal]) => {
    const d = dVal as number;
    const z = zVal as number;
    const absD = Math.abs(d);
    return Math.pow(absD, 1.35) * 28 - z * absD * 18;
  });

  const rotate = useTransform([diff, zoomOut], ([dVal, zVal]) => {
    const d = dVal as number;
    const z = zVal as number;
    return d * rotateStep + d * 6 * z;
  });

  const scale = useTransform(diff, (d) => {
    const absD = Math.abs(d);
    return Math.max(0.72, 1 - absD * 0.115);
  });

  const zIndex = useTransform(diff, (d) => Math.round(50 - Math.abs(d) * 10));

  // Pure GPU opacity layers (no sluggish CSS filter: grayscale repainting)
  const scrimOpacity = useTransform(diff, (d) =>
    Math.min(0.58, Math.max(0, (Math.abs(d) - 0.15) * 0.36))
  );
  const centerUiOpacity = useTransform(diff, (d) =>
    Math.max(0, 1 - Math.abs(d) * 2.1)
  );
  const sideLabelOpacity = useTransform(diff, (d) =>
    Math.min(1, Math.max(0, (Math.abs(d) - 0.32) * 2.1))
  );
  const cardOpacity = useTransform(diff, (d) =>
    Math.max(0.42, 1 - Math.max(0, Math.abs(d) - 1.5) * 0.28)
  );

  return (
    <motion.button
      type="button"
      onClick={() => onSelect(index)}
      aria-label={`${disc.title}: ${disc.subtitle}`}
      style={{
        x,
        y,
        rotate,
        scale,
        zIndex,
        opacity: cardOpacity,
      }}
      className="group absolute h-[255px] w-[185px] sm:h-[315px] sm:w-[228px] lg:h-[372px] lg:w-[266px] text-left cursor-pointer focus-visible:outline-none will-change-transform"
    >
      <div className="relative h-full w-full overflow-hidden rounded-[22px] shadow-[0_24px_50px_-16px_rgba(16,29,55,0.38)] ring-1 ring-[#14264A]/14 transition-transform duration-200 ease-out group-hover:-translate-y-2 group-focus-visible:ring-2 group-focus-visible:ring-[#C9A45C]">
        <picture className="block h-full w-full">
          {resolved.webpSrc && <source srcSet={resolved.webpSrc} type="image/webp" />}
          <img
            src={visual.image}
            alt={visual.alt}
            width={resolved.width}
            height={resolved.height}
            loading="eager"
            decoding="async"
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover"
          />
        </picture>

        {/* Base Editorial Readability Scrim */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(16,29,55,0.22) 0%, rgba(16,29,55,0.06) 38%, rgba(16,29,55,0.86) 76%, rgba(10,18,35,0.96) 100%)',
          }}
        />

        {/* Pure GPU Atmospheric Slate Veil on Non-Spotlight Cards */}
        <motion.div
          style={{ opacity: scrimOpacity }}
          className="pointer-events-none absolute inset-0 bg-[#101D37]/55"
        />
        <motion.div
          style={{ opacity: scrimOpacity }}
          className="pointer-events-none absolute inset-0 bg-[#D9DCE3]/22"
        />

        {/* Top Spotlight Badges */}
        <motion.div
          style={{ opacity: centerUiOpacity }}
          className="pointer-events-none absolute inset-x-3.5 top-3.5 flex items-center justify-between gap-2"
        >
          <span className="inline-flex items-center rounded-md bg-[#C9A45C] px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.12em] text-[#101D37] tabular-nums shadow-sm">
            {disc.index} · GMA
          </span>
          <span className="inline-flex items-center rounded-full bg-[#101D37]/72 px-2.5 py-1 text-[10px] font-medium text-[#FAFAF7] border border-[#FAFAF7]/15">
            {visual.tag}
          </span>
        </motion.div>

        {/* Center Detailed Copy */}
        <motion.div
          style={{ opacity: centerUiOpacity }}
          className="pointer-events-none absolute inset-x-0 bottom-0 p-4 sm:p-5 text-[#FAFAF7]"
        >
          <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#C9A45C]">
            {disc.subtitle}
          </p>
          <h3 className="mt-1 font-display text-lg sm:text-2xl leading-tight tracking-[0.015em] text-[#FAFAF7]">
            {disc.title}
          </h3>
          <p className="mt-1.5 line-clamp-2 sm:line-clamp-3 text-[11px] sm:text-xs leading-relaxed text-[#FAFAF7]/84">
            {disc.description}
          </p>
          <p className="mt-2 hidden sm:block border-t border-[#FAFAF7]/15 pt-2 text-[11px] font-medium text-[#FAFAF7]/72">
            {disc.practicalFocus}
          </p>
        </motion.div>

        {/* Side Card Short Label */}
        <motion.div
          style={{ opacity: sideLabelOpacity }}
          className="pointer-events-none absolute inset-x-0 bottom-0 p-4 sm:p-5 text-[#FAFAF7]"
        >
          <span className="block text-[10px] font-bold uppercase tracking-[0.16em] text-[#FAFAF7]/72 tabular-nums">
            {disc.index}
          </span>
          <h3 className="mt-0.5 font-display text-base sm:text-xl tracking-[0.015em] text-[#FAFAF7]">
            {visual.shortLabel}
          </h3>
        </motion.div>
      </div>
    </motion.button>
  );
};

interface InnovationScrollDeckProps {
  visuals: readonly InnovationDeckVisual[];
  smoothIndex: MotionValue<number>;
  zoomOut: MotionValue<number>;
  fanSpread: 'mobile' | 'tablet' | 'desktop';
  onSelect: (index: number) => void;
}

export const InnovationScrollDeck: React.FC<InnovationScrollDeckProps> = ({
  visuals,
  smoothIndex,
  zoomOut,
  fanSpread,
  onSelect,
}) => {
  return (
    <div className="relative mx-auto mt-6 sm:mt-8 h-[285px] sm:h-[345px] lg:h-[400px] w-full max-w-[1160px] flex items-center justify-center">
      {INNOVATION_DISCIPLINES.map((disc, idx) => (
        <InnovationCardItem
          key={disc.index}
          disc={disc}
          visual={visuals[idx]}
          index={idx}
          smoothIndex={smoothIndex}
          zoomOut={zoomOut}
          fanSpread={fanSpread}
          onSelect={onSelect}
        />
      ))}
    </div>
  );
};
