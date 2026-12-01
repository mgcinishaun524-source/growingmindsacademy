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
    src: '/src/assets/images/gma_hero_913097233.jpg',
    webpSrc: '/src/assets/images/gma_hero_913097233.webp',
    width: 1920,
    height: 1080,
    alt: 'Growing Minds Academy in Bulawayo, Zimbabwe',
    caption: 'Fig. 01 — Growing Minds Academy',
  },
  campusCourtyard: {
    src: '/src/assets/images/gma_campus_courtyard.jpg',
    webpSrc: '/src/assets/images/gma_campus_courtyard.webp',
    width: 1008,
    height: 756,
    alt: 'Growing Minds Academy campus courtyard and covered walkways in Bulawayo',
    caption: 'Campus Courtyard & Covered Walkways',
  },
  campusGrounds: {
    src: '/src/assets/images/gma_campus_grounds.jpg',
    webpSrc: '/src/assets/images/gma_campus_grounds.webp',
    width: 1080,
    height: 810,
    alt: 'Outdoor grounds and open learning spaces at Growing Minds Academy in Bulawayo',
    caption: 'Fig. 02 — Outdoor Grounds & Campus Environment',
  },
  earlyYears: {
    src: '/src/assets/images/gma_early_years.jpg',
    webpSrc: '/src/assets/images/gma_early_years.webp',
    width: 810,
    height: 1080,
    alt: 'Early childhood learning space for Toddler and ECD learners at Growing Minds Academy',
    caption: 'Fig. 03 — Early Years Learning Environment',
  },
  primaryStudy: {
    src: '/src/assets/images/gma_primary_study.jpg',
    webpSrc: '/src/assets/images/gma_primary_study.webp',
    width: 1008,
    height: 756,
    alt: 'Primary school learners engaged in guided study at Growing Minds Academy',
    caption: 'Fig. 04 — Guided Primary Study & Mentorship',
  },
  primaryReading: {
    src: '/src/assets/images/gma_primary_reading.jpg',
    webpSrc: '/src/assets/images/gma_primary_reading.webp',
    width: 810,
    height: 1080,
    alt: 'Primary school learner reading with an educator at Growing Minds Academy',
    caption: 'Fig. 05 — Reading & Literacy Development',
  },
  roboticsLab: {
    src: '/src/assets/images/gma_robotics_studio.jpg',
    webpSrc: '/src/assets/images/gma_robotics_studio.webp',
    width: 810,
    height: 1080,
    alt: 'Learners working with robotics and coding kits at Growing Minds Academy',
    caption: 'Fig. 06 — Robotics, Coding & Practical Technology Studio',
  },
  artsMusic: {
    src: '/src/assets/images/gma_creative_arts.jpg',
    webpSrc: '/src/assets/images/gma_creative_arts.webp',
    width: 810,
    height: 1080,
    alt: 'Creative arts and craft activities at Growing Minds Academy',
    caption: 'Fig. 07 — Creative Arts & Studio Expression',
  },
  musicEnsemble: {
    src: '/src/assets/images/gma_music_ensemble.jpg',
    webpSrc: '/src/assets/images/gma_music_ensemble.webp',
    width: 810,
    height: 1080,
    alt: 'Music and instrumental ensemble session at Growing Minds Academy',
    caption: 'Fig. 08 — Music & Instrumental Ensemble',
  },
  athletics: {
    src: '/src/assets/images/gma_sports_athletics.jpg',
    webpSrc: '/src/assets/images/gma_sports_athletics.webp',
    width: 810,
    height: 1080,
    alt: 'Outdoor sports and athletics at Growing Minds Academy in Bulawayo',
    caption: 'Fig. 09 — Sports, Athletics & Outdoor Vitality',
  },
  studentCommunity: {
    src: '/src/assets/images/gma_student_community.jpg',
    webpSrc: '/src/assets/images/gma_student_community.webp',
    width: 810,
    height: 1080,
    alt: 'Learners and staff at a Growing Minds Academy community gathering',
    caption: 'Fig. 10 — School Events & Community Life',
  },
  campusLifeA: {
    src: '/src/assets/images/gma_campus_life_a.jpg',
    webpSrc: '/src/assets/images/gma_campus_life_a.webp',
    width: 1182,
    height: 2560,
    alt: 'Campus life scene at Growing Minds Academy in Bulawayo',
    caption: 'Fig. 11 — Life on Campus',
  },
  campusLifeB: {
    src: '/src/assets/images/gma_campus_life_b.jpg',
    webpSrc: '/src/assets/images/gma_campus_life_b.webp',
    width: 1182,
    height: 2560,
    alt: 'Learners at Growing Minds Academy during the school day',
    caption: 'Fig. 12 — Learners at Work & Play',
  },
  graduation01: {
    src: '/src/assets/images/gma_grad_01.jpg',
    webpSrc: '/src/assets/images/gma_grad_01.webp',
    width: 1024,
    height: 2218,
    alt: 'ECD Class of 2026 graduation celebration at Growing Minds Academy, Bulawayo — moment 1',
    caption: 'Fig. 13 — ECD Graduation 2026',
  },
  graduation02: {
    src: '/src/assets/images/gma_grad_02.jpg',
    webpSrc: '/src/assets/images/gma_grad_02.webp',
    width: 1024,
    height: 2218,
    alt: 'ECD Class of 2026 graduation celebration at Growing Minds Academy, Bulawayo — moment 2',
    caption: 'Fig. 14 — ECD Graduation 2026',
  },
  graduation03: {
    src: '/src/assets/images/gma_grad_03.jpg',
    webpSrc: '/src/assets/images/gma_grad_03.webp',
    width: 1024,
    height: 2218,
    alt: 'ECD Class of 2026 graduation celebration at Growing Minds Academy, Bulawayo — moment 3',
    caption: 'Fig. 15 — ECD Graduation 2026',
  },
  graduation04: {
    src: '/src/assets/images/gma_grad_04.jpg',
    webpSrc: '/src/assets/images/gma_grad_04.webp',
    width: 471,
    height: 1020,
    alt: 'ECD Class of 2026 graduation celebration at Growing Minds Academy, Bulawayo — moment 4',
    caption: 'Fig. 16 — ECD Graduation 2026',
  },
  graduation05: {
    src: '/src/assets/images/gma_grad_05.jpg',
    webpSrc: '/src/assets/images/gma_grad_05.webp',
    width: 1024,
    height: 2218,
    alt: 'ECD Class of 2026 graduation celebration at Growing Minds Academy, Bulawayo — moment 5',
    caption: 'Fig. 17 — ECD Graduation 2026',
  },
  graduation06: {
    src: '/src/assets/images/gma_grad_06.jpg',
    webpSrc: '/src/assets/images/gma_grad_06.webp',
    width: 1024,
    height: 2218,
    alt: 'ECD Class of 2026 graduation celebration at Growing Minds Academy, Bulawayo — moment 6',
    caption: 'Fig. 18 — ECD Graduation 2026',
  },
  graduation07: {
    src: '/src/assets/images/gma_grad_07.jpg',
    webpSrc: '/src/assets/images/gma_grad_07.webp',
    width: 1024,
    height: 2218,
    alt: 'ECD Class of 2026 graduation celebration at Growing Minds Academy, Bulawayo — moment 7',
    caption: 'Fig. 19 — ECD Graduation 2026',
  },
  graduation08: {
    src: '/src/assets/images/gma_grad_08.jpg',
    webpSrc: '/src/assets/images/gma_grad_08.webp',
    width: 1024,
    height: 2218,
    alt: 'ECD Class of 2026 graduation celebration at Growing Minds Academy, Bulawayo — moment 8',
    caption: 'Fig. 20 — ECD Graduation 2026',
  },
  helixArts: {
    src: '/src/assets/images/gma_helix_arts.jpg',
    webpSrc: '/src/assets/images/gma_helix_arts.webp',
    width: 1280,
    height: 848,
    alt: 'Creative arts at Growing Minds Academy',
    caption: 'Fig. 21 — Creative Arts',
  },
  helixSports: {
    src: '/src/assets/images/gma_helix_sports.jpg',
    webpSrc: '/src/assets/images/gma_helix_sports.webp',
    width: 1280,
    height: 848,
    alt: 'Sports and athletics at Growing Minds Academy',
    caption: 'Fig. 22 — Sports & Athletics',
  },
  helixPrimary: {
    src: '/src/assets/images/gma_helix_primary.jpg',
    webpSrc: '/src/assets/images/gma_helix_primary.webp',
    width: 1280,
    height: 848,
    alt: 'Primary school learning at Growing Minds Academy',
    caption: 'Fig. 23 — Primary Learning',
  },
  helixRobotics: {
    src: '/src/assets/images/gma_helix_robotics.jpg',
    webpSrc: '/src/assets/images/gma_helix_robotics.webp',
    width: 1280,
    height: 848,
    alt: 'Robotics and coding at Growing Minds Academy',
    caption: 'Fig. 24 — Robotics & Coding',
  },
  helixCampus: {
    src: '/src/assets/images/gma_helix_campus.jpg',
    webpSrc: '/src/assets/images/gma_helix_campus.webp',
    width: 1280,
    height: 848,
    alt: 'Campus grounds at Growing Minds Academy in Bulawayo',
    caption: 'Fig. 25 — Campus Grounds',
  },
  deckRobotics: {
    src: '/src/assets/images/gma_deck_robotics.jpg',
    webpSrc: '/src/assets/images/gma_deck_robotics.webp',
    width: 1280,
    height: 848,
    alt: 'Robotics hardware lab at Growing Minds Academy',
    caption: 'Fig. 26 — Robotics Hardware Lab',
  },
  deckCoding: {
    src: '/src/assets/images/gma_deck_coding.jpg',
    webpSrc: '/src/assets/images/gma_deck_coding.webp',
    width: 1280,
    height: 848,
    alt: 'Coding and logic studio at Growing Minds Academy',
    caption: 'Fig. 27 — Coding Logic Studio',
  },
  deckIct: {
    src: '/src/assets/images/gma_deck_ict.jpg',
    webpSrc: '/src/assets/images/gma_deck_ict.webp',
    width: 1280,
    height: 848,
    alt: 'ICT and computing at Growing Minds Academy',
    caption: 'Fig. 28 — ICT Core Systems',
  },
  deckDigital: {
    src: '/src/assets/images/gma_deck_digital.jpg',
    webpSrc: '/src/assets/images/gma_deck_digital.webp',
    width: 1280,
    height: 848,
    alt: 'Digital literacy at Growing Minds Academy',
    caption: 'Fig. 29 — Digital Literacy',
  },
  deckPractical: {
    src: '/src/assets/images/gma_deck_practical.jpg',
    webpSrc: '/src/assets/images/gma_deck_practical.webp',
    width: 1280,
    height: 848,
    alt: 'Practical technology learning at Growing Minds Academy',
    caption: 'Fig. 30 — Practical Technology',
  },
  collageStudio: {
    src: '/src/assets/images/gma_collage_studio.jpg',
    webpSrc: '/src/assets/images/gma_collage_studio.webp',
    width: 1280,
    height: 848,
    alt: 'Learning studio at Growing Minds Academy',
    caption: 'Fig. 31 — Learning Studio',
  },
  collageCampus: {
    src: '/src/assets/images/gma_collage_campus.jpg',
    webpSrc: '/src/assets/images/gma_collage_campus.webp',
    width: 1280,
    height: 848,
    alt: 'Campus life at Growing Minds Academy in Bulawayo',
    caption: 'Fig. 32 — Campus Life',
  },
  innovationStudio: {
    src: '/src/assets/images/gma_innovation_studio.jpg',
    webpSrc: '/src/assets/images/gma_innovation_studio.webp',
    width: 1280,
    height: 848,
    alt: 'Innovation and technology at Growing Minds Academy',
    caption: 'Fig. 33 — Innovation in Practice',
  },
  studentLifeSports: {
    src: '/src/assets/images/gma_studentlife_sports.jpg',
    webpSrc: '/src/assets/images/gma_studentlife_sports.webp',
    width: 1280,
    height: 848,
    alt: 'Sports and outdoor activity at Growing Minds Academy',
    caption: 'Fig. 34 — Sports & Outdoor Activity',
  },
  contactHero: {
    src: '/src/assets/images/gma_contact_hero.jpg',
    webpSrc: '/src/assets/images/gma_contact_hero.webp',
    width: 1920,
    height: 1272,
    alt: 'Growing Minds Academy campus in Bulawayo',
    caption: 'Fig. 35 — Growing Minds Academy Campus',
  },
  programmeToddler: {
    src: '/src/assets/images/gma_programme_toddler.jpg',
    webpSrc: '/src/assets/images/gma_programme_toddler.webp',
    width: 1280,
    height: 848,
    alt: 'Toddler early years learning at Growing Minds Academy',
    caption: 'Fig. 36 — Toddler Early Years',
  },
  programmeEcdA: {
    src: '/src/assets/images/gma_programme_ecd_a.jpg',
    webpSrc: '/src/assets/images/gma_programme_ecd_a.webp',
    width: 1280,
    height: 848,
    alt: 'ECD A learning at Growing Minds Academy',
    caption: 'Fig. 37 — ECD A Discovery',
  },
  programmeEcdB: {
    src: '/src/assets/images/gma_programme_ecd_b.jpg',
    webpSrc: '/src/assets/images/gma_programme_ecd_b.webp',
    width: 1280,
    height: 848,
    alt: 'ECD B learning at Growing Minds Academy',
    caption: 'Fig. 38 — ECD B Readiness',
  },
  pillarMusic: {
    src: '/src/assets/images/gma_pillar_music.jpg',
    webpSrc: '/src/assets/images/gma_pillar_music.webp',
    width: 1280,
    height: 848,
    alt: 'Music and rhythm at Growing Minds Academy',
    caption: 'Fig. 39 — Music & Rhythm',
  },
  pillarEvents: {
    src: '/src/assets/images/gma_pillar_events.jpg',
    webpSrc: '/src/assets/images/gma_pillar_events.webp',
    width: 1280,
    height: 848,
    alt: 'School events and community at Growing Minds Academy',
    caption: 'Fig. 40 — School Events & Community',
  },
  pillarClubs: {
    src: '/src/assets/images/gma_pillar_clubs.jpg',
    webpSrc: '/src/assets/images/gma_pillar_clubs.webp',
    width: 1280,
    height: 848,
    alt: 'Extracurricular clubs at Growing Minds Academy',
    caption: 'Fig. 41 — Extracurricular Clubs',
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
    imageSrc: MEDIA_ASSETS.programmeToddler.src,
    imageWebpSrc: MEDIA_ASSETS.programmeToddler.webpSrc,
    imageWidth: MEDIA_ASSETS.programmeToddler.width,
    imageHeight: MEDIA_ASSETS.programmeToddler.height,
    imageAlt: MEDIA_ASSETS.programmeToddler.alt,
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
    imageSrc: MEDIA_ASSETS.programmeEcdA.src,
    imageWebpSrc: MEDIA_ASSETS.programmeEcdA.webpSrc,
    imageWidth: MEDIA_ASSETS.programmeEcdA.width,
    imageHeight: MEDIA_ASSETS.programmeEcdA.height,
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
    imageSrc: MEDIA_ASSETS.programmeEcdB.src,
    imageWebpSrc: MEDIA_ASSETS.programmeEcdB.webpSrc,
    imageWidth: MEDIA_ASSETS.programmeEcdB.width,
    imageHeight: MEDIA_ASSETS.programmeEcdB.height,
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
    image: MEDIA_ASSETS.pillarMusic,
  },
  {
    index: '04',
    category: 'Campus Rhythm',
    title: 'School Events & Community',
    description:
      'Seasonal showcases, family open days, and shared school gatherings in Bulawayo that strengthen the partnership between home and academy.',
    image: MEDIA_ASSETS.pillarEvents,
  },
  {
    index: '05',
    category: 'Beyond the Classroom',
    title: 'Extracurricular Activities',
    description:
      'Purposeful clubs and afternoon pursuits that allow learners to explore emerging interests alongside peers and mentors.',
    image: MEDIA_ASSETS.pillarClubs,
  },
] as const;

export const GRADUATION_2026 = {
  title: 'ECD Graduation 2026',
  category: 'Milestones & Celebration',
  description:
    'Our Early Childhood Development learners closed their pre-primary chapter this year, celebrating the milestone alongside families and teachers in Bulawayo. Browse the moments below, then enquire about 2027 admissions.',
  ctaLabel: 'Enquire for 2027 Admissions',
  images: [
    MEDIA_ASSETS.graduation01,
    MEDIA_ASSETS.graduation02,
    MEDIA_ASSETS.graduation03,
    MEDIA_ASSETS.graduation04,
    MEDIA_ASSETS.graduation05,
    MEDIA_ASSETS.graduation06,
    MEDIA_ASSETS.graduation07,
    MEDIA_ASSETS.graduation08,
  ],
} as const;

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
    handlePlaceholder: 'facebook.com/growingmindsacademy',
    href: 'https://www.facebook.com/growingmindsacademy',
    statusNote: 'Official Page',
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
