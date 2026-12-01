import {
  InnovationDiscipline,
  LeadershipPlaceholder,
  NavItem,
  ProgrammeInfo,
  SocialLinkConfig,
} from '../types/navigation';

export const SCHOOL_IDENTITY = {
  name: 'Growing Minds Academy',
  abbreviation: 'GMA',
  location: 'Bulawayo, Zimbabwe',
  streetAddressPlaceholder: 'Street address & campus directions confirmed upon enquiry · Bulawayo, Zimbabwe',
  phoneDisplay: '+263 78 066 1176',
  phoneHref: 'tel:+263780661176',
  whatsappNumber: '263780661176',
  email: 'growingmindsacademyinfor@gmail.com',
  emailHref: 'mailto:growingmindsacademyinfor@gmail.com',
  admissionsYear: '2027',
  heroHeadline: 'WHERE GREAT MINDS BEGIN.',
  heroSupport:
    'Growing curious minds, nurturing individual potential and preparing learners for a world of possibilities.',
} as const;

export const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'academics', label: 'Academics' },
  { id: 'student-life', label: 'Student Life' },
  { id: 'innovation', label: 'Innovation' },
  { id: 'contact', label: 'Contact' },
];

export const MEDIA_ASSETS = {
  heroCampus: {
    src: '/src/assets/images/hero_campus_architecture_1796018905483.jpg',
    webpSrc: '/src/assets/images/hero_campus_architecture_1796018905483.webp',
    width: 1376,
    height: 768,
    alt: 'Growing Minds Academy campus courtyard architecture in Bulawayo at golden hour',
    caption: 'Fig. 01 — Campus Courtyard & Covered Walkways · Architectural Photography Slot',
  },
  earlyYears: {
    src: '/src/assets/images/academics_early_years_1796018905938.jpg',
    webpSrc: '/src/assets/images/academics_early_years_1796018905938.webp',
    width: 1200,
    height: 896,
    alt: 'Early childhood learning studio with natural timber tables and tactile materials',
    caption: 'Fig. 02 — Early Childhood Learning Studio · Toddler & ECD Environment',
  },
  primaryStudy: {
    src: '/src/assets/images/academics_primary_study_1796018906470.jpg',
    webpSrc: '/src/assets/images/academics_primary_study_1796018906470.webp',
    width: 1200,
    height: 896,
    alt: 'Primary school learners engaged in reading and guided study with an educator',
    caption: 'Fig. 03 — Guided Primary Study & Literacy Mentorship',
  },
  roboticsLab: {
    src: '/src/assets/images/innovation_robotics_lab_1796018906687.jpg',
    webpSrc: '/src/assets/images/innovation_robotics_lab_1796018906687.webp',
    width: 1376,
    height: 768,
    alt: 'Students collaborating over modular robotics kits and coding laptops in sunlit workshop',
    caption: 'Fig. 04 — Robotics, Coding & Practical Technology Studio',
  },
  artsMusic: {
    src: '/src/assets/images/student_life_arts_music_1796018907422.jpg',
    webpSrc: '/src/assets/images/student_life_arts_music_1796018907422.webp',
    width: 1200,
    height: 896,
    alt: 'School creative arts and music studio with acoustic guitars, marimba, and painting easels',
    caption: 'Fig. 05 — Visual Arts & Instrumental Music Studio',
  },
  athletics: {
    src: '/src/assets/images/student_life_athletics_1796018907774.jpg',
    webpSrc: '/src/assets/images/student_life_athletics_1796018907774.webp',
    width: 1200,
    height: 896,
    alt: 'Sunlit outdoor playing fields, tennis court, and shaded pavilion on campus',
    caption: 'Fig. 06 — Outdoor Sports Grounds & Campus Pavilion',
  },
} as const;

