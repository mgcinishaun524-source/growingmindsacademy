# Growing Minds Academy — Website Content Verification Report

**Document type:** Content accuracy audit & factual verification log
**Scope:** All public-facing routes, shared components, and SEO/structured data
**Auditor role:** Senior product engineer / technical writer
**Status date:** 2026-12-08
**Status legend:** `CONFIRMED` · `REQUIRES CONFIRMATION` · `UNSUPPORTED` · `MISSING` · `DO NOT PUBLISH`

> This report records what the website published, what could be verified against the
> information supplied by school management, and every corrective action taken.
> No information has been invented. Where facts could not be verified, content was
> removed or neutralised rather than guessed.

---

## A. Summary of confirmed information (safe to remain published)

| Item | Value published | Basis |
| --- | --- | --- |
| Official school name | Growing Minds Academy (GMA) | Supplied |
| Location | Bulawayo, Zimbabwe | Supplied |
| Programmes | Toddler, ECD A, ECD B, Primary | Supplied |
| Robotics & Coding | Offered | Supplied (school holds robotics equipment) |
| ICT & Digital Literacy | Offered | Supplied |
| WhatsApp / Phone | +263 78 066 1176 | Supplied |
| Email | growingmindsacademyinfor@gmail.com | Supplied |
| Brand colours | Navy, gold, white | Supplied |
| Developer attribution | "Designed & Developed by Mgcini Shaun Moyo" → portfolio URL | Required credit, preserved |

These items appear consistently in the page copy, footer, contact channels, and the
Schema.org `EducationalOrganization`/`School` node. No change required.

---

## B. Information requiring management confirmation

| Topic | Current state on site | Action |
| --- | --- | --- |
| ECD A / ECD B fees (US$250 per term) | **Not published** | Awaiting written confirmation before publication |
| Grade 1–7 fees (US$300 per term) | **Not published** | Awaiting written confirmation before publication |
| Boarding availability (all grades) | **Not published** | Known but must be reconfirmed by management |
| Grade 7 ZIMSEC pass rate (reported 100%) | **Not published** | Must not be published until officially confirmed |
| 2027 academic year / intake | Published ("Admissions 2027") | Confirm the active intake year |
| Academic achievements | **Not published** | Provide only if verifiable |
| Registration status / number | **Not published** | Provide if applicable |
| Social media channels | Facebook link **removed**; others never published | Provide verified URLs if available |
| Exact physical address | City-level only | Provide street address / directions |

---

## C. Unsupported or misleading content removed / corrected

| Where | Was | Now | Reason |
| --- | --- | --- | --- |
| About page — Leadership | Visible placeholder cards ("Verified Leadership Profile Pending", "Portrait Placeholder", "Awaiting Verified School Biography") | Section **removed** from public content | Visible placeholder text must not be shown to parents; no verified profiles exist |
| About page — header nav chip | "Leadership" anchor to `#about-leadership` | Anchor item **removed** | Target section no longer exists |
| Header — About dropdown | "School Leadership" link to `#about-leadership` | Link **removed** | Avoid broken anchor |
| Contact page — Social directory | "Facebook — Official Page", "Instagram/LinkedIn — Configurable placeholder · Add verified URL", "Link Pending" | Card **removed** | Unverified social ownership + visible placeholder text |
| Structured data (JSON-LD) | `sameAs: [facebook.com/growingmindsacademy]` | Field **removed** (org node) | Unverified external ownership claim |
| Home — Innovation deck tags | "Hardware Lab", "Logic Studio", "Core Systems" | "Robotics Hardware", "Logic & Code", "Digital Skills" | Removed implied lab/facility wording |
| Academics — programme captions | "… Ready for verified GMA … photography", "Photography Slot 0x · … Studio" | Neutral programme/exhibition labels | Removed visible internal placeholder text |
| Media captions | "Robotics Hardware Lab", "ICT Core Systems", "Coding Logic Studio", "… Practical Technology Studio" | "Robotics & Coding Learning", "ICT & Digital Literacy", "Coding & Logic", "… Learning" | Removed facility-implying wording |
| About page — "Daily Life" paragraph | "Every image area across this platform is structured so authentic GMA photography can be updated…" | Neutral learning-environment statement | Removed meta/placeholder framing |
| EditorialImage fallback | Default "Growing Minds Academy Photography Slot" | "Growing Minds Academy" | Removed placeholder label |

