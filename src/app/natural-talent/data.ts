export interface HeroChallenge {
  id: string;
  label: string;
  serviceTarget: ServiceCategory;
  headline: string;
  summary: string;
  proofStat: string;
  ctaLabel: string;
}

export type ServiceCategory =
  | "Executive Coaching & Mentoring"
  | "Leadership & Management Training"
  | "Talent Assessments & 360° Feedback"
  | "Career Transition & Outplacement"
  | "Organisational Transformation & M&A";

export interface ServicePillar {
  id: string;
  number: string;
  category: string;
  title: string;
  shortTitle: string;
  tagline: string;
  description: string;
  subServices: {
    name: string;
    detail: string;
  }[];
  outcomes: string[];
  idealFor: string;
  formOption: ServiceCategory;
}

export interface ImpactMetric {
  value: string;
  label: string;
  context: string;
}

export interface TestimonialItem {
  id: string;
  quote: string;
  author: string;
  context: string;
  category: "Executive" | "Leadership Training" | "Transformation";
  highlightMetric?: string;
}

export interface PartnerLogo {
  name: string;
  src: string;
  sector: "Tech & Digital" | "Finance & Professional" | "Energy & Transport" | "Public & Higher Ed" | "Consumer & Industry";
}

export interface AuditComparisonItem {
  area: string;
  beforeIssue: string;
  afterSolution: string;
}

export const NATURAL_TALENT_CONTACT = {
  brandName: "Natural Talent",
  tagline: "Realizing your true potential",
  founder: "Jill Maidment",
  founderRole: "Founder & CEO — Multi-Award-Winning Executive Leadership, Business & Career Coach",
  address: "Boyce's Building, Regent Street, Clifton, Bristol BS8 4HU, UK",
  phoneDisplay: "+44 (0) 844 496 8196",
  phoneHref: "tel:+448444968196",
  email: "info@natural-talent.com",
  emailHref: "mailto:info@natural-talent.com",
  liveUrl: "https://www.natural-talent.com/",
  bookboonUrl: "https://bookboon.com/en/author/a02a5a5c-44d2-4e57-9bf6-58611970cde2",
  youtubeEmbedUrl: "https://www.youtube.com/embed/EzQnAe-_3FE?autoplay=1&rel=0",
  youtubeId: "EzQnAe-_3FE",
  social: {
    linkedin: "https://www.linkedin.com/in/jillmaidmentatnaturaltalent/",
    instagram: "https://www.instagram.com/naturaltalent___/",
    twitter: "https://twitter.com/naturaltalent1",
    facebook: "https://www.facebook.com/profile.php?id=100072261577661",
  },
  miskatPortfolio: "https://miskathossain.net",
};

export const HERO_CHALLENGES: HeroChallenge[] = [
  {
    id: "executive-coaching",
    label: "C-Suite & Executive Coaching",
    serviceTarget: "Executive Coaching & Mentoring",
    headline: "Accelerate executive readiness, presence, and measurable board-level impact.",
    summary:
      "Tailored 1-to-1 coaching and mentoring for CEOs, directors, and high-potential leaders navigating strategic complexity, stakeholder alignment, and rapid step-ups.",
    proofStat: "97% of individual coaching clients promoted • Up to 7,000% ROI",
    ctaLabel: "Discuss Executive Coaching",
  },
  {
    id: "leadership-training",
    label: "Leadership Training & Offsites",
    serviceTarget: "Leadership & Management Training",
    headline: "Transform managers into high-performing, aligned leadership teams.",
    summary:
      "30 practical, dynamic leadership and management development programs, group coaching cohorts, and facilitated strategic away days built around your business priorities.",
    proofStat: "9.8/10 HR Director course rating • 30 proven curriculum modules",
    ctaLabel: "Explore 30 Training Modules",
  },
  {
    id: "assessment-change",
    label: "360° Assessment & M&A Change",
    serviceTarget: "Talent Assessments & 360° Feedback",
    headline: "De-risk restructures, M&A integration, and senior succession planning.",
    summary:
      "Evidence-based face-to-face and online 360° feedback, psychometric personality assessments, talent grids, and pre/post-restructure transformation consultancy.",
    proofStat: "98% client-rated effectiveness in driving major organisational change",
    ctaLabel: "Plan Talent & Change Support",
  },
  {
    id: "career-outplacement",
    label: "Career Transition & Outplacement",
    serviceTarget: "Career Transition & Outplacement",
    headline: "Support departing or transitioning leaders into high-fit next roles fast.",
    summary:
      "Compassionate, commercial outplacement and career transition coaching equipping professionals with clear positioning, resilience, and senior interview confidence.",
    proofStat: "Clients consistently secure target roles within 6 months",
    ctaLabel: "Explore Outplacement Support",
  },
];