export const ACADEMIC_PROGRAMMES: ProgrammeInfo[] = [
  {
    id: 'toddler',
    index: '01',
    title: 'Toddler',
    stageLabel: 'First Impressions of Wonder',
    summary:
      'A gentle, observant introduction to school life designed around sensory exploration, emotional security, and unhurried discovery.',
    editorialDetail:
      'In the Toddler years, learning begins with trust and curiosity. Our spaces invite young children to explore texture, rhythm, language, and shared routines at a natural pace guided by attentive educators.',
    focusAreas: [
      'Sensory & tactile exploration',
      'Early language & social confidence',
      'Movement, rhythm & guided play',
    ],
    imageSrc: MEDIA_ASSETS.earlyYears.src,
    imageWebpSrc: MEDIA_ASSETS.earlyYears.webpSrc,
    imageWidth: MEDIA_ASSETS.earlyYears.width,
    imageHeight: MEDIA_ASSETS.earlyYears.height,
    imageAlt: MEDIA_ASSETS.earlyYears.alt,
    imageCaption: 'Early Years Environment · Ready for verified GMA Toddler photography',
    photoSlotNote: 'Photography Slot 01 · Toddler Studio',
  },
  {
    id: 'ecd-a',
    index: '02',
    title: 'ECD A',
    stageLabel: 'Foundations of Curiosity',
    summary:
      'Structured play-based inquiry that builds early communication, pre-numeracy thinking, fine motor coordination, and cooperative habits.',
    editorialDetail:
      'ECD A channels natural questions into purposeful habits of attention. Learners engage with storytelling, pattern recognition, creative expression, and early digital awareness in an atmosphere that respects childhood.',
    focusAreas: [
      'Oral language & storytelling',
      'Patterning & foundational numeracy',
      'Creative expression & outdoor discovery',
    ],
    imageSrc: MEDIA_ASSETS.earlyYears.src,
    imageWebpSrc: MEDIA_ASSETS.earlyYears.webpSrc,
    imageWidth: MEDIA_ASSETS.earlyYears.width,
    imageHeight: MEDIA_ASSETS.earlyYears.height,
    imageAlt: 'ECD A tactile classroom environment with natural wooden learning materials',
    imageCaption: 'ECD A Learning Studio · Ready for verified GMA ECD A photography',
    photoSlotNote: 'Photography Slot 02 · ECD A Classroom',
  },
  {
    id: 'ecd-b',
    index: '03',
    title: 'ECD B',
    stageLabel: 'Readiness & Expression',
    summary:
      'Bridging early childhood discovery with purposeful school readiness through literacy foundations, logical reasoning, and collaborative projects.',
    editorialDetail:
      'In ECD B, children begin connecting ideas across reading readiness, number sense, practical problem-solving, and guided technology activities—preparing smoothly for the transition into Primary School.',
    focusAreas: [
      'Phonics & early reading readiness',
      'Logical sequencing & problem-solving',
      'Confidence in group collaboration',
    ],
    imageSrc: MEDIA_ASSETS.artsMusic.src,
    imageWebpSrc: MEDIA_ASSETS.artsMusic.webpSrc,
    imageWidth: MEDIA_ASSETS.artsMusic.width,
    imageHeight: MEDIA_ASSETS.artsMusic.height,
    imageAlt: 'Creative learning studio supporting expressive communication and music',
    imageCaption: 'ECD B Creative & Readiness Studio · Ready for verified GMA ECD B photography',
    photoSlotNote: 'Photography Slot 03 · ECD B Readiness',
  },
  {
    id: 'primary',
    index: '04',
    title: 'Primary School',
    stageLabel: 'Depth, Discipline & Discovery',
    summary:
      'A disciplined yet inquisitive primary education uniting core literacy and numeracy with robotics, coding, creative arts, and athletics.',
    editorialDetail:
      'Primary School at Growing Minds Academy cultivates independent thinkers. Students deepen mastery across foundational academic subjects while applying logic and creativity inside our robotics, coding, and arts programmes.',
    focusAreas: [
      'Foundational academic rigour',
      'Robotics, coding & digital literacy',
      'Music, visual arts & outdoor sport',
    ],
    imageSrc: MEDIA_ASSETS.primaryStudy.src,
    imageWebpSrc: MEDIA_ASSETS.primaryStudy.webpSrc,
    imageWidth: MEDIA_ASSETS.primaryStudy.width,
    imageHeight: MEDIA_ASSETS.primaryStudy.height,
    imageAlt: MEDIA_ASSETS.primaryStudy.alt,
    imageCaption: 'Primary School Learning Environment · Ready for verified GMA Primary photography',
    photoSlotNote: 'Photography Slot 04 · Primary Classroom',
  },
];

