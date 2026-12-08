export type ThinkBeingService =
  | "1-to-1 Executive & Leadership Coaching"
  | "Group & Team Coaching"
  | "Organisational Culture Consulting"
  | "Coach Mentoring & ICF Supervision";

export interface PracticePillar {
  id: string;
  number: string;
  title: string;
  shortTitle: string;
  tagline: string;
  highlights: {
    name: string;
    detail: string;
  }[];
  outcomes: string[];
  formOption: ThinkBeingService;
}

export interface ImpactMetric {
  value: string;
  label: string;
  context: string;
}

export interface PartnerLogo {
  name: string;
  src: string;
  sector: "Public & Health" | "Education & Heads" | "Business & Impact";
}

export interface TestimonialItem {
  id: string;
  quote: string;
  author: string;
  role: string;
  category: "Executive & Founders" | "1:1 Coaching";
}

export interface ThoughtArticle {
  title: string;
  summary: string;
  dateLabel: string;
  url: string;
}

export interface AuditComparisonItem {
  area: string;
  beforeIssue: string;
  afterSolution: string;
}

export const THINKBEING_CONTACT = {
  brandName: "Think Being®",
  tagline: "Cultivating Change & Development with Humanity",
  founder: "Kirsty Knowles",
  credentialsLine: "ICF PCC • EMCC Senior Practitioner • Henley Business School (2x Distinction)",
  location: "London, UK",
  phoneDisplay: "+44 7469 724 470",
  phoneHref: "tel:+447469724470",
  email: "kirsty@thinkbeing.co.uk",
  emailHref: "mailto:kirsty@thinkbeing.co.uk",
  liveUrl: "https://www.thinkbeing.co.uk/",
  podcastUrl: "https://lnkd.in/ewe8pE6m",
  podcastPostUrl: "https://www.thinkbeing.co.uk/post/why-coaches-coach",
  bookUrl: "https://lnkd.in/e2mpPqSh",
  bookPostUrl: "https://www.thinkbeing.co.uk/post/author-insights-from-breaking-barriers",
  thoughtsUrl: "https://www.thinkbeing.co.uk/thoughts",
  valuesUrl: "https://www.thinkbeing.co.uk/values",
  ideUrl: "https://www.thinkbeing.co.uk/idestatement",
  privacyUrl: "https://www.thinkbeing.co.uk/privacypolicy",
  social: {
    founderLinkedin: "https://www.linkedin.com/in/kirsty-knowles-0404",
    companyLinkedin: "https://www.linkedin.com/company/think-being/",
  },
  miskatPortfolio: "https://miskathossain.net",
};

export const PARTNER_LOGOS: PartnerLogo[] = [
  { name: "NHS", src: "/assets/thinkbeing/logos/nhs.jpg", sector: "Public & Health" },
  { name: "South Lanarkshire Council", src: "/assets/thinkbeing/logos/slc.png", sector: "Public & Health" },
  { name: "50 Shades Greener", src: "/assets/thinkbeing/logos/50shades.png", sector: "Public & Health" },
  { name: "Catalyst 2030", src: "/assets/thinkbeing/logos/catalyst2030.jpg", sector: "Public & Health" },
  { name: "HMC", src: "/assets/thinkbeing/logos/hmc.jpg", sector: "Education & Heads" },
  { name: "The Society of Heads", src: "/assets/thinkbeing/logos/society-heads.jpg", sector: "Education & Heads" },
  { name: "ILM Education Consultants", src: "/assets/thinkbeing/logos/ilm.jpg", sector: "Education & Heads" },
  { name: "DOHE", src: "/assets/thinkbeing/logos/dohe.png", sector: "Education & Heads" },
  { name: "Worldly Wise", src: "/assets/thinkbeing/logos/worldly-wise.png", sector: "Education & Heads" },
  { name: "HopStair", src: "/assets/thinkbeing/logos/hopstair.png", sector: "Business & Impact" },
  { name: "Focused for Business", src: "/assets/thinkbeing/logos/focused-business.jpg", sector: "Business & Impact" },
  { name: "NVC Awareness", src: "/assets/thinkbeing/logos/nvc.png", sector: "Business & Impact" },
  { name: "Rise & Thrive", src: "/assets/thinkbeing/logos/rise-thrive.png", sector: "Business & Impact" },
  { name: "Synergia Leadership Excellence", src: "/assets/thinkbeing/logos/synergia.png", sector: "Business & Impact" },
  { name: "The Coach Tribe", src: "/assets/thinkbeing/logos/coach-tribe.png", sector: "Business & Impact" },
  { name: "TiiQu", src: "/assets/thinkbeing/logos/tiiqu.png", sector: "Business & Impact" },
  { name: "itrust assurance", src: "/assets/thinkbeing/logos/itrust.png", sector: "Business & Impact" },
];

