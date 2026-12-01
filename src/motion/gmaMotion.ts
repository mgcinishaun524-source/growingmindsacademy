import type { Transition, Variants } from 'motion/react';

export const GMA_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];
export const GMA_EASE_SOFT: [number, number, number, number] = [0.22, 1, 0.36, 1];

export const GMA_TRANSITION_FAST: Transition = {
  duration: 0.22,
  ease: GMA_EASE,
};

export const GMA_TRANSITION_BASE: Transition = {
  duration: 0.55,
  ease: GMA_EASE,
};

export const GMA_TRANSITION_CINEMATIC: Transition = {
  duration: 0.85,
  ease: GMA_EASE_SOFT,
};

export const GMA_VIEWPORT = {
  once: true,
  amount: 0.16 as const,
};

export const typographyRevealVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 18,
  },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      delay,
      ease: GMA_EASE,
    },
  }),
};

export const curtainUpVariants: Variants = {
  hidden: {
    opacity: 0.2,
    clipPath: 'inset(8% 0% 0% 0%)',
    scale: 1.03,
  },
  visible: {
    opacity: 1,
    clipPath: 'inset(0% 0% 0% 0%)',
    scale: 1,
    transition: {
      duration: 0.85,
      ease: GMA_EASE_SOFT,
    },
  },
};

export const curtainSideVariants: Variants = {
  hidden: {
    opacity: 0.2,
    clipPath: 'inset(0% 8% 0% 0%)',
    scale: 1.025,
  },
  visible: {
    opacity: 1,
    clipPath: 'inset(0% 0% 0% 0%)',
    scale: 1,
    transition: {
      duration: 0.85,
      ease: GMA_EASE_SOFT,
    },
  },
};

export const zoomSettleVariants: Variants = {
  hidden: {
    opacity: 0.4,
    scale: 1.045,
  },
  visible: {
    opacity: 1,
    scale: 1,
    transition: {
      duration: 0.9,
      ease: GMA_EASE_SOFT,
    },
  },
};
