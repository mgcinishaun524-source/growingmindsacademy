import { useEffect } from 'react';
import { PageId } from '../types/navigation';
import {
  buildJsonLdGraph,
  DEFAULT_PRODUCTION_ORIGIN,
  getCanonicalUrl,
  normalizeSiteOrigin,
  ROUTE_BY_ID,
  VERIFIED_SCHOOL,
} from './routeData.mjs';

declare const __GMA_SITE_URL__: string | undefined;

export function getClientSiteOrigin(): string {
  const configured =
    typeof __GMA_SITE_URL__ === 'string' && __GMA_SITE_URL__.trim()
      ? __GMA_SITE_URL__
      : import.meta.env.VITE_SITE_URL || DEFAULT_PRODUCTION_ORIGIN;
  return normalizeSiteOrigin(configured);
}

function upsertMeta(attrName: 'name' | 'property', attrValue: string, content: string) {
  let el = document.head.querySelector(
    `meta[${attrName}="${attrValue}"]`
  ) as HTMLMetaElement | null;
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attrName, attrValue);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertCanonical(href: string) {
  let el = document.head.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', 'canonical');
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
}

function removeCanonical() {
  const el = document.head.querySelector('link[rel="canonical"]');
  if (el) el.remove();
}

export function SeoHeadSync({
  currentPage,
  isNotFound = false,
}: {
  currentPage: PageId;
  isNotFound?: boolean;
}) {
  useEffect(() => {
    const origin = getClientSiteOrigin();

    if (isNotFound) {
      const title = 'Page Not Found | Growing Minds Academy';
      const description =
        'The requested page could not be found. Return to Growing Minds Academy in Bulawayo, Zimbabwe.';
      document.title = title;
      upsertMeta('name', 'description', description);
      upsertMeta('name', 'robots', 'noindex, nofollow');
      removeCanonical();
      upsertMeta('property', 'og:title', title);
      upsertMeta('property', 'og:description', description);
      upsertMeta('name', 'twitter:title', title);
      upsertMeta('name', 'twitter:description', description);
      return;
    }

    const route = ROUTE_BY_ID[currentPage] || ROUTE_BY_ID.home;
    const canonicalUrl = getCanonicalUrl(origin, route.path);
    const ogImageUrl = `${origin}${route.ogImage}`;

    document.documentElement.lang = 'en';
    document.title = route.title;

    upsertMeta('name', 'description', route.description);
    upsertMeta(
      'name',
      'robots',
      'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1'
    );
    upsertCanonical(canonicalUrl);

    upsertMeta('property', 'og:locale', 'en_ZW');
    upsertMeta('property', 'og:site_name', VERIFIED_SCHOOL.name);
    upsertMeta('property', 'og:type', 'website');
    upsertMeta('property', 'og:url', canonicalUrl);
    upsertMeta('property', 'og:title', route.title);
    upsertMeta('property', 'og:description', route.description);
    upsertMeta('property', 'og:image', ogImageUrl);
    upsertMeta('property', 'og:image:alt', route.ogImageAlt);
    upsertMeta('property', 'og:image:width', String(route.ogImageWidth));
    upsertMeta('property', 'og:image:height', String(route.ogImageHeight));

    upsertMeta('name', 'twitter:card', 'summary_large_image');
    upsertMeta('name', 'twitter:title', route.title);
    upsertMeta('name', 'twitter:description', route.description);
    upsertMeta('name', 'twitter:image', ogImageUrl);
    upsertMeta('name', 'twitter:image:alt', route.ogImageAlt);

    let ldScript = document.getElementById('gma-jsonld') as HTMLScriptElement | null;
    if (!ldScript) {
      ldScript = document.createElement('script');
      ldScript.id = 'gma-jsonld';
      ldScript.type = 'application/ld+json';
      document.head.appendChild(ldScript);
    }
    ldScript.textContent = JSON.stringify(buildJsonLdGraph(origin, route.id));
  }, [currentPage, isNotFound]);

  return null;
}