export const SERVICE_PILLARS: ServicePillar[] = [
  {
    id: "coaching",
    number: "01",
    category: "Coaching & Mentoring",
    title: "Executive, Leadership, Career & Resilience Coaching",
    shortTitle: "Coaching & Mentoring",
    tagline: "Practical 1-to-1 coaching engineered for rapid, measurable leadership impact.",
    description:
      "Our practical Executive Business Coaching and Mentoring is renowned for delivering rapid, high-quality measurable results—giving leaders actionable tools to resolve critical challenges, execute strategy, and transition into senior roles with confidence.",
    subServices: [
      {
        name: "Executive Business Coaching & Mentoring",
        detail: "Confidential C-suite and senior director partnership aligned to board and revenue goals.",
      },
      {
        name: "Leadership & Step-Up Coaching",
        detail: "Accelerate first-90-day impact and prepare high-potential talent for promotion.",
      },
      {
        name: "Career Transition & Outplacement",
        detail: "High-touch outplacement enabling transitioning professionals to land new roles within 6 months.",
      },
      {
        name: "Resilience & Stress Management",
        detail: "Sustain peak clarity and emotional intelligence under high-pressure organisational change.",
      },
      {
        name: "Start-Up & SME Founder Coaching",
        detail: "Commercial growth cadence, delegation, and leadership scaling for business owners.",
      },
    ],
    outcomes: [
      "96–97% individual coaching client promotion rate",
      "Faster onboarding & impact in the first 90 days of new leadership roles",
      "Strengthened stakeholder influence, delegation, and commercial focus",
    ],
    idealFor: "CEOs, MDs, Senior Directors, High-Potential Leaders & Transitioning Executives",
    formOption: "Executive Coaching & Mentoring",
  },
  {
    id: "training",
    number: "02",
    category: "Leadership Development",
    title: "Leadership & Management Training, Team Facilitation & Offsites",
    shortTitle: "Training & Facilitation",
    tagline: "30 dynamic programs that turn managers into cohesive, results-driven teams.",
    description:
      "We build inspirational Leadership and Management Teams through practical Leadership Development Programs, Group & Team Coaching, and Facilitated Strategic Offsites that swiftly upskill leaders and align hybrid teams.",
    subServices: [
      {
        name: "30 Leadership & Management Modules",
        detail: "Modular curricula spanning delegation, coaching skills, performance management, and commercial leadership.",
      },
      {
        name: "Facilitated Team Away Days & Offsites",
        detail: "High-energy strategic alignment sessions resolving silos and locking in quarterly priorities.",
      },
      {
        name: "Group & Cohort Coaching",
        detail: "Peer-learning leadership cohorts reinforcing new habits across departments.",
      },
      {
        name: "Hybrid & Remote Team Mastery",
        detail: "Practical communication cadences, trust building, and accountability across distributed teams.",
      },
    ],
    outcomes: [
      "9.8/10 feedback rating cited by enterprise HR Directors",
      "Higher employee engagement, retention, and cross-functional collaboration",
      "Zero generic theory—every workshop is tailored to live business priorities",
    ],
    idealFor: "HR Directors, L&D Leads, Department Heads & Growing Management Teams",
    formOption: "Leadership & Management Training",
  },
  {
    id: "consultancy",
    number: "03",
    category: "Talent & Transformation",
    title: "Talent Assessments, 360° Feedback & Change Consultancy",
    shortTitle: "Consultancy & Assessments",
    tagline: "De-risking succession, restructures, and M&A integration with evidence-based insight.",
    description:
      "Trusted for robust Talent Assessment Solutions—including in-depth face-to-face and online 360° Feedback and Psychometric Testing—alongside pre- and post-restructure and M&A Organisational Transformation Programs.",
    subServices: [
      {
        name: "In-Depth 360° Feedback & Psychometrics",
        detail: "Objective personality, leadership strength, and blind-spot analysis with clear development plans.",
      },
      {
        name: "Pre & Post-M&A / Restructure Change",
        detail: "Culture integration, leadership alignment, and stakeholder communication through complex change.",
      },
      {
        name: "Succession Planning & Talent Grids",
        detail: "Map internal bench strength and build targeted readiness pathways for critical roles.",
      },
      {
        name: "Strategy Alignment & Governance",
        detail: "Clarify operating rhythms, roles, and positive hybrid culture across global sites.",
      },
    ],
    outcomes: [
      "98% client-rated effectiveness in creating major organisational change",
      "Objective hiring, promotion, and succession decisions backed by psychometrics",
      "Improved retention and cultural cohesion during high-stakes transitions",
    ],
    idealFor: "Boards, Chief People Officers, M&A Integration Leads & Transformation Directors",
    formOption: "Talent Assessments & 360° Feedback",
  },
];

