/**
 * Single source of truth for Growing Minds Academy (GMA) routes, canonical URLs,
 * page metadata, verified school identity, and Schema.org JSON-LD generation.
 * Consumed by Vite prerendering/middleware, automated SEO tests, and client SeoHeadSync.
 */

export const DEFAULT_PRODUCTION_ORIGIN =
  'https://ais-pre-fa7ki5sldyrmmzjnzey757-738283440223.europe-west2.run.app';

export const VERIFIED_SCHOOL = {
  name: 'Growing Minds Academy',
  abbreviation: 'GMA',
  location: 'Bulawayo, Zimbabwe',
  region: 'Bulawayo Metropolitan Province',
  countryCode: 'ZW',
  telephone: '+263 78 066 1176',
  phoneHref: 'tel:+263780661176',
  whatsappNumber: '263780661176',
  email: 'growingmindsacademyinfor@gmail.com',
  emailHref: 'mailto:growingmindsacademyinfor@gmail.com',
  admissionsYear: '2027',
  logoPath: '/favicon.svg',
  programmes: ['Toddler', 'ECD A', 'ECD B', 'Primary School'],
  strengths: [
    'Robotics',
    'Coding',
    'ICT',
    'Digital Literacy',
    'Sports',
    'Creative Arts',
    'Extracurricular Activities',
  ],
};

export const VERIFIED_DEVELOPER = {
  name: 'Mgcini Shaun Moyo',
  url: 'https://mgcinishaunporfolio.vercel.app',
  creditPrefix: 'Designed & Developed by',
};

/** @typedef {'home' | 'about' | 'academics' | 'student-life' | 'innovation' | 'admissions' | 'contact'} PageId */

