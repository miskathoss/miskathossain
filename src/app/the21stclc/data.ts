export type PracticeCategory =
  | "1-to-1 Executive & Lonely Leader Coaching"
  | "Leading Healthy Teams (LHT) Programme"
  | "Relationship Intelligence (SDI) & Workshops"
  | "LHT Toolkit — Self-Paced Team Package (£399)";

export interface PracticePillar {
  id: string;
  number: string;
  category: string;
  title: string;
  shortTitle: string;
  tagline: string;
  modules: {
    name: string;
    detail: string;
  }[];
  outcomes: string[];
  idealFor: string;
  formOption: PracticeCategory;
}

export interface ImpactMetric {
  value: string;
  label: string;
  context: string;
}

export interface ClientCaseStudy {
  id: string;
  client: string;
  sector: string;
  metricBadge: string;
  summary: string;
  image: string;
  liveUrl: string;
}

export interface TestimonialItem {
  id: string;
  quote: string;
  author: string;
  role: string;
  company: string;
  category: "Leadership & Engagement" | "Operational Transformation";
  highlightMetric?: string;
}

export interface PartnerLogo {
  name: string;
  src: string;
}

export interface InsightArticle {
  title: string;
  summary: string;
  readTime: string;
  url: string;
}

export interface AuditComparisonItem {
  area: string;
  beforeIssue: string;
  afterSolution: string;
}

export const CLC_CONTACT = {
  brandName: "The 21st Century Leadership Company",
  shortName: "The 21st CLC",
  tagline: "Great teams are born from great leaders",
  founder: "Chris Whiteley",
  founderRole: "Managing Director & Executive Coach — Former Siemens Financial Director",
  address: "Chapel Lane, Stockton Heath, Warrington, Cheshire WA4 6LL, UK",
  phoneDisplay: "+44 7796 177120",
  phoneHref: "tel:+447796177120",
  email: "enquiries@the21stclc.com",
  emailHref: "mailto:enquiries@the21stclc.com",
  liveUrl: "https://www.the21stclc.com/",
  shopUrl: "https://www.the21stclc.com/product-page/lht-toolkit-survey",
  blogUrl: "https://www.the21stclc.com/blog",
  youtubeId: "xX6grSR76Fc",
  youtubeEmbedUrl: "https://www.youtube.com/embed/xX6grSR76Fc?autoplay=1&rel=0",
  linkedin: "https://www.linkedin.com/in/chriswhiteleyleadershipcoach/",
  miskatPortfolio: "https://miskathossain.net",
};

export const PARTNER_LOGOS: PartnerLogo[] = [
  { name: "Siemens", src: "/assets/the21stclc/logos/siemens.jpg" },
  { name: "Shell", src: "/assets/the21stclc/logos/shell.jpg" },
  { name: "Chubb", src: "/assets/the21stclc/logos/chubb.jpg" },
  { name: "Ramboll", src: "/assets/the21stclc/logos/ramboll.jpg" },
  { name: "MoltexFLEX", src: "/assets/the21stclc/logos/moltexflex.jpg" },
  { name: "Co-op", src: "/assets/the21stclc/logos/coop.png" },
];

