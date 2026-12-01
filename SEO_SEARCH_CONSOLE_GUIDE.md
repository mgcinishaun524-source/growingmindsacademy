# Growing Minds Academy — Google Search Console & Deployment Guide

This guide explains how to connect a custom production domain (optional) and submit the **Growing Minds Academy** website to **Google Search Console** once deployed.

---

## 1. Custom Domain Configuration (Before Final Deployment)

By default, canonical tags, `robots.txt`, `sitemap.xml`, and JSON-LD structured data use the HTTPS production URL configured in `VITE_SITE_URL` (or the deployment `APP_URL`, falling back to the Cloud Run shared production URL).

When connecting your custom official domain (for example `https://growingmindsacademy.co.zw`):

1. Set the environment variable during build/deployment:
   ```bash
   VITE_SITE_URL="https://growingmindsacademy.co.zw" npm run build
   ```
2. Verify that `dist/robots.txt`, `dist/sitemap.xml`, and `<link rel="canonical">` tags inside `dist/*/index.html` all reference that single HTTPS hostname consistently.
3. Configure HTTP-to-HTTPS and `www`-to-apex (or apex-to-`www`) 301 redirects on your DNS/CDN/hosting layer so only one preferred hostname resolves with HTTP 200.

---

## 2. Hosting Static Clean URLs & 404 Behaviour

The production build (`npm run build`) generates full static HTML for every public route plus a `noindex` 404 page:

- `dist/index.html` (`/`)
- `dist/about/index.html` (`/about`)
- `dist/academics/index.html` (`/academics`)
- `dist/student-life/index.html` (`/student-life`)
- `dist/innovation/index.html` (`/innovation`)
- `dist/admissions/index.html` (`/admissions`)
- `dist/contact/index.html` (`/contact`)
- `dist/404.html` (404 Not Found with `<meta name="robots" content="noindex, nofollow" />`)
- `dist/robots.txt`
- `dist/sitemap.xml`

---

## 3. Google Search Console Setup & Submission

1. **Add Property**:
   - Open [Google Search Console](https://search.google.com/search-console).
   - Add a **Domain** property (recommended when using DNS TXT verification on a custom domain) or **URL-prefix** property (`https://<your-production-hostname>`).
2. **Verify Ownership**:
   - **Recommended**: Add the DNS `TXT` record provided by Search Console at your domain registrar.
   - Alternative: Place Google's verification HTML file inside `/public/` before running `npm run build`.
3. **Submit XML Sitemap**:
   - Open **Indexing → Sitemaps** in Search Console.
   - Submit:
     ```
     https://<your-production-hostname>/sitemap.xml
     ```
   - Confirm status shows **Success** and **7 discovered URLs**.
4. **Inspect & Request Indexing for Priority Pages**:
   - Use **URL Inspection** to test live URL rendering (`Test Live URL`) and verify Googlebot sees the rendered title, canonical, structured data, and page text for:
     - `/` (Homepage)
     - `/admissions` (Admissions 2027)
     - `/academics` (Academic Programmes)
     - `/innovation` (Robotics and Coding)
     - `/about`, `/student-life`, `/contact`
   - Click **Request Indexing** after verifying the live test passes.
5. **Validate Structured Data**:
   - Run the [Google Rich Results Test](https://search.google.com/test/rich-results) and [Schema Markup Validator](https://validator.schema.org/) against your deployed URLs to confirm zero errors across `EducationalOrganization`/`School`, `WebSite`, `WebPage`, and `BreadcrumbList`.

---

## 4. Ongoing Maintenance

- Whenever verified school records change (such as a verified street address, official social media URLs, confirmed opening hours, or leadership profiles in `src/data/academyData.ts`), update `src/seo/routeData.mjs` so JSON-LD and page copy stay aligned, then rebuild (`npm run build`) and re-run automated checks:
  ```bash
  npm run lint && npm run build && npm run test:seo
  ```
- Monitor **Search Console → Indexing → Pages** and **Core Web Vitals** periodically to confirm crawled URLs remain indexed without 4xx/5xx or duplicate canonical issues. Note that search engine crawling, indexing timing, and ranking positions are determined independently by Google Search systems.