export const PRACTICE_PILLARS: PracticePillar[] = [
  {
    id: "coaching",
    number: "01",
    shortTitle: "Executive Coaching",
    title: "1-to-1, Group & Outdoor Coaching",
    tagline:
      "Supportive, gently challenging space to cut through complexity, prevent depletion, and align decisions with what matters.",
    highlights: [
      {
        name: "30-Min Alignment & Contracting",
        detail: "Complimentary confidential conversation followed by tailored outcome contracting.",
      },
      {
        name: "Neuroscience of Behavioural Change",
        detail: "Grounded in Henley distinction research without forcing rigid generic formulas.",
      },
      {
        name: "Online, In Person or Outdoors",
        detail: "Flexible formats covering leadership transitions, pressure, and stakeholder influence.",
      },
    ],
    outcomes: [
      "Clarity through senior role transitions, burnout prevention, and complex relationships",
      "Stronger emotional and social intelligence under high-pressure leadership",
      "Committed action rooted in authentic personal and organisational values",
    ],
    formOption: "1-to-1 Executive & Leadership Coaching",
  },
  {
    id: "consulting",
    number: "02",
    shortTitle: "Culture Consulting",
    title: "Workplace Culture & Coaching Leadership Strategy",
    tagline:
      "Bespoke organisational consulting designed to embed Coaching Cultures, psychological safety, and Human Sustainability.",
    highlights: [
      {
        name: "Coaching Leadership Strategy",
        detail: "Creation and alignment of vision plus collaborative senior leadership mentoring.",
      },
      {
        name: "Appraisals, Policy & Transitions",
        detail: "Reworking performance reviews, induction, onboarding, and return-to-work systems.",
      },
      {
        name: "Experiential Team Facilitation",
        detail: "Brave-space group workshops sharpening communication clarity and shared ownership.",
      },
    ],
    outcomes: [
      "Transforms workplaces where climate and culture nurture thriving alongside results",
      "Replaces top-down command fatigue with sustainable coaching-led leadership",
      "Customised pace across SMEs, NHS, Education, Charities, Startups, and NFPOs",
    ],
    formOption: "Organisational Culture Consulting",
  },
  {
    id: "mentoring",
    number: "03",
    shortTitle: "Mentor Coaching & Education",
    title: "ICF Mentor Coaching & Education Leadership",
    tagline:
      "Specialist mentor coaching for credentialed practitioners alongside trusted advisory informed by 25 years in Education.",
    highlights: [
      {
        name: "ICF Mentor Coach Specialist",
        detail: "Ethical, progressive mentoring and Supervision for coaches pursuing ICF/EMCC rigor.",
      },
      {
        name: "Headteacher & Senior Ed Insight",
        detail: "Lived experience supporting Heads, Trusts, HMC schools, and The Society of Heads.",
      },
      {
        name: "IDE-Anchored Inclusive Practice",
        detail: "Inclusion, Diversity, and Equity embedded as core 'Cultivating the Being in Humankind'.",
      },
    ],
    outcomes: [
      "Honourable, accredited coaching standards guided by an ICF UK Board Director",
      "Deep contextual empathy for school leaders, Trusts, and public-sector executives",
      "Long-term capability building that extends internal CPD beyond short workshops",
    ],
    formOption: "Coach Mentoring & ICF Supervision",
  },
];

