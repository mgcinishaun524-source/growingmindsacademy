# Growing Minds Academy — Official Website

The official website for **Growing Minds Academy (GMA)**, a private learning institution in Bulawayo, Zimbabwe. The site presents the school's educational identity, programmes, learning environment, innovation curriculum, and 2027 admissions information through a fast, statically prerendered, search-engine-ready web platform.

Designed & Developed by **Mgcini Shaun Moyo** — https://mgcinishaunporfolio.vercel.app

---

## About Growing Minds Academy

Growing Minds Academy is a private school in Bulawayo, Zimbabwe offering one continuous educational pathway from **Toddler** and **Early Childhood Development (ECD A and ECD B)** through to **Primary School**.

Alongside core literacy and numeracy, the academy teaches **Robotics, Coding, ICT and Digital Literacy**, and supports **Sports, Creative Arts and Extracurricular Activities**. The institution's stated vision is to nurture articulate, curious and ethically grounded learners equipped with strong foundational academics, creative expression and practical technological fluency.

---

## What This Website Represents

The website is the academy's primary public and admissions channel. It is intended to:

- Communicate the school's identity, values and teaching philosophy to prospective families in Bulawayo and the wider region.
- Present each academic stage (Toddler through Primary) with its own dedicated, indexable page.
- Describe the robotics, coding and ICT curriculum as a core discipline rather than an add-on.
- Provide a clear, low-friction route to **2027 admissions enquiries** via an on-site form, WhatsApp, telephone and email.
- Give parents a direct view of campus life — sports, arts, music and school community events.

It is a static, prerendered single-page application: every public route is delivered as complete HTML with its own metadata and structured data, while the interactive layer hydrates on top.

---

## Website Experience and Implemented Sections

The application is composed of seven public routes, each rendered by a dedicated page component under `src/pages/`:

| Route | Page component | Focus |
| --- | --- | --- |
| `/` | `HomePage.tsx` | Academy introduction, programme pathway, innovation, admissions call-to-action |
| `/about` | `AboutPage.tsx` | Institution story, vision, mission and core values |
| `/academics` | `AcademicsPage.tsx` | The four stages: Toddler, ECD A, ECD B, Primary School |
| `/student-life` | `StudentLifePage.tsx` | Sports, creative arts, music, events and clubs |
| `/innovation` | `InnovationPage.tsx` | Robotics, coding, ICT and digital literacy studio learning |
| `/admissions` | `AdmissionsPage.tsx` | 2027 enrolment enquiries and admissions dialogue |
| `/contact` | `ContactPage.tsx` | Direct contact channels and the Bulawayo campus panel |

Beyond static copy, the pages include several interactive components:

- An **admissions enquiry form** (`AdmissionsEnquiryForm.tsx`) that composes a WhatsApp/email enquiry from parent input.
- A **Bulawayo campus panel** (`BulawayoMapPanel.tsx`) rendering a keyless OpenStreetMap/Esri map via Leaflet, with a branded campus pin and no third-party API key or billing account required.
- An interactive **globe and contact composition** (`components/ui/contact-with-globe.tsx`) built with `d3` and `topojson-client`.
- An **innovation scroll deck** (`InnovationScrollDeck.tsx`), a carousel (`dither-helix-carousel.tsx`), and a **lightbox modal** (`LightboxModal.tsx`) for media.
- A signature **tear-off footer** (`components/ui/pushpin-tear-footer.tsx`) that includes a small interactive three.js "fuzzy critters" stage.
- Route transitions orchestrated with **Motion** through `PageTransition.tsx` and `AnimatePresence`.

All page copy and media are sourced from a single content module, `src/data/academyData.ts`, which keeps the rendered pages and the build-time SEO snapshots aligned.

---

## Engineering and Technology Stack

The stack below was verified directly against `package.json` and the source tree.