---

## D. Full audit record

### Home (`/`)

| # | Component | Current claim / content | Status | Why it needs attention | Recommended action |
| --- | --- | --- | --- | --- | --- |
| H1 | Hero | "Where great minds begin." + support line | CONFIRMED | Generic, no factual claim | None |
| H2 | Learning journey | Toddler → ECD A → ECD B → Primary path | CONFIRMED | Matches supplied programme list | None |
| H3 | Innovation deck tags | "Hardware Lab", "Logic Studio", "Core Systems" | was UNSUPPORTED | Implied facilities that are not confirmed to exist | **Corrected** to "Robotics Hardware", "Logic & Code", "Digital Skills" |
| H4 | Innovation deck copy | Robotics/Coding/ICT/Digital Literacy/Practical Technology | CONFIRMED | Matches supplied offerings | None |
| H5 | Life-at-GMA helix | Sports, Arts, Music, Study, Robotics | CONFIRMED | Generic student-life themes | Confirm specific activities when available |
| H6 | Admissions 2027 campaign | "Admissions 2027 open" | REQUIRES CONFIRMATION | Active intake year not independently verified | Confirm 2027 is the correct intake year |

### About (`/about`)

| # | Component | Current claim / content | Status | Why it needs attention | Recommended action |
| --- | --- | --- | --- | --- | --- |
| A1 | Hero description | "private educational institution in Bulawayo…" | CONFIRMED | Supported | None |
| A2 | Story | "was established to offer families…" (no year) | CONFIRMED | Deliberately avoids an unverified founding date | Add verified founding year when supplied |
| A3 | Vision & Mission | Aspirational statements | CONFIRMED | Values/philosophy, not factual claims | None |
| A4 | Core Values | Four principles | CONFIRMED | Editorial content | None |
| A5 | Leadership section | Placeholder leadership cards | was DO NOT PUBLISH | Visible "Pending/Placeholder/Awaiting" text shown to parents | **Removed**; awaiting verified profiles |
| A6 | "Daily Life" paragraph | "Every image area across this platform is structured…" | was UNSUPPORTED | Meta/placeholder framing rather than school information | **Neutralised** |

### Academics (`/academics`)

| # | Component | Current claim / content | Status | Why it needs attention | Recommended action |
| --- | --- | --- | --- | --- | --- |
| AC1 | Programme summaries | Toddler / ECD A / ECD B / Primary descriptions | CONFIRMED | Descriptive, consistent with programmes | None |
| AC2 | Focus areas | e.g. "Phonics & early reading readiness" | CONFIRMED | Standard curriculum descriptors | Confirm against actual curriculum |
| AC3 | Image captions | "Ready for verified GMA … photography" | was UNSUPPORTED | Visible internal placeholder text | **Neutralised** to programme labels |
| AC4 | Image slot labels | "Photography Slot 0x · … Studio" | was UNSUPPORTED | Placeholder text + implied studio facility | **Neutralised** to programme labels |
| AC5 | Placement note | "… shared directly with parents… upon enquiry" | CONFIRMED | Neutral, no claim | None |
| AC6 | Curriculum / assessment methods | Not published | MISSING | Parents expect curriculum detail | Collect via management document |

### Student Life (`/student-life`)

| # | Component | Current claim / content | Status | Why it needs attention | Recommended action |
| --- | --- | --- | --- | --- | --- |
| SL1 | Pillars | Sports, Creative Arts, Music, Events, Extracurricular | CONFIRMED | Generic categories | Confirm which are currently offered |
| SL2 | ECD Graduation 2026 gallery | Real 2026 graduation photos | CONFIRMED | Treated as genuine event photography | Confirm publication consent |
| SL3 | Timetables / clubs detail | Not published | MISSING | Not yet available | Collect via management document |

### Innovation (`/innovation`)

| # | Component | Current claim / content | Status | Why it needs attention | Recommended action |
| --- | --- | --- | --- | --- | --- |
| I1 | Disciplines | Robotics, Coding, ICT, Digital Literacy, Practical Technology | CONFIRMED | Robotics & Coding and ICT supplied; technology reasoning is editorial | Confirm practical-tech scope |
| I2 | Hero/captions | "… Studio / Lab" wording | was UNSUPPORTED | Implied studios/labs | **Corrected** to neutral learning wording |
| I3 | Facilities implied | No computer lab / science lab / library claimed | CONFIRMED | Correctly absent | Do not add until built |