export const INNOVATION_DISCIPLINES: InnovationDiscipline[] = [
  {
    index: '01',
    title: 'Robotics',
    subtitle: 'Tangible Systems & Engineering Thinking',
    description:
      'Students move beyond passive screen time by designing, assembling, and testing physical mechanisms—learning how sensors, motion, and logic work together in the real world.',
    practicalFocus: 'Hands-on mechanical builds, sensor logic, and iterative problem-solving.',
  },
  {
    index: '02',
    title: 'Coding',
    subtitle: 'Algorithmic Clarity & Creative Expression',
    description:
      'Learners develop structured computational thinking from visual logic foundations through written code, treating programming as a disciplined language for building solutions.',
    practicalFocus: 'Sequencing, debugging, logical reasoning, and interactive projects.',
  },
  {
    index: '03',
    title: 'Information & Communication Technology (ICT)',
    subtitle: 'Fluency Across Modern Tools',
    description:
      'Practical command of computing environments, productivity tools, structured research, and collaborative workflows woven naturally into everyday learning.',
    practicalFocus: 'Document composition, digital presentation, and structured information handling.',
  },
  {
    index: '04',
    title: 'Digital Literacy',
    subtitle: 'Responsible, Discerning Citizenship',
    description:
      'Equipping students to evaluate information thoughtfully, navigate connected spaces safely, and maintain integrity and focus in a rapidly changing technological landscape.',
    practicalFocus: 'Online discernment, safe habits, and ethical digital stewardship.',
  },
  {
    index: '05',
    title: 'Practical Technology Learning',
    subtitle: 'Learning by Building',
    description:
      'Technology at GMA is never isolated from curiosity. Cross-disciplinary projects connect classroom inquiry with real hardware, measurement, and creative making.',
    practicalFocus: 'Applied workshop builds connecting mathematics, science, and design.',
  },
];

export const STUDENT_LIFE_PILLARS = [
  {
    index: '01',
    category: 'Athletics & Movement',
    title: 'Sports',
    description:
      'Outdoor discipline, teamwork, and physical vitality across structured sports sessions and campus grounds—building resilience, sportsmanship, and joyful movement.',
    image: MEDIA_ASSETS.athletics,
  },
  {
    index: '02',
    category: 'Studio & Expression',
    title: 'Creative Arts',
    description:
      'Drawing, painting, craft, and visual composition encouraged as serious modes of observation and personal voice from the earliest years.',
    image: MEDIA_ASSETS.artsMusic,
  },
  {
    index: '03',
    category: 'Rhythm & Ensemble',
    title: 'Music',
    description:
      'Listening, vocal expression, rhythm, and instrumental exploration that cultivate focus, memory, and shared cultural appreciation.',
    image: MEDIA_ASSETS.artsMusic,
  },
  {
    index: '04',
    category: 'Campus Rhythm',
    title: 'School Events & Community',
    description:
      'Seasonal showcases, family open days, and shared school gatherings in Bulawayo that strengthen the partnership between home and academy.',
    image: MEDIA_ASSETS.heroCampus,
  },
  {
    index: '05',
    category: 'Beyond the Classroom',
    title: 'Extracurricular Activities',
    description:
      'Purposeful clubs and afternoon pursuits that allow learners to explore emerging interests alongside peers and mentors.',
    image: MEDIA_ASSETS.roboticsLab,
  },
] as const;