export const SEO_ROUTES = [
  {
    id: 'home',
    path: '/',
    sourceFile: 'src/pages/HomePage.tsx',
    title: 'Growing Minds Academy | Private School in Bulawayo, Zimbabwe',
    description:
      'Discover Growing Minds Academy in Bulawayo, Zimbabwe. Explore our Toddler, ECD and Primary programmes, Robotics, Coding and learning opportunities.',
    breadcrumbName: 'Home',
    schemaType: 'WebPage',
    ogImage: '/src/assets/images/hero_campus_architecture_1796018905483.jpg',
    ogImageAlt:
      'Growing Minds Academy campus courtyard architecture in Bulawayo at golden hour',
    ogImageWidth: 1376,
    ogImageHeight: 768,
    changefreq: 'weekly',
    priority: '1.0',
    h1: 'Where Great Minds Begin.',
    leadParagraph:
      'Growing curious minds, nurturing individual potential and preparing learners for a world of possibilities in Bulawayo, Zimbabwe across Toddler, ECD A, ECD B, and Primary School.',
    sections: [
      {
        heading: 'An education shaped around attention, character, and original thought.',
        body: 'Growing Minds Academy in Bulawayo unites attentive early childhood care and primary academic depth with Robotics, Coding, ICT, Digital Literacy, Creative Arts, and outdoor Sports.',
      },
      {
        heading: 'One continuous pathway from Toddler to Primary School.',
        body: 'Four connected stages—Toddler, ECD A, ECD B, and Primary School—guide children smoothly from sensory discovery into disciplined numeracy, literacy, and independent reasoning.',
      },
      {
        heading: 'Robotics, coding, and practical fluency.',
        body: 'Learners engage directly with hardware, structured programming, ICT tools, and responsible digital citizenship inside practical studio sessions.',
      },
      {
        heading: 'Admissions 2027 Enrolment Enquiries Open.',
        body: 'Families in Bulawayo seeking 2027 placement can submit an admissions enquiry online, connect via WhatsApp, call +263 78 066 1176, or email growingmindsacademyinfor@gmail.com.',
      },
    ],
  },
  {
    id: 'about',
    path: '/about',
    sourceFile: 'src/pages/AboutPage.tsx',
    title: 'Growing Minds Academy | About Our School',
    description:
      'Learn about Growing Minds Academy (GMA) in Bulawayo, Zimbabwe—our educational philosophy, vision, mission, core values, and approach to lifelong curiosity.',
    breadcrumbName: 'About Our School',
    schemaType: 'AboutPage',
    ogImage: '/src/assets/images/hero_campus_architecture_1796018905483.jpg',
    ogImageAlt:
      'Growing Minds Academy campus architecture and walkways in Bulawayo',
    ogImageWidth: 1376,
    ogImageHeight: 768,
    changefreq: 'monthly',
    priority: '0.8',
    h1: 'Built for attentive, forward-looking beginnings.',
    leadParagraph:
      'Growing Minds Academy (GMA) is a private educational institution in Bulawayo dedicated to early childhood development and primary education that honours both timeless academic discipline and modern technological fluency.',
    sections: [
      {
        heading: 'An institution designed with intention from day one.',
        body: 'Established for Bulawayo families across Toddler, ECD A, ECD B, and Primary School, GMA pairs careful mentorship with thoughtful character formation.',
      },
      {
        heading: 'Vision & Mission',
        body: 'Nurturing articulate, curious, and ethically grounded learners equipped with strong foundational academics, creative expression, and practical technological literacy.',
      },
      {
        heading: 'Core Values',
        body: 'Curiosity with Purpose, Intellectual Integrity, Human Warmth and Respect, and Future Readiness shape daily school life at GMA.',
      },
    ],
  },
  {
    id: 'academics',
    path: '/academics',
    sourceFile: 'src/pages/AcademicsPage.tsx',
    title: 'Academic Programmes | Growing Minds Academy',
    description:
      'Explore Toddler, ECD A, ECD B, and Primary School programmes at Growing Minds Academy in Bulawayo, uniting strong academic foundations with practical STEM.',
    breadcrumbName: 'Academic Programmes',
    schemaType: 'CollectionPage',
    ogImage: '/src/assets/images/academics_early_years_1796018905938.jpg',
    ogImageAlt:
      'Early childhood learning studio with natural timber tables at Growing Minds Academy',
    ogImageWidth: 1200,
    ogImageHeight: 896,
    changefreq: 'monthly',
    priority: '0.9',
    h1: 'Four connected stages from Toddler to Primary School.',
    leadParagraph:
      'Each academic phase at Growing Minds Academy in Bulawayo honours the developmental rhythm of childhood while steadily building curiosity, foundational fluency, and independent thought.',
    sections: [
      {
        heading: '01 · Toddler',
        body: 'A gentle introduction to school life built around sensory and tactile exploration, early language confidence, movement, rhythm, and emotional security.',
      },
      {
        heading: '02 · ECD A',
        body: 'Structured play-based inquiry nurturing storytelling, pattern recognition, foundational numeracy, fine motor coordination, and outdoor discovery.',
      },
      {
        heading: '03 · ECD B',
        body: 'School-readiness bridge uniting phonics and early reading, logical sequencing, problem-solving, music, and collaborative group projects.',
      },
      {
        heading: '04 · Primary School',
        body: 'Disciplined primary education combining core literacy and numeracy mastery with robotics, coding, ICT, digital literacy, creative arts, and athletics.',
      },
    ],
  },
  {
    id: 'student-life',
    path: '/student-life',
    sourceFile: 'src/pages/StudentLifePage.tsx',
    title: 'Student Life and Activities | Growing Minds Academy',
    description:
      'Experience student life at Growing Minds Academy in Bulawayo: outdoor sports, creative arts, instrumental music, school community events, and clubs.',
    breadcrumbName: 'Student Life and Activities',
    schemaType: 'CollectionPage',
    ogImage: '/src/assets/images/student_life_arts_music_1796018907422.jpg',
    ogImageAlt:
      'Visual arts and instrumental music studio at Growing Minds Academy',
    ogImageWidth: 1200,
    ogImageHeight: 896,
    changefreq: 'monthly',
    priority: '0.8',
    h1: 'Character, artistry, and movement beyond the desk.',
    leadParagraph:
      'Life at Growing Minds Academy in Bulawayo extends across sports fields, creative arts studios, music ensembles, school community events, and purposeful extracurricular clubs.',
    sections: [
      {
        heading: 'Sports & Athletics',
        body: 'Outdoor discipline, teamwork, and physical vitality across structured sports sessions and campus grounds.',
      },
      {
        heading: 'Creative Arts & Music',
        body: 'Drawing, painting, visual composition, vocal expression, rhythm, and instrumental exploration from the earliest years.',
      },
      {
        heading: 'School Events & Extracurricular Activities',
        body: 'Seasonal showcases, family gatherings in Bulawayo, and afternoon clubs alongside peers and mentors.',
      },
    ],
  },
  {
    id: 'innovation',
    path: '/innovation',
    sourceFile: 'src/pages/InnovationPage.tsx',
    title: 'Robotics and Coding | Growing Minds Academy',
    description:
      'Hands-on robotics, coding, ICT, and digital literacy studio learning at Growing Minds Academy in Bulawayo, preparing curious learners to build with craft.',
    breadcrumbName: 'Robotics and Coding',
    schemaType: 'WebPage',
    ogImage: '/src/assets/images/innovation_robotics_lab_1796018906687.jpg',
    ogImageAlt:
      'Learners building robotics mechanisms and writing code at Growing Minds Academy',
    ogImageWidth: 1376,
    ogImageHeight: 768,
    changefreq: 'monthly',
    priority: '0.9',
    h1: 'Where young minds build with logic and craft.',
    leadParagraph:
      'At Growing Minds Academy in Bulawayo, technology is approached as a discipline of thinking—uniting robotics, coding, ICT, and digital literacy in practical studio sessions.',
    sections: [
      {
        heading: 'Robotics & Tangible Engineering',
        body: 'Designing, assembling, and testing physical mechanisms so learners understand how sensors, motion, and logic collaborate.',
      },
      {
        heading: 'Coding, ICT & Digital Literacy',
        body: 'Computational thinking from visual sequencing to written code, practical ICT fluency, and safe, discerning digital citizenship.',
      },
    ],
  },
  {
    id: 'admissions',
    path: '/admissions',
    sourceFile: 'src/pages/AdmissionsPage.tsx',
    title: 'Admissions 2027 | Growing Minds Academy',
    description:
      'Enrolment enquiries for 2027 at Growing Minds Academy in Bulawayo are open across Toddler, ECD A, ECD B, and Primary School. Enquire online or via WhatsApp.',
    breadcrumbName: 'Admissions 2027',
    schemaType: 'WebPage',
    ogImage: '/src/assets/images/academics_primary_study_1796018906470.jpg',
    ogImageAlt:
      'Primary school learners studying with mentor at Growing Minds Academy',
    ogImageWidth: 1200,
    ogImageHeight: 896,
    changefreq: 'weekly',
    priority: '0.95',
    h1: 'Begin your child’s 2027 journey with us.',
    leadParagraph:
      'Enrolment enquiries for the 2027 academic year at Growing Minds Academy in Bulawayo are now open across Toddler, ECD A, ECD B, and Primary School.',
    sections: [
      {
        heading: '2027 Intake Programmes',
        body: 'Available stages for 2027 enrolment enquiries: Toddler, ECD A, ECD B, and Primary School. Call +263 78 066 1176 or email growingmindsacademyinfor@gmail.com.',
      },
      {
        heading: 'Direct Admissions Dialogue in Bulawayo',
        body: 'Prepare your admissions enquiry online to connect directly with our admissions desk via WhatsApp or email for 2027 schedules and placement guidance.',
      },
    ],
  },
  {
    id: 'contact',
    path: '/contact',
    sourceFile: 'src/pages/ContactPage.tsx',
    title: 'Contact Growing Minds Academy | Bulawayo',
    description:
      'Contact Growing Minds Academy in Bulawayo, Zimbabwe on +263 78 066 1176 or growingmindsacademyinfor@gmail.com to enquire or arrange a campus visit.',
    breadcrumbName: 'Contact Us',
    schemaType: 'ContactPage',
    ogImage: '/src/assets/images/student_life_athletics_1796018907774.jpg',
    ogImageAlt:
      'Outdoor campus grounds and pavilion at Growing Minds Academy in Bulawayo',
    ogImageWidth: 1200,
    ogImageHeight: 896,
    changefreq: 'monthly',
    priority: '0.85',
    h1: 'Connect with our team in Bulawayo.',
    leadParagraph:
      'Reach Growing Minds Academy in Bulawayo, Zimbabwe on +263 78 066 1176, WhatsApp, or growingmindsacademyinfor@gmail.com regarding 2027 admissions, programmes, or campus visits.',
    sections: [
      {
        heading: 'Direct Contact Channels',
        body: 'Phone & WhatsApp: +263 78 066 1176 · Email: growingmindsacademyinfor@gmail.com · Location: Bulawayo, Zimbabwe.',
      },
      {
        heading: 'Bulawayo, Zimbabwe',
        body: 'Exact campus gate coordinates and turn-by-turn directions in Bulawayo Metropolitan Province are confirmed directly when arranging a campus visit.',
      },
    ],
  },
];

