import React from 'react';
import { Mail, Phone } from 'lucide-react';
import {
  ACADEMIC_PROGRAMMES,
  ADMISSIONS_REASONS,
  buildWhatsAppUrl,
  MEDIA_ASSETS,
  SCHOOL_IDENTITY,
} from '../data/academyData';
import { AdmissionsEnquiryForm } from '../components/AdmissionsEnquiryForm';
import { BrandWordmark } from '../components/BrandWordmarkText';
import { InnerPageHero } from '../components/InnerPageHero';
import { PageId } from '../types/navigation';
import { getRouteHref } from '../seo/routeData.mjs';
import { isPlainNavigationClick } from '../lib/navigation';

interface AdmissionsPageProps {
  initialProgramme?: string;
  onNavigate: (page: PageId) => void;
}

export const AdmissionsPage: React.FC<AdmissionsPageProps> = ({
  initialProgramme,
  onNavigate,
}) => {
  const scrollToForm = () => {
    const el = document.getElementById('admissions-form');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="bg-[#FAFAF7]">
      {/* 2027 Campaign Header */}
      <InnerPageHero
        title="Begin your child’s 2027 journey with us."
        description="Enrolment enquiries for the 2027 academic year at Growing Minds Academy are now open across Toddler, ECD A, ECD B, and Primary School. Reach our Bulawayo admissions desk directly by form, WhatsApp, phone, or email."
        imageSrc={MEDIA_ASSETS.primaryReading.src}
        imageAlt={MEDIA_ASSETS.primaryReading.alt}
        primaryAction={{
          label: 'Complete Enquiry Form',
          href: '#admissions-form',
          onClick: scrollToForm,
        }}
        secondaryAction={{
          label: 'WhatsApp Admissions',
          href: buildWhatsAppUrl(),
          targetBlank: true,
        }}
        footerLabel={`2027 Intake Stages · ${SCHOOL_IDENTITY.location}`}
        footerItems={ACADEMIC_PROGRAMMES.map((prog) => ({
          sublabel: prog.index,
          label: prog.title,
          onClick: scrollToForm,
        }))}
      />

      {/* Main Split: Form + Programmes & Direct Details */}
      <section
        id="admissions-form"
        className="scroll-mt-20 border-b border-[#14264A]/12 py-16 sm:py-24"
      >
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
            {/* Form Column */}
            <div className="lg:col-span-7">
              <AdmissionsEnquiryForm initialProgramme={initialProgramme} />
            </div>

            {/* Available Programmes & Direct Contact Column */}
            <div className="lg:col-span-5 space-y-8">
              <div className="gma-surface-elevated p-7 sm:p-8">
                <p className="text-xs font-semibold tracking-wide text-[#C9A45C]">
                  2027 Intake Programmes
                </p>
                <h2 className="mt-1.5 font-display text-2xl font-semibold text-[#14264A]">
                  Available Stages
                </h2>
                <ul className="mt-5 divide-y divide-[#14264A]/12">
                  {ACADEMIC_PROGRAMMES.map((prog) => (
                    <li key={prog.id} className="py-4 first:pt-2 last:pb-0">
                      <div className="flex items-baseline justify-between gap-4">
                        <h3 className="font-display text-base font-semibold text-[#14264A]">
                          <span className="mr-2.5 text-xs text-[#C9A45C] tabular-nums">
                            {prog.index}
                          </span>
                          {prog.title}
                        </h3>
                        <a
                          href={getRouteHref('academics', `programme-${prog.id}`)}
                          onClick={(e) => {
                            if (!isPlainNavigationClick(e)) return;
                            e.preventDefault();
                            onNavigate('academics');
                          }}
                          className="gma-btn-glass-light gma-btn-compact px-3 py-1 text-xs font-semibold whitespace-nowrap cursor-pointer"
                        >
                          Programme Details
                        </a>
                      </div>
                      <p className="mt-1.5 text-xs leading-relaxed text-[#17243A]/70">
                        {prog.summary}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="gma-surface-elevated p-7 sm:p-8">
                <p className="text-xs font-semibold tracking-wide text-[#C9A45C]">
                  Direct Admissions Contact
                </p>
                <h2 className="mt-1.5 font-display text-xl font-semibold text-[#14264A]">
                  Speak With Our Office
                </h2>
                <p className="mt-2 text-xs leading-relaxed text-[#17243A]/70">
                  Official 2027 fee schedules, age-placement guidance, and enrolment documents are provided directly by our admissions team upon enquiry.
                </p>

                <dl className="mt-6 space-y-4 text-sm">
                  <div className="flex items-start gap-3">
                    <Phone className="h-4 w-4 text-[#14264A] mt-0.5 shrink-0" aria-hidden="true" />
                    <div>
                      <dt className="text-xs text-[#17243A]/55">Phone & WhatsApp</dt>
                      <dd className="font-medium text-[#14264A] tabular-nums">
                        <a href={SCHOOL_IDENTITY.phoneHref} className="hover:underline">
                          {SCHOOL_IDENTITY.phoneDisplay}
                        </a>
                      </dd>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Mail className="h-4 w-4 text-[#14264A] mt-0.5 shrink-0" aria-hidden="true" />
                    <div>
                      <dt className="text-xs text-[#17243A]/55">Email</dt>
                      <dd className="font-medium text-[#14264A] break-all">
                        <a href={SCHOOL_IDENTITY.emailHref} className="hover:underline">
                          {SCHOOL_IDENTITY.email}
                        </a>
                      </dd>
                    </div>
                  </div>
                </dl>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Reasons to Consider GMA */}
      <section className="bg-[#FFFFFF] py-16 sm:py-24">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className="max-w-2xl mb-12">
            <p className="text-xs font-semibold tracking-wide text-[#C9A45C] tabular-nums">
              Why <BrandWordmark className="text-[1.22em]" />
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold text-[#14264A]">
              Considerations for families choosing GMA in 2027.
            </h2>
          </div>

          <div className="grid grid-cols-1 divide-y divide-[#14264A]/12 border-t border-b border-[#14264A]/12 md:grid-cols-2 md:divide-y-0">
            {ADMISSIONS_REASONS.map((reason, idx) => (
              <div
                key={reason.index}
                className={`py-8 ${
                  idx % 2 === 0
                    ? 'md:pr-10 md:border-r md:border-[#14264A]/12'
                    : 'md:pl-10'
                } ${idx >= 2 ? 'md:border-t md:border-[#14264A]/12' : ''}`}
              >
                <span className="text-xs font-semibold text-[#C9A45C] tabular-nums">
                  {reason.index}
                </span>
                <h3 className="mt-2 font-display text-xl font-semibold text-[#14264A]">
                  {reason.title}
                </h3>
                <p className="mt-2.5 text-sm sm:text-base leading-relaxed text-[#17243A]/75">
                  {reason.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