### Admissions (`/admissions`)

| # | Component | Current claim / content | Status | Why it needs attention | Recommended action |
| --- | --- | --- | --- | --- | --- |
| AD1 | Heading | "Begin your child's 2027 journey" | REQUIRES CONFIRMATION | Intake year | Confirm 2027 |
| AD2 | Fee text | No fees stated; schedules "upon enquiry" | MISSING | Fees known (ECD $250, Gr 1–7 $300) but unpublished | Publish only after confirmation |
| AD3 | Application process / documents / deadlines | Not published | MISSING | Core admissions information | Collect via management document |
| AD4 | Enquiry form | WhatsApp/email composition form | CONFIRMED | Client-side, no false claims | None |

### Contact (`/contact`)

| # | Component | Current claim / content | Status | Why it needs attention | Recommended action |
| --- | --- | --- | --- | --- | --- |
| C1 | Phone / email / WhatsApp | +263 78 066 1176 / email / WhatsApp | CONFIRMED | Supplied | None |
| C2 | Map | Bulawayo-centred keyless map | CONFIRMED | City-level; no fake pin address | Provide exact address when available |
| C3 | Social directory | "Official Page" + placeholders | was DO NOT PUBLISH | Unverified ownership + placeholder text | **Removed** |
| C4 | Exact address | "confirmed upon enquiry" | MISSING | Exact address not published | Collect via management document |

### SEO metadata & structured data

| # | Component | Current claim / content | Status | Why it needs attention | Recommended action |
| --- | --- | --- | --- | --- | --- |
| S1 | JSON-LD `School` node | name, telephone, email, address (city/region/country) | CONFIRMED | Truthful; no fabricated fields | None |
| S2 | JSON-LD `sameAs` | Facebook page URL | was UNSUPPORTED | Unverified account ownership | **Removed** |
| S3 | JSON-LD `knowsAbout` | Programmes + strengths | CONFIRMED | Matches supplied offerings | None |
| S4 | Anti-fabrication guards | No ratings/reviews/openingHours/streetAddress emitted | CONFIRMED | Verified by `test:seo` | Keep enforced |
| S5 | Canonical origin | Resolves from `VITE_SITE_URL` / `APP_URL` | REQUIRES CONFIRMATION | Production domain must be set at deploy | Confirm final domain |
| S6 | `Person` (developer) | Mgcini Shaun Moyo + portfolio | CONFIRMED | Required credit | None |

### Cross-cutting

| # | Item | Status | Action |
| --- | --- | --- | --- |
| X1 | Testimonials | CONFIRMED (none published) | Do not add until real, consented quotes exist |
| X2 | Staff biographies | MISSING | Collect verified names/roles/qualifications |
| X3 | Safety & safeguarding policies | MISSING | Do not state policies exist until provided |
| X4 | Registration & affiliations | MISSING | Publish only if applicable and verified |
| X5 | Uniform / stationery | MISSING | Collect via management document |
| X6 | School calendar | MISSING | Collect 2027 dates |
| X7 | Boarding | MISSING | Confirm availability before publishing |
| X8 | Careers / vacancies | MISSING | Add only when vacancies exist |

---

## E. Verification performed

- `npm run lint` (TypeScript `--noEmit`) — **passed**
- `npm run build` (Vite production build) — **passed**
- `npm run test:seo` (prerender, metadata, JSON-LD, attribution, live crawl) — **86 PASS · 0 WARN · 0 FAIL**

---

## F. Outstanding issues

1. Fees (ECD $250, Grade 1–7 $300), boarding, and the reported ZIMSEC Grade 7 pass
   rate remain **unpublished pending management confirmation**.
2. Leadership, staff, facilities, calendar, uniform, safeguarding, FAQs, testimonials,
   and careers content await the completed management information document.
3. The production canonical domain must be set via `VITE_SITE_URL`/`APP_URL`.
4. Transport, lunch, aftercare, class sizes, and toilet-training guidance are not
   published; collect before adding parent FAQs.
