import React, { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { INNOVATION_DISCIPLINES, MEDIA_ASSETS } from '../data/academyData';
import { GMA_EASE } from '../motion/gmaMotion';
import { PageId } from '../types/navigation';
import { EditorialImage } from '../components/EditorialImage';
import { BrandWordmark } from '../components/BrandWordmarkText';
import { InnerPageHero } from '../components/InnerPageHero';
import { getRouteHref } from '../seo/routeData.mjs';
import { isPlainNavigationClick } from '../lib/navigation';

interface InnovationPageProps {
  onNavigate: (page: PageId) => void;
}

export const InnovationPage: React.FC<InnovationPageProps> = ({ onNavigate }) => {
  const [activeDisciplineIndex, setActiveDisciplineIndex] = useState(0);
  const prefersReducedMotion = useReducedMotion();
  const activeDiscipline = INNOVATION_DISCIPLINES[activeDisciplineIndex];

  const selectAndScrollToPillar = (idx: number) => {
    setActiveDisciplineIndex(idx);
    const el = document.getElementById('innovation-pillars');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="bg-[#101D37] text-[#FAFAF7]">
      {/* Hero Banner */}
      <InnerPageHero
        title="Where young minds build with logic and craft."
        description="At Growing Minds Academy, technology is approached as a discipline of thinking—uniting robotics, coding, ICT, and digital literacy in practical studio sessions."
        imageSrc={MEDIA_ASSETS.roboticsLab.src}
        imageAlt={MEDIA_ASSETS.roboticsLab.alt}
        primaryAction={{
          label: 'Enquire About 2027 Enrolment',
          href: getRouteHref('admissions'),
          onClick: () => onNavigate('admissions'),
        }}
        secondaryAction={{
          label: 'Explore Studio Pillars',
          href: '#innovation-pillars',
          onClick: () => selectAndScrollToPillar(activeDisciplineIndex),
        }}
        footerLabel="Five Pillars of Applied Technology"
        footerItems={INNOVATION_DISCIPLINES.map((disc, idx) => ({
          sublabel: disc.index,
          label: disc.title.startsWith('Information') ? 'ICT' : disc.title,
          onClick: () => selectAndScrollToPillar(idx),
          active: idx === activeDisciplineIndex,
        }))}
      />

      {/* Interactive Five-Discipline Studio Explorer */}
      <section
        id="innovation-pillars"
        className="scroll-mt-20 border-b border-[#FAFAF7]/12 bg-[#0F1E3B] py-16 sm:py-24"
      >
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className="max-w-2xl mb-12">
            <p className="text-xs font-semibold tracking-wide text-[#C9A45C] tabular-nums">
              01. Five Pillars of Applied Technology
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold text-[#FAFAF7]">
              From tactile engineering to disciplined code.
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-stretch">
            <div className="lg:col-span-5 space-y-2.5">
              {INNOVATION_DISCIPLINES.map((disc, idx) => {
                const isSelected = idx === activeDisciplineIndex;
                return (
                  <button
                    key={disc.index}
                    type="button"
                    onClick={() => setActiveDisciplineIndex(idx)}
                    className={`flex w-full items-center justify-between gap-4 rounded-[16px] px-5 py-4 text-left transition-all duration-200 cursor-pointer ${
                      isSelected
                        ? 'gma-glass-3 text-[#FAFAF7]'
                        : 'border border-transparent text-[#FAFAF7]/70 hover:border-[#FAFAF7]/12 hover:bg-[#FAFAF7]/6 hover:text-[#FAFAF7]'
                    }`}
                  >
                    <div>
                      <span className="mr-3 text-xs font-semibold text-[#C9A45C] tabular-nums">
                        {disc.index}
                      </span>
                      <span className="font-display text-lg sm:text-xl font-semibold">
                        {disc.title}
                      </span>
                    </div>
                    <ArrowRight
                      className={`h-4 w-4 shrink-0 ${
                        isSelected ? 'text-[#C9A45C]' : 'text-[#FAFAF7]/30'
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                );
              })}
            </div>

            <div className="lg:col-span-7 gma-glass-3 p-8 sm:p-10">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeDiscipline.index}
                  initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
                  transition={{ duration: 0.22, ease: GMA_EASE }}
                  className="flex h-full flex-col justify-between"
                >
                  <div>
                    <p className="text-xs font-semibold tracking-wide text-[#C9A45C] tabular-nums">
                      Discipline {activeDiscipline.index} · {activeDiscipline.subtitle}
                    </p>
                    <h3 className="mt-3 font-display text-2xl sm:text-3xl font-semibold text-[#FAFAF7]">
                      {activeDiscipline.title}
                    </h3>
                    <p className="mt-5 text-base sm:text-lg leading-relaxed text-[#FAFAF7]/85">
                      {activeDiscipline.description}
                    </p>
                  </div>

                  <div className="mt-10 border-t border-[#FAFAF7]/15 pt-6">
                    <p className="text-xs font-semibold text-[#C9A45C]">
                      Practical Studio Focus
                    </p>
                    <p className="mt-2 text-sm text-[#FAFAF7]/80">
                      {activeDiscipline.practicalFocus}
                    </p>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </section>

      {/* Practical Learning Manifesto (Light Contrast Section) */}
      <section className="bg-[#FAFAF7] py-16 sm:py-24 text-[#17243A]">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6">
              <p className="text-xs font-semibold tracking-wide text-[#C9A45C] tabular-nums">
                02. Philosophy of Practice
              </p>
              <h2 className="mt-3 font-display text-3xl sm:text-4xl font-semibold text-[#14264A]">
                Understanding how systems work creates confident problem-solvers.
              </h2>
              <p className="mt-5 text-base leading-[1.75] text-[#17243A]/80">
                Children grow up surrounded by devices that conceal how they operate. Through age-appropriate robotics, coding, and ICT instruction,{' '}
                <BrandWordmark className="text-[1.14em] text-[#14264A]" /> invites learners behind the screen—teaching them to reason step by step, test hypotheses, collaborate respectfully, and build tangible work with patience.
              </p>

              <div className="mt-8 flex flex-wrap gap-4">
                <a
                  href={getRouteHref('admissions')}
                  onClick={(e) => {
                    if (!isPlainNavigationClick(e)) return;
                    e.preventDefault();
                    onNavigate('admissions');
                  }}
                  className="gma-btn-navy inline-flex items-center gap-2 px-6 py-3.5 text-sm font-semibold cursor-pointer"
                >
                  <span>Enquire About 2027 Enrolment</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  href={getRouteHref('academics')}
                  onClick={(e) => {
                    if (!isPlainNavigationClick(e)) return;
                    e.preventDefault();
                    onNavigate('academics');
                  }}
                  className="gma-btn-white gma-btn-secondary inline-flex items-center gap-2 px-6 py-3.5 text-sm font-semibold cursor-pointer"
                >
                  <span>View Academic Stages</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-6">
              <EditorialImage
                src={MEDIA_ASSETS.innovationStudio.src}
                alt={MEDIA_ASSETS.innovationStudio.alt}
                caption="Integrating analytical reading, mathematics, and structured technological inquiry"
                slotLabel="STEM Integration Slot"
                aspectClassName="aspect-[4/3]"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