export const CORE_VALUES = [
  {
    index: '01',
    title: 'Curiosity with Purpose',
    description:
      'We protect every learner’s instinct to ask meaningful questions and investigate how the world works.',
  },
  {
    index: '02',
    title: 'Intellectual Integrity',
    description:
      'Clear thinking, honest effort, and attentive craftsmanship form the bedrock of our academic culture.',
  },
  {
    index: '03',
    title: 'Human Warmth & Respect',
    description:
      'A school is first a community of people—children flourish where expectations are high and relationships are respectful.',
  },
  {
    index: '04',
    title: 'Future Readiness',
    description:
      'Through practical robotics, coding, and digital literacy, learners grow comfortable shaping technology rather than merely consuming it.',
  },
];

export const LEADERSHIP_PLACEHOLDERS: LeadershipPlaceholder[] = [
  {
    index: '01',
    roleTitle: 'Head of Academy / Principal',
    namePlaceholder: 'Verified Leadership Profile Pending',
    bioPlaceholder:
      'Official name, portrait photography, and verified academic leadership biography will be published here following institutional confirmation.',
    statusLabel: 'Awaiting Verified School Biography',
  },
  {
    index: '02',
    roleTitle: 'Head of Early Childhood Development (Toddler & ECD)',
    namePlaceholder: 'Verified Leadership Profile Pending',
    bioPlaceholder:
      'Dedicated space reserved for verified Early Years leadership credentials, portrait, and welcome note to families.',
    statusLabel: 'Awaiting Verified School Biography',
  },
  {
    index: '03',
    roleTitle: 'Primary & Innovation Coordinator',
    namePlaceholder: 'Verified Leadership Profile Pending',
    bioPlaceholder:
      'Reserved for verified Primary School and Robotics/ICT academic coordination details.',
    statusLabel: 'Awaiting Verified School Biography',
  },
];

export const SOCIAL_LINKS_CONFIG: SocialLinkConfig[] = [
  {
    id: 'facebook',
    platform: 'Facebook',
    handlePlaceholder: 'Official GMA Facebook Page (Link Pending)',
    href: null,
    statusNote: 'Configurable placeholder · Add verified URL',
  },
  {
    id: 'instagram',
    platform: 'Instagram',
    handlePlaceholder: '@growingmindsacademy (Link Pending)',
    href: null,
    statusNote: 'Configurable placeholder · Add verified URL',
  },
  {
    id: 'linkedin',
    platform: 'LinkedIn',
    handlePlaceholder: 'Growing Minds Academy Bulawayo (Link Pending)',
    href: null,
    statusNote: 'Configurable placeholder · Add verified URL',
  },
];

export const ADMISSIONS_REASONS = [
  {
    index: '01',
    title: 'Continuous Foundation from Toddler to Primary',
    description:
      'A cohesive developmental pathway across Toddler, ECD A, ECD B, and Primary School within one consistent culture.',
  },
  {
    index: '02',
    title: 'Practical Robotics, Coding & ICT Integration',
    description:
      'Hands-on technology education built directly into the academy identity rather than treated as an afterthought.',
  },
  {
    index: '03',
    title: 'Balanced Academic, Creative & Sporting Life',
    description:
      'Equal care for literacy and numeracy foundations, creative arts, music, and outdoor athletic growth.',
  },
  {
    index: '04',
    title: 'Direct Dialogue with Families in Bulawayo',
    description:
      'Open, personal communication with parents from first enquiry through campus visits and learner placement.',
  },
];

export function buildWhatsAppUrl(customMessage?: string): string {
  const defaultMsg =
    'Hello Growing Minds Academy, I would like to enquire about Admissions for 2027.';
  const text = encodeURIComponent(customMessage || defaultMsg);
  return `https://wa.me/${SCHOOL_IDENTITY.whatsappNumber}?text=${text}`;
}
