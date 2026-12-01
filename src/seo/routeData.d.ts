import type { PageId } from '../types/navigation';

export interface SeoSectionSummary {
  heading: string;
  body: string;
}

export interface SeoRouteMeta {
  id: PageId;
  path: string;
  sourceFile: string;
  title: string;
  description: string;
  breadcrumbName: string;
  schemaType: 'WebPage' | 'AboutPage' | 'CollectionPage' | 'ContactPage';
  ogImage: string;
  ogImageAlt: string;
  ogImageWidth: number;
  ogImageHeight: number;
  changefreq: string;
  priority: string;
  h1: string;
  leadParagraph: string;
  sections: SeoSectionSummary[];
}

export declare const DEFAULT_PRODUCTION_ORIGIN: string;

export declare const VERIFIED_SCHOOL: {
  name: string;
  abbreviation: string;
  location: string;
  region: string;
  countryCode: string;
  telephone: string;
  phoneHref: string;
  whatsappNumber: string;
  email: string;
  emailHref: string;
  admissionsYear: string;
  logoPath: string;
  facebookUrl: string;
  programmes: string[];
  strengths: string[];
};

export declare const VERIFIED_DEVELOPER: {
  name: string;
  url: string;
  creditPrefix: string;
};

export declare const SEO_ROUTES: SeoRouteMeta[];
export declare const ROUTE_BY_ID: Record<PageId, SeoRouteMeta>;
export declare const PATH_BY_ID: Record<PageId, string>;

export declare function normalizeSiteOrigin(rawOrigin?: string | null): string;
export declare function normalizePathname(pathname: string): string;
export declare function resolvePageIdFromPath(pathname: string): PageId | null;
export declare function getRouteHref(pageId: PageId, sectionId?: string): string;
export declare function getCanonicalUrl(siteOrigin: string, routePath: string): string;
export declare function buildJsonLdGraph(
  siteOrigin: string,
  pageId: PageId
): Record<string, unknown>;