export const CLIENT_CASE_STUDIES: ClientCaseStudy[] = [
  {
    id: "siemens",
    client: "Siemens Digital Industries",
    sector: "Industrial Technology",
    metricBadge: "Sales Leadership Alignment",
    summary:
      "Blended online and face-to-face Leading Healthy Teams cohort uniting senior sales leaders around collaboration, mentoring, and sustainability goals.",
    image: "/assets/the21stclc/case-siemens.webp",
    liveUrl: "https://www.the21stclc.com/siemens-case-study",
  },
  {
    id: "chubb",
    client: "Chubb Fire & Security",
    sector: "Safety & Infrastructure",
    metricBadge: "26 HPC Leaders Coached",
    summary:
      "Multi-stage programme for 26 Hinkley Point C project members combining SDI Relationship Intelligence, two immersive team workshops, and the LHT Toolkit.",
    image: "/assets/the21stclc/case-chubb.png",
    liveUrl: "https://www.the21stclc.com/chubb-case-study",
  },
  {
    id: "ramboll",
    client: "Ramboll UK Finance",
    sector: "Engineering Consultancy",
    metricBadge: "+12.3% Engagement Lift",
    summary:
      "London Finance department engagement initiative that reduced staff turnover, lifted engagement by 12.3%, and created a shared language for solving team friction.",
    image: "/assets/the21stclc/case-ramboll.png",
    liveUrl: "https://www.the21stclc.com/ramboll-case-study",
  },
  {
    id: "ams",
    client: "Advanced Manufacturing Services",
    sector: "Electronics Manufacturing",
    metricBadge: "Scale-Up Turnaround",
    summary:
      "Practical leadership mentoring, conflict workshops, and wellbeing realignment guiding AMS from high-pressure firefighting after an overnight order surge to cohesive execution.",
    image: "/assets/the21stclc/workshop-chris.jpg",
    liveUrl: "https://www.the21stclc.com/ams-case-study",
  },
  {
    id: "cortech",
    client: "Cortech Developments",
    sector: "Security Software",
    metricBadge: "32-Strong Team Program",
    summary:
      "Operations leadership transformation equipping a 32-person technical team with measurable bottom-line efficiency and stronger cross-team dynamics.",
    image: "/assets/the21stclc/case-cortech.jpg",
    liveUrl: "https://www.the21stclc.com/cortech-case-study",
  },
  {
    id: "moltexflex",
    client: "MoltexFLEX",
    sector: "Clean Nuclear Energy",
    metricBadge: "Executive & Scientist Cohesion",
    summary:
      "Extended coaching, team surveys, and relationship intelligence aligning Warrington nuclear scientists and senior leaders around a performance mindset.",
    image: "/assets/the21stclc/case-moltexflex.jpg",
    liveUrl: "https://www.the21stclc.com/moltexflex-case-study",
  },
];

export const PRACTICE_PILLARS: PracticePillar[] = [
  {
    id: "lonely-leader",
    number: "01",
    category: "Executive Mentoring",
    title: "1-to-1 Executive & Lonely Leader Coaching",
    shortTitle: "Executive Coaching",
    tagline:
      "A confidential commercial sounding board for Managing Directors, CEOs, and senior leaders navigating high-stakes decisions alone.",
    modules: [
      {
        name: "Confidential Boardroom Sounding Board",
        detail: "Challenge assumptions safely away from internal board or team politics.",
      },
      {
        name: "Commercial & People Clarity",
        detail: "21 years of Siemens P&L realism paired with modern emotional intelligence.",
      },
      {
        name: "Resilience & Burnout Prevention",
        detail: "Replace relentless firefighting with sustainable strategic leadership rhythms.",
      },
    ],
    outcomes: [
      "Clarity on tough people, succession, and commercial decisions",
      "Stronger executive presence without isolation at the top",
      "Tailored 1-to-1 cadence online or face-to-face across the UK",
    ],
    idealFor: "CEOs, Managing Directors, Founders & Senior Functional Leads",
    formOption: "1-to-1 Executive & Lonely Leader Coaching",
  },
  {
    id: "lht-programme",
    number: "02",
    category: "Flagship Framework",
    title: "Leading Healthy Teams (LHT) — 12-Module Programme",
    shortTitle: "Leading Healthy Teams",
    tagline:
      "Two structured 6-module tracks uniting leader mindset and team execution, backed by live diagnostic surveys.",
    modules: [
      {
        name: "Track 1: Inspirational & Effective Leadership",
        detail:
          "6 modules covering purpose & goals, performance mindset, relationships & communication, engagement, and managing performance.",
      },
      {
        name: "Track 2: Team Engagement & Performance",
        detail:
          "6 modules building wellbeing, emotional intelligence, collaboration, and sustained accountability across the team.",
      },
      {
        name: "Blended Surveys & Guided Activities",
        detail:
          "Immediate team survey diagnostics pinpoint where alignment and trust are breaking down.",
      },
    ],
    outcomes: [
      "Measurable engagement uplift (12.3% recorded in Ramboll Finance)",
      "Reduced staff turnover and cross-department silos",
      "Measured follow-through via leader-led activities and coach check-ins",
    ],
    idealFor: "Engineering, Manufacturing, Finance & Project Leadership Teams",
    formOption: "Leading Healthy Teams (LHT) Programme",
  },
  {
    id: "sdi-workshops",
    number: "03",
    category: "Behavioural Insight",
    title: "Relationship Intelligence (SDI) & Team Workshops",
    shortTitle: "Relationship Intelligence (SDI)",
    tagline:
      "Evidence-based Strength Deployment Inventory assessments that decode core motives, strengths, and conflict triggers.",
    modules: [
      {
        name: "Strength Deployment Inventory (SDI)",
        detail: "Reveals how each leader operates when things go well—and when conflict hits.",
      },
      {
        name: "Live Conflict & Communication Labs",
        detail: "Interactive workshops turning friction between technical and commercial staff into trust.",
      },
      {
        name: "Shared Team Language",
        detail: "Gives every manager and specialist a neutral vocabulary to raise challenges openly.",
      },
    ],
    outcomes: [
      "De-escalates recurring workplace conflict before performance drops",
      "Proven across 26-person project teams at Chubb Fire & Security",
      "Self-paced £399 LHT Bronze Toolkit option also available for in-house rollout",
    ],
    idealFor: "Project Teams, Technical Specialists & Scaling Operations",
    formOption: "Relationship Intelligence (SDI) & Workshops",
  },
];

