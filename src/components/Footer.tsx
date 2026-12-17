import React from 'react';
import { buildWhatsAppUrl, SCHOOL_IDENTITY } from '../data/academyData';
import { PageId } from '../types/navigation';
import {
  getRouteHref,
  resolvePageIdFromPath,
  VERIFIED_DEVELOPER,
} from '../seo/routeData.mjs';
import PushpinTearFooter, {
  FooterColumn,
  IconLink,
} from './ui/pushpin-tear-footer';

interface FooterProps {
  onNavigate: (page: PageId, options?: { sectionId?: string }) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const columns: FooterColumn[] = [
    {
      title: 'explore',
      links: [
        { label: 'Home', href: getRouteHref('home') },
        { label: 'About GMA', href: getRouteHref('about') },
        { label: 'Academics', href: getRouteHref('academics') },
        { label: 'Student Life', href: getRouteHref('student-life') },
      ],
      cta: { label: 'apply 2027.', href: getRouteHref('admissions') },
    },
    {
      title: 'programmes',
      links: [
        { label: 'Toddler & ECD A', href: getRouteHref('academics', 'programme-toddler') },
        { label: 'ECD A & B — $250', href: getRouteHref('academics', 'programme-ecd-b') },
        { label: 'Grades 1–7 — $300', href: getRouteHref('academics', 'programme-primary') },
        { label: 'Boarding — $400', href: getRouteHref('admissions') },
        { label: 'Robotics, Coding & ICT', href: getRouteHref('innovation') },
        { label: 'Contact Office', href: getRouteHref('contact') },
      ],
      cta: { label: 'talk.', href: getRouteHref('contact') },
    },
  ];

  const socials: IconLink[] = [
    { icon: 'phone', label: 'Call GMA', href: SCHOOL_IDENTITY.phoneHref },
    { icon: 'chat', label: 'WhatsApp Admissions', href: buildWhatsAppUrl() },
    { icon: 'mail', label: 'Email GMA', href: SCHOOL_IDENTITY.emailHref },
  ];

  const sideLinks: IconLink[] = [
    { icon: 'doc', label: 'admissions 2027', href: getRouteHref('admissions') },
    { icon: 'globe', label: 'bulawayo office', href: getRouteHref('contact') },
  ];

  const handleLinkClick = (
    link: { label: string; href?: string },
    event: React.MouseEvent<HTMLAnchorElement>
  ) => {
    if (!link.href || !link.href.startsWith('/')) return;
    if (
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey ||
      event.button !== 0
    ) {
      return;
    }
    const [pathPart, hashPart] = link.href.split('#');
    const target = resolvePageIdFromPath(pathPart || '/');
    if (target) {
      event.preventDefault();
      onNavigate(target, hashPart ? { sectionId: hashPart } : undefined);
    }
  };

  return (
    <PushpinTearFooter
      brand={SCHOOL_IDENTITY.name}
      name={SCHOOL_IDENTITY.location}
      logoHref={getRouteHref('home')}
      sheet="#14264A"
      paper="#FAFAF7"
      sheetInk="#FAFAF7"
      paperInk="#14264A"
      accent="#C9A45C"
      pinColor="#C9A45C"
      seed={14}
      email={SCHOOL_IDENTITY.email}
      newsletter={{
        label: '2027 admissions & campus updates',
        placeholder: 'parent@email.com',
      }}
      status={{
        label: '2027 admissions enquiries open',
        href: getRouteHref('admissions'),
      }}
      mark="GMA / 2027"
      timeZone="Africa/Harare"
      timeLabel="CAT"
      socials={socials}
      columns={columns}
      sideLinks={sideLinks}
      chat={{ label: 'whatsapp', href: buildWhatsAppUrl() }}
      copyright={`© ${new Date().getFullYear()} ${SCHOOL_IDENTITY.name}. All rights reserved.`}
      credit={SCHOOL_IDENTITY.location}
      developerAttribution={{
        prefix: VERIFIED_DEVELOPER.creditPrefix,
        name: VERIFIED_DEVELOPER.name,
        href: VERIFIED_DEVELOPER.url,
      }}
      handle={{
        label: SCHOOL_IDENTITY.phoneDisplay,
        href: SCHOOL_IDENTITY.phoneHref,
      }}
      showCritters
      dropLabel="Drop critters again"
      onLinkClick={handleLinkClick}
    />
  );
};
