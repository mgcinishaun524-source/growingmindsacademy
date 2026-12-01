import fs from 'node:fs';
import path from 'node:path';
import {
  buildJsonLdGraph,
  DEFAULT_PRODUCTION_ORIGIN,
  getCanonicalUrl,
  normalizePathname,
  normalizeSiteOrigin,
  ROUTE_BY_ID,
  SEO_ROUTES,
  VERIFIED_DEVELOPER,
  VERIFIED_SCHOOL,
} from './routeData.mjs';

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function escapeXml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

/**
 * Resolves the single preferred canonical HTTPS origin from deployment env vars.
 * Ignores sandbox preview hostnames containing "ais-dev-" so dev previews never
 * leak into sitemap.xml, robots.txt, or canonical tags.
 */
export function resolveProductionOrigin(env = process.env) {
  const explicitSiteUrl = (env.VITE_SITE_URL || '').trim();
  if (explicitSiteUrl) {
    return normalizeSiteOrigin(explicitSiteUrl);
  }

  const appUrl = (env.APP_URL || '').trim();
  if (appUrl && appUrl !== 'MY_APP_URL' && !appUrl.includes('ais-dev-')) {
    return normalizeSiteOrigin(appUrl);
  }

  return DEFAULT_PRODUCTION_ORIGIN;
}

/**
 * Reads truthful filesystem modification date (YYYY-MM-DD) for a route's source module.
 * Returns null rather than fabricating dates if file stats are unavailable.
 */
export function getTruthfulLastMod(rootDir, relativeSourcePath) {
  try {
    const fullPath = path.resolve(rootDir, relativeSourcePath);
    const stat = fs.statSync(fullPath);
    if (stat && stat.mtime) {
      return stat.mtime.toISOString().slice(0, 10);
    }
  } catch {
    return null;
  }
  return null;
}

export function buildRobotsTxt(siteOrigin) {
  const origin = normalizeSiteOrigin(siteOrigin);
  return [
    '# Growing Minds Academy (GMA) — Bulawayo, Zimbabwe',
    '# Robots exclusion and crawlability directives',
    'User-agent: *',
    'Allow: /',
    '',
    `Sitemap: ${origin}/sitemap.xml`,
    '',
  ].join('\n');
}

export function buildSitemapXml(siteOrigin, rootDir) {
  const origin = normalizeSiteOrigin(siteOrigin);
  const urlEntries = SEO_ROUTES.map((route) => {
    const loc = getCanonicalUrl(origin, route.path);
    const lastmod = rootDir ? getTruthfulLastMod(rootDir, route.sourceFile) : null;
    return [
      '  <url>',
      `    <loc>${escapeXml(loc)}</loc>`,
      ...(lastmod ? [`    <lastmod>${escapeXml(lastmod)}</lastmod>`] : []),
      `    <changefreq>${escapeXml(route.changefreq)}</changefreq>`,
      `    <priority>${escapeXml(route.priority)}</priority>`,
      '  </url>',
    ].join('\n');
  }).join('\n');

  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    urlEntries,
    '</urlset>',
    '',
  ].join('\n');
}