export const IMPACT_METRICS: ImpactMetric[] = [
  {
    value: "21 Yrs",
    label: "Siemens Corporate Pedigree",
    context: "Rose from trainee to Major Projects Financial Director before founding The 21st CLC.",
  },
  {
    value: "Since 2007",
    label: "Executive Coaching Practice",
    context: "Nearly two decades helping senior leaders step up without burning out.",
  },
  {
    value: "+12.3%",
    label: "Verified Engagement Lift",
    context: "Measurable improvement plus reduced staff turnover reported by Ramboll Finance.",
  },
  {
    value: "12 Modules",
    label: "Leading Healthy Teams Architecture",
    context: "Six leadership modules paired with six collective team performance modules.",
  },
  {
    value: "26+ Cohort",
    label: "Enterprise SDI Rollouts",
    context: "Tested in live infrastructure & manufacturing deployments including Chubb & AMS.",
  },
  {
    value: "£399",
    label: "Self-Paced LHT Toolkit",
    context: "Bronze in-house package with 12 months online survey access for 10 team members.",
  },
];

export const CHRIS_CREDENTIALS = {
  background: [
    "39+ years career journey — started as an 18-year-old apprentice while navigating dyslexia",
    "21 years at Siemens PLC, rising to Financial Director of the Major Projects Division",
    "Founded The 21st CLC in 2007 and launched the Leading Healthy Teams programme in 2021",
  ],
  lonelyLeaderFocus: [
    "Confidential coaching space for senior leaders who feel isolated making high-stakes calls",
    "Dismantles the myth that executives must always 'tough it out' without trusted challenge",
    "Addresses post-pandemic leadership drift as AI makes human people skills the true differentiator",
  ],
};

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: "ramboll",
    quote:
      "As a result of the employee engagement programme the department has managed to reduce staff turnover and increase engagement by 12.3%. This has positively impacted on productivity, efficiency and performance. It created a common language that the team could use to talk openly about challenges.",
    author: "Chris Scarr",
    role: "UK Head of Business Finance & Global Head of PM Support",
    company: "Ramboll",
    category: "Leadership & Engagement",
    highlightMetric: "+12.3% Engagement",
  },
  {
    id: "chubb",
    quote:
      "There is a direct correlation between the work undertaken by The 21st CLC and the improvements in staff development, engagement, performance and customer delivery. The whole experience has been overwhelmingly positive for me, other leaders and the wider HPC project team.",
    author: "Graham Hill",
    role: "Project Director",
    company: "Chubb Fire & Security",
    category: "Leadership & Engagement",
    highlightMetric: "HPC Project Rollout",
  },
  {
    id: "siemens",
    quote:
      "Our engagement with The 21st CLC has been incredibly rewarding for myself and every leader. The Leading Healthy Teams programme has built a better connection between our leaders and teams across the sales function at every level.",
    author: "Steve Hanslow",
    role: "Head of Vertical Sales",
    company: "Siemens Digital Industries",
    category: "Leadership & Engagement",
    highlightMetric: "Sales Leadership",
  },
  {
    id: "ams",
    quote:
      "Leading Healthy Teams and its series of interventions has been game-changing. The entire team is more connected, cohesive and happy. This has translated into improved wellbeing, engagement, productivity and performance.",
    author: "Richard Jones",
    role: "Managing Director",
    company: "AMS Ltd",
    category: "Operational Transformation",
    highlightMetric: "MD Endorsement",
  },
  {
    id: "cortech",
    quote:
      "The 21st CLC delivered an outstanding leadership training program that has undeniably transformed elements of my approach to leadership. The return on investment from this training is evident in enhanced efficiency and positive bottom-line impact.",
    author: "John Hill",
    role: "Head of Operations",
    company: "Cortech Developments",
    category: "Operational Transformation",
    highlightMetric: "32-Person Team ROI",
  },
  {
    id: "moltexflex",
    quote:
      "Leading Healthy Teams combination of dedicated coaching, relationship intelligence, problem-solving, surveys and assessments get to the very heart of your leadership and team challenges over an extended period.",
    author: "Phil Quayle",
    role: "Lead Chemist",
    company: "MoltexFLEX",
    category: "Operational Transformation",
  },
];

