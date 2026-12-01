import React, { useRef } from 'react';
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'motion/react';
import {
  curtainSideVariants,
  curtainUpVariants,
  GMA_VIEWPORT,
  typographyRevealVariants,
  zoomSettleVariants,
} from '../motion/gmaMotion';
import { resolveLocalWebpAndDimensions } from './EditorialImage';

interface RevealBlockProps {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}

export const RevealBlock: React.FC<RevealBlockProps> = ({
  children,
  delay = 0,
  className = '',
}) => {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      variants={typographyRevealVariants}
      initial="hidden"
      whileInView="visible"
      viewport={GMA_VIEWPORT}
      custom={delay}
      className={className}
    >
      {children}
    </motion.div>
  );
};

type PhotoRevealStyle = 'curtain-up' | 'curtain-side' | 'zoom-settle';

interface RevealPhotoFrameProps {
  src: string;
  alt: string;
  aspectClassName?: string;
  imgClassName?: string;
  className?: string;
  revealStyle?: PhotoRevealStyle;
  enableParallax?: boolean;
  priority?: boolean;
  children?: React.ReactNode;
}

export const RevealPhotoFrame: React.FC<RevealPhotoFrameProps> = ({
  src,
  alt,
  aspectClassName = 'aspect-[4/3]',
  imgClassName = '',
  className = '',
  revealStyle = 'curtain-up',
  enableParallax = false,
  priority = false,
  children,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const resolved = resolveLocalWebpAndDimensions(src);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  const parallaxY = useTransform(scrollYProgress, [0, 1], [-16, 16]);

  const variants =
    revealStyle === 'curtain-side'
      ? curtainSideVariants
      : revealStyle === 'zoom-settle'
        ? zoomSettleVariants
        : curtainUpVariants;

  return (
    <div
      ref={containerRef}
      className={`relative overflow-hidden bg-[#E9E8E2] gma-photo-depth ${className}`}
    >
      {prefersReducedMotion ? (
        <picture className="block h-full w-full">
          {resolved.webpSrc && <source srcSet={resolved.webpSrc} type="image/webp" />}
          <img
            src={src}
            alt={alt}
            width={resolved.width}
            height={resolved.height}
            loading={priority ? 'eager' : 'lazy'}
            decoding={priority ? 'sync' : 'async'}
            fetchPriority={priority ? 'high' : undefined}
            referrerPolicy="no-referrer"
            className={`${aspectClassName} w-full object-cover ${imgClassName}`}
          />
        </picture>
      ) : (
        <motion.div
          variants={variants}
          initial="hidden"
          whileInView="visible"
          viewport={GMA_VIEWPORT}
          className="w-full h-full"
        >
          <picture className="block h-full w-full">
            {resolved.webpSrc && <source srcSet={resolved.webpSrc} type="image/webp" />}
            <motion.img
              src={src}
              alt={alt}
              width={resolved.width}
              height={resolved.height}
              loading={priority ? 'eager' : 'lazy'}
              decoding={priority ? 'sync' : 'async'}
              fetchPriority={priority ? 'high' : undefined}
              referrerPolicy="no-referrer"
              style={enableParallax ? { y: parallaxY } : undefined}
              className={`${aspectClassName} w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] will-change-transform ${
                enableParallax ? 'scale-[1.06]' : ''
              } ${imgClassName}`}
            />
          </picture>
        </motion.div>
      )}
      <div
        className="pointer-events-none absolute inset-0 shadow-[inset_0_1px_0_rgba(255,255,255,0.22)]"
        aria-hidden="true"
      />
      {children}
    </div>
  );
};