export const IMPACT_METRICS: ImpactMetric[] = [
  {
    value: "Up to 30%",
    label: "Business Performance Uplift",
    context: "Cited research impact when employees experience an aligned, motivating organisational climate.",
  },
  {
    value: "Up to 70%",
    label: "Climate Shaped by Leaders",
    context: "Variance in how healthy it feels to work inside an organisation comes directly from leadership behaviour.",
  },
  {
    value: "25 Yrs",
    label: "Education & Headteacher Service",
    context: "Deep frontline executive insight before specialising in behavioural change and systems consulting.",
  },
  {
    value: "2x Henley",
    label: "Postgraduate Distinctions",
    context: "Awarded Distinctions in both Coaching for Behavioural Change and Executive Coaching at Henley Business School.",
  },
  {
    value: "PCC & SP",
    label: "ICF & EMCC Global Accredited",
    context: "ICF Professional Certified Coach, EMCC Senior Practitioner, and ICF UK Board Director.",
  },
  {
    value: "30 Min",
    label: "Confidential Discovery Call",
    context: "Complimentary initial conversation to test fit and map goals before any commitment.",
  },
];

export const FOUNDER_TABS = {
  story:
    "After 25 years in Education including serving as a Headteacher, Kirsty Knowles founded Think Being® in 2020 to champion Human Sustainability—combining compassionate curiosity with structured behavioural-change rigor so individuals and organisations thrive in parallel.",
  credentials: [
    "Henley Business School: Distinction in PG Executive Coaching & PG Coaching for Behavioural Change",
    "ICF Professional Certified Coach (PCC), Mentor Coach Specialist & Board Director at ICF UK",
    "EMCC Global Accredited Senior Practitioner receiving ongoing Supervision",
    "International Bestselling Co-Author of Breaking Barriers (2023)",
  ],
  values: [
    "Six Core Values: Human 'Beingness', Space to Think, Relationships & Trust, Integrity, Your Values, Longevity of Learning",
    "IDE Statement (Inclusion, Diversity & Equity): 'Cultivating the Being in Humankind'",
    "Grounded in Carl Rogers' core conditions: congruence, unconditional positive regard, and confidentiality",
  ],
};

export const ACCREDITATIONS = [
  { name: "Henley Business School", src: "/assets/thinkbeing/badge-henley.jpg" },
  { name: "ICF Member & PCC Accredited", src: "/assets/thinkbeing/badge-icf.png" },
  { name: "EMCC Senior Practitioner (EIA)", src: "/assets/thinkbeing/badge-emcc.png" },
  { name: "EMCC Global Code of Ethics", src: "/assets/thinkbeing/badge-ethics.jpg" },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: "anthea-hill",
    quote:
      "I have always been astounded by Kirsty's capacity to work and communicate from a place of deep compassion and empathy whilst still retaining the objective, clear-minded insight that sees through even the muddiest and most complex problem.",
    author: "Anthea Hill",
    role: "Career Services Coordinator at Parsons Paris (API)",
    category: "Executive & Founders",
  },
  {
    id: "nadine-pfeifer",
    quote:
      "For Coaching that will develop self-assuredness for moving towards what matters with sustainable longevity, contact Kirsty. For Consultancy that brings about impactful change for humanity and businesses to fruitfully grow, Kirsty will add unique value.",
    author: "Nadine Pfeifer",
    role: "Founder & CEO of HopStair.com",
    category: "Executive & Founders",
  },
  {
    id: "lynsey-fleck",
    quote:
      "Meeting with Kirsty monthly for Coaching and Consulting sessions has increased my confidence to determine effectiveness, sustainability, and impact potential—helping me commit to a sustainable growth model as I expand my business.",
    author: "Lynsey Fleck",
    role: "Owner & CEO of Underdog",
    category: "Executive & Founders",
  },
  {
    id: "charlotte-stewart",
    quote:
      "Kirsty has a high emotional intelligence and a real ability to understand body language and notice any shift in energy. She evoked awareness and enabled me to generate ideas and reframe my perspectives at my own pace.",
    author: "Charlotte Stewart",
    role: "Marketing Associate at Ninety One",
    category: "1:1 Coaching",
  },
  {
    id: "bettina-roethlin",
    quote:
      "Her subtle, supportive and direct approach coupled with structured frameworks enabled me to acquire more clarity and empowerment to take next steps in my personal as well as professional life.",
    author: "Bettina Roethlin",
    role: "MSc Data Science",
    category: "1:1 Coaching",
  },
];

