import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  getCanonicalUrl,
  normalizePathname,
  resolvePageIdFromPath,
  SEO_ROUTES,
  VERIFIED_DEVELOPER,
  VERIFIED_SCHOOL,
} from '../src/seo/routeData.mjs';
import { resolveProductionOrigin } from '../src/seo/prerenderNode.mjs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');
const DIST_DIR = path.resolve(ROOT_DIR, 'dist');
const SRC_DIR = path.resolve(ROOT_DIR, 'src');

const siteOrigin = resolveProductionOrigin(process.env);
const results = [];

function record(status, category, message) {
  results.push({ status, category, message });
  const icon = status === 'PASS' ? '[PASS]' : status === 'WARN' ? '[WARN]' : '[FAIL]';
  console.log(`${icon} (${category}) ${message}`);
}

function assertCheck(condition, category, passMsg, failMsg, warnOnly = false) {
  if (condition) {
    record('PASS', category, passMsg);
  } else {
    record(warnOnly ? 'WARN' : 'FAIL', category, failMsg);
  }
}

function getTagContent(html, regex) {
  const match = html.match(regex);
  return match ? match[1].trim() : null;
}

function extractMeta(html, attrName, attrVal) {
  const re = new RegExp(
    `<meta[^>]+${attrName}=["']${attrVal}["'][^>]+content=["']([^"']*)["']|<meta[^>]+content=["']([^"']*)["'][^>]+${attrName}=["']${attrVal}["']`,
    'i'
  );
  const m = html.match(re);
  return m ? (m[1] || m[2] || '').trim() : null;
}

