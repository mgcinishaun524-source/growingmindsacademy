import React from 'react';
import { ArrowRight } from 'lucide-react';
import {
  ACADEMIC_PROGRAMMES,
  MEDIA_ASSETS,
  SCHOOL_IDENTITY,
} from '../data/academyData';
import { PageId } from '../types/navigation';
import { EditorialImage } from '../components/EditorialImage';
import { renderBrandText } from '../components/BrandWordmarkText';
import { InnerPageHero } from '../components/InnerPageHero';
import { getRouteHref } from '../seo/routeData.mjs';
import { isPlainNavigationClick } from '../lib/navigation';

interface AcademicsPageProps {
  onNavigate: (page: PageId, options?: { programme?: string }) => void;
}

export const AcademicsPage: React.FC<AcademicsPageProps> = ({ onNavigate }) => {
  const scrollToProgramme = (id: string) => {
    const el = document.getElementById(`programme-${id}`);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="bg-[#FAFAF7]">
      {/* Page Header */}
      <InnerPageHero
        title="Four connected stages from Toddler to Primary School."
        description="Each academic phase at Growing Minds Academy honours the developmental rhythm of childhood while steadily building curiosity, foundational fluency, and independent thought."
        imageSrc={MEDIA_ASSETS.earlyYears.src}
        imageAlt={MEDIA_ASSETS.earlyYears.alt}
        primaryAction={{
          label: 'Enquire for 2027',
          href: getRouteHref('admissions'),
          onClick: () => onNavigate('admissions'),
        }}
        secondaryAction={{
          label: 'Explore Programmes',
          href: '#programme-toddler',
          onClick: () => scrollToProgramme('toddler'),
        }}
        footerLabel={`Four Connected Stages · ${SCHOOL_IDENTITY.location}`}
        footerItems={ACADEMIC_PROGRAMMES.map((prog) => ({
          sublabel: prog.index,
          label: prog.title,
          href: `#programme-${prog.id}`,
          onClick: () => scrollToProgramme(prog.id),
        }))}
      />

      {/* Editorial Programme Spreads */}
      <div className="divide-y divide-[#14264A]/12">
        {ACADEMIC_PROGRAMMES.map((prog, idx) => {
          const isEven = idx % 2 === 0;
          return (
            <section
              key={prog.id}
              id={`programme-${prog.id}`}
              className={`scroll-mt-20 py-16 sm:py-24 ${
                isEven ? 'bg-[#FAFAF7]' : 'bg-[#FFFFFF]'
              }`}
            >
              <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
                <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center lg:gap-16">
                  {/* Text Column */}
                  <div
                    className={`lg:col-span-5 ${
                      isEven ? 'lg:order-1' : 'lg:order-2'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-xs font-semibold text-[#C9A45C] tabular-nums">
                        Stage {prog.index}
                      </span>
                      <span className="text-[#14264A]/25" aria-hidden="true">
                        /
                      </span>
                      <span className="text-xs font-medium text-[#243D70]">
                        {prog.stageLabel}
                      </span>
                    </div>

                    <h2 className="mt-3 font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#14264A]">
                      {prog.title}
                    </h2>

                    <p className="mt-4 text-base sm:text-lg font-medium leading-relaxed text-[#17243A]">
                      {prog.summary}
                    </p>

                    <p className="mt-4 text-sm sm:text-base leading-[1.75] text-[#17243A]/75">
                      {renderBrandText(prog.editorialDetail)}
                    </p>

                    {prog.fee && (
                      <div className="mt-6 inline-flex items-baseline gap-2 rounded-[12px] border border-[#14264A]/12 bg-[#FFFFFF] px-4 py-3">
                        <span className="text-xs font-semibold text-[#243D70]">
                          {prog.feeLabel}
                        </span>
                        <span className="font-display text-2xl font-semibold text-[#14264A] tabular-nums">
                          {prog.fee}
                        </span>
                      </div>
                    )}

                    <div className="mt-8 border-t border-[#14264A]/12 pt-6">
                      <p className="text-xs font-semibold tracking-wide text-[#14264A] mb-3">
                        Developmental Focus
                      </p>
                      <ul className="space-y-2.5 text-sm text-[#17243A]/80">
                        {prog.focusAreas.map((area, areaIndex) => (
                          <li key={area} className="flex items-baseline gap-3">
                            <span className="text-xs font-semibold text-[#C9A45C] tabular-nums">
                              0{areaIndex + 1}
                            </span>
                            <span>{area}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-8">
                      <a
                        href={getRouteHref('admissions')}
                        onClick={(e) => {
                          if (!isPlainNavigationClick(e)) return;
                          e.preventDefault();
                          onNavigate('admissions', { programme: prog.title });
                        }}
                        className="gma-btn-navy inline-flex items-center gap-2 px-6 py-3.5 text-sm font-semibold cursor-pointer"
                      >
                        <span>Enquire for 2027 {prog.title}</span>
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </a>
                    </div>
                  </div>

                  {/* Photography Column */}
                  <div
                    className={`lg:col-span-7 ${
                      isEven ? 'lg:order-2' : 'lg:order-1'
                    }`}
                  >
                    <EditorialImage
                      src={prog.imageSrc}
                      alt={prog.imageAlt}
                      caption={prog.imageCaption}
                      slotLabel={prog.photoSlotNote}
                      aspectClassName="aspect-[4/3]"
                      priority={idx === 0}
                    />
                  </div>
                </div>
              </div>
            </section>
          );
        })}
      </div>

      {/* Honest Curriculum & Placement Note */}
      <section className="border-t border-[#14264A]/12 bg-[#E9E8E2]/55 py-14 sm:py-16">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wide text-[#243D70]">
              Academic Placement & Prospectus Note
            </p>
            <p className="mt-2 text-sm sm:text-base leading-relaxed text-[#17243A]/80">
              Detailed term schedules, age-placement guidance, and verified curriculum documentation for 2027 are shared directly with parents by our Bulawayo admissions desk upon enquiry.
            </p>
          </div>
          <a
            href={getRouteHref('admissions')}
            onClick={(e) => {
              if (!isPlainNavigationClick(e)) return;
              e.preventDefault();
              onNavigate('admissions');
            }}
            className="gma-btn-navy inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>Request 2027 Academic Guide</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </section>
    </div>
  );
};
