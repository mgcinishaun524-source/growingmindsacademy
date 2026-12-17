import React from 'react';
import { Mail, Phone } from 'lucide-react';
import {
  ACADEMIC_PROGRAMMES,
  ADMISSIONS_REASONS,
  buildWhatsAppUrl,
  MEDIA_ASSETS,
  SCHOOL_IDENTITY,
  SCHOOL_FEES,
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
        description="Enrolment enquiries for the 2027 academic year are open across Toddler, ECD A, ECD B, Primary School, and our new Boarding Facility. Reach our Bulawayo admissions desk directly by form, WhatsApp, phone, or email."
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
                      {prog.fee && (
                        <p className="mt-2 text-xs font-semibold text-[#14264A] tabular-nums">
                          {prog.feeLabel} · {prog.fee}
                        </p>
                      )}
                    </li>
                  ))}
                  <li className="py-4 last:pb-0">
                    <div className="flex items-baseline justify-between gap-4">
                      <h3 className="font-display text-base font-semibold text-[#14264A]">
                        <span className="mr-2.5 text-xs text-[#C9A45C] tabular-nums">
                          05
                        </span>
                        Boarding Facility
                      </h3>
                      <a
                        href="#admissions-form"
                        onClick={(e) => {
                          e.preventDefault();
                          scrollToForm();
                        }}
                        className="gma-btn-glass-light gma-btn-compact px-3 py-1 text-xs font-semibold whitespace-nowrap cursor-pointer"
                      >
                        Enquire
                      </a>
                    </div>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#17243A]/70">
                      A supervised residential option for learners in our 2027 intake.
                      <span className="ml-2 font-semibold text-[#14264A]">$400 fee</span>
                    </p>
                  </li>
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
                  Enquire directly for Toddler fees, age placement, boarding details, and enrolment documents.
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

      {/* 2027 Fee Schedule */}
      <section className="border-b border-[#14264A]/12 bg-[#FFFFFF] py-16 sm:py-20">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wide text-[#C9A45C]">
              2027 Fee Schedule
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold text-[#14264A]">
              Simple, clear programme fees.
            </h2>
          </div>

          <div className="mt-8 grid grid-cols-1 overflow-hidden rounded-[18px] border border-[#14264A]/12 md:grid-cols-3">
            {SCHOOL_FEES.map((fee, index) => (
              <div
                key={fee.category}
                className={`p-7 sm:p-8 ${
                  index > 0 ? 'border-t border-[#14264A]/12 md:border-l md:border-t-0' : ''
                }`}
              >
                <p className="text-xs font-semibold tracking-wide text-[#243D70]">
                  {fee.category}
                </p>
                <p className="mt-3 text-sm text-[#17243A]/70">{fee.audience}</p>
                <p className="mt-2 font-display text-4xl font-semibold text-[#14264A] tabular-nums">
                  {fee.amount}
                </p>
                <p className="mt-1 text-xs text-[#17243A]/55">fee</p>
              </div>
            ))}
          </div>

          <p className="mt-5 text-xs leading-relaxed text-[#17243A]/60">
            Toddler fees and any additional boarding or enrolment requirements should be confirmed directly with the admissions office.
          </p>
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