| Area | Implementation |
| --- | --- |
| Build tool | **Vite 8** (`vite.config.ts`) |
| UI framework | **React 19** with **TypeScript** (`react-jsx`) |
| Styling | **Tailwind CSS v4**, CSS-first via the `@tailwindcss/vite` plugin |
| Animation | **Motion** (`motion/react`) |
| Routing | Custom **History API** router in `src/App.tsx` (no routing library) |
| 3D footer | **three.js**, lazily loaded in the footer only |
| Globe | **d3** + **topojson-client** |
| Map panel | **leaflet** + **react-leaflet** (keyless OpenStreetMap/Esri tiles) |
| Icons | **lucide-react** |
| UI primitives | **@radix-ui/react-slot**, **@radix-ui/react-separator**, **class-variance-authority** |
| SEO | Build-time prerendering, JSON-LD and metadata injection via a custom Vite plugin |

There is **no `tailwind.config.js`**. Tailwind v4 is configured entirely through design tokens declared in `src/index.css` using the `@theme`/CSS custom-property layer (`--gma-navy`, `--gma-gold`, radius and shadow tokens, a typography token for the Manrope body face, and a system display stack that renders native SF Pro on Apple devices and Segoe UI on Windows).

---

## Architecture and Project Structure

The project separates three concerns: the **client application** (`src/`), the **build-time SEO pipeline** (`src/seo/*.mjs` consumed by `vite.config.ts`), and the **verification tooling** (`scripts/`).

```
growing-minds-academy/
├─ index.html                 # HTML shell: SEO:HEAD markers, hero preload, fonts
├─ vite.config.ts             # Vite config + SEO prerender plugin + vendor chunking
├─ tsconfig.json              # TypeScript config (@/* path alias → project root)
├─ metadata.json              # Project metadata
├─ .env.example               # Documented environment variable placeholders
├─ SEO_SEARCH_CONSOLE_GUIDE.md# Domain setup & Search Console submission guide
├─ public/                    # favicon.svg, robots.txt, sitemap.xml (static passthrough)
├─ scripts/
│  └─ verify-seo.mjs          # Automated SEO / attribution / live-crawl verifier
└─ src/
   ├─ App.tsx                 # History-API router, page composition, 404 view
   ├─ main.tsx                # Client entry (createRoot) + Maps quota handling
   ├─ index.css               # Tailwind v4 theme tokens, design system
   ├─ assets/images/          # Source imagery as .jpg + .webp pairs
   ├─ components/
   │  ├─ ui/                  # Footer, globe, carousel, button and other primitives
   │  ├─ Header.tsx           # Primary navigation
   │  ├─ Footer.tsx           # Footer content + developer attribution
   │  ├─ EditorialImage.tsx   # <picture> image component (JPG + WebP)
   │  ├─ BulawayoMapPanel.tsx # Leaflet campus map panel (keyless tiles)
   │  └─ ...                  # Page heroes, lightbox, motion primitives
   ├─ data/academyData.ts     # Single source of truth for school content & media
   ├─ lib/                    # navigation helpers, className utilities
   ├─ motion/gmaMotion.ts     # Shared Motion variants/timings
   ├─ pages/                  # One component per public route
   ├─ seo/
   │  ├─ routeData.mjs        # Routes, metadata, verified school facts & JSON-LD
   │  ├─ prerenderNode.mjs    # Sitemap, robots, per-route HTML & head injection
   │  └─ SeoHeadSync.tsx      # Client-side head synchronisation on navigation
   └─ types/                  # Shared TypeScript types
```

### How routing works

`src/App.tsx` implements a small router on top of the **History API**:

- `getRouteStateFromWindow()` resolves `window.location.pathname` to a `PageId` through `resolvePageIdFromPath()` in `src/seo/routeData.mjs`.
- Internal links are intercepted with `pushState`; the `popstate` listener restores state on back/forward navigation.
- A legacy `/#page` hash is upgraded to the clean path via `history.replaceState`.
- Unknown paths render the in-app 404 view and set `isNotFound`, which `SeoHeadSync` mirrors as `noindex`.

`src/seo/routeData.mjs` is the **single source of truth** for the route table, canonical helpers, verified school facts (`VERIFIED_SCHOOL`), the developer attribution (`VERIFIED_DEVELOPER`), and `buildJsonLdGraph()`. Both the build-time prerenderer and the client `SeoHeadSync` import from it, so metadata cannot drift between the delivered HTML and the hydrated page.

---

## SEO and Search Visibility Engineering

