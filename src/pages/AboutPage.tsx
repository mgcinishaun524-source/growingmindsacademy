import React from 'react';
import { ArrowRight } from 'lucide-react';
import {
  CORE_VALUES,
  MEDIA_ASSETS,
  SCHOOL_IDENTITY,
} from '../data/academyData';
import { PageId } from '../types/navigation';
import { EditorialImage } from '../components/EditorialImage';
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
        imageSrc={MEDIA_ASSETS.campusCourtyard.src}
        imageAlt={MEDIA_ASSETS.campusCourtyard.alt}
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
        ]}
      />

      {/* Photographic Storytelling & School Story */}
      <section id="about-story" className="scroll-mt-20 border-b border-[#14264A]/12 py-16 sm:py-24">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-7">
              <EditorialImage
                src={MEDIA_ASSETS.campusGrounds.src}
                alt={MEDIA_ASSETS.campusGrounds.alt}
                caption={MEDIA_ASSETS.campusGrounds.caption}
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
                <BrandWordmark className="text-[#14264A]" /> was established to offer families in Bulawayo a calm, structured, and genuinely innovative learning environment spanning Toddler, ECD A, ECD B, and Primary School.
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

      {/* Photographic Storytelling Dual Frame */}
      <section className="py-16 sm:py-24 bg-[#FFFFFF]">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold tracking-wide text-[#C9A45C] tabular-nums">
                05. Daily Life in Focus
              </p>
              <h2 className="mt-2 font-display text-3xl font-semibold text-[#14264A]">
                Spaces shaped for calm concentration and joyful discovery.
              </h2>
              <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#17243A]/75">
                Learning at <BrandWordmark className="text-[#14264A]" /> takes place in calm environments designed to support concentration, collaboration, and joyful discovery.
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
                src={MEDIA_ASSETS.campusLifeA.src}
                alt={MEDIA_ASSETS.campusLifeA.alt}
                caption="Campus Life"
                aspectClassName="aspect-[4/3]"
              />
              <EditorialImage
                src={MEDIA_ASSETS.campusLifeB.src}
                alt={MEDIA_ASSETS.campusLifeB.alt}
                caption="Learners at School"
                aspectClassName="aspect-[4/3]"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