function buildHeadTagsBlock({ siteOrigin, pageId, isNotFound }) {
  const origin = normalizeSiteOrigin(siteOrigin);
  if (isNotFound) {
    const title = 'Page Not Found | Growing Minds Academy';
    const description =
      'The requested page could not be found. Return to Growing Minds Academy in Bulawayo, Zimbabwe.';
    return [
      `<title>${escapeHtml(title)}</title>`,
      `<meta name="description" content="${escapeHtml(description)}" />`,
      `<meta name="robots" content="noindex, nofollow" />`,
      `<meta property="og:title" content="${escapeHtml(title)}" />`,
      `<meta property="og:description" content="${escapeHtml(description)}" />`,
      `<meta property="og:type" content="website" />`,
      `<meta property="og:site_name" content="${escapeHtml(VERIFIED_SCHOOL.name)}" />`,
      `<meta name="twitter:card" content="summary" />`,
      `<meta name="twitter:title" content="${escapeHtml(title)}" />`,
      `<meta name="twitter:description" content="${escapeHtml(description)}" />`,
    ].join('\n    ');
  }

  const route = ROUTE_BY_ID[pageId] || ROUTE_BY_ID.home;
  const canonicalUrl = getCanonicalUrl(origin, route.path);
  const ogImageUrl = `${origin}${route.ogImage}`;
  const jsonLd = JSON.stringify(buildJsonLdGraph(origin, route.id));

  return [
    `<title>${escapeHtml(route.title)}</title>`,
    `<meta name="description" content="${escapeHtml(route.description)}" />`,
    `<meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" />`,
    `<link rel="canonical" href="${escapeHtml(canonicalUrl)}" />`,
    `<meta property="og:locale" content="en_ZW" />`,
    `<meta property="og:site_name" content="${escapeHtml(VERIFIED_SCHOOL.name)}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:url" content="${escapeHtml(canonicalUrl)}" />`,
    `<meta property="og:title" content="${escapeHtml(route.title)}" />`,
    `<meta property="og:description" content="${escapeHtml(route.description)}" />`,
    `<meta property="og:image" content="${escapeHtml(ogImageUrl)}" />`,
    `<meta property="og:image:alt" content="${escapeHtml(route.ogImageAlt)}" />`,
    `<meta property="og:image:width" content="${route.ogImageWidth}" />`,
    `<meta property="og:image:height" content="${route.ogImageHeight}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${escapeHtml(route.title)}" />`,
    `<meta name="twitter:description" content="${escapeHtml(route.description)}" />`,
    `<meta name="twitter:image" content="${escapeHtml(ogImageUrl)}" />`,
    `<meta name="twitter:image:alt" content="${escapeHtml(route.ogImageAlt)}" />`,
    `<script id="gma-jsonld" type="application/ld+json">${jsonLd}</script>`,
  ].join('\n    ');
}

function buildSemanticBodySnapshot({ pageId, isNotFound }) {
  const navLinksHtml = SEO_ROUTES.map(
    (r) => `<a href="${escapeHtml(r.path)}">${escapeHtml(r.breadcrumbName)}</a>`
  ).join(' · ');

  if (isNotFound) {
    return [
      '<div id="root">',
      '  <header>',
      `    <a href="/">${escapeHtml(VERIFIED_SCHOOL.name)}</a>`,
      `    <nav aria-label="Primary Navigation">${navLinksHtml}</nav>`,
      '  </header>',
      '  <main id="main-content">',
      '    <h1>Page not found.</h1>',
      '    <p>The page you requested does not exist on Growing Minds Academy. Visit our homepage or Admissions 2027 page to continue.</p>',
      '    <p><a href="/">Return to Homepage</a> · <a href="/admissions">Admissions 2027</a> · <a href="/contact">Contact Us</a></p>',
      '  </main>',
      '  <footer>',
      `    <p>${escapeHtml(VERIFIED_SCHOOL.name)} · ${escapeHtml(VERIFIED_SCHOOL.location)} · ${escapeHtml(VERIFIED_SCHOOL.telephone)} · ${escapeHtml(VERIFIED_SCHOOL.email)}</p>`,
      '  </footer>',
      '</div>',
    ].join('\n');
  }

  const route = ROUTE_BY_ID[pageId] || ROUTE_BY_ID.home;
  const sectionsHtml = route.sections
    .map(
      (sec) =>
        `    <section>\n      <h2>${escapeHtml(sec.heading)}</h2>\n      <p>${escapeHtml(sec.body)}</p>\n    </section>`
    )
    .join('\n');

  const ogWebpImage = route.ogImage.replace(/\.jpg$/i, '.webp');

  return [
    '<div id="root">',
    '  <header>',
    `    <a href="/">${escapeHtml(VERIFIED_SCHOOL.name)}</a>`,
    `    <nav aria-label="Primary Navigation">${navLinksHtml}</nav>`,
    '  </header>',
    '  <main id="main-content">',
    `    <p>${escapeHtml(VERIFIED_SCHOOL.location)} · Admissions ${escapeHtml(VERIFIED_SCHOOL.admissionsYear)}</p>`,
    `    <h1>${escapeHtml(route.h1)}</h1>`,
    `    <p>${escapeHtml(route.leadParagraph)}</p>`,
    `    <picture><source srcset="${escapeHtml(ogWebpImage)}" type="image/webp" /><img src="${escapeHtml(route.ogImage)}" alt="${escapeHtml(route.ogImageAlt)}" width="${route.ogImageWidth}" height="${route.ogImageHeight}" /></picture>`,
    sectionsHtml,
    '  </main>',
    '  <footer>',
    `    <nav aria-label="Footer Navigation">${navLinksHtml}</nav>`,
    `    <p>${escapeHtml(VERIFIED_SCHOOL.name)} · ${escapeHtml(VERIFIED_SCHOOL.location)}</p>`,
    `    <p><a href="${escapeHtml(VERIFIED_SCHOOL.phoneHref)}">${escapeHtml(VERIFIED_SCHOOL.telephone)}</a> · <a href="${escapeHtml(VERIFIED_SCHOOL.emailHref)}">${escapeHtml(VERIFIED_SCHOOL.email)}</a></p>`,
    `    <p>© ${new Date().getFullYear()} ${escapeHtml(VERIFIED_SCHOOL.name)}. All rights reserved.</p>`,
    `    <p>${escapeHtml(VERIFIED_DEVELOPER.creditPrefix)} <a href="${escapeHtml(VERIFIED_DEVELOPER.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(VERIFIED_DEVELOPER.name)}</a></p>`,
    '  </footer>',
    '</div>',
  ].join('\n');
}

