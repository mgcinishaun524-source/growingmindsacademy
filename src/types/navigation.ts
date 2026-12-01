export type PageId =
  | 'home'
  | 'about'
  | 'academics'
  | 'innovation'
  | 'student-life'
  | 'admissions'
  | 'contact';

export interface NavItem {
  id: PageId;
  label: string;
}

export interface ProgrammeInfo {
  id: string;
  index: string;
  title: string;
  stageLabel: string;
  summary: string;
  editorialDetail: string;
  focusAreas: string[];
  imageSrc: string;
  imageWebpSrc?: string;
  imageWidth?: number;
  imageHeight?: number;
  imageAlt: string;
  imageCaption: string;
  photoSlotNote: string;
}

export interface InnovationDiscipline {
  index: string;
  title: string;
  subtitle: string;
  description: string;
  practicalFocus: string;
}

export interface LeadershipPlaceholder {
  index: string;
  roleTitle: string;
  namePlaceholder: string;
  bioPlaceholder: string;
  statusLabel: string;
}

export interface SocialLinkConfig {
  id: string;
  platform: string;
  handlePlaceholder: string;
  href: string | null;
  statusNote: string;
}