export const IMPACT_METRICS: ImpactMetric[] = [
  {
    value: "23+",
    label: "Years of Expertise",
    context: "Founded in Clifton, Bristol in 2003, partnering across UK & global markets",
  },
  {
    value: "12,000+",
    label: "Coaching Hours Delivered",
    context: "Executive, leadership, business, career transition & outplacement coaching",
  },
  {
    value: "Up to 7,000%",
    label: "Client ROI Achieved",
    context: "Measurable gains in productivity, retention, commercial delivery & scale",
  },
  {
    value: "100%",
    label: "Client Satisfaction Score",
    context: "Multi-award-winning service excellence across FTSE, tech & public sectors",
  },
  {
    value: "97%",
    label: "Client Promotion Rate",
    context: "Individual coaching clients promoted or advancing into broader leadership",
  },
  {
    value: "98%",
    label: "Change Effectiveness",
    context: "Rated highly effective at creating lasting individual & cultural transformation",
  },
];

export const WHY_CHOOSE_POINTS: string[] = [
  "23 years of proven leadership, coaching, and organisational transformation expertise (est. 2003)",
  "Multi-award-winning recognition including IAOTP Top Executive Business Coach 2025 & LiveWire Career Coach of the Year 2025/26",
  "15+ years prior senior commercial track record inside BBC, Air France, KLM, SHL & The Lego Group",
  "Deep cross-sector fluency across Tech, Financial Services, Energy, Rail, Manufacturing, Higher Education & NHS",
  "30 practical, bespoke leadership & management training modules aligned directly with business KPIs",
  "100% client satisfaction ratings with measurable ROI often reaching 7,000%",
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: "ceo-enduring",
    quote:
      "Jill Maidment is an excellent executive coach who has worked in our company on a number of coaching assignments. She is very effective in identifying the key areas of development and in providing practical support through a change process. I can see today the enduring improvement in our managers who worked with Jill.",
    author: "Chief Executive Officer",
    context: "Enterprise Coaching Assignment",
    category: "Executive",
  },
  {
    id: "hr-director-98",
    quote:
      "The feedback from the leadership course has been excellent with an overall rating of 9.8/10. The team is re-energized and aligned, thank you!",
    author: "HR Director",
    context: "Leadership Development Program",
    category: "Leadership Training",
    highlightMetric: "9.8 / 10 Rating",
  },
  {
    id: "ceo-transformation",
    quote:
      "Jill Maidment and Natural Talent have been invaluable to me and my organizations and are perfectly skilled to help businesses not only cope, but also to thrive through uncertain times and major transformation.",
    author: "Chief Executive Officer",
    context: "Organisational Transformation Partner",
    category: "Transformation",
  },
  {
    id: "tech-manager",
    quote:
      "Incredible Coach; candid, no nonsense, engaging, inspiring.",
    author: "Senior Manager, Technology",
    context: "1-to-1 Executive & Leadership Coaching",
    category: "Executive",
  },
];