/**
 * Transforms base index.html template into a complete route-specific prerendered HTML document
 * with unique title, meta description, canonical URL, OG/Twitter cards, JSON-LD, and semantic initial HTML.
 */
export function injectRouteSeoIntoHtml(
  templateHtml,
  { siteOrigin, pageId = 'home', isNotFound = false }
) {
  const headBlock = buildHeadTagsBlock({ siteOrigin, pageId, isNotFound });
  const rootSnapshot = buildSemanticBodySnapshot({ pageId, isNotFound });

  let html = templateHtml;
  const startMarker = '<!-- SEO:HEAD:START -->';
  const endMarker = '<!-- SEO:HEAD:END -->';
  const startIdx = html.indexOf(startMarker);
  const endIdx = html.indexOf(endMarker);

  if (startIdx !== -1 && endIdx !== -1 && endIdx > startIdx) {
    html =
      html.slice(0, startIdx + startMarker.length) +
      '\n    ' +
      headBlock +
      '\n    ' +
      html.slice(endIdx);
  } else {
    html = html
      .replace(/<title>[\s\S]*?<\/title>/i, '')
      .replace(/<meta[^>]+name=["']description["'][^>]*>/gi, '')
      .replace(/<\/head>/i, `    ${headBlock}\n  </head>`);
  }

  html = html.replace(/<div id="root"><\/div>/i, rootSnapshot);
  return html;
}

/**
 * Generates static files in an output directory (e.g. dist/):
 * - robots.txt
 * - sitemap.xml
 * - per-route HTML pages (/index.html, /about/index.html, etc.)
 * - 404.html (noindex)
 */
export function writePrerenderedBuildOutputs({
  distDir,
  rootDir,
  siteOrigin,
}) {
  const indexHtmlPath = path.resolve(distDir, 'index.html');
  if (!fs.existsSync(indexHtmlPath)) {
    throw new Error(`Missing built index.html at ${indexHtmlPath}`);
  }
  const templateHtml = fs.readFileSync(indexHtmlPath, 'utf8');

  fs.writeFileSync(
    path.resolve(distDir, 'robots.txt'),
    buildRobotsTxt(siteOrigin),
    'utf8'
  );
  fs.writeFileSync(
    path.resolve(distDir, 'sitemap.xml'),
    buildSitemapXml(siteOrigin, rootDir),
    'utf8'
  );

  for (const route of SEO_ROUTES) {
    const cleanPath = normalizePathname(route.path);
    const outHtml = injectRouteSeoIntoHtml(templateHtml, {
      siteOrigin,
      pageId: route.id,
      isNotFound: false,
    });
    if (cleanPath === '/') {
      fs.writeFileSync(indexHtmlPath, outHtml, 'utf8');
    } else {
      const subDir = path.resolve(distDir, cleanPath.slice(1));
      fs.mkdirSync(subDir, { recursive: true });
      fs.writeFileSync(path.resolve(subDir, 'index.html'), outHtml, 'utf8');
    }
  }

  const notFoundHtml = injectRouteSeoIntoHtml(templateHtml, {
    siteOrigin,
    pageId: 'home',
    isNotFound: true,
  });
  fs.writeFileSync(path.resolve(distDir, '404.html'), notFoundHtml, 'utf8');
}
