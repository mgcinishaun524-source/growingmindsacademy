import React, { useEffect } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowLeft, ArrowRight, X } from 'lucide-react';
import { GMA_EASE } from '../motion/gmaMotion';
import { resolveLocalWebpAndDimensions } from './EditorialImage';

export interface LightboxItem {
  src: string;
  alt: string;
  category: string;
  title: string;
  description: string;
}

interface LightboxModalProps {
  items: LightboxItem[];
  activeIndex: number | null;
  onClose: () => void;
  onSelectIndex: (index: number) => void;
}

export const LightboxModal: React.FC<LightboxModalProps> = ({
  items,
  activeIndex,
  onClose,
  onSelectIndex,
}) => {
  const prefersReducedMotion = useReducedMotion();
  const isOpen = activeIndex !== null && items[activeIndex] !== undefined;
  const activeItem = isOpen ? items[activeIndex] : null;
  const resolvedMedia = activeItem
    ? resolveLocalWebpAndDimensions(activeItem.src)
    : null;

  useEffect(() => {
    if (!isOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowRight' && activeIndex !== null) {
        onSelectIndex((activeIndex + 1) % items.length);
      } else if (e.key === 'ArrowLeft' && activeIndex !== null) {
        onSelectIndex((activeIndex - 1 + items.length) % items.length);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, activeIndex, items.length, onClose, onSelectIndex]);

  return (
    <AnimatePresence>
      {isOpen && activeItem && activeIndex !== null && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={`${activeItem.title} — Gallery View`}
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0 }}
          transition={{ duration: 0.24, ease: GMA_EASE }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#101D37]/82 backdrop-blur-xl p-4 sm:p-8 lg:p-12"
        >
          <motion.div
            initial={
              prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 14, scale: 0.98 }
            }
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={
              prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 8, scale: 0.99 }
            }
            transition={{ duration: 0.28, ease: GMA_EASE }}
            onClick={(e) => e.stopPropagation()}
            className="gma-glass-3 relative w-full max-w-5xl overflow-hidden text-[#FAFAF7]"
          >
            {/* Top Bar */}
            <div className="flex items-center justify-between border-b border-[#FAFAF7]/14 px-5 py-4 sm:px-7">
              <div className="flex items-center gap-3 text-xs">
                <span className="font-semibold text-[#C9A45C] tabular-nums">
                  {String(activeIndex + 1).padStart(2, '0')} /{' '}
                  {String(items.length).padStart(2, '0')}
                </span>
                <span className="text-[#FAFAF7]/30" aria-hidden="true">
                  ·
                </span>
                <span className="uppercase tracking-[0.16em] text-[#FAFAF7]/75">
                  {activeItem.category}
                </span>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close gallery view"
                className="gma-btn-glass-dark gma-btn-compact inline-flex h-10 w-10 items-center justify-center cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Content Split */}
            <div className="grid grid-cols-1 lg:grid-cols-12">
              <div className="lg:col-span-8 bg-[#0A1326] p-3 sm:p-4">
                <div className="overflow-hidden rounded-[16px] border border-[#FAFAF7]/10">
                  <picture className="block w-full">
                    {resolvedMedia?.webpSrc && (
                      <source srcSet={resolvedMedia.webpSrc} type="image/webp" />
                    )}
                    <img
                      key={activeItem.src}
                      src={activeItem.src}
                      alt={activeItem.alt}
                      width={resolvedMedia?.width ?? 1200}
                      height={resolvedMedia?.height ?? 896}
                      loading="eager"
                      decoding="async"
                      referrerPolicy="no-referrer"
                      className="aspect-[16/10] w-full object-cover"
                    />
                  </picture>
                </div>
              </div>

              <div className="lg:col-span-4 flex flex-col justify-between p-6 sm:p-8">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#C9A45C]">
                    Life at GMA
                  </p>
                  <h3 className="mt-2 font-display text-2xl font-semibold text-[#FAFAF7]">
                    {activeItem.title}
                  </h3>
                  <p className="mt-4 text-sm leading-relaxed text-[#FAFAF7]/80">
                    {activeItem.description}
                  </p>
                </div>

                <div className="mt-8 flex items-center justify-between border-t border-[#FAFAF7]/14 pt-5">
                  <button
                    type="button"
                    onClick={() =>
                      onSelectIndex((activeIndex - 1 + items.length) % items.length)
                    }
                    className="gma-btn-glass-dark gma-btn-compact inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold cursor-pointer"
                  >
                    <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Previous</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => onSelectIndex((activeIndex + 1) % items.length)}
                    className="gma-btn-glass-dark gma-btn-compact inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold cursor-pointer"
                  >
                    <span>Next</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
