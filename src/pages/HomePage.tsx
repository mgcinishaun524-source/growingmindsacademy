import React, { useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react';
import { ArrowDown, ArrowRight, ArrowUpRight } from 'lucide-react';
import {
  ACADEMIC_PROGRAMMES,
  buildWhatsAppUrl,
  INNOVATION_DISCIPLINES,
  MEDIA_ASSETS,
  SCHOOL_IDENTITY,
} from '../data/academyData';
import { GMA_EASE, GMA_EASE_SOFT } from '../motion/gmaMotion';
import { PageId } from '../types/navigation';
import { RevealBlock } from '../components/MotionPrimitives';
import {
  DitherHelixCarousel,
  DitherHelixItem,
} from '../components/ui/dither-helix-carousel';
import { InnovationScrollDeck } from '../components/InnovationScrollDeck';
import { BrandWordmark, renderBrandText } from '../components/BrandWordmarkText';
import ContactWithGlobe from '../components/ui/contact-with-globe';
import { getRouteHref } from '../seo/routeData.mjs';
import { isPlainNavigationClick } from '../lib/navigation';

interface HomePageProps {
  onNavigate: (
    page: PageId,
    options?: { programme?: string; sectionId?: string }
  ) => void;
}

const LIFE_AT_GMA_HELIX_ITEMS: DitherHelixItem[] = [
  {
    image: MEDIA_ASSETS.helixArts.src,
    title: 'Creative Arts & Music',
  },
  {
    image: MEDIA_ASSETS.helixSports.src,
    title: 'Sports & Athletics',
  },
  {
    image: MEDIA_ASSETS.helixPrimary.src,
    title: 'Guided Primary Study',
  },
  {
    image: MEDIA_ASSETS.helixRobotics.src,
    title: 'Robotics & Coding Studio',
  },
  {
    image: MEDIA_ASSETS.helixCampus.src,
    title: 'Bulawayo Campus Grounds',
  },
];

const INNOVATION_CARD_DECK = [
  {
    shortLabel: 'Robotics',
    tag: 'Robotics Hardware',
    image: MEDIA_ASSETS.roboticsLab.src,
    alt: MEDIA_ASSETS.roboticsLab.alt,
  },
  {
    shortLabel: 'Coding',
    tag: 'Logic & Code',
    image: MEDIA_ASSETS.primaryStudy.src,
    alt: MEDIA_ASSETS.primaryStudy.alt,
  },
  {
    shortLabel: 'ICT',
    tag: 'Digital Skills',
    image: MEDIA_ASSETS.campusCourtyard.src,
    alt: MEDIA_ASSETS.campusCourtyard.alt,
  },
  {
    shortLabel: 'Digital Literacy',
    tag: 'Citizenship',
    image: MEDIA_ASSETS.earlyYears.src,
    alt: MEDIA_ASSETS.earlyYears.alt,
  },
  {
    shortLabel: 'Practical Tech',
    tag: 'Making',
    image: MEDIA_ASSETS.artsMusic.src,
    alt: MEDIA_ASSETS.artsMusic.alt,
  },
] as const;

export const HomePage: React.FC<HomePageProps> = ({ onNavigate }) => {
  const [selectedStageIndex, setSelectedStageIndex] = useState(0);
  const [selectedInnovationIndex, setSelectedInnovationIndex] = useState(0);
  const [fanSpread, setFanSpread] = useState<'mobile' | 'tablet' | 'desktop'>(
    'desktop'
  );

  const heroRef = useRef<HTMLElement>(null);
  const innovationRunwayRef = useRef<HTMLElement>(null);
  const helixRunwayRef = useRef<HTMLElement>(null);
  const [activeLifeIndex, setActiveLifeIndex] = useState(0);
  const [innovationExited, setInnovationExited] = useState(false);
  const [helixExited, setHelixExited] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const updateSpread = () => {
      if (window.innerWidth < 640) {
        setFanSpread('mobile');
      } else if (window.innerWidth < 1024) {
        setFanSpread('tablet');
      } else {
        setFanSpread('desktop');
      }
    };
    updateSpread();
    window.addEventListener('resize', updateSpread);
    return () => window.removeEventListener('resize', updateSpread);
  }, []);

  const { scrollYProgress: heroScrollProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const heroBgY = useTransform(heroScrollProgress, [0, 1], ['0%', '12%']);
  const heroBgScale = useTransform(heroScrollProgress, [0, 1], [1, 1.05]);
  const heroFgOpacity = useTransform(heroScrollProgress, [0, 0.85], [1, 0.35]);

  const { scrollYProgress: innovationScrollProgress } = useScroll({
    target: innovationRunwayRef,
    offset: ['start start', 'end end'],
  });

  // Continuous zero-lag MotionValue across all 5 Innovation cards (0..0.72), then spatial zoom-out (0.72..1.0)
  const innovationRawIndex = useTransform(
    innovationScrollProgress,
    [0, 0.72],
    [0, INNOVATION_DISCIPLINES.length - 1],
    { clamp: true }
  );
  const innovationSmoothIndex = useSpring(innovationRawIndex, {
    stiffness: 520,
    damping: 42,
    mass: 0.2,
  });
  const innovationZoomOut = useTransform(
    innovationScrollProgress,
    [0.72, 1],
    [0, 1],
    { clamp: true }
  );

  const innovationDeckScale = useTransform(
    innovationZoomOut,
    [0, 0.85, 1],
    [1, 0.42, 0.28]
  );
  const innovationDeckY = useTransform(
    innovationZoomOut,
    [0, 1],
    [0, -28]
  );
  const innovationDeckOpacity = useTransform(
    innovationZoomOut,
    [0.32, 0.92],
    [1, 0]
  );
  const innovationChromeOpacity = useTransform(
    innovationZoomOut,
    [0, 0.36],
    [1, 0]
  );
  const innovationChromeScale = useTransform(
    innovationZoomOut,
    [0, 0.45],
    [1, 0.92]
  );
  const innovationBgOpacity = useTransform(
    innovationZoomOut,
    [0.14, 0.84],
    [1, 0]
  );

  useMotionValueEvent(innovationScrollProgress, 'change', (latest) => {
    const progress = Math.max(0, Math.min(1, latest / 0.72));
    const idx = Math.min(
      INNOVATION_DISCIPLINES.length - 1,
      Math.round(progress * (INNOVATION_DISCIPLINES.length - 1))
    );
    setSelectedInnovationIndex((prev) => (prev === idx ? prev : idx));
    const exited = latest >= 0.92;
    setInnovationExited((prev) => (prev === exited ? prev : exited));
  });

  useEffect(() => {
    if (prefersReducedMotion) {
      innovationRawIndex.set(selectedInnovationIndex);
    }
  }, [prefersReducedMotion, selectedInnovationIndex, innovationRawIndex]);

  const scrollToInnovationCard = (index: number) => {
    setSelectedInnovationIndex(index);
    const el = innovationRunwayRef.current;
    if (!el || prefersReducedMotion) return;
    const rect = el.getBoundingClientRect();
    const top = rect.top + window.scrollY;
    const travel = Math.max(1, el.offsetHeight - window.innerHeight);
    const frac =
      (index / Math.max(1, INNOVATION_DISCIPLINES.length - 1)) * 0.72;
    window.scrollTo({ top: top + travel * frac, behavior: 'smooth' });
  };

  const { scrollYProgress: helixScrollProgress } = useScroll({
    target: helixRunwayRef,
    offset: ['start start', 'end end'],
  });

  // Section F overlaps Section E by 160svh (on a 400svh runway) so F's sticky stage is
  // already pinned full-screen behind E during [0, 0.20] while E zooms out & reveals it.
  // Cards 01..05 advance cleanly across [0.20, 0.75], then Card 05 zooms into navy [0.75, 0.93].
  const helixCardProgress = useTransform(
    helixScrollProgress,
    [0, 0.2, 0.75, 1],
    [0, 0, LIFE_AT_GMA_HELIX_ITEMS.length - 1, LIFE_AT_GMA_HELIX_ITEMS.length - 1]
  );
  const helixZoomProgress = useTransform(
    helixScrollProgress,
    [0.75, 0.92],
    [0, 1],
    { clamp: true }
  );
  const helixChromeOpacity = useTransform(
    helixScrollProgress,
    [0.06, 0.2, 0.73, 0.83],
    [0, 1, 1, 0]
  );
  const helixChromeY = useTransform(
    helixScrollProgress,
    [0.06, 0.2, 0.73, 0.83],
    [16, 0, 0, -24]
  );
  const helixRevealScale = useTransform(
    helixScrollProgress,
    [0.04, 0.2],
    [0.95, 1],
    { clamp: true }
  );
  const helixNavyOverlayOpacity = useTransform(
    helixScrollProgress,
    [0.84, 0.93],
    [0, 1],
    { clamp: true }
  );
  const helixStageOpacity = useTransform(
    helixScrollProgress,
    [0.93, 0.99],
    [1, 0],
    { clamp: true }
  );

  useMotionValueEvent(helixScrollProgress, 'change', (latest) => {
    const progress = Math.max(0, Math.min(1, (latest - 0.2) / 0.55));
    const idx = Math.min(
      LIFE_AT_GMA_HELIX_ITEMS.length - 1,
      Math.round(progress * (LIFE_AT_GMA_HELIX_ITEMS.length - 1))
    );
    setActiveLifeIndex((prev) => (prev === idx ? prev : idx));
    const exited = latest >= 0.94;
    setHelixExited((prev) => (prev === exited ? prev : exited));
  });

  const scrollToLifeCard = (index: number) => {
    const el = helixRunwayRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const top = rect.top + window.scrollY;
    const travel = Math.max(1, el.offsetHeight - window.innerHeight);
    const frac =
      0.2 + (index / Math.max(1, LIFE_AT_GMA_HELIX_ITEMS.length - 1)) * 0.55;
    window.scrollTo({ top: top + travel * frac, behavior: 'smooth' });
  };

  const activeStage = ACADEMIC_PROGRAMMES[selectedStageIndex];

  const scrollToIntro = () => {
    const el = document.getElementById('school-intro');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div>
      {/* SECTION B — IMMERSIVE ART-DIRECTED COVER HERO */}
      <section
        ref={heroRef}
        className="gma-grain-overlay relative min-h-[100svh] bg-[#101D37] text-[#FAFAF7] flex flex-col justify-between overflow-hidden"
      >
        {/* Full-Bleed Architectural Campus Photography with Gentle Scroll Depth */}
        <motion.div
          style={
            prefersReducedMotion
              ? undefined
              : { y: heroBgY, scale: heroBgScale }
          }
          className="absolute inset-0 will-change-transform"
        >
          <picture className="block h-full w-full">
            <source srcSet={MEDIA_ASSETS.heroCampus.webpSrc} type="image/webp" />
            <motion.img
              src={MEDIA_ASSETS.heroCampus.src}
              alt={MEDIA_ASSETS.heroCampus.alt}
              width={MEDIA_ASSETS.heroCampus.width}
              height={MEDIA_ASSETS.heroCampus.height}
              loading="eager"
              decoding="sync"
              fetchPriority="high"
              referrerPolicy="no-referrer"
              initial={prefersReducedMotion ? false : { scale: 1.05, opacity: 0.78 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 1.1, ease: GMA_EASE_SOFT }}
              className="h-full w-full object-cover object-center"
            />
          </picture>
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(100deg, rgba(16,29,55,0.93) 0%, rgba(16,29,55,0.74) 42%, rgba(16,29,55,0.2) 76%, rgba(16,29,55,0.34) 100%)',
            }}
          />
          <div
            className="absolute inset-x-0 bottom-0 h-44"
            style={{
              background:
                'linear-gradient(to top, rgba(16,29,55,0.88) 0%, rgba(16,29,55,0) 100%)',
            }}
          />
        </motion.div>

        {/* Hero Foreground Editorial Composition */}
        <motion.div
          style={prefersReducedMotion ? undefined : { opacity: heroFgOpacity }}
          className="relative z-10 mx-auto flex w-full max-w-[1440px] flex-1 flex-col justify-between px-5 sm:px-8 lg:px-12 pt-28 sm:pt-36 pb-8 sm:pb-10"
        >
          {/* Upper Editorial Index */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.05, ease: GMA_EASE }}
            className="flex items-center gap-4 text-xs font-semibold uppercase tracking-[0.2em] text-[#FAFAF7]/85"
          >
            <span>{SCHOOL_IDENTITY.location}</span>
            <span className="text-[#C9A45C] tabular-nums">
              Admissions {SCHOOL_IDENTITY.admissionsYear}
            </span>
          </motion.div>

          {/* Primary Cover Lockup */}
          <div className="my-auto py-10 lg:py-12">
            <div className="max-w-3xl">
              <motion.h1
                initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.14, ease: GMA_EASE }}
                className="font-display text-[clamp(2.9rem,6.4vw,5.8rem)] leading-[1.02] tracking-[0.015em] text-[#FAFAF7] drop-shadow-[0_4px_24px_rgba(10,18,35,0.4)]"
              >
                Where Great
                <br />
                Minds Begin.
              </motion.h1>

              <motion.p
                initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.24, ease: GMA_EASE }}
                className="mt-6 sm:mt-8 max-w-xl text-base sm:text-lg lg:text-xl font-normal leading-relaxed text-[#FAFAF7]/88"
              >
                {SCHOOL_IDENTITY.heroSupport}
              </motion.p>

              <motion.div
                initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.34, ease: GMA_EASE }}
                className="mt-9 sm:mt-10 flex flex-wrap items-center gap-5 sm:gap-7"
              >
                <a
                  href={getRouteHref('admissions')}
                  onClick={(e) => {
                    if (!isPlainNavigationClick(e)) return;
                    e.preventDefault();
                    onNavigate('admissions');
                  }}
                  className="gma-btn-gold inline-flex items-center gap-3 px-7 py-4 text-xs font-semibold uppercase tracking-[0.14em] whitespace-nowrap cursor-pointer"
                >
                  <span>Admissions 2027</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>

                <a
                  href="#school-intro"
                  onClick={(e) => {
                    if (!isPlainNavigationClick(e)) return;
                    e.preventDefault();
                    scrollToIntro();
                  }}
                  className="gma-btn-glass-dark inline-flex items-center gap-2.5 px-6 py-4 text-xs font-semibold uppercase tracking-[0.12em] whitespace-nowrap cursor-pointer"
                >
                  <span>Explore the Academy</span>
                  <ArrowDown className="h-3.5 w-3.5 text-[#C9A45C]" aria-hidden="true" />
                </a>
              </motion.div>
            </div>
          </div>

          {/* Bottom Architectural Baseline */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.42, ease: GMA_EASE }}
            className="flex flex-col gap-3 border-t border-[#FAFAF7]/18 pt-5 text-xs text-[#FAFAF7]/78 sm:flex-row sm:items-center sm:justify-between"
          >
            <button
              type="button"
              onClick={scrollToIntro}
              className="inline-flex items-center gap-2 text-left hover:text-[#C9A45C] transition-colors cursor-pointer"
            >
              <span className="text-[#C9A45C] tabular-nums">01</span>
              <span>
                Scroll to discover <BrandWordmark className="text-[1.18em] text-[#FAFAF7]" />
              </span>
            </button>
            <p className="tracking-wide text-[#FAFAF7]/72">
              Toddler · ECD A · ECD B · Primary School
            </p>
          </motion.div>
        </motion.div>
      </section>

      {/* SECTION C — EDITORIAL SCHOOL INTRODUCTION */}
      <section
        id="school-intro"
        className="border-b border-[#14264A]/10 bg-[#FAFAF7] min-h-[88svh] lg:min-h-[92svh] flex items-center py-14 sm:py-20 lg:py-24"
      >
        <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-14">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-16">
            {/* Left Bento Collage — fills full column height */}
            <RevealBlock className="lg:col-span-6">
              <div className="grid h-[440px] sm:h-[540px] lg:h-[620px] grid-cols-2 grid-rows-[1.08fr_0.92fr] gap-4 sm:gap-5">
                {/* Top-Left Solid Brand Block */}
                <div
                  className="flex items-end rounded-[22px] border border-white/15 p-6 sm:p-8 lg:p-10 text-[#FAFAF7] shadow-[inset_0_1px_0_rgba(255,255,255,0.22),0_20px_44px_-18px_rgba(16,29,55,0.48)]"
                  style={{
                    background:
                      'linear-gradient(145deg, #2C4B88 0%, #1F396D 55%, #14264A 100%)',
                  }}
                >
                  <div className="font-display text-3xl sm:text-4xl lg:text-[2.6rem] leading-[1.08] tracking-[0.015em]">
                    About
                    <br />
                    Us
                  </div>
                </div>

                {/* Top-Right Studio Photo */}
                <div className="overflow-hidden rounded-[22px] border border-[#14264A]/10 bg-[#E9E8E2] gma-photo-depth">
                  <picture className="block h-full w-full">
                    <source srcSet={MEDIA_ASSETS.earlyYears.webpSrc} type="image/webp" />
                    <img
                      src={MEDIA_ASSETS.earlyYears.src}
                      alt={MEDIA_ASSETS.earlyYears.alt}
                      width={MEDIA_ASSETS.earlyYears.width}
                      height={MEDIA_ASSETS.earlyYears.height}
                      loading="lazy"
                      decoding="async"
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover transition-transform duration-700 hover:scale-[1.03]"
                    />
                  </picture>
                </div>

                {/* Bottom Full-Width Campus/Primary Photo */}
                <div className="col-span-2 overflow-hidden rounded-[22px] border border-[#14264A]/10 bg-[#E9E8E2] gma-photo-depth">
                  <picture className="block h-full w-full">
                    <source srcSet={MEDIA_ASSETS.primaryStudy.webpSrc} type="image/webp" />
                    <img
                      src={MEDIA_ASSETS.primaryStudy.src}
                      alt={MEDIA_ASSETS.primaryStudy.alt}
                      width={MEDIA_ASSETS.primaryStudy.width}
                      height={MEDIA_ASSETS.primaryStudy.height}
                      loading="lazy"
                      decoding="async"
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover transition-transform duration-700 hover:scale-[1.03]"
                    />
                  </picture>
                </div>
              </div>
            </RevealBlock>

            {/* Right Editorial Statement + Soft Elevated CTA */}
            <RevealBlock
              delay={0.08}
              className="lg:col-span-6 lg:pl-6 xl:pl-12"
            >
              <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#C9A45C] tabular-nums">
                01 · About Us
              </p>
              <h2 className="max-w-xl font-display text-[clamp(2rem,3.3vw,2.95rem)] leading-[1.16] tracking-[0.015em] text-[#14264A]">
                An education shaped around attention, character, and original thought.
              </h2>

              <p className="mt-5 max-w-lg text-sm sm:text-base leading-[1.8] text-[#17243A]/68">
                <BrandWordmark className="text-[#14264A]" /> in Bulawayo exists for families who expect more than rote instruction. Across our Toddler, ECD A, ECD B, and Primary School years, we protect the natural curiosity of childhood while instilling quiet habits of precision, reading depth, and practical technological fluency.
              </p>

              <div className="mt-9">
                <a
                  href={getRouteHref('about')}
                  onClick={(e) => {
                    if (!isPlainNavigationClick(e)) return;
                    e.preventDefault();
                    onNavigate('about');
                  }}
                  className="gma-btn-white group inline-flex items-center gap-7 rounded-full py-2.5 pl-7 pr-2.5 cursor-pointer"
                >
                  <span className="text-sm font-semibold text-[#14264A]">
                    Read more
                  </span>
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-b from-[#2A4780] to-[#172C55] text-[#FAFAF7] shadow-[inset_0_1px_0_rgba(255,255,255,0.28),0_4px_10px_-2px_rgba(16,29,55,0.34)] transition-transform duration-200 group-hover:scale-[1.04]">
                    <ArrowRight
                      className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </span>
                </a>
              </div>
            </RevealBlock>
          </div>
        </div>
      </section>

      {/* SECTION D — SIGNATURE A: THE LEARNING JOURNEY CONTINUUM */}
      <section
        className="relative overflow-hidden border-b border-[#14264A]/12 py-20 sm:py-28 lg:py-32"
        style={{
          background:
            'radial-gradient(ellipse 90% 60% at 50% 0%, #FFFFFF 0%, #FAFAF7 58%, #F4F2EA 100%)',
        }}
      >
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <RevealBlock className="mx-auto max-w-3xl text-center">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#C9A45C] tabular-nums">
              02 · The Learning Journey
            </p>
            <h2 className="mt-3 font-display text-[clamp(2.4rem,5.2vw,4.5rem)] leading-[1.02] tracking-[0.015em] text-[#14264A]">
              One <span className="text-[#C9A45C]">continuous</span>
              <br />
              pathway.
            </h2>
            <p className="mx-auto mt-5 max-w-md text-sm sm:text-base leading-relaxed text-[#17243A]/72">
              Select a developmental stage along the continuum to examine how each year builds naturally upon the last.
            </p>

            <div className="mt-7 flex justify-center">
              <a
                href={getRouteHref('academics')}
                onClick={(e) => {
                  if (!isPlainNavigationClick(e)) return;
                  e.preventDefault();
                  onNavigate('academics');
                }}
                className="gma-btn-gold inline-flex items-center gap-2.5 rounded-full px-8 py-3.5 text-sm font-semibold tracking-wide cursor-pointer"
              >
                <span>Explore Academics</span>
              </a>
            </div>
          </RevealBlock>

          {/* Curved Clothesline + Hanging Tilted Polaroid Stage Cards */}
          <div className="relative mt-10 sm:mt-14 pb-6">
            {/* Sweeping catenary string across viewport */}
            <svg
              viewBox="0 0 1200 120"
              preserveAspectRatio="none"
              aria-hidden="true"
              className="pointer-events-none absolute -left-24 -right-24 top-0 hidden h-[120px] w-[calc(100%+12rem)] lg:block"
            >
              <path
                d="M 0 0 Q 600 112 1200 0"
                fill="none"
                stroke="#14264A"
                strokeOpacity="0.24"
                strokeWidth="1.5"
              />
            </svg>

            <div
              role="tablist"
              aria-label="Academic Stages"
              className="relative z-10 grid grid-cols-1 gap-8 sm:grid-cols-2 sm:gap-7 lg:grid-cols-4 lg:gap-7"
            >
              {ACADEMIC_PROGRAMMES.map((stage, idx) => {
                const isSelected = idx === selectedStageIndex;
                const tiltAndDropClasses = [
                  'lg:mt-[18px] lg:-rotate-[5deg]',
                  'lg:mt-[41px] lg:-rotate-[1.75deg]',
                  'lg:mt-[41px] lg:rotate-[1.75deg]',
                  'lg:mt-[18px] lg:rotate-[5deg]',
                ][idx] ?? '';

                return (
                  <button
                    key={stage.id}
                    role="tab"
                    aria-selected={isSelected}
                    type="button"
                    onClick={() => setSelectedStageIndex(idx)}
                    className={`group relative rounded-[22px] bg-[#FFFFFF] p-3 pb-4 text-left transition-all duration-300 cursor-pointer hover:z-20 hover:-translate-y-1.5 hover:rotate-0 ${tiltAndDropClasses} ${
                      isSelected
                        ? 'ring-2 ring-[#C9A45C] shadow-[0_24px_48px_-14px_rgba(20,38,74,0.26)]'
                        : 'border border-[#14264A]/8 shadow-[0_18px_38px_-16px_rgba(20,38,74,0.16)] hover:shadow-[0_24px_46px_-14px_rgba(20,38,74,0.22)]'
                    }`}
                  >
                    {/* Gold Clothespin Clip with Top Eye */}
                    <span
                      aria-hidden="true"
                      className={`absolute -top-4 left-1/2 z-20 flex h-8 w-5 -translate-x-1/2 items-start justify-center rounded-[3px] pt-1.5 shadow-[0_4px_10px_rgba(16,29,55,0.22)] transition-colors duration-200 ${
                        isSelected
                          ? 'bg-[#C9A45C]'
                          : 'bg-[#D3B06A] group-hover:bg-[#C9A45C]'
                      }`}
                    />

                    {/* Rounded Photo Frame */}
                    <div className="relative overflow-hidden rounded-[14px] bg-[#E9E8E2]">
                      <picture className="block w-full">
                        {stage.imageWebpSrc && (
                          <source srcSet={stage.imageWebpSrc} type="image/webp" />
                        )}
                        <img
                          src={stage.imageSrc}
                          alt={stage.imageAlt}
                          width={stage.imageWidth}
                          height={stage.imageHeight}
                          loading="lazy"
                          decoding="async"
                          referrerPolicy="no-referrer"
                          className="aspect-[16/11] w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                        />
                      </picture>
                    </div>

                    {/* Stage Number, Title & Subtitle */}
                    <div className="mt-3.5 px-1.5 pb-1">
                      <span
                        className={`block text-[11px] font-bold tracking-[0.14em] tabular-nums ${
                          isSelected ? 'text-[#C9A45C]' : 'text-[#14264A]/45'
                        }`}
                      >
                        {stage.index}
                      </span>
                      <h3 className="mt-0.5 font-display text-lg font-bold leading-snug text-[#14264A]">
                        {stage.title}
                      </h3>
                      <p className="mt-0.5 text-xs leading-snug text-[#17243A]/62">
                        {stage.stageLabel}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Smooth Crossfade Active Stage Editorial Spread */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeStage.id}
              initial={
                prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 10 }
              }
              animate={{ opacity: 1, y: 0 }}
              exit={
                prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -6 }
              }
              transition={{ duration: 0.28, ease: GMA_EASE }}
              className="mt-12 lg:mt-16 grid grid-cols-1 gap-10 border-t border-[#14264A]/10 pt-12 lg:grid-cols-12 lg:items-center lg:gap-16"
            >
              <div className="lg:col-span-7">
                <div className="relative overflow-hidden rounded-[22px] border border-[#14264A]/10 bg-[#E9E8E2] gma-photo-depth">
                  <picture className="block w-full">
                    {activeStage.imageWebpSrc && (
                      <source srcSet={activeStage.imageWebpSrc} type="image/webp" />
                    )}
                    <img
                      src={activeStage.imageSrc}
                      alt={activeStage.imageAlt}
                      width={activeStage.imageWidth}
                      height={activeStage.imageHeight}
                      loading="lazy"
                      decoding="async"
                      referrerPolicy="no-referrer"
                      className="aspect-[16/10] w-full object-cover"
                    />
                  </picture>
                  <div
                    className="pointer-events-none absolute inset-0 shadow-[inset_0_1px_0_rgba(255,255,255,0.28)]"
                    aria-hidden="true"
                  />
                </div>
                <p className="mt-3 text-xs text-[#17243A]/60">
                  {activeStage.imageCaption}
                </p>
              </div>

              <div className="lg:col-span-5">
                <div className="flex items-baseline gap-4">
                  <span className="font-display text-4xl sm:text-5xl font-bold text-[#C9A45C] tabular-nums leading-none">
                    {activeStage.index}
                  </span>
                  <div>
                    <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#14264A]">
                      {activeStage.title}
                    </h3>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#243D70] mt-1">
                      {activeStage.stageLabel}
                    </p>
                  </div>
                </div>

                <p className="mt-6 text-base leading-[1.75] text-[#17243A]/85">
                  {renderBrandText(activeStage.editorialDetail)}
                </p>

                <ul className="mt-7 divide-y divide-[#14264A]/12 border-t border-b border-[#14264A]/12 text-sm text-[#14264A]">
                  {activeStage.focusAreas.map((focus, i) => (
                    <li key={focus} className="flex items-center justify-between py-3">
                      <span className="font-medium">{focus}</span>
                      <span className="text-xs text-[#C9A45C] tabular-nums">
                        0{i + 1}
                      </span>
                    </li>
                  ))}
                </ul>

                {activeStage.fee && (
                  <p className="mt-5 text-sm font-semibold text-[#14264A] tabular-nums">
                    {activeStage.feeLabel} · {activeStage.fee}
                  </p>
                )}

                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <a
                    href={getRouteHref('admissions')}
                    onClick={(e) => {
                      if (!isPlainNavigationClick(e)) return;
                      e.preventDefault();
                      onNavigate('admissions', { programme: activeStage.title });
                    }}
                    className="gma-btn-navy inline-flex items-center gap-2.5 px-6 py-3.5 text-xs font-semibold uppercase tracking-wider cursor-pointer"
                  >
                    <span>Enquire for {activeStage.title}</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>

                  <a
                    href={getRouteHref('academics', `programme-${activeStage.id}`)}
                    onClick={(e) => {
                      if (!isPlainNavigationClick(e)) return;
                      e.preventDefault();
                      onNavigate('academics', {
                        sectionId: `programme-${activeStage.id}`,
                      });
                    }}
                    className="gma-btn-white gma-btn-secondary inline-flex items-center gap-2 px-5 py-3.5 text-xs font-semibold uppercase tracking-wider cursor-pointer"
                  >
                    Programme Details
                  </a>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* SECTION E — SIGNATURE B: INNOVATION & TECHNOLOGY STUDIO (GPU SCROLL DECK + ZOOM-OUT REVEAL) */}
      <section
        ref={innovationRunwayRef}
        className={
          prefersReducedMotion
            ? 'relative overflow-hidden border-b border-[#14264A]/12 pt-20 pb-14 sm:pt-28 sm:pb-16'
            : 'relative z-20 h-[280svh]'
        }
        style={
          prefersReducedMotion
            ? {
                background:
                  'linear-gradient(180deg, #FFFFFF 0%, #FFFFFF 60%, #E7E8ED 100%)',
              }
            : undefined
        }
      >
        <div
          style={
            prefersReducedMotion
              ? undefined
              : { pointerEvents: innovationExited ? 'none' : 'auto' }
          }
          className={
            prefersReducedMotion
              ? 'mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12'
              : 'sticky top-0 flex h-[100svh] w-full flex-col justify-center overflow-hidden'
          }
        >
          {/* Fading Backdrop Layer (reveals Section F directly behind the zooming-out cards) */}
          {!prefersReducedMotion && (
            <motion.div
              style={{
                opacity: innovationBgOpacity,
                background:
                  'linear-gradient(180deg, #FFFFFF 0%, #FFFFFF 62%, #E9EAF0 100%)',
              }}
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
            />
          )}

          <div className="relative z-10 mx-auto w-full max-w-[1440px] px-5 pt-16 pb-6 sm:px-8 sm:pt-20 lg:px-12">
            {/* Centered Headline + Floating Pill Tab Bar */}
            <motion.div
              style={
                prefersReducedMotion
                  ? undefined
                  : {
                      opacity: innovationChromeOpacity,
                      scale: innovationChromeScale,
                    }
              }
              className="mx-auto max-w-3xl text-center will-change-transform"
            >
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#C9A45C] tabular-nums">
                03 · Innovation & Technology
              </p>
              <h2 className="mt-2 font-display text-[clamp(2rem,4vw,3.3rem)] leading-[1.08] tracking-[0.015em] text-[#14264A]">
                Robotics, coding, and practical fluency.
              </h2>

              {/* Segmented Pill Selector */}
              <div className="mt-5 flex justify-center">
                <div
                  role="tablist"
                  aria-label="Innovation & Technology Disciplines"
                  className="gma-glass-2 inline-flex flex-wrap items-center justify-center gap-1 rounded-[18px] p-1.5"
                >
                  {INNOVATION_DISCIPLINES.map((disc, idx) => {
                    const isActive = idx === selectedInnovationIndex;
                    const label =
                      INNOVATION_CARD_DECK[idx]?.shortLabel ?? disc.title;
                    return (
                      <button
                        key={disc.index}
                        role="tab"
                        aria-selected={isActive}
                        type="button"
                        onClick={() => scrollToInnovationCard(idx)}
                        className={`relative rounded-[12px] px-3.5 py-1.5 text-xs sm:text-sm font-semibold transition-colors duration-150 cursor-pointer ${
                          isActive
                            ? 'text-[#FAFAF7]'
                            : 'text-[#17243A]/68 hover:text-[#14264A]'
                        }`}
                      >
                        {isActive && (
                          <motion.span
                            layoutId="innovation-tab-pill"
                            transition={{ duration: 0.16, ease: GMA_EASE }}
                            className="absolute inset-0 rounded-[12px] bg-gradient-to-b from-[#28457D] to-[#172C55] shadow-[inset_0_1px_0_rgba(255,255,255,0.26),0_6px_16px_-4px_rgba(16,29,55,0.4)]"
                            aria-hidden="true"
                          />
                        )}
                        <span className="relative z-10">{label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </motion.div>

            {/* 5-Card Fanned Spotlight Deck — Continuous GPU Scroll + Parting Zoom-Out */}
            <motion.div
              style={
                prefersReducedMotion
                  ? undefined
                  : {
                      scale: innovationDeckScale,
                      y: innovationDeckY,
                      opacity: innovationDeckOpacity,
                    }
              }
              className="will-change-transform"
            >
              <InnovationScrollDeck
                visuals={INNOVATION_CARD_DECK}
                smoothIndex={innovationSmoothIndex}
                zoomOut={innovationZoomOut}
                fanSpread={fanSpread}
                onSelect={scrollToInnovationCard}
              />
            </motion.div>

            {/* Bottom Studio Action + Scroll Cue */}
            <motion.div
              style={
                prefersReducedMotion
                  ? undefined
                  : {
                      opacity: innovationChromeOpacity,
                      scale: innovationChromeScale,
                    }
              }
              className="relative z-40 mt-5 sm:mt-6 flex flex-col items-center gap-2.5 will-change-transform"
            >
              <a
                href={getRouteHref('innovation')}
                onClick={(e) => {
                  if (!isPlainNavigationClick(e)) return;
                  e.preventDefault();
                  onNavigate('innovation');
                }}
                className="gma-btn-white gma-btn-secondary group inline-flex items-center gap-2.5 px-6 py-3 text-xs font-semibold uppercase tracking-[0.14em] cursor-pointer"
              >
                <span>Explore Robotics & Coding at GMA</span>
                <ArrowRight
                  className="h-3.5 w-3.5 text-[#C9A45C] transition-transform duration-150 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </a>
              {!prefersReducedMotion && (
                <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#17243A]/48 tabular-nums">
                  {String(selectedInnovationIndex + 1).padStart(2, '0')} /{' '}
                  {String(INNOVATION_DISCIPLINES.length).padStart(2, '0')} ·{' '}
                  {selectedInnovationIndex === INNOVATION_DISCIPLINES.length - 1
                    ? 'Scroll to zoom out into Life at GMA'
                    : 'Scroll through all 5 studios'}
                </p>
              )}
            </motion.div>
          </div>
        </div>
      </section>

      {/* SECTION F — SIGNATURE D: LIFE AT GMA (FINITE 5-SCROLL + PORTAL ZOOM) */}
      <section
        ref={helixRunwayRef}
        className={
          prefersReducedMotion
            ? 'gma-grain-overlay gma-light-warm relative bg-[#FAFAF7] py-20 sm:py-24'
            : 'relative z-10 -mt-[160svh] h-[400svh]'
        }
      >
        <motion.div
          style={
            prefersReducedMotion
              ? undefined
              : {
                  opacity: helixStageOpacity,
                  pointerEvents: helixExited ? 'none' : 'auto',
                }
          }
          className={
            prefersReducedMotion
              ? 'relative mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12'
              : 'gma-grain-overlay gma-light-warm sticky top-0 flex h-[100svh] w-full flex-col justify-between overflow-hidden bg-[#FAFAF7]'
          }
        >
          {/* Full-Stage Transparent WebGL2 Helix + Zoom Portal Canvas */}
          <motion.div
            style={prefersReducedMotion ? undefined : { scale: helixRevealScale }}
            className={
              prefersReducedMotion
                ? 'h-[560px] w-full'
                : 'absolute inset-0 z-10 will-change-transform'
            }
          >
            <DitherHelixCarousel
              items={LIFE_AT_GMA_HELIX_ITEMS}
              brand="GMA · Bulawayo"
              accent="#14264A"
              cardRatio={1.68}
              focusBand={0.42}
              rise={0.68}
              twist={0.76}
              finite={true}
              entry={false}
              hideHud={true}
              centerYOffset={prefersReducedMotion ? 0 : -0.24}
              progressValue={prefersReducedMotion ? undefined : helixCardProgress}
              zoomValue={prefersReducedMotion ? undefined : helixZoomProgress}
              onSelectCard={prefersReducedMotion ? undefined : scrollToLifeCard}
              className="h-full w-full bg-transparent text-[#14264A]"
            />
          </motion.div>

          {/* Deep Navy Lock Overlay for Seamless Section G Portal Reveal */}
          {!prefersReducedMotion && (
            <motion.div
              style={{ opacity: helixNavyOverlayOpacity }}
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-[15] bg-[#14264A]"
            />
          )}

          {/* Floating Header Lockup (fades up cleanly as Card 05 begins zooming) */}
          <motion.div
            style={
              prefersReducedMotion
                ? undefined
                : { opacity: helixChromeOpacity, y: helixChromeY }
            }
            className="pointer-events-none relative z-20 mx-auto w-full max-w-[1440px] px-5 pt-24 sm:px-8 sm:pt-28 lg:px-12"
          >
            <div className="pointer-events-auto flex flex-col gap-5 border-b border-[#14264A]/12 pb-6 lg:flex-row lg:items-end lg:justify-between">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#C9A45C] tabular-nums">
                  04 · Life at GMA
                </p>
                <h2 className="mt-2 font-display text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-[#14264A]">
                  Artistry, rhythm, and outdoor vitality.
                </h2>
              </div>

              <a
                href={getRouteHref('student-life')}
                onClick={(e) => {
                  if (!isPlainNavigationClick(e)) return;
                  e.preventDefault();
                  onNavigate('student-life');
                }}
                className="gma-btn-white gma-btn-secondary group inline-flex items-center gap-2.5 self-start lg:self-auto px-5 py-3 text-sm font-semibold cursor-pointer"
              >
                <span>Discover Student Life</span>
                <ArrowRight
                  className="h-4 w-4 text-[#C9A45C] transition-transform duration-150 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </a>
            </div>
          </motion.div>

          {/* Interactive 5-Step Progress Rail & Active Card Title */}
          <motion.div
            style={
              prefersReducedMotion
                ? undefined
                : { opacity: helixChromeOpacity }
            }
            className="pointer-events-none relative z-20 mx-auto w-full max-w-[1440px] px-5 pb-7 sm:px-8 sm:pb-9 lg:px-12"
          >
            <div className="pointer-events-auto flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#17243A]/55 tabular-nums">
                  {String(activeLifeIndex + 1).padStart(2, '0')} /{' '}
                  {String(LIFE_AT_GMA_HELIX_ITEMS.length).padStart(2, '0')} ·{' '}
                  {activeLifeIndex === LIFE_AT_GMA_HELIX_ITEMS.length - 1
                    ? 'Keep scrolling to enter 2027'
                    : 'Scroll through all 5 chapters'}
                </p>
                <h3 className="mt-1 font-display text-2xl sm:text-3xl font-semibold tracking-tight text-[#14264A]">
                  {LIFE_AT_GMA_HELIX_ITEMS[activeLifeIndex]?.title}
                </h3>
              </div>

              <div className="gma-glass-2 inline-flex items-center gap-1.5 rounded-[16px] p-1.5 self-start sm:self-auto">
                {LIFE_AT_GMA_HELIX_ITEMS.map((item, idx) => {
                  const isActive = idx === activeLifeIndex;
                  return (
                    <button
                      key={item.title}
                      type="button"
                      onClick={() => scrollToLifeCard(idx)}
                      aria-label={`View ${item.title}`}
                      className={`rounded-[11px] px-3 py-1.5 text-xs font-semibold tabular-nums transition-all duration-200 cursor-pointer ${
                        isActive
                          ? 'gma-btn-navy text-[#FAFAF7]'
                          : 'text-[#14264A]/68 hover:bg-[#14264A]/6 hover:text-[#14264A]'
                      }`}
                    >
                      0{idx + 1}
                    </button>
                  );
                })}
              </div>
            </div>
          </motion.div>
        </motion.div>
      </section>

      {/* SECTION G — SIGNATURE C: ADMISSIONS 2027 INSTITUTIONAL CAMPAIGN */}
      <section
        className={
          prefersReducedMotion
            ? 'gma-grain-overlay gma-light-navy relative z-10 bg-[#14264A] py-20 sm:py-28 lg:py-32 text-[#FAFAF7]'
            : 'gma-grain-overlay gma-light-navy relative z-0 -mt-[130svh] min-h-[130svh] flex items-center bg-[#14264A] pt-[34svh] pb-24 sm:pb-28 lg:pb-32 text-[#FAFAF7]'
        }
      >
        <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-end">
            <RevealBlock className="lg:col-span-7">
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#C9A45C] tabular-nums">
                Admissions Campaign · {SCHOOL_IDENTITY.location}
              </p>

              <div className="mt-4 flex flex-wrap items-baseline gap-x-6 gap-y-2">
                <span className="font-display text-[clamp(3.25rem,7vw,6.25rem)] leading-none tracking-[0.01em] text-[#C9A45C] tabular-nums">
                  2027
                </span>
                <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl leading-[1.1] tracking-[0.015em] text-[#FAFAF7]">
                  Enrolment Enquiries Open.
                </h2>
              </div>

              <p className="mt-6 max-w-xl text-base sm:text-lg leading-relaxed text-[#FAFAF7]/82">
                <BrandWordmark className="text-[#FAFAF7]" /> invites Bulawayo families to enquire for 2027 placement across Toddler, ECD A, ECD B, and Primary School. Speak directly with our admissions office or submit an enquiry online.
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-5">
                <a
                  href={getRouteHref('admissions')}
                  onClick={(e) => {
                    if (!isPlainNavigationClick(e)) return;
                    e.preventDefault();
                    onNavigate('admissions');
                  }}
                  className="gma-btn-gold inline-flex items-center gap-3 px-8 py-4 text-xs font-semibold uppercase tracking-[0.14em] whitespace-nowrap cursor-pointer"
                >
                  <span>Begin 2027 Enquiry</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>

                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="gma-btn-glass-dark inline-flex items-center gap-2 px-7 py-4 text-xs font-semibold uppercase tracking-[0.14em] whitespace-nowrap"
                >
                  <span>WhatsApp Admissions</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </RevealBlock>

            <RevealBlock delay={0.1} className="lg:col-span-5">
              <div className="gma-glass-panel-dark p-7 sm:p-9">
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#C9A45C] mb-5">
                  2027 Admissions Directory
                </p>
                <dl className="divide-y divide-[#FAFAF7]/12 text-sm">
                  <div className="flex items-center justify-between gap-4 py-3.5">
                    <dt className="text-[#FAFAF7]/58">Intake Year</dt>
                    <dd className="font-semibold text-[#FAFAF7] tabular-nums">
                      2027
                    </dd>
                  </div>
                  <div className="flex items-center justify-between gap-4 py-3.5">
                    <dt className="text-[#FAFAF7]/58">Stages</dt>
                    <dd className="font-semibold text-[#FAFAF7] text-right">
                      Toddler · ECD A · ECD B · Primary
                    </dd>
                  </div>
                  <div className="flex items-center justify-between gap-4 py-3.5">
                    <dt className="text-[#FAFAF7]/58">Telephone</dt>
                    <dd className="font-semibold text-[#FAFAF7] tabular-nums">
                      <a
                        href={SCHOOL_IDENTITY.phoneHref}
                        className="hover:text-[#C9A45C] transition-colors"
                      >
                        {SCHOOL_IDENTITY.phoneDisplay}
                      </a>
                    </dd>
                  </div>
                  <div className="flex items-center justify-between gap-4 py-3.5">
                    <dt className="text-[#FAFAF7]/58">Email</dt>
                    <dd className="font-semibold text-[#FAFAF7] break-all text-right">
                      <a
                        href={SCHOOL_IDENTITY.emailHref}
                        className="hover:text-[#C9A45C] transition-colors"
                      >
                        {SCHOOL_IDENTITY.email}
                      </a>
                    </dd>
                  </div>
                </dl>
              </div>
            </RevealBlock>
          </div>
        </div>
      </section>

      {/* SECTION H — GET IN TOUCH WITH INTERACTIVE GLOBE */}
      <ContactWithGlobe
        id="get-in-touch"
        subtitle="05 · Get in Touch"
        title="Connect with Growing Minds Academy."
        description="Have a question about 2027 admissions, our Toddler through Primary continuum, or arranging a campus visit in Bulawayo? Reach our team directly."
      />
    </div>
  );
};