export const JILL_CREDENTIALS = {
  awards: [
    "IAOTP Top Executive Business Coach of the Year (2025)",
    "LiveWire Global Career Coach of the Year (2025/26)",
    "Multi-Award-Winning for Customer Service & Business Excellence",
  ],
  priorBrands: ["BBC", "Air France", "KLM", "SHL", "The Lego Group"],
  speakingLocations: ["Bristol & London, UK", "Salisbury, UK", "San Francisco", "Stockholm", "Sydney"],
  speakingTopics: [
    "Leading Through Change & Post-M&A Transformation",
    "Hybrid & Remote Leadership Alignment",
    "Executive Resilience & Stress Mastery",
    "Stakeholder Management & Strategic Prioritisation",
    "Building High-Performing, Accountable Teams",
  ],
};

export const BOOKBOON_TOPICS: string[] = [
  "Leading through Change",
  "Hybrid Leadership",
  "Stakeholder Management",
  "Strategy Alignment",
  "Remote Team Management",
  "Soft Skills Development",
];

export const PARTNER_LOGOS: PartnerLogo[] = [
  { name: "Amazon Advertising", src: "/assets/natural-talent/logos/amazon.jpg", sector: "Tech & Digital" },
  { name: "HashiCorp", src: "/assets/natural-talent/logos/hashicorp.jpg", sector: "Tech & Digital" },
  { name: "Just Eat", src: "/assets/natural-talent/logos/just-eat.jpg", sector: "Tech & Digital" },
  { name: "X", src: "/assets/natural-talent/logos/x.jpg", sector: "Tech & Digital" },
  { name: "Legal & General", src: "/assets/natural-talent/logos/legal-general.png", sector: "Finance & Professional" },
  { name: "AXA", src: "/assets/natural-talent/logos/axa.jpg", sector: "Finance & Professional" },
  { name: "Aon", src: "/assets/natural-talent/logos/aon.jpg", sector: "Finance & Professional" },
  { name: "Aldermore", src: "/assets/natural-talent/logos/aldermore.jpg", sector: "Finance & Professional" },
  { name: "Liontrust", src: "/assets/natural-talent/logos/liontrust.svg", sector: "Finance & Professional" },
  { name: "The Royal Mint", src: "/assets/natural-talent/logos/royal-mint.png", sector: "Public & Higher Ed" },
  { name: "NHS", src: "/assets/natural-talent/logos/nhs.jpg", sector: "Public & Higher Ed" },
  { name: "University of Bristol", src: "/assets/natural-talent/logos/bristol-uni.jpg", sector: "Public & Higher Ed" },
  { name: "University of Exeter", src: "/assets/natural-talent/logos/exeter.jpg", sector: "Public & Higher Ed" },
  { name: "University of the West of England", src: "/assets/natural-talent/logos/uwe.svg", sector: "Public & Higher Ed" },
  { name: "Watford Borough Council", src: "/assets/natural-talent/logos/watford.svg", sector: "Public & Higher Ed" },
  { name: "Hitachi Rail", src: "/assets/natural-talent/logos/hitachi.png", sector: "Energy & Transport" },
  { name: "SSE", src: "/assets/natural-talent/logos/sse.png", sector: "Energy & Transport" },
  { name: "Bechtel", src: "/assets/natural-talent/logos/bechtel.svg", sector: "Energy & Transport" },
  { name: "Cheniere", src: "/assets/natural-talent/logos/cheniere.jpg", sector: "Energy & Transport" },
  { name: "Bristol Airport", src: "/assets/natural-talent/logos/bristol-airport.jpg", sector: "Energy & Transport" },
  { name: "Go-Ahead Group", src: "/assets/natural-talent/logos/go-ahead.png", sector: "Energy & Transport" },
  { name: "Langdons", src: "/assets/natural-talent/logos/langdons.jpg", sector: "Energy & Transport" },
  { name: "Tesco", src: "/assets/natural-talent/logos/tesco.png", sector: "Consumer & Industry" },
  { name: "OCS", src: "/assets/natural-talent/logos/ocs.jpg", sector: "Consumer & Industry" },
  { name: "James Walker", src: "/assets/natural-talent/logos/james-walker.jpg", sector: "Consumer & Industry" },
  { name: "MSA Safety", src: "/assets/natural-talent/logos/msa.jpg", sector: "Consumer & Industry" },
  { name: "San Francisco Bay Coffee", src: "/assets/natural-talent/logos/sf-coffee.png", sector: "Consumer & Industry" },
];