export const THOUGHT_ARTICLES: ThoughtArticle[] = [
  {
    title: "The Competence Trap",
    summary: "Why relying solely on existing expertise stalls leadership adaptability when complexity rises.",
    dateLabel: "Written reflection",
    url: "https://www.thinkbeing.co.uk/post/the-competence-trap",
  },
  {
    title: "When Knowing Overreaches",
    summary: "How certainty crowds out curiosity—and why executive thinking spaces restore wiser judgement.",
    dateLabel: "Written reflection",
    url: "https://www.thinkbeing.co.uk/post/when-knowing-overreaches",
  },
  {
    title: "Thinking Happens Somewhere",
    summary: "Designing physical, relational, and outdoor environments where leaders can genuinely think.",
    dateLabel: "Written reflection",
    url: "https://www.thinkbeing.co.uk/post/thinking-happens-somewhere",
  },
];

export const AUDIT_COMPARISON: AuditComparisonItem[] = [
  {
    area: "SEO Visibility & Heading Structure",
    beforeIssue:
      "Every page on thinkbeing.co.uk carried a <meta name='robots' content='noindex'> block (hiding the site from Google), zero meta descriptions, default Wix favicon, and no <h1> on the homepage.",
    afterSolution:
      "Restores clean semantic <h1> hierarchy, structured OpenGraph/SEO metadata, and fast scannable page architecture built for search and executive buyers.",
  },
  {
    area: "Mobile Layout & Header Navigation",
    beforeIssue:
      "Fixed 980px Wix canvas overflowed 390px phone screens—clipping top nav to 'C...', cutting off hero copy, and letting the cookie banner cover ~35% of screen height, while /values & /idestatement stripped navigation completely.",
    afterSolution:
      "Fluid mobile-first grid preserving the original 'think being' wordmark logo inside a high-contrast botanical olive header with accessible mobile menu drawer and zero horizontal overflow.",
  },
  {
    area: "WCAG Contrast & Above-the-Fold CTAs",
    beforeIssue:
      "Zero CTAs above the fold (~1,680px scroll to enquire), white text unreadable on mustard #CCC14F (~1.7:1) and pale sage #B3BA9C (~1.9:1), and un-scrimmed testimonial text over blonde wheat stalks.",
    afterSolution:
      "Rebuilds the palette around rich #2E3814 olive, crisp #E6ECAD action pills (>10:1 AAA), and soft #F3F5EC card surfaces with clean dual CTAs upfront for the free 30-min Discovery Call.",
  },
  {
    area: "Founder Authority & Proof Prominence",
    beforeIssue:
      "Kirsty Knowles' 25 years in Education/Headship, Henley double Distinctions, ICF PCC/Board Director role, 'Breaking Barriers' bestseller, and podcast feature sat hidden on subpages or old blog posts.",
    afterSolution:
      "Positions Kirsty's portrait, credentials, accreditation badges, 17 partner logos, podcast interview, bestselling book, and interactive enquiry options front and center.",
  },
];