export const ROUTE_BY_ID = Object.fromEntries(SEO_ROUTES.map((r) => [r.id, r]));

export const PATH_BY_ID = Object.fromEntries(SEO_ROUTES.map((r) => [r.id, r.path]));

/**
 * Normalizes any URL origin to strict HTTPS (except localhost/127.0.0.1) without trailing slash.
 * @param {string | undefined | null} rawOrigin
 * @returns {string}
 */
export function normalizeSiteOrigin(rawOrigin) {
  const candidate = (rawOrigin || '').trim();
  if (!candidate || candidate === 'MY_APP_URL') {
    return DEFAULT_PRODUCTION_ORIGIN;
  }
  try {
    const url = new URL(candidate);
    const isLocal =
      url.hostname === 'localhost' ||
      url.hostname === '127.0.0.1' ||
      url.hostname === '0.0.0.0';
    if (!isLocal && url.protocol !== 'https:') {
      url.protocol = 'https:';
    }
    return `${url.protocol}//${url.host}`;
  } catch {
    return DEFAULT_PRODUCTION_ORIGIN;
  }
}

/**
 * Normalizes a route pathname (consistent no trailing slash except '/').
 * @param {string} pathname
 * @returns {string}
 */
export function normalizePathname(pathname) {
  if (!pathname || pathname === '/') return '/';
  const cleaned = pathname.replace(/\/+$/, '');
  return cleaned || '/';
}