export const EXTENDED_CLIENT_NAMES: string[] = [
  "Virgin",
  "Dell",
  "Procter & Gamble",
  "Zurich",
  "RAC",
  "Cunard",
  "Department for Education",
  "Public Health Wales",
  "Gloucestershire Police",
  "Bristol Water",
  "Taylor Wimpey",
  "Springer Nature",
  "Howard Kennedy LLP",
  "Hoare Lea LLP",
  "National Composites Centre",
  "Odgers",
  "Business West",
  "ESET",
  "NetApp",
  "SNC-Lavalin",
];

export const AUDIT_COMPARISON: AuditComparisonItem[] = [
  {
    area: "Above-the-Fold Hero & Conversion",
    beforeIssue:
      "24-word keyword-stuffed H1 over a generic stock office photo with zero primary CTA buttons, zero Jill Maidment presence, and 13-line text wrapping on mobile.",
    afterSolution:
      "Crisp 8-word executive headline paired with Jill Maidment's real portrait, dual high-contrast CTAs, IAOTP/LiveWire authority proof, and an interactive Challenge Pathfinder inside 1440×900.",
  },
  {
    area: "Broken Images, CSP Errors & Form UX",
    beforeIssue:
      "Relative Cloudinary paths returning HTTP 404 on key subpages, Sentry CSP blocks in console, broken black Turnstile box, and an invisible dark-on-dark Submit button on the partnership form.",
    afterSolution:
      "Locally verified high-res imagery, zero broken assets, and a fully accessible high-contrast Discovery & Partnership Form synced with service selection.",
  },
  {
    area: "WCAG Contrast & Visual Hierarchy",
    beforeIssue:
      "Low-contrast purple labels on #000E46 dark navy stats, purple attributions on #8AD4F9 sky-blue testimonials, and 3 giant ~735px stacked service cards totaling ~9,963px page height.",
    afterSolution:
      "Three-layer design token system honoring Natural Talent's Deep Navy (#000E46) & Sky Blue (#8AD4F9) with ≥4.5:1 text contrast, interactive tabbed Service Explorer, and clean scannable rhythm.",
  },
  {
    area: "Copy Polish & Brand Trust",
    beforeIssue:
      "Repeated identical stats 5 times, 'managment' typo, '7000%' vs '7,000%' & '96%' vs '97%' inconsistencies, logo alt typos ('Univeristy', 'Universsity'), and Just Eat's grey box background.",
    afterSolution:
      "Unified editorial copy, fixed typos, interactive sector-filterable client showcase for all 27 partner logos in clean uniform tiles, and click-to-play CEO video + Bookboon library.",
  },
];
