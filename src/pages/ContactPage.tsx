import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import {
  buildWhatsAppUrl,
  MEDIA_ASSETS,
  SCHOOL_IDENTITY,
  SOCIAL_LINKS_CONFIG,
} from '../data/academyData';
import { BulawayoMapPanel } from '../components/BulawayoMapPanel';
import ContactWithGlobe from '../components/ui/contact-with-globe';
import { renderBrandText } from '../components/BrandWordmarkText';
import { InnerPageHero } from '../components/InnerPageHero';
import { PageId } from '../types/navigation';
import { getRouteHref } from '../seo/routeData.mjs';
import { isPlainNavigationClick } from '../lib/navigation';

interface ContactPageProps {
  onNavigate: (page: PageId) => void;
}

export const ContactPage: React.FC<ContactPageProps> = ({ onNavigate }) => {
  const scrollToContactDesk = () => {
    const el = document.getElementById('contact-desk');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="bg-[#FAFAF7]">
      <InnerPageHero
        title="Connect with our team in Bulawayo."
        description="Whether you are exploring 2027 enrolment, requesting programme information, or arranging a campus visit, reach Growing Minds Academy directly by form, WhatsApp, phone, or email."
        imageSrc={MEDIA_ASSETS.contactHero.src}
        imageAlt={MEDIA_ASSETS.contactHero.alt}
        primaryAction={{
          label: 'Send a Direct Message',
          href: '#contact-desk',
          onClick: scrollToContactDesk,
        }}
        secondaryAction={{
          label: 'WhatsApp Office',
          href: buildWhatsAppUrl(),
          targetBlank: true,
        }}
        footerLabel={`${SCHOOL_IDENTITY.name} · ${SCHOOL_IDENTITY.location}`}
        footerItems={[
          { label: SCHOOL_IDENTITY.phoneDisplay },
          { label: SCHOOL_IDENTITY.email },
        ]}
      />

      <ContactWithGlobe
        id="contact-desk"
        hideHeader
        className="scroll-mt-20"
      />

      {/* Campus Location Map, Configurable Social Directory & Admissions CTA */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-7">
              <BulawayoMapPanel />
            </div>

            <div className="lg:col-span-5 space-y-8">
              <div className="gma-surface-elevated p-7 sm:p-8">
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#C9A45C]">
                  Social Media Directory
                </p>
                <h2 className="mt-2 font-display text-xl font-semibold text-[#14264A]">
                  Configurable School Links
                </h2>
                <ul className="mt-5 divide-y divide-[#14264A]/12 text-sm">
                  {SOCIAL_LINKS_CONFIG.map((social) => (
                    <li key={social.id} className="py-3.5 first:pt-1 last:pb-0">
                      <div className="flex items-center justify-between gap-3">
                        <span className="font-semibold text-[#14264A]">
                          {social.platform}
                        </span>
                        <span className="text-xs text-[#17243A]/55">
                          {social.statusNote}
                        </span>
                      </div>
                      <p className="mt-1 text-xs text-[#17243A]/70">
                        {renderBrandText(social.handlePlaceholder)}
                      </p>
                      {social.href ? (
                        <a
                          href={social.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-1 inline-flex items-center gap-1 text-xs font-semibold text-[#14264A] underline decoration-[#C9A45C] underline-offset-2 hover:text-[#243D70]"
                        >
                          <span>Follow on {social.platform}</span>
                          <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                        </a>
                      ) : null}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="gma-surface-elevated p-7 sm:p-8 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#C9A45C]">
                    2027 Enrolment Enquiries
                  </p>
                  <p className="mt-1 font-display text-xl font-semibold text-[#14264A]">
                    Looking to submit a formal admission enquiry?
                  </p>
                </div>
                <a
                  href={getRouteHref('admissions')}
                  onClick={(e) => {
                    if (!isPlainNavigationClick(e)) return;
                    e.preventDefault();
                    onNavigate('admissions');
                  }}
                  className="gma-btn-navy px-6 py-3.5 text-xs font-semibold uppercase tracking-wider whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Open Enquiry Form
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
