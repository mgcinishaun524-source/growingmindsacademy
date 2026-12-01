import React, { useState } from 'react';
import { ArrowRight, Maximize2 } from 'lucide-react';
import {
  MEDIA_ASSETS,
  SCHOOL_IDENTITY,
  STUDENT_LIFE_PILLARS,
} from '../data/academyData';
import { PageId } from '../types/navigation';
import { EditorialImage } from '../components/EditorialImage';
import { LightboxItem, LightboxModal } from '../components/LightboxModal';
import { RevealBlock } from '../components/MotionPrimitives';
import { InnerPageHero } from '../components/InnerPageHero';
import { getRouteHref } from '../seo/routeData.mjs';
import { isPlainNavigationClick } from '../lib/navigation';

interface StudentLifePageProps {
  onNavigate: (page: PageId) => void;
}

type LifeFilter = 'all' | 'Sports' | 'Creative Arts' | 'Music' | 'Campus & Clubs';

export const StudentLifePage: React.FC<StudentLifePageProps> = ({
  onNavigate,
}) => {
  const [filter, setFilter] = useState<LifeFilter>('all');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filteredPillars = STUDENT_LIFE_PILLARS.filter((item) => {
    if (filter === 'all') return true;
    if (filter === 'Campus & Clubs') {
      return (
        item.title === 'School Events & Community' ||
        item.title === 'Extracurricular Activities'
      );
    }
    return item.title === filter;
  });

  const lightboxItems: LightboxItem[] = filteredPillars.map((pillar) => ({
    src: pillar.image.src,
    alt: pillar.image.alt,
    category: pillar.category,
    title: pillar.title,
    description: pillar.description,
  }));

  const scrollToPillars = () => {
    const el = document.getElementById('student-life-pillars');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="bg-[#FAFAF7]">
      {/* Page Header */}
      <InnerPageHero
        title="Character, artistry, and movement beyond the desk."
        description="Life at Growing Minds Academy extends across sports fields, creative studios, musical ensembles, and seasonal school gatherings that invite every learner to participate fully."
        imageSrc={MEDIA_ASSETS.artsMusic.src}
        imageAlt={MEDIA_ASSETS.artsMusic.alt}
        primaryAction={{
          label: 'Enquire for 2027 Admissions',
          href: getRouteHref('admissions'),
          onClick: () => onNavigate('admissions'),
        }}
        secondaryAction={{
          label: 'Explore Campus Life',
          href: '#student-life-pillars',
          onClick: scrollToPillars,
        }}
        footerLabel={`Filter Experiences · ${SCHOOL_IDENTITY.location}`}
        footerItems={(
          ['all', 'Sports', 'Creative Arts', 'Music', 'Campus & Clubs'] as LifeFilter[]
        ).map((tab) => ({
          label: tab === 'all' ? 'All Experiences' : tab,
          active: filter === tab,
          onClick: () => {
            setFilter(tab);
            scrollToPillars();
          },
        }))}
      />

      {/* Photography-Led Editorial Magazine Grid with Lightbox */}
      <section
        id="student-life-pillars"
        className="scroll-mt-20 gma-grain-overlay gma-light-warm border-b border-[#14264A]/12 py-16 sm:py-24"
      >
        <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className="space-y-16">
            {filteredPillars.map((pillar, idx) => {
              const isOdd = idx % 2 === 1;
              return (
                <article
                  key={pillar.index}
                  className="grid grid-cols-1 gap-8 border-b border-[#14264A]/12 pb-16 last:border-b-0 last:pb-0 lg:grid-cols-12 lg:items-center lg:gap-14"
                >
                  <div
                    className={`lg:col-span-7 ${
                      isOdd ? 'lg:order-2' : 'lg:order-1'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => setLightboxIndex(idx)}
                      aria-label={`Inspect ${pillar.title} photography`}
                      className="group relative block w-full text-left cursor-pointer"
                    >
                      <EditorialImage
                        src={pillar.image.src}
                        alt={pillar.image.alt}
                        caption={`${pillar.image.caption} · Click to inspect`}
                        slotLabel={`Student Life ${pillar.index}`}
                        aspectClassName="aspect-[16/10]"
                      />
                      <span className="gma-glass-1 absolute top-4 right-4 inline-flex items-center gap-1.5 px-3.5 py-2 text-[11px] font-semibold text-[#14264A] opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                        <Maximize2 className="h-3 w-3" aria-hidden="true" />
                        <span>Inspect Plate</span>
                      </span>
                    </button>
                  </div>

                  <RevealBlock
                    delay={0.05}
                    className={`lg:col-span-5 ${
                      isOdd ? 'lg:order-1' : 'lg:order-2'
                    }`}
                  >
                    <p className="text-xs font-semibold tracking-wide text-[#C9A45C] tabular-nums">
                      {pillar.index} · {pillar.category}
                    </p>
                    <h2 className="mt-2.5 font-display text-3xl sm:text-4xl font-semibold text-[#14264A]">
                      {pillar.title}
                    </h2>
                    <p className="mt-4 text-base leading-[1.75] text-[#17243A]/80">
                      {pillar.description}
                    </p>
                  </RevealBlock>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Photo Strip & Admissions Link */}
      <section className="bg-[#FFFFFF] py-16 sm:py-20">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6">
              <p className="text-xs font-semibold tracking-wide text-[#243D70]">
                Campus Experience · 2027
              </p>
              <h2 className="mt-2 font-display text-3xl font-semibold text-[#14264A]">
                See our Bulawayo learning environment in person.
              </h2>
              <p className="mt-3 text-base text-[#17243A]/75">
                Families interested in 2027 admission are warmly invited to enquire about school tours and extracurricular offerings.
              </p>
              <a
                href={getRouteHref('admissions')}
                onClick={(e) => {
                  if (!isPlainNavigationClick(e)) return;
                  e.preventDefault();
                  onNavigate('admissions');
                }}
                className="gma-btn-navy mt-6 inline-flex items-center gap-2 px-6 py-3.5 text-sm font-semibold cursor-pointer"
              >
                <span>Enquire for 2027 Admissions</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>

            <div className="lg:col-span-6 grid grid-cols-2 gap-4">
              <EditorialImage
                src={MEDIA_ASSETS.athletics.src}
                alt={MEDIA_ASSETS.athletics.alt}
                aspectClassName="aspect-[4/3]"
              />
              <EditorialImage
                src={MEDIA_ASSETS.artsMusic.src}
                alt={MEDIA_ASSETS.artsMusic.alt}
                aspectClassName="aspect-[4/3]"
              />
            </div>
          </div>
        </div>
      </section>

      <LightboxModal
        items={lightboxItems}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onSelectIndex={(idx) => setLightboxIndex(idx)}
      />
    </div>
  );
};