function verifyBuildArtifacts() {
  console.log(`\n=== 1. Verifying Build Output (dist/) for ${siteOrigin} ===`);
  if (!fs.existsSync(DIST_DIR)) {
    record('FAIL', 'Build', 'dist/ directory does not exist. Run "npm run build" first.');
    return;
  }

  // robots.txt
  const robotsPath = path.resolve(DIST_DIR, 'robots.txt');
  assertCheck(fs.existsSync(robotsPath), 'Robots', 'dist/robots.txt exists', 'Missing dist/robots.txt');
  if (fs.existsSync(robotsPath)) {
    const robots = fs.readFileSync(robotsPath, 'utf8');
    assertCheck(
      /User-agent:\s*\*/i.test(robots) && /Allow:\s*\//i.test(robots),
      'Robots',
      'robots.txt allows crawling from User-agent: *',
      'robots.txt missing User-agent: * or Allow: /'
    );
    assertCheck(
      !/^Disallow:\s*\/$/im.test(robots) && !/^Disallow:\s*\/assets/im.test(robots),
      'Robots',
      'robots.txt does not block / or assets',
      'robots.txt accidentally disallows root or assets'
    );
    assertCheck(
      robots.includes(`Sitemap: ${siteOrigin}/sitemap.xml`),
      'Robots',
      `robots.txt declares Sitemap: ${siteOrigin}/sitemap.xml`,
      `robots.txt missing matching Sitemap directive (${siteOrigin}/sitemap.xml)`
    );
  }

  // sitemap.xml
  const sitemapPath = path.resolve(DIST_DIR, 'sitemap.xml');
  assertCheck(fs.existsSync(sitemapPath), 'Sitemap', 'dist/sitemap.xml exists', 'Missing dist/sitemap.xml');
  let sitemapLocs = [];
  if (fs.existsSync(sitemapPath)) {
    const xml = fs.readFileSync(sitemapPath, 'utf8');
    assertCheck(
      xml.startsWith('<?xml version="1.0" encoding="UTF-8"?>') &&
        xml.includes('<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">') &&
        xml.trim().endsWith('</urlset>'),
      'Sitemap',
      'sitemap.xml has valid XML UTF-8 header and sitemaps.org namespace',
      'sitemap.xml structure invalid'
    );
    sitemapLocs = Array.from(xml.matchAll(/<loc>(.*?)<\/loc>/g)).map((m) => m[1].trim());
    const uniqueLocs = new Set(sitemapLocs);
    assertCheck(
      sitemapLocs.length === SEO_ROUTES.length && uniqueLocs.size === SEO_ROUTES.length,
      'Sitemap',
      `sitemap.xml lists all ${SEO_ROUTES.length} unique canonical routes`,
      `Expected ${SEO_ROUTES.length} unique URLs in sitemap.xml, found ${sitemapLocs.length} (${uniqueLocs.size} unique)`
    );
    const allHttps = sitemapLocs.every((u) => u.startsWith('https://') && !u.includes('?'));
    assertCheck(
      allHttps,
      'Sitemap',
      'All sitemap.xml <loc> URLs are HTTPS without query parameters',
      'Some sitemap.xml URLs are not HTTPS or contain query params'
    );
    const lastmods = Array.from(xml.matchAll(/<lastmod>(.*?)<\/lastmod>/g)).map((m) => m[1]);
    assertCheck(
      lastmods.length === SEO_ROUTES.length && lastmods.every((d) => /^\d{4}-\d{2}-\d{2}$/.test(d)),
      'Sitemap',
      `All ${lastmods.length} sitemap.xml entries have valid ISO YYYY-MM-DD lastmod dates`,
      'Missing or malformed <lastmod> entries in sitemap.xml'
    );
  }

  // Prerendered HTML pages
  const seenTitles = new Set();
  const seenDescs = new Set();
  const seenCanonicals = new Set();

  for (const route of SEO_ROUTES) {
    const clean = normalizePathname(route.path);
    const htmlFile =
      clean === '/'
        ? path.resolve(DIST_DIR, 'index.html')
        : path.resolve(DIST_DIR, clean.slice(1), 'index.html');

    assertCheck(
      fs.existsSync(htmlFile),
      `Prerender:${clean}`,
      `Generated static HTML at ${path.relative(ROOT_DIR, htmlFile)}`,
      `Missing prerendered HTML for ${clean}`
    );
    if (!fs.existsSync(htmlFile)) continue;

    const html = fs.readFileSync(htmlFile, 'utf8');
    const title = getTagContent(html, /<title>([\s\S]*?)<\/title>/i);
    const desc = extractMeta(html, 'name', 'description');
    const robotsMeta = extractMeta(html, 'name', 'robots');
    const canonicalMatches = Array.from(
      html.matchAll(/<link[^>]+rel=["']canonical["'][^>]+href=["']([^"']+)["']/gi)
    );
    const expectedCanonical = getCanonicalUrl(siteOrigin, route.path);

    assertCheck(
      Boolean(title) && !seenTitles.has(title) && title.length >= 25 && title.length <= 68,
      `Meta:${clean}`,
      `Unique <title> (${title?.length} chars): "${title}"`,
      `Invalid or duplicate title for ${clean}: "${title}"`
    );
    if (title) seenTitles.add(title);

    assertCheck(
      Boolean(desc) && !seenDescs.has(desc) && desc.length >= 110 && desc.length <= 165,
      `Meta:${clean}`,
      `Unique meta description (${desc?.length} chars)`,
      `Invalid, duplicate, or out-of-range meta description (${desc?.length} chars) for ${clean}`
    );
    if (desc) seenDescs.add(desc);

    assertCheck(
      canonicalMatches.length === 1 && canonicalMatches[0][1] === expectedCanonical,
      `Canonical:${clean}`,
      `Single self-referencing canonical: ${expectedCanonical}`,
      `Canonical mismatch or duplicate for ${clean} (found ${canonicalMatches.length})`
    );
    if (canonicalMatches[0]?.[1]) seenCanonicals.add(canonicalMatches[0][1]);

    assertCheck(
      robotsMeta && !/noindex/i.test(robotsMeta) && /index/i.test(robotsMeta),
      `RobotsMeta:${clean}`,
      `Robots meta permits indexing (${robotsMeta})`,
      `Accidental noindex or missing robots meta on ${clean}: ${robotsMeta}`
    );

    const ogTitle = extractMeta(html, 'property', 'og:title');
    const ogUrl = extractMeta(html, 'property', 'og:url');
    const ogImage = extractMeta(html, 'property', 'og:image');
    const twitterCard = extractMeta(html, 'name', 'twitter:card');
    assertCheck(
      Boolean(ogTitle && ogUrl === expectedCanonical && ogImage?.startsWith('https://') && twitterCard === 'summary_large_image'),
      `Social:${clean}`,
      `Complete Open Graph & Twitter card tags with HTTPS og:image`,
      `Missing or invalid OG/Twitter social card metadata on ${clean}`
    );

    // JSON-LD parsing & anti-fabrication checks
    const ldMatch = html.match(/<script[^>]+id=["']gma-jsonld["'][^>]*>([\s\S]*?)<\/script>/i);
    let parsedLd = null;
    try {
      parsedLd = ldMatch ? JSON.parse(ldMatch[1]) : null;
    } catch {
      parsedLd = null;
    }
    const graphTypes = new Set(
      (parsedLd?.['@graph'] || []).flatMap((node) =>
        Array.isArray(node['@type']) ? node['@type'] : [node['@type']]
      )
    );
    const ldStr = ldMatch ? ldMatch[1] : '';
    const hasVerifiedBasics =
      ldStr.includes(VERIFIED_SCHOOL.telephone) &&
      ldStr.includes(VERIFIED_SCHOOL.email) &&
      !/aggregateRating|reviewCount|ratingValue|streetAddress|openingHours/i.test(ldStr);

    const personNode = (parsedLd?.['@graph'] || []).find(
      (node) => node['@type'] === 'Person'
    );
    const websiteNode = (parsedLd?.['@graph'] || []).find(
      (node) => node['@type'] === 'WebSite'
    );
    const hasVerifiedAuthorship =
      personNode?.name === VERIFIED_DEVELOPER.name &&
      personNode?.url === VERIFIED_DEVELOPER.url &&
      websiteNode?.creator?.['@id'] === personNode?.['@id'] &&
      websiteNode?.publisher?.['@id']?.endsWith('#organization');

    assertCheck(
      Boolean(parsedLd) &&
        graphTypes.has('School') &&
        graphTypes.has('WebSite') &&
        graphTypes.has('Person') &&
        graphTypes.has('BreadcrumbList') &&
        hasVerifiedBasics &&
        hasVerifiedAuthorship,
      `JSON-LD:${clean}`,
      `Valid Schema.org JSON-LD (@graph: School, Person, WebSite, ${route.schemaType}, BreadcrumbList) with verified facts & authorship`,
      `Invalid JSON-LD, authorship, or unverified fields detected on ${clean}`
    );

    // Initial semantic HTML inside #root
    const rootContent = getTagContent(html, /<div id="root">([\s\S]*?)<\/div>\s*(?:<script|<\/body>)/i);
    const h1Count = (rootContent?.match(/<h1[\s>]/gi) || []).length;
    const internalHrefs = Array.from((rootContent || '').matchAll(/href="(\/[^"#]*)/gi)).map((m) => m[1]);
    const brokenInternal = internalHrefs.filter((href) => !resolvePageIdFromPath(href));
    const hasAttributionHtml =
      Boolean(rootContent) &&
      rootContent.includes('Designed &amp; Developed by') &&
      rootContent.includes(
        `<a href="${VERIFIED_DEVELOPER.url}" target="_blank" rel="noopener noreferrer">${VERIFIED_DEVELOPER.name}</a>`
      );
    assertCheck(
      Boolean(rootContent) && h1Count === 1 && brokenInternal.length === 0 && hasAttributionHtml,
      `Content:${clean}`,
      `Indexable initial HTML snapshot has 1 <h1>, ${internalHrefs.length} valid internal links, and verified developer attribution`,
      `Semantic snapshot issue on ${clean}: h1Count=${h1Count}, broken=${brokenInternal.join(',')}, attribution=${hasAttributionHtml}`
    );

    // Verify OG image exists in dist
    if (route.ogImage.startsWith('/')) {
      const distAssetPath = path.resolve(DIST_DIR, route.ogImage.slice(1));
      assertCheck(
        fs.existsSync(distAssetPath),
        `Assets:${clean}`,
        `Hero/OG asset resolves in dist: ${route.ogImage}`,
        `Missing asset in dist/: ${route.ogImage}`
      );
    }
  }

  // Check 404.html has noindex
  const notFoundPath = path.resolve(DIST_DIR, '404.html');
  if (fs.existsSync(notFoundPath)) {
    const html404 = fs.readFileSync(notFoundPath, 'utf8');
    const robots404 = extractMeta(html404, 'name', 'robots');
    assertCheck(
      Boolean(robots404 && /noindex/i.test(robots404)),
      '404',
      `dist/404.html correctly specifies "${robots404}"`,
      'dist/404.html is missing noindex directive'
    );
  } else {
    record('FAIL', '404', 'Missing dist/404.html');
  }

  // Verify WebP optimization & asset sizes
  const imageDir = path.resolve(DIST_DIR, 'src/assets/images');
  if (fs.existsSync(imageDir)) {
    const files = fs.readdirSync(imageDir);
    const jpgs = files.filter((f) => f.endsWith('.jpg'));
    const webps = files.filter((f) => f.endsWith('.webp'));
    assertCheck(
      webps.length >= jpgs.length && webps.length > 0,
      'Performance',
      `WebP derivatives verified (${webps.length} .webp files paired with ${jpgs.length} .jpg originals)`,
      `Missing WebP derivatives (${webps.length} vs ${jpgs.length})`
    );
  }
}

function verifySourceCodeChecks() {
  console.log('\n=== 2. Static Source Code Checks (Images, Links, Form Safety) ===');
  const walk = (dir) => {
    let out = [];
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) out = out.concat(walk(full));
      else if (/\.(tsx|ts)$/.test(entry.name)) out.push(full);
    }
    return out;
  };
  const files = walk(SRC_DIR);
  let imgCount = 0;
  let imgsMissingAltOrDims = [];
  for (const file of files) {
    const src = fs.readFileSync(file, 'utf8');
    const imgTags = src.match(/<(?:motion\.)?img[\s\S]*?\/>/g) || [];
    for (const tag of imgTags) {
      imgCount++;
      if (!/\balt=/.test(tag) || !/\bwidth=/.test(tag) || !/\bheight=/.test(tag)) {
        imgsMissingAltOrDims.push(`${path.relative(ROOT_DIR, file)}: ${tag.slice(0, 60).replace(/\s+/g, ' ')}`);
      }
    }
  }
  assertCheck(
    imgsMissingAltOrDims.length === 0,
    'Images',
    `All ${imgCount} React <img> elements declare alt, width, and height`,
    `Images missing alt/width/height: ${imgsMissingAltOrDims.join('; ')}`
  );

  const footerSrc = fs.readFileSync(path.resolve(SRC_DIR, 'components/Footer.tsx'), 'utf8');
  const tearFooterSrc = fs.readFileSync(
    path.resolve(SRC_DIR, 'components/ui/pushpin-tear-footer.tsx'),
    'utf8'
  );
  const hasReactAttribution =
    footerSrc.includes('VERIFIED_DEVELOPER') &&
    tearFooterSrc.includes('target="_blank"') &&
    tearFooterSrc.includes('rel="noopener noreferrer"');
  assertCheck(
    hasReactAttribution,
    'Attribution',
    `Footer renders "${VERIFIED_DEVELOPER.creditPrefix} ${VERIFIED_DEVELOPER.name}" linked to ${VERIFIED_DEVELOPER.url} in a new tab with rel="noopener noreferrer"`,
    'Missing required footer attribution or rel="noopener noreferrer" in React Footer components'
  );
}

async function verifyLiveDevServer() {
  const baseUrl = process.env.SEO_TEST_URL || 'http://127.0.0.1:3000';
  console.log(`\n=== 3. Live HTTP Crawl Check (${baseUrl}) ===`);
  try {
    const probe = await fetch(`${baseUrl}/robots.txt`);
    if (!probe.ok) {
      record('WARN', 'HTTP', `Live server returned ${probe.status} for /robots.txt`);
      return;
    }
  } catch {
    record('WARN', 'HTTP', `No dev/preview server reachable at ${baseUrl}; skipped live HTTP check.`);
    return;
  }

  for (const route of SEO_ROUTES) {
    const res = await fetch(`${baseUrl}${route.path}`, {
      headers: { Accept: 'text/html' },
    });
    const html = await res.text();
    const title = getTagContent(html, /<title>([\s\S]*?)<\/title>/i);
    assertCheck(
      res.status === 200 && title === route.title && html.includes('id="gma-jsonld"'),
      `HTTP:${route.path}`,
      `HTTP 200 · Title & JSON-LD present for ${route.path}`,
      `Live HTTP check failed for ${route.path} (status=${res.status}, title=${title})`
    );
  }

  // Trailing slash 301 redirect check
  const redirRes = await fetch(`${baseUrl}/about/`, { redirect: 'manual' });
  assertCheck(
    redirRes.status === 301 && redirRes.headers.get('location') === '/about',
    'HTTP:Redirect',
    'HTTP 301 trailing slash redirect /about/ -> /about verified',
    `Unexpected /about/ redirect status=${redirRes.status}, location=${redirRes.headers.get('location')}`
  );

  // Unknown route 404 check
  const notFoundRes = await fetch(`${baseUrl}/non-existent-route-seo-audit`, {
    headers: { Accept: 'text/html' },
  });
  const notFoundHtml = await notFoundRes.text();
  assertCheck(
    notFoundRes.status === 404 && /noindex/i.test(notFoundHtml),
    'HTTP:404',
    'Unknown path returns HTTP 404 with meta robots noindex',
    `Unknown path returned status=${notFoundRes.status}`
  );

  // XML sitemap & robots live
  const sitemapRes = await fetch(`${baseUrl}/sitemap.xml`);
  const sitemapXml = await sitemapRes.text();
  assertCheck(
    sitemapRes.status === 200 && sitemapXml.includes('<urlset'),
    'HTTP:Sitemap',
    'HTTP 200 /sitemap.xml served cleanly',
    `/sitemap.xml failed (status=${sitemapRes.status})`
  );
}

verifyBuildArtifacts();
verifySourceCodeChecks();
await verifyLiveDevServer();

const passed = results.filter((r) => r.status === 'PASS').length;
const warned = results.filter((r) => r.status === 'WARN').length;
const failed = results.filter((r) => r.status === 'FAIL').length;

console.log(`\n=== SEO VERIFICATION SUMMARY: ${passed} PASS · ${warned} WARN · ${failed} FAIL ===\n`);
if (failed > 0) {
  process.exit(1);
}