export const INSIGHT_ARTICLES: InsightArticle[] = [
  {
    title: "Leaders can prevent team burnout",
    summary: "Why practical people strategies beat reactive firefighting when workloads surge.",
    readTime: "Coach insight",
    url: "https://www.the21stclc.com/post/leaders-can-prevent-team-burnout",
  },
  {
    title: "Retaining top talent",
    summary: "Why hiring great people fails without clear growth paths, stay interviews, and 1-to-1 leadership.",
    readTime: "Coach insight",
    url: "https://www.the21stclc.com/post/retaining-top-talent",
  },
  {
    title: "Prioritising employee engagement",
    summary: "Practical steps senior managers can take to connect remote, hybrid, and technical teams.",
    readTime: "Coach insight",
    url: "https://www.the21stclc.com/post/prioritising-employee-engagement",
  },
];

export const AUDIT_COMPARISON: AuditComparisonItem[] = [
  {
    area: "Mobile Responsiveness & Navigation",
    beforeIssue:
      "Desktop 980px Wix layout rendered unbroken on 390px mobile screens—overlapping the 'The 21st CLC' logo over 'Home', clipping links with no mobile menu, and breaking '/about' (HTTP 404) alongside a password-gated 'Helpdesk' dead end.",
    afterSolution:
      "Fully responsive fluid grid with a sticky #16163F navy header, accessible mobile drawer, custom vector crest logo, and clear anchor routing focused on conversion rather than distracting shopping bag icons.",
  },
  {
    area: "Chris Whiteley & 'Lonely Leader' Authority",
    beforeIssue:
      "Chris Whiteley's name, 21-year Siemens Financial Director pedigree, 2007 founding story, portrait, and core 'Lonely Leader' positioning were completely absent from the homepage.",
    afterSolution:
      "Brings Chris Whiteley front-and-center above the fold with his studio portrait, Siemens-to-2007 story tabs, live AMS workshop photo, and his YouTube interview ('Leading People Is Becoming A Dying Art').",
  },
  {
    area: "Broken Links, Copy Typos & Assets",
    beforeIssue:
      "Case studies carried leftover Wix template 'mailto:info@mysite.com' links, typos ('progamme', 'opitimse', 'each others back'), vague 'Help :)', and low-res Wix blur placeholders.",
    afterSolution:
      "Fixed all copy and direct contact details (+44 7796 177120 & enquiries@the21stclc.com), locally optimized imagery, uniform logo tiles, and instant case study previews.",
  },
  {
    area: "Conversion Architecture & Proof Visibility",
    beforeIssue:
      "Strong measurable proof (+12.3% engagement at Ramboll, 26 coached at Chubb, 32 at Cortech, £399 LHT Toolkit) sat buried inside carousel slides or isolated shop pages.",
    afterSolution:
      "Surfaces verified enterprise outcomes upfront, unifies 1-to-1 Coaching, LHT (12 modules), SDI, and the £399 Toolkit into an interactive explorer + pre-filled discovery form.",
  },
];