Search visibility is handled at build time rather than relying on client-side JavaScript execution. The logic lives in `src/seo/prerenderNode.mjs` and `src/seo/routeData.mjs`, and is wired into Vite through a plugin named `gma-seo-crawlability-and-prerender` in `vite.config.ts`.

**Per-route metadata.** Each route declares its own `title`, `description`, Open Graph image and alt, breadcrumb name and Schema.org page type in `SEO_ROUTES`. The prerenderer injects a unique `<title>`, `<meta name="description">`, `robots`, Open Graph and Twitter card tags between the `SEO:HEAD:START` / `SEO:HEAD:END` markers in `index.html`.

**Canonical URLs.** Every route gets a single self-referencing `<link rel="canonical">` built from the resolved production origin and the normalized (no-trailing-slash) path.

**Build-time prerendering.** During `npm run build`, the plugin's `closeBundle` hook runs `writePrerenderedBuildOutputs()`, which generates a complete static HTML document for every public route plus `404.html`:

- `dist/index.html` (`/`)
- `dist/about/index.html`, `dist/academics/index.html`, `dist/student-life/index.html`, `dist/innovation/index.html`, `dist/admissions/index.html`, `dist/contact/index.html`
- `dist/404.html` with `<meta name="robots" content="noindex, nofollow">`

Each document also contains a semantic initial snapshot inside `<div id="root">` — a header, an `<h1>`, descriptive paragraphs, an image `<picture>`, and footer navigation — so crawlers that do not execute JavaScript still read meaningful content.

**XML sitemap and robots.txt.** `buildSitemapXml()` emits a UTF-8 sitemap listing all routes as HTTPS URLs with truthful `<lastmod>` dates read from each route's source-file modification time (no fabricated dates). `buildRobotsTxt()` writes an `Allow: /` policy pointing at the sitemap. Both are written into `dist/` at build time and kept in sync inside `public/`.

**Structured data (JSON-LD).** `buildJsonLdGraph()` produces a Schema.org `@graph` containing `EducationalOrganization`/`School`, `Person` (the developer), `WebSite`, the route-specific page type (`WebPage`, `AboutPage`, `CollectionPage`, `ContactPage`), and a `BreadcrumbList`. The graph is deliberately limited to verified facts stored in `VERIFIED_SCHOOL` and `VERIFIED_DEVELOPER` — no aggregate ratings, review counts, street addresses or opening hours are invented.

**404 handling.** Unknown paths are served `dist/404.html` with an HTTP 404 status and `noindex, nofollow`, both in the development middleware and in `vite preview`.

**Search-engine-friendly route output.** The `configureServer` and `configurePreviewServer` hooks make the dev server and `npm run preview` serve the same per-route HTML and 301 trailing-slash redirects (`/about/` → `/about`) that a production host would.

