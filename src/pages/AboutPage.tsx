import React from 'react';
import { ArrowRight } from 'lucide-react';
import {
  CORE_VALUES,
  LEADERSHIP_PLACEHOLDERS,
  MEDIA_ASSETS,
  SCHOOL_IDENTITY,
} from '../data/academyData';
import { PageId } from '../types/navigation';
import { EditorialImage } from '../components/EditorialImage';
import { CrestMark } from '../components/CrestMark';
import { BrandWordmark } from '../components/BrandWordmarkText';
import { InnerPageHero } from '../components/InnerPageHero';
import { getRouteHref } from '../seo/routeData.mjs';
import { isPlainNavigationClick } from '../lib/navigation';

interface AboutPageProps {
  onNavigate: (page: PageId) => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ onNavigate }) => {
  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="bg-[#FAFAF7]">
      {/* Page Header */}
      <InnerPageHero
        title="Built for attentive, forward-looking beginnings."
        description="Growing Minds Academy (GMA) is a private educational institution in Bulawayo dedicated to early childhood development and primary education that honours both timeless academic discipline and modern technological fluency."
        imageSrc={MEDIA_ASSETS.heroCampus.src}
        imageAlt={MEDIA_ASSETS.heroCampus.alt}
        primaryAction={{
          label: 'Arrange a Campus Visit',
          href: getRouteHref('admissions'),
          onClick: () => onNavigate('admissions'),
        }}
        secondaryAction={{
          label: 'Our Story & Purpose',
          href: '#about-story',
          onClick: () => scrollToSection('about-story'),
        }}
        footerLabel={SCHOOL_IDENTITY.location}
        footerItems={[
          {
            sublabel: '01',
            label: 'Our Story',
            href: '#about-story',
            onClick: () => scrollToSection('about-story'),
          },
          {
            sublabel: '02',
            label: 'Vision & Mission',
            href: '#about-mission',
            onClick: () => scrollToSection('about-mission'),
          },
          {
            sublabel: '04',
            label: 'Core Values',
            href: '#about-values',
            onClick: () => scrollToSection('about-values'),
          },
          {
            sublabel: '05',
            label: 'Leadership',
            href: '#about-leadership',
            onClick: () => scrollToSection('about-leadership'),
          },
        ]}
      />

      {/* Photographic Storytelling & School Story */}
      <section id="about-story" className="scroll-mt-20 border-b border-[#14264A]/12 py-16 sm:py-24">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-7">
              <EditorialImage
                src={MEDIA_ASSETS.heroCampus.src}
                alt={MEDIA_ASSETS.heroCampus.alt}
                caption="Architectural Campus Environment · Ready for verified GMA campus photography"
                slotLabel="Campus Story Slot 01"
                aspectClassName="aspect-[16/10]"
                priority
              />
            </div>

            <div className="lg:col-span-5 lg:pl-4 space-y-6">
              <p className="text-xs font-semibold tracking-wide text-[#243D70] tabular-nums">
                01. Our Story & Purpose
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#14264A]">
                An institution designed with intention from day one.
              </h2>
              <p className="text-sm sm:text-base leading-[1.75] text-[#17243A]/80">
                <BrandWordmark className="text-[1.14em] text-[#14264A]" /> was established to offer families in Bulawayo a calm, structured, and genuinely innovative learning environment spanning Toddler, ECD A, ECD B, and Primary School.
              </p>
              <p className="text-sm sm:text-base leading-[1.75] text-[#17243A]/80">
                We believe early and primary education shapes how young people approach challenge for the rest of their lives. When curiosity is met with careful mentorship rather than haste, children develop lasting confidence, thoughtful character, and intellectual independence.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision Editorial Split */}
      <section id="about-mission" className="scroll-mt-20 border-b border-[#14264A]/12 bg-[#14264A] py-16 sm:py-24 text-[#FAFAF7]">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-16">
            <div className="border-t border-[#C9A45C] pt-6">
              <p className="text-xs font-semibold tracking-wide text-[#C9A45C] tabular-nums">
                02. Vision
              </p>
              <h2 className="mt-3 font-display text-2xl sm:text-3xl font-semibold text-[#FAFAF7]">
                Where tomorrow’s possibilities begin to take shape.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#FAFAF7]/80">
                To nurture articulate, curious, and ethically grounded young learners in Bulawayo who are equipped with strong foundational academics, creative expression, and practical technological literacy.
              </p>
            </div>

            <div className="border-t border-[#FAFAF7]/25 pt-6">
              <p className="text-xs font-semibold tracking-wide text-[#C9A45C] tabular-nums">
                03. Mission
              </p>
              <h2 className="mt-3 font-display text-2xl sm:text-3xl font-semibold text-[#FAFAF7]">
                Attentive teaching, purposeful tools, and human warmth.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#FAFAF7]/80">
                To provide a cohesive educational pathway from Toddler through Primary School—combining child-centred inquiry, structured literacy and numeracy, hands-on robotics and coding, creative arts, and outdoor sport in close partnership with families.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section id="about-values" className="scroll-mt-20 border-b border-[#14264A]/12 bg-[#FFFFFF] py-16 sm:py-24">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className="max-w-2xl mb-12">
            <p className="text-xs font-semibold tracking-wide text-[#C9A45C] tabular-nums">
              04. Core Values
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold text-[#14264A]">
              Principles that govern daily life at GMA.
            </h2>
          </div>

          <div className="grid grid-cols-1 divide-y divide-[#14264A]/12 border-t border-b border-[#14264A]/12 md:grid-cols-2 md:divide-y-0">
            {CORE_VALUES.map((val, idx) => (
              <div
                key={val.index}
                className={`py-8 ${idx % 2 === 0 ? 'md:pr-10 md:border-r md:border-[#14264A]/12' : 'md:pl-10'} ${
                  idx >= 2 ? 'md:border-t md:border-[#14264A]/12' : ''
                }`}
              >
                <span className="text-xs font-semibold text-[#C9A45C] tabular-nums">
                  {val.index}
                </span>
                <h3 className="mt-2 font-display text-xl font-semibold text-[#14264A]">
                  {val.title}
                </h3>
                <p className="mt-2.5 text-sm sm:text-base leading-relaxed text-[#17243A]/75">
                  {val.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership Section with Honest Verified-Information Placeholders */}
      <section id="about-leadership" className="scroll-mt-20 border-b border-[#14264A]/12 bg-[#FAFAF7] py-16 sm:py-24">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col gap-4 border-b border-[#14264A]/12 pb-8 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="text-xs font-semibold tracking-wide text-[#C9A45C] tabular-nums">
                05. Academic Leadership
              </p>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold text-[#14264A]">
                School Leadership Directory
              </h2>
            </div>
            <p className="max-w-md text-xs sm:text-sm text-[#17243A]/70">
              In keeping with our commitment to accuracy, verified names, portraits, and credentials are populated here strictly from confirmed school records.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-3">
            {LEADERSHIP_PLACEHOLDERS.map((leader) => (
              <article
                key={leader.index}
                className="gma-surface-elevated flex flex-col justify-between p-7"
              >
                <div>
                  <div className="mb-6 flex aspect-[4/3] flex-col items-center justify-center rounded-[16px] border border-[#14264A]/10 bg-[#E9E8E2]/65 p-6 text-center shadow-[inset_0_1px_2px_rgba(16,29,55,0.05)]">
                    <CrestMark variant="navy" className="h-9 w-9 opacity-60" />
                    <span className="mt-3 text-xs font-medium text-[#14264A]/70">
                      Portrait Placeholder · {leader.index}
                    </span>
                  </div>
                  <p className="text-xs font-semibold text-[#C9A45C]">
                    {leader.roleTitle}
                  </p>
                  <h3 className="mt-1.5 font-display text-lg font-semibold text-[#14264A]">
                    {leader.namePlaceholder}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#17243A]/70">
                    {leader.bioPlaceholder}
                  </p>
                </div>

                <p className="mt-6 border-t border-[#14264A]/10 pt-3 text-xs text-[#17243A]/55">
                  {leader.statusLabel}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Photographic Storytelling Dual Frame */}
      <section className="py-16 sm:py-24 bg-[#FFFFFF]">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold tracking-wide text-[#C9A45C] tabular-nums">
                06. Daily Life in Focus
              </p>
              <h2 className="mt-2 font-display text-3xl font-semibold text-[#14264A]">
                Spaces shaped for calm concentration and joyful discovery.
              </h2>
              <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#17243A]/75">
                Every image area across this platform is structured so authentic{' '}
                <BrandWordmark className="text-[1.14em] text-[#14264A]" /> photography can be updated seamlessly as school terms unfold.
              </p>
              <a
                href={getRouteHref('admissions')}
                onClick={(e) => {
                  if (!isPlainNavigationClick(e)) return;
                  e.preventDefault();
                  onNavigate('admissions');
                }}
                className="gma-btn-navy mt-7 inline-flex items-center gap-2 px-6 py-3.5 text-sm font-semibold cursor-pointer"
              >
                <span>Arrange a Campus Visit</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
            <div className="lg:col-span-7 grid grid-cols-1 gap-6 sm:grid-cols-2">
              <EditorialImage
                src={MEDIA_ASSETS.earlyYears.src}
                alt={MEDIA_ASSETS.earlyYears.alt}
                caption="Early Years Environment"
                aspectClassName="aspect-[4/3]"
              />
              <EditorialImage
                src={MEDIA_ASSETS.primaryStudy.src}
                alt={MEDIA_ASSETS.primaryStudy.alt}
                caption="Primary Study & Mentorship"
                aspectClassName="aspect-[4/3]"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