/**
 * Resolves a URL pathname to its PageId, or null if unknown (404).
 * @param {string} pathname
 * @returns {PageId | null}
 */
export function resolvePageIdFromPath(pathname) {
  const norm = normalizePathname(pathname);
  const match = SEO_ROUTES.find((r) => r.path === norm);
  return match ? /** @type {PageId} */ (match.id) : null;
}

/**
 * Builds absolute href for a PageId + optional hash sectionId.
 * @param {PageId} pageId
 * @param {string} [sectionId]
 * @returns {string}
 */
export function getRouteHref(pageId, sectionId) {
  const base = PATH_BY_ID[pageId] || '/';
  return sectionId ? `${base}#${sectionId}` : base;
}

/**
 * Computes canonical URL for a route.
 * @param {string} siteOrigin
 * @param {string} routePath
 * @returns {string}
 */
export function getCanonicalUrl(siteOrigin, routePath) {
  const origin = normalizeSiteOrigin(siteOrigin);
  const norm = normalizePathname(routePath);
  return `${origin}${norm}`;
}

/**
 * Builds truthful Schema.org @graph JSON-LD with zero fabricated fields.
 * @param {string} siteOrigin
 * @param {string} pageId
 */
export function buildJsonLdGraph(siteOrigin, pageId) {
  const origin = normalizeSiteOrigin(siteOrigin);
  const route = ROUTE_BY_ID[pageId] || ROUTE_BY_ID.home;
  const canonicalUrl = getCanonicalUrl(origin, route.path);
  const orgId = `${origin}/#organization`;
  const websiteId = `${origin}/#website`;
  const creatorId = `${origin}/#creator`;
  const breadcrumbId = `${canonicalUrl}#breadcrumb`;

  const breadcrumbItems =
    route.id === 'home'
      ? [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Home',
            item: `${origin}/`,
          },
        ]
      : [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Home',
            item: `${origin}/`,
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: route.breadcrumbName,
            item: canonicalUrl,
          },
        ];

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': ['EducationalOrganization', 'School'],
        '@id': orgId,
        name: VERIFIED_SCHOOL.name,
        alternateName: VERIFIED_SCHOOL.abbreviation,
        url: `${origin}/`,
        logo: {
          '@type': 'ImageObject',
          url: `${origin}${VERIFIED_SCHOOL.logoPath}`,
          width: 64,
          height: 64,
        },
        image: `${origin}${ROUTE_BY_ID.home.ogImage}`,
        description:
          'Private school in Bulawayo, Zimbabwe offering Toddler, ECD A, ECD B, and Primary School education alongside Robotics, Coding, ICT, Digital Literacy, Sports, and Creative Arts.',
        telephone: VERIFIED_SCHOOL.telephone,
        email: VERIFIED_SCHOOL.email,
        address: {
          '@type': 'PostalAddress',
          addressLocality: 'Bulawayo',
          addressRegion: VERIFIED_SCHOOL.region,
          addressCountry: VERIFIED_SCHOOL.countryCode,
        },
        areaServed: {
          '@type': 'City',
          name: 'Bulawayo',
        },
        contactPoint: {
          '@type': 'ContactPoint',
          telephone: VERIFIED_SCHOOL.telephone,
          email: VERIFIED_SCHOOL.email,
          contactType: 'admissions',
          areaServed: VERIFIED_SCHOOL.countryCode,
          availableLanguage: ['en'],
        },
        knowsAbout: [
          ...VERIFIED_SCHOOL.programmes,
          ...VERIFIED_SCHOOL.strengths,
        ],
      },
      {
        '@type': 'Person',
        '@id': creatorId,
        name: VERIFIED_DEVELOPER.name,
        url: VERIFIED_DEVELOPER.url,
        sameAs: [VERIFIED_DEVELOPER.url],
      },
      {
        '@type': 'WebSite',
        '@id': websiteId,
        url: `${origin}/`,
        name: VERIFIED_SCHOOL.name,
        alternateName: VERIFIED_SCHOOL.abbreviation,
        inLanguage: 'en',
        publisher: {
          '@id': orgId,
        },
        creator: {
          '@id': creatorId,
        },
      },
      {
        '@type': route.schemaType,
        '@id': `${canonicalUrl}#webpage`,
        url: canonicalUrl,
        name: route.title,
        description: route.description,
        inLanguage: 'en',
        isPartOf: {
          '@id': websiteId,
        },
        about: {
          '@id': orgId,
        },
        primaryImageOfPage: {
          '@type': 'ImageObject',
          url: `${origin}${route.ogImage}`,
          width: route.ogImageWidth,
          height: route.ogImageHeight,
        },
        breadcrumb: {
          '@id': breadcrumbId,
        },
      },
      {
        '@type': 'BreadcrumbList',
        '@id': breadcrumbId,
        itemListElement: breadcrumbItems,
      },
    ],
  };
}