**SEO verification.** `scripts/verify-seo.mjs` asserts all of the above — build artifacts, source-level image and attribution requirements, and (when a server is running) a live HTTP crawl. See [SEO verification and testing](#seo-verification-and-testing) below.

This engineering is designed to make the site crawlable, but indexing and ranking outcomes are determined independently by search engines; nothing here guarantees ranking positions or crawl timing.

---

## Performance and Optimisation

Optimisations below are implemented in the repository. Figures are not restated here because they change with content; the measurable ones are reported by the build output and the SEO verifier.

**Images.** Source imagery ships as paired `.jpg` and `.webp` files under `src/assets/images/`. The `EditorialImage` component renders them through `<picture>` with a WebP `<source>` and a JPEG fallback, so modern browsers fetch the smaller WebP while older clients still receive a valid image.

**No layout shift.** Every image declares explicit `width` and `height`, allowing the browser to reserve space before the asset loads and preventing content reflow.

**Hero / LCP priority.** The hero image is preloaded in `index.html` with `fetchpriority="high"` and an explicit `type="image/webp"`, so the largest contentful paint is fetched as early as possible.

**Lazy loading.** Below-the-fold imagery is lazy-loaded, deferring off-screen work until it is likely to be needed.

**JavaScript code splitting.** `vite.config.ts` defines `manualChunks` groups for three.js, `d3`/`topojson-client`, Motion, Leaflet and `lucide-react`. The current build emits `vendor-three`, `vendor-geo`, `vendor-motion`, `vendor-maps` and `vendor-icons` as separate cacheable chunks, keeping the entry bundle smaller and the long-lived dependencies independently cacheable.

**Deferred three.js.** The interactive footer stage is the only 3D-heavy component. It is loaded with `React.lazy` and mounted only when the footer scrolls into view (via an `IntersectionObserver`), so the WebGL library is fetched off the critical path and never blocks first paint.

**Fonts.** Only **Manrope** (body) is requested from Google Fonts, with `preconnect` hints for the font hosts. Display headings use a native system stack (`system-ui` / `-apple-system` / `Segoe UI`), so they render as SF Pro on Apple devices and Segoe UI on Windows without any additional download.

**Dependency hygiene.** Dependencies that were confirmed unused in the source tree were removed, reducing the installed footprint and the attack surface (see [Important notes](#important-notes)).

---

## Local Development Setup

**Requirements**

- **Node.js 20 or newer**
- **npm 10 or newer**

**Install dependencies**

```bash
npm install
```

**Configure the environment (optional for local work)**

```bash
# macOS / Linux
cp .env.example .env.local

# Windows PowerShell
Copy-Item .env.example .env.local
```

**Start the development server**

```bash
npm run dev
```

This runs `vite --port=3000 --host=0.0.0.0`, serving the app at `http://localhost:3000`. The dev server also serves `/robots.txt` and `/sitemap.xml` and returns per-route SEO metadata, mirroring production.

**Run checks**

```bash
npm run lint      # TypeScript check (tsc --noEmit)
npm run test:seo  # SEO, attribution and (if a server is running) live-crawl checks
```

**Create and preview a production build**

```bash
npm run build     # type-checked production build into dist/
npm run preview   # serves dist/ locally
```

To exercise the SEO verifier's live HTTP crawl against the production build, start the preview server on the same port the verifier probes (`http://127.0.0.1:3000`) and then run the verifier in a second terminal:

```bash
npm run preview -- --port 3000 --host 127.0.0.1
npm run test:seo
```

---

## Environment Configuration

Only client-exposed variables may use the `VITE_` prefix; these are embedded in the bundle and are **public**. Never place secrets in a `VITE_` variable. Real `.env*` files are git-ignored; only `.env.example` (placeholders) is committed.

| Variable | Scope | Required | Purpose |
| --- | --- | --- | --- |
| `VITE_SITE_URL` | Client / build | Optional | Preferred canonical HTTPS origin used for `canonical` tags, `sitemap.xml`, `robots.txt` and JSON-LD. If unset, the build falls back to `APP_URL`, then to the default production URL. Set this to the real domain before deploying. |
| Map tiles | — | None | The campus map uses keyless OpenStreetMap/Esri raster tiles via Leaflet, so no map API key, account or billing is required. |
| `APP_URL` | Build / hosting | Optional | Hosting URL often injected automatically by the deployment platform. Used only as a fallback origin when `VITE_SITE_URL` is not set; sandbox preview hosts are ignored. |

`.env.example` also contains a legacy `GEMINI_API_KEY` placeholder inherited from the original project scaffold. It is **not referenced anywhere in the application source** and can be ignored.

---

## Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite dev server on port 3000 (`--host 0.0.0.0`) |
| `npm run build` | Type-safe production build into `dist/` (Vite + the SEO prerender plugin) |
| `npm run preview` | Serve the built `dist/` output locally using Vite preview |
| `npm run clean` | Remove the `dist/` directory |
| `npm run lint` | Run the TypeScript compiler in check-only mode (`tsc --noEmit`) |
| `npm run test:seo` | Run `scripts/verify-seo.mjs` — build-artifact, source, attribution and live-crawl checks |

---

## Production Build and Deployment

`npm run build` performs three things:

1. **Bundles** the React application, splitting the three.js, geo, motion and icon vendors into separate chunks.
2. **Prerenders** a complete, indexable HTML document for every public route by injecting route-specific metadata, JSON-LD and a semantic content snapshot.
3. **Emits** `dist/robots.txt`, `dist/sitemap.xml`, `dist/404.html` and a canonical link for every route.

The result in `dist/` is a static SPA that can be hosted on any static host (Netlify, Vercel, Cloudflare Pages, Cloud Run, and similar).

**Deployment checklist**

1. Set `VITE_SITE_URL` to the production HTTPS origin **at build time** so `canonical` tags, `robots.txt`, `sitemap.xml` and JSON-LD all reference the live domain consistently.
2. Configure the host to serve `dist/404.html` (with a 404 status) for unknown paths. A catch-all SPA rewrite is not required, because every valid route is prerendered as its own `index.html`.
3. Enforce HTTPS and a single preferred hostname (apex **or** `www`), with a 301 redirect from the other.
4. Submit `https://<your-domain>/sitemap.xml` in Google Search Console.

The hosting model, custom-domain wiring and Search Console submission steps are documented in [SEO_SEARCH_CONSOLE_GUIDE.md](SEO_SEARCH_CONSOLE_GUIDE.md).

---

## SEO Verification and Testing

`npm run test:seo` runs `scripts/verify-seo.mjs`, which prints a `PASS` / `WARN` / `FAIL` line per assertion and exits with a non-zero code if any check fails. It covers three areas:

1. **Build output (`dist/`)** — presence and validity of `robots.txt` (correct `Allow`/`Sitemap` directives), `sitemap.xml` (valid XML, all routes present, HTTPS URLs, valid `lastmod` dates), each per-route HTML file, unique in-range `<title>` and `description`, a single correct canonical, indexable `robots` meta, complete Open Graph/Twitter cards, parseable JSON-LD containing the expected node types and verified facts, a semantic initial snapshot with exactly one `<h1>`, valid internal links and the developer attribution, and the `noindex` 404 page.
2. **Source checks** — that every React `<img>` declares `alt`, `width` and `height`, and that the footer renders the developer credit with `rel="noopener noreferrer"`.
3. **Live HTTP crawl** — when a server is reachable at `http://127.0.0.1:3000` (override with `SEO_TEST_URL`), it verifies each route returns HTTP 200 with the correct title and JSON-LD, that `/about/` 301-redirects to `/about`, that an unknown path returns HTTP 404 with `noindex`, and that `/sitemap.xml` is served. If no server is reachable, this section reports a warning rather than a failure.

Recommended pre-deployment check:

```bash
npm run lint && npm run build && npm run test:seo
```

---

## Project Authorship and Attribution

**Designed & Developed by Mgcini Shaun Moyo**

Portfolio: https://mgcinishaunporfolio.vercel.app

The website was designed and engineered by Mgcini Shaun Moyo **for** Growing Minds Academy. The school owns its name, brand, crest, imagery, written content and all related intellectual property; the developer retains authorship of the codebase. This attribution is rendered in the site footer and is encoded in the JSON-LD `Person` and `WebSite.creator` nodes produced by `src/seo/routeData.mjs`.

---

## Important Notes

- **Content source of truth.** School copy, contact details, programme information and media are centralised in `src/data/academyData.ts`, while verifiable facts used in SEO output live in `VERIFIED_SCHOOL` in `src/seo/routeData.mjs`. When verified details change (for example a confirmed street address or official social profiles), update those modules together so the visible pages and the JSON-LD stay consistent, then rebuild.
- **Do not fabricate data.** The JSON-LD graph intentionally omits ratings, reviews, opening hours and street addresses that have not been verified.
- **Editing workflow.** After any change to routes, copy or metadata, run `npm run lint && npm run build && npm run test:seo` before shipping.
- **Legacy scaffold file.** `metadata.json` retains a `MAJOR_CAPABILITY_SERVER_SIDE_GEMINI_API` capability flag from the original project scaffold. No Gemini or other server-side AI capability is used by this website.
- **Non-fatal build warnings.** The build may report a Vite note about `__dirname` in `vite.config.ts` (a future config-loader change) and a chunk-size warning for the deferred `vendor-three` chunk. Neither affects the production output.
- **Keyless campus map.** The campus panel uses OpenStreetMap/Esri tiles through Leaflet and requires no API key or third-party account; attribution is rendered automatically on the map.

---

## License

Proprietary. © 2026 Growing Minds Academy. All rights reserved. The source code, brand assets and content belong to Growing Minds Academy and may not be redistributed or reused without permission.
